/* ==================================================================
   xlsx — a minimal, dependency-free .xlsx writer.

   An .xlsx file is a ZIP of XML parts. We only ever write one sheet of
   inline strings and numbers, so the whole format collapses to five
   small XML documents packed with the ZIP "stored" method (no
   compression) — which needs nothing but a CRC-32 table.

   Excel, LibreOffice, Numbers and Google Sheets all open the result.
================================================================== */

/* ---------- CRC-32 ---------- */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/* ---------- ZIP (stored entries only) ---------- */
function dosDateTime(date) {
  const time =
    (date.getHours() << 11) | (date.getMinutes() << 5) | (Math.floor(date.getSeconds() / 2) & 0x1f);
  const day =
    ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}

function zip(files, date) {
  const encoder = new TextEncoder();
  const { time, day } = dosDateTime(date);

  const entries = files.map(({ name, content }) => ({
    nameBytes: encoder.encode(name),
    data: encoder.encode(content),
  }));

  let localSize = 0;
  let centralSize = 0;
  for (const e of entries) {
    localSize += 30 + e.nameBytes.length + e.data.length;
    centralSize += 46 + e.nameBytes.length;
  }

  const out = new Uint8Array(localSize + centralSize + 22);
  const view = new DataView(out.buffer);
  let offset = 0;

  const u16 = (v) => {
    view.setUint16(offset, v, true);
    offset += 2;
  };
  const u32 = (v) => {
    view.setUint32(offset, v, true);
    offset += 4;
  };
  const raw = (bytes) => {
    out.set(bytes, offset);
    offset += bytes.length;
  };

  for (const e of entries) {
    e.offset = offset;
    e.crc = crc32(e.data);
    u32(0x04034b50); // local file header
    u16(20); // version needed
    u16(0x0800); // flags — names and inline strings are UTF-8
    u16(0); // method: stored
    u16(time);
    u16(day);
    u32(e.crc);
    u32(e.data.length); // compressed size
    u32(e.data.length); // uncompressed size
    u16(e.nameBytes.length);
    u16(0); // extra field length
    raw(e.nameBytes);
    raw(e.data);
  }

  const centralStart = offset;
  for (const e of entries) {
    u32(0x02014b50); // central directory header
    u16(20); // version made by
    u16(20); // version needed
    u16(0x0800);
    u16(0);
    u16(time);
    u16(day);
    u32(e.crc);
    u32(e.data.length);
    u32(e.data.length);
    u16(e.nameBytes.length);
    u16(0); // extra
    u16(0); // comment
    u16(0); // disk number
    u16(0); // internal attrs
    u32(0); // external attrs
    u32(e.offset);
    raw(e.nameBytes);
  }

  u32(0x06054b50); // end of central directory
  u16(0);
  u16(0);
  u16(entries.length);
  u16(entries.length);
  u32(offset - centralStart);
  u32(centralStart);
  u16(0);

  return new Blob([out], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

/* ---------- XML ---------- */
/* XML 1.0 has no representation at all for these, so they are dropped. */
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g;

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    /* XML 1.0 forbids most control characters outright */
    .replace(CONTROL_CHARS, '');

function columnName(index) {
  let name = '';
  let n = index;
  do {
    name = String.fromCharCode(65 + (n % 26)) + name;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return name;
}

function cell(ref, value, bold) {
  const style = bold ? ' s="1"' : '';
  if (typeof value === 'number' && Number.isFinite(value)) {
    return `<c r="${ref}"${style}><v>${value}</v></c>`;
  }
  const text = escapeXml(value ?? '');
  if (!text) return `<c r="${ref}"${style}/>`;
  return `<c r="${ref}"${style} t="inlineStr"><is><t xml:space="preserve">${text}</t></is></c>`;
}

/**
 * Build a one-sheet workbook.
 *
 * @param {object}   options
 * @param {string}   options.sheetName
 * @param {string[]} options.headers    first row, rendered bold
 * @param {Array<Array<string|number>>} options.rows
 * @param {number[]} [options.widths]   column widths in characters
 * @param {Date}     [options.date]
 * @returns {Blob}
 */
export function buildXlsx({ sheetName = 'Sheet1', headers = [], rows = [], widths, date }) {
  const stamp = date instanceof Date && !Number.isNaN(date.valueOf()) ? date : new Date();
  const allRows = headers.length ? [headers, ...rows] : rows;

  const sheetRows = allRows
    .map((row, r) => {
      const cells = row
        .map((value, c) => cell(`${columnName(c)}${r + 1}`, value, r === 0 && headers.length > 0))
        .join('');
      return `<row r="${r + 1}">${cells}</row>`;
    })
    .join('');

  const columnCount = allRows.reduce((max, row) => Math.max(max, row.length), 1);
  const cols = (widths || [])
    .slice(0, columnCount)
    .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
    .join('');
  const colsBlock = cols ? `<cols>${cols}</cols>` : '';

  const lastRef = `${columnName(Math.max(columnCount - 1, 0))}${Math.max(allRows.length, 1)}`;
  const freeze = headers.length
    ? '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
    : '';

  const files = [
    {
      name: '[Content_Types].xml',
      content:
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
        '</Types>',
    },
    {
      name: '_rels/.rels',
      content:
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
        '</Relationships>',
    },
    {
      name: 'xl/workbook.xml',
      content:
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
        `<sheets><sheet name="${escapeXml(sheetName).slice(0, 31)}" sheetId="1" r:id="rId1"/></sheets>` +
        '</workbook>',
    },
    {
      name: 'xl/_rels/workbook.xml.rels',
      content:
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
        '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
        '</Relationships>',
    },
    {
      /* two fonts (regular, bold) so style s="1" can render the header row */
      name: 'xl/styles.xml',
      content:
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>' +
        '<font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
        '<fills count="2"><fill><patternFill patternType="none"/></fill>' +
        '<fill><patternFill patternType="gray125"/></fill></fills>' +
        '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
        '<cellXfs count="2">' +
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
        '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>' +
        '</cellXfs></styleSheet>',
    },
    {
      name: 'xl/worksheets/sheet1.xml',
      content:
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        `<dimension ref="A1:${lastRef}"/>${freeze}${colsBlock}` +
        `<sheetData>${sheetRows}</sheetData>` +
        '</worksheet>',
    },
  ];

  return zip(files, stamp);
}
