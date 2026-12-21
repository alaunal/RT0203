const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const filename = path.resolve(__dirname, '../src/data/kas.ts');
const mod = new Module(filename, module);
mod.filename = filename;
mod.paths = module.paths;
mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText, filename);
const kas = mod.exports;
const source = require('../src/data/kas-import.json');

test('490 transactions exclude carry-forward totals and reconcile all four years', () => {
  assert.equal(kas.transaksi.length, 490);
  assert.equal(new Set(kas.transaksi.map(t => t.id)).size, 490);
  assert.deepEqual(kas.tahunKas, ['2026', '2025', '2024', '2023']);
  assert.deepEqual(kas.rekapTahunan(), source.tahunan);
  assert.deepEqual(kas.rekapTahunan().map(r => [r.masuk, r.keluar, r.saldoAkhir]), [
    [15747000, 13378400, 2388600], [15350000, 16950860, 787740],
    [33930000, 33508991, 1208749], [24970000, 24190000, 1988749],
  ]);
});
test('monthly totals reconcile each year and retain negative balances', () => {
  for (const year of kas.rekapTahunan()) {
    const months = kas.rekapBulanan(year.tahun);
    assert.equal(months.length, 12);
    assert(months.every(m => m.bulan.startsWith(year.tahun)));
    assert.equal(months.reduce((s,m) => s+m.masuk,0),year.masuk);
    assert.equal(months.reduce((s,m) => s+m.keluar,0),year.keluar);
    assert.equal(months.at(-1).saldo,year.saldoAkhir);
  }
  assert.equal(kas.rekapBulanan('2026').find(m => m.bulan === '2026-06').saldo, -811251);
});
test('homepage uses latest recorded month and sums all dues, never estimates households', () => {
  const { now, prev, iuran, rekap } = kas.ringkasanKas();
  assert.equal(now.bulan, '2026-12');
  assert.equal(now.saldo,1988749);
  assert.equal(now.masuk,1280000);
  assert.equal(now.keluar,1450000);
  assert.equal(iuran,1080000);
  assert.equal(rekap.length,12);
  assert.deepEqual([prev.bulan, prev.masuk, prev.keluar, prev.saldo], ['2026-11', 2180000, 1502500, 2158749]);
  assert.equal(kas.laporanInfo.diperbarui, '2026-12-13');
  assert.deepEqual(kas.transaksiTerbaru(7).map(t => t.id), [
    'trx-2026-143', 'trx-2026-142', 'trx-2026-141', 'trx-2026-140',
    'trx-2026-139', 'trx-2026-137', 'trx-2026-138',
  ]);
});
test('2026 monthly cash flows match the workbook through 13 December', () => {
  const rows = kas.transaksi.filter(t => t.tanggal.startsWith('2026-'));
  assert.equal(rows.length, 137);
  assert.equal(rows.filter(t => t.tanggal.startsWith('2026-11')).length, 13);
  assert.equal(rows.filter(t => t.tanggal.startsWith('2026-12')).length, 9);
  assert.deepEqual(kas.rekapBulanan('2026').map(r => [r.masuk, r.keluar]), [
    [2770000, 2600000], [2200000, 2500000], [2320000, 2200000],
    [1910000, 2980000], [2340000, 2600000], [1520000, 2200000],
    [1930000, 1300000], [2270000, 1652500], [2770000, 1607000],
    [1480000, 1598000], [2180000, 1502500], [1280000, 1450000],
  ]);
  assert.equal(rows.find(t => t.sumberBaris === 125).tanggal, '2026-11-01');
  assert.equal(rows.find(t => t.sumberBaris === 138).tanggal, '2026-12-06');
});
test('public descriptions redact names and retain ambiguous debit without correcting it', () => {
  assert(kas.transaksi.every(t => !/\b(Dianto|Masin|Fuad|Wildan|Wahyudin|Burhanudin|Susanto|Baihaqi|Inayah|Riansyah)\b/i.test(t.uraian)));
  const strip=kas.transaksi.find(t=>t.id==='trx-2026-107');
  assert.equal(strip.jenis,'masuk');
  assert.equal(strip.nominal,750000);
  assert.equal(kas.transaksi.find(t=>t.id==='trx-2025-117').tanggal,'2025-08-10');
});
