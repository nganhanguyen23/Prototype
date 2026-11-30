#!/usr/bin/env node
/*
 * build-manifest.js
 * ------------------------------------------------------------
 * Netlify chạy file này mỗi lần đăng site (lệnh nằm trong netlify.toml).
 * Nó quét toàn bộ file .html trong repo rồi ghi danh sách ra manifest.json,
 * để trang index.html tự hiển thị gallery — bạn không cần khai báo thủ công.
 *
 * Quy tắc:
 *  - File nằm trong thư mục tên "archive" (ở bất kỳ cấp nào)  => mục "Lưu trữ"
 *  - Mọi file .html còn lại                                    => mục "Hiện hành"
 *  - Phiên bản lấy từ tên file, ví dụ  ..._v2.10.html          => v2.10
 *  - Tiêu đề lấy từ tên file (dấu _ thành khoảng trắng, bỏ phần phiên bản)
 *  - index.html ở thư mục gốc (chính là trang gallery) được bỏ qua
 *
 * Chạy thử trên máy:  node build-manifest.js
 */
'use strict';

var fs = require('fs');
var path = require('path');
var cp = require('child_process');

var ROOT = __dirname;
var ARCHIVE_DIR = 'archive';
var SKIP_DIRS = { '.git': 1, '.github': 1, '.netlify': 1, 'node_modules': 1 };

/* ---------- 1. Quét file .html ---------- */
function walk(dir, rel, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (ent) {
    var name = ent.name;
    var relPath = rel ? rel + '/' + name : name;
    if (ent.isDirectory()) {
      if (SKIP_DIRS[name]) return;
      walk(path.join(dir, name), relPath, out);
    } else if (ent.isFile() && /\.html?$/i.test(name)) {
      if (relPath.toLowerCase() === 'index.html') return; // chính trang gallery
      out.push(relPath);
    }
  });
  return out;
}

/* ---------- 2. Đọc phiên bản từ tên file ---------- */
// Nhận: _v2.10  -v3  " v1.2.3"  (đứng riêng, ngăn cách bằng _ - . hoặc khoảng trắng)
function parseVersion(stem) {
  var re = /(?:^|[\s._-])v(\d+(?:\.\d+)*)(?=$|[\s._-])/gi;
  var m;
  var last = null;
  while ((m = re.exec(stem)) !== null) last = m;
  if (!last) return null;
  return {
    version: 'v' + last[1],
    parts: last[1].split('.').map(function (n) { return parseInt(n, 10); }),
    base: (stem.slice(0, last.index) + stem.slice(last.index + last[0].length))
      .replace(/^[\s._-]+|[\s._-]+$/g, '')
  };
}

function cmpVersionDesc(a, b) {
  var n = Math.max(a.length, b.length);
  for (var i = 0; i < n; i++) {
    var x = a[i] || 0;
    var y = b[i] || 0;
    if (x !== y) return y - x;
  }
  return 0;
}

/* ---------- 3. Ngày cập nhật (chỉ khi Netlify có đủ lịch sử Git) ---------- */
var useGit = false;
try {
  var shallow = cp.execFileSync('git', ['rev-parse', '--is-shallow-repository'],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  useGit = shallow === 'false';
} catch (e) { useGit = false; }

function gitDate(rel) {
  if (!useGit) return null;
  try {
    var s = cp.execFileSync('git', ['log', '-1', '--format=%cI', '--', rel],
      { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return s || null;
  } catch (e) { return null; }
}

/* ---------- 4. Dựng danh sách ---------- */
var files = walk(ROOT, '', []);

var items = files.map(function (rel) {
  var segs = rel.split('/');
  var fileName = segs[segs.length - 1];
  var stem = fileName.replace(/\.html?$/i, '');
  var v = parseVersion(stem);
  var base = v ? v.base : stem;
  if (!base) base = stem; // tên file chỉ có "v2.10"
  var archived = segs.slice(0, -1).some(function (s) { return s.toLowerCase() === ARCHIVE_DIR; });

  return {
    path: rel,
    title: base.replace(/_+/g, ' ').replace(/\s+/g, ' ').trim(),
    version: v ? v.version : '',
    group: archived ? 'archive' : 'current',
    modified: gitDate(rel),
    _key: base.toLowerCase(),
    _parts: v ? v.parts : []
  };
});

// Cùng một prototype thì xếp liền nhau, bản mới (số phiên bản cao) lên trên
items.sort(function (a, b) {
  var k = a._key.localeCompare(b._key, 'vi', { numeric: true });
  if (k !== 0) return k;
  var v = cmpVersionDesc(a._parts, b._parts);
  if (v !== 0) return v;
  return a.path.localeCompare(b.path, 'vi', { numeric: true });
});

items.forEach(function (it) { delete it._key; delete it._parts; });

var manifest = { generatedAt: new Date().toISOString(), items: items };
fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

/* ---------- 5. Báo cáo (hiện trong log build của Netlify) ---------- */
var cur = items.filter(function (i) { return i.group === 'current'; }).length;
console.log('[manifest] ' + items.length + ' file .html (' + cur + ' hiện hành, ' + (items.length - cur) + ' lưu trữ)');
items.forEach(function (i) {
  console.log('  - [' + (i.group === 'archive' ? 'lưu trữ' : 'hiện hành') + '] ' + i.path);
});
