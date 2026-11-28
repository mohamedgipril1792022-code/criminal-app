#!/usr/bin/env node
/* فحص رقم النسخة قبل الرفع — يمنع رفع نسخة فيها رقمين مختلفين.
   الاستخدام:  node checkver.js
   يفحص: index.html (APP_CODE / APP_VER / APP_DATE) · version.json · sw.js (اسم الكاش) · upd_criminal.js
   ويخرج بكود 1 لو فيه تعارض. */
const fs = require('fs'), path = require('path');
const dir = __dirname, errs = [], notes = [];
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');

const idx = read('index.html');
const mCode = idx.match(/const\s+APP_CODE\s*=\s*(\d+)\s*,\s*APP_VER\s*=\s*String\(APP_CODE\)\s*,\s*APP_DATE\s*=\s*'([^']+)'/);
if (!mCode) errs.push('index.html: لم أجد سطر APP_CODE/APP_VER/APP_DATE');
const code = mCode ? +mCode[1] : 0;
const date = mCode ? mCode[2] : '';

let vj = {};
try { vj = JSON.parse(read('version.json')); } catch (e) { errs.push('version.json غير سليم: ' + e.message); }
if (vj.code !== code) errs.push(`version.json code=${vj.code} ≠ index.html APP_CODE=${code}`);
const wantName = (code / 100).toFixed(2);
if (vj.name !== wantName) errs.push(`version.json name="${vj.name}" ≠ "${wantName}" (المتوقع من code=${code})`);
if (vj.date !== date) errs.push(`version.json date="${vj.date}" ≠ APP_DATE="${date}"`);

const sw = read('sw.js');
const mV = sw.match(/const\s+V\s*=\s*'tasgeel-v([\d.]+)'/);
if (!mV) errs.push('sw.js: لم أجد اسم الكاش V');
else notes.push('sw cache = tasgeel-v' + mV[1]);

const upd = read('upd_criminal.js');
if (/var\s+CODE\s*=\s*\d+/.test(upd)) errs.push('upd_criminal.js فيه رقم نسخة مكتوب بالإيد (var CODE=…) — المفروض يقرأ window.APP_CODE');
if (!/myCode\(\)/.test(upd)) errs.push('upd_criminal.js مش بيقرأ APP_CODE');
if (/var\s+CODE\s*=\s*APP_CODE/.test(idx)) errs.push('index.html: شريط التحديث بيقرأ APP_CODE وقت التحليل — السكربت بيتنفّذ بعدها، استعمل myCode()');
if (!/window\.APP_CODE\s*=\s*APP_CODE/.test(idx)) errs.push('index.html: APP_CODE مش بينتشر على window — شريط التحديث مش هيقدر يقراه');

const newBlock = idx.split('const APP_NEW=[')[1];
const newCount = newBlock ? (newBlock.split('];')[0].match(/'/g) || []).length / 2 : 0;
notes.push(`APP_NEW = ${newCount} سطر`);
notes.push(`index.html = ${(fs.statSync(path.join(dir, 'index.html')).size / 1024).toFixed(0)} KB`);

notes.forEach(n => console.log('· ' + n));
if (errs.length) { console.log('\n✗ رقم النسخة مش متظبط:'); errs.forEach(e => console.log('  - ' + e)); process.exit(1); }
console.log(`\n✓ النسخة ${wantName} (code ${code}) · ${date} — كل الملفات متطابقة، ارفع.`);
