/* Excel + الترخيص + التراجع + التصفير + النوافذ */
/* ---------- قراءة Excel (.xlsx) وكتابة تمبلت — بدون مكتبات ---------- */
function decodeXmlEnt(s){
  return String(s||'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,function(m,d){return String.fromCharCode(Number(d));}).replace(/&amp;/g,'&');
}
function escXmlEnt(s){
  return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function xlsxZipEntries(u8){
  function u16(o){ return u8[o] | (u8[o+1]<<8); }
  function u32(o){ return (u8[o] | (u8[o+1]<<8) | (u8[o+2]<<16) | (u8[o+3]<<24)) >>> 0; }
  var eocd = -1;
  for(var i=u8.length-22; i>=0 && i>u8.length-70000; i--){ if(u32(i)===0x06054b50){ eocd=i; break; } }
  if(eocd<0) throw new Error('bad-zip');
  var count = u16(eocd+10), cdOff = u32(eocd+16), o = cdOff, entries = {};
  for(var k=0;k<count;k++){
    if(u32(o)!==0x02014b50) break;
    var method = u16(o+10), csize = u32(o+20), nameLen = u16(o+28), extraLen = u16(o+30), commLen = u16(o+32), lho = u32(o+42);
    var name = '';
    for(var n=0;n<nameLen;n++) name += String.fromCharCode(u8[o+46+n]);
    entries[name] = { method: method, csize: csize, lho: lho };
    o += 46 + nameLen + extraLen + commLen;
  }
  function raw(name){
    var e = entries[name]; if(!e) return null;
    var p = e.lho, nl = u16(p+26), el = u16(p+28), start = p + 30 + nl + el;
    return u8.subarray(start, start + e.csize);
  }
  function text(name){
    var d = raw(name);
    if(!d) return Promise.resolve(null);
    if(entries[name].method === 0) return Promise.resolve(new TextDecoder('utf-8').decode(d));
    if(typeof DecompressionStream === 'undefined') return Promise.reject(new Error('no-inflate'));
    var stream = new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(stream).text();
  }
  return { text: text };
}
function xlsxSheetRows(sheetXml, shared){
  var rows = [], rowRe = /<row[^>]*>([\s\S]*?)<\/row>/g, m;
  while((m = rowRe.exec(sheetXml))){
    var cells = [], cellRe = /<c([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, cm;
    while((cm = cellRe.exec(m[1]))){
      var attrs = cm[1] || '', inner = cm[2] || '';
      var ref = (attrs.match(/r="([A-Z]+)\d+"/) || [])[1] || '';
      var col = 0;
      for(var i=0;i<ref.length;i++) col = col * 26 + (ref.charCodeAt(i) - 64);
      col = col - 1; if(col < 0) col = cells.length;
      var txt = '';
      var v = (inner.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
      if(/t="s"/.test(attrs) && v != null) txt = shared[Number(v)] || '';
      else if(/t="inlineStr"/.test(attrs)) txt = (inner.match(/<t[^>]*>([\s\S]*?)<\/t>/) || [])[1] || '';
      else if(v != null) txt = v;
      cells[col] = decodeXmlEnt(txt);
    }
    rows.push(cells);
  }
  return rows;
}
function xlsxReadRows(buf){
  var u8 = new Uint8Array(buf);
  var z;
  try { z = xlsxZipEntries(u8); } catch(e){ return Promise.reject(e); }
  var sharedP = z.text('xl/sharedStrings.xml').then(function(xml){
    var arr = [];
    if(!xml) return arr;
    var re = /<si>([\s\S]*?)<\/si>/g, m;
    while((m = re.exec(xml))){
      var parts = [], tre = /<t[^>]*>([\s\S]*?)<\/t>/g, tm;
      while((tm = tre.exec(m[1]))) parts.push(tm[1]);
      arr.push(decodeXmlEnt(parts.join('')));
    }
    return arr;
  });
  return sharedP.then(function(shared){
    return z.text('xl/worksheets/sheet1.xml').then(function(xml){
      if(!xml) throw new Error('no-sheet');
      return xlsxSheetRows(xml, shared);
    });
  });
}
function rowsToCsv(rows){
  function cell(v){
    var s = (v == null ? '' : String(v));
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s;
  }
  return rows.filter(function(r){ return r && r.join('').trim(); }).map(function(r){ return r.map(cell).join(','); }).join('\n');
}

/* ---------- توليد تمبلت .xlsx ---------- */
function zipStore(files){
  var t = zipStore._t || (zipStore._t = (function(){ var a=[],c,n,k; for(n=0;n<256;n++){ c=n; for(k=0;k<8;k++) c = (c&1) ? (0xEDB88320 ^ (c>>>1)) : (c>>>1); a[n]=c>>>0; } return a; })());
  function crc32(d){ var c = 0xFFFFFFFF; for(var i=0;i<d.length;i++) c = (c>>>8) ^ t[(c ^ d[i]) & 0xFF]; return (c ^ 0xFFFFFFFF) >>> 0; }
  var parts = [], central = [], offset = 0;
  files.forEach(function(f){
    var nb = new TextEncoder().encode(f.name), d = f.data, crc = crc32(d);
    var lh = new Uint8Array(30 + nb.length), dv = new DataView(lh.buffer);
    dv.setUint32(0,0x04034b50,true); dv.setUint16(4,20,true); dv.setUint16(6,0,true); dv.setUint16(8,0,true);
    dv.setUint16(10,0,true); dv.setUint16(12,0,true); dv.setUint32(14,crc,true);
    dv.setUint32(18,d.length,true); dv.setUint32(22,d.length,true); dv.setUint16(26,nb.length,true); dv.setUint16(28,0,true);
    lh.set(nb,30);
    parts.push(lh, d);
    var cd = new Uint8Array(46 + nb.length), cv = new DataView(cd.buffer);
    cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true); cv.setUint16(8,0,true);
    cv.setUint16(10,0,true); cv.setUint16(12,0,true); cv.setUint16(14,0,true); cv.setUint32(16,crc,true);
    cv.setUint32(20,d.length,true); cv.setUint32(24,d.length,true); cv.setUint16(28,nb.length,true);
    cv.setUint16(30,0,true); cv.setUint16(32,0,true); cv.setUint16(34,0,true); cv.setUint16(36,0,true);
    cv.setUint32(38,0,true); cv.setUint32(42,offset,true);
    cd.set(nb,46);
    central.push(cd);
    offset += lh.length + d.length;
  });
  var cdSize = central.reduce(function(a,c){ return a + c.length; }, 0);
  var ev = new Uint8Array(22), edv = new DataView(ev.buffer);
  edv.setUint32(0,0x06054b50,true); edv.setUint16(8,files.length,true); edv.setUint16(10,files.length,true);
  edv.setUint32(12,cdSize,true); edv.setUint32(16,offset,true);
  var all = parts.concat(central, [ev]), total = all.reduce(function(a,c){ return a + c.length; }, 0);
  var out = new Uint8Array(total), p = 0;
  all.forEach(function(c){ out.set(c,p); p += c.length; });
  return out;
}
function colName(i){ var s = ''; i = i + 1; while(i > 0){ var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
function sheetXml(rows){
  var out = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>';
  rows.forEach(function(row, ri){
    out += '<row r="' + (ri + 1) + '">';
    (row || []).forEach(function(v, ci){
      if(v === '' || v == null) return;
      var ref = colName(ci) + (ri + 1);
      if(typeof v === 'number' && isFinite(v)) out += '<c r="' + ref + '"><v>' + v + '</v></c>';
      else out += '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + escXmlEnt(v) + '</t></is></c>';
    });
    out += '</row>';
  });
  return out + '</sheetData></worksheet>';
}
function buildTemplateXlsx(){
  var head = ['المنطقة','المركز','القرية / الحي','النوع','الكنيسة','الراعي','التليفون','إيميل الراعي','أسر','أفراد','رجال','نساء','أطفال','شباب','شمامسة'];
  var r1 = ['منطقة للتجربة','مركز للتجربة','قرية للتجربة','قرية','كنيسة للتجربة','أبونا للتجربة','01000000000','test@example.com',20,100,30,35,20,15,4];
  var r2 = ['منطقة للتجربة','مركز للتجربة','حي للتجربة','حي','كنيسة الحي للتجربة','أبونا للتجربة','','',10,50,15,18,10,7,2];
  var notes = [
    'طريقة استخدام ملف الاستيراد — كرم الرب',
    '',
    '١) امسح صفوف «للتجربة» اللي تحت العناوين، واكتب بياناتك مكانها.',
    '٢) كل صف = قرية أو حي واحد. المنطقة والمركز مطلوبين في كل صف.',
    '٣) الأعداد بالأرقام بس (من غير حروف ولا مسافات). سيب الخانة فاضية لو مش عارف.',
    '٤) التليفون والإيميل اختياريين.',
    '٥) متغيرش أسماء الأعمدة في أول صف، ومتشيلش صف العناوين.',
    '٦) لو عايز تضيف أعمدة زيادة، حطها في الآخر — التطبيق بيتجاهل الأعمدة اللي مش عارفها.',
    '٧) بعد ما تخلص: احفظ الملف زي ما هو (Excel)، وبعدين من التطبيق: «المزيد» ← «استيراد Excel / CSV» واختار الملف.',
    '',
    'الأعمدة: المنطقة، المركز، القرية / الحي، النوع (قرية / حي)، الكنيسة، الراعي، التليفون، إيميل الراعي، أسر، أفراد، رجال، نساء، أطفال، شباب، شمامسة.',
    '',
    'ملاحظة: «أفراد» لازم تساوي رجال + نساء + أطفال + شباب، والشمامسة والخدام أعداد داخل الرعيّة مش زيادة عليها.'
  ].map(function(t){ return [t]; });
  var enc = function(s){ return new TextEncoder().encode(s); };
  var files = [
    { name: '[Content_Types].xml', data: enc('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>') },
    { name: '_rels/.rels', data: enc('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') },
    { name: 'xl/workbook.xml', data: enc('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="البيانات" sheetId="1" r:id="rId1"/><sheet name="طريقة الاستخدام" sheetId="2" r:id="rId2"/></sheets></workbook>') },
    { name: 'xl/_rels/workbook.xml.rels', data: enc('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/></Relationships>') },
    { name: 'xl/worksheets/sheet1.xml', data: enc(sheetXml([head, r1, r2])) },
    { name: 'xl/worksheets/sheet2.xml', data: enc(sheetXml(notes)) }
  ];
  return zipStore(files);
}

try{
  localStorage.removeItem('karm_drive_tok');
  localStorage.removeItem('karm_drive_folder');
  localStorage.removeItem('karm_drive_pending');
}catch(e){}
try{
  if(window.KARM_DRIVE && KARM_DRIVE.isLinked && KARM_DRIVE.isLinked() && !S.driveLinked){ S.driveLinked = true; }
}catch(e){}


function bindArchiveSelects(){
  var a = document.getElementById('cmpA'), b = document.getElementById('cmpB');
  function upd(){ S.archiveCmpA = a.value; S.archiveCmpB = b.value; saveData(); render(); }
  if(a) a.addEventListener('change', upd);
  if(b) b.addEventListener('change', upd);
}

/* ---------- الترخيص: Activation 3 ---------- */
var A3_PUB = 'BBFOAvu1hpWAI7FM-U4h02RpqxPp9va_4NNV2uZxlOi3qggWUjY3HLlc9DATTJW8s2BaiGspksXMIh7VWGpokek';
var A3_APP = 'KR';
var A3_TRIAL_DAYS = 3;
/* جهاز صاحب البرنامج: كود الطلب بتاعه — بيفتح من غير كود ومش بيتقفل أبدًا */
var A3_OWNER_REQ = 'KR-ET6F-PR47-893Q-36F2-KA';
/* كلمة سر صاحب البرنامج: مخزّنة كبصمة PBKDF2 بس — الكلمة نفسها مش موجودة في البرنامج */
var A3_OWNER_SALT = '464b3aa283576bc5bfc7c22223c70d4b';
var A3_OWNER_ITER = 200000;
var A3_OWNER_HASH = '700c7505801d024a42b4cda473840c4abc3a6b441a7188a7882487614cbceaaf';
var A3LIB = (function(){
  var AB = "0123456789ABCDEFGHJKMNPQRSTVWXYZ", EPOCH = Date.UTC(2020,0,1), DAY = 86400000;
  function enc(b){ var o="",bits=0,v=0; for(var i=0;i<b.length;i++){ v=(v<<8)|b[i]; bits+=8; while(bits>=5){ o+=AB[(v>>>(bits-5))&31]; bits-=5; } v&=(1<<bits)-1; } if(bits) o+=AB[(v<<(5-bits))&31]; return o; }
  function dec(s){
    s=String(s).toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/O/g,"0").replace(/[IL]/g,"1");
    var o=[],bits=0,v=0;
    for(var i=0;i<s.length;i++){ var idx=AB.indexOf(s[i]); if(idx<0) return null; v=(v<<5)|idx; bits+=5; if(bits>=8){ o.push((v>>>(bits-8))&255); bits-=8; v&=(1<<bits)-1; } }
    return new Uint8Array(o);
  }
  function grp(s,n){ var r=[]; for(var i=0;i<s.length;i+=n) r.push(s.substr(i,n)); return r.join('-'); }
  function chk(app,dev){ var h=7; for(var i=0;i<(app+dev).length;i++){ var c=(app+dev)[i]; h=(h*31+AB.indexOf(c)+c.charCodeAt(0))%1024; } return AB[h>>5]+AB[h&31]; }
  function b64u(b){ var s=''; for(var i=0;i<b.length;i++) s+=String.fromCharCode(b[i]); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
  function unb64u(s){ s=s.replace(/-/g,'+').replace(/_/g,'/'); while(s.length%4) s+='='; var raw=atob(s), o=new Uint8Array(raw.length); for(var i=0;i<raw.length;i++) o[i]=raw.charCodeAt(i); return o; }
  function ascii(s){ var o=new Uint8Array(s.length); for(var i=0;i<s.length;i++) o[i]=s.charCodeAt(i); return o; }
  function cat(){ var n=0,i,j; for(i=0;i<arguments.length;i++) n+=arguments[i].length; var o=new Uint8Array(n),p=0; for(i=0;i<arguments.length;i++){ o.set(arguments[i],p); p+=arguments[i].length; } return o; }
  var ECDSA={name:"ECDSA",namedCurve:"P-256"}, SIG={name:"ECDSA",hash:"SHA-256"};
  function makeRequest(app,devBytes){ var d=enc(devBytes); return app+"-"+grp(d,4)+"-"+chk(app,d); }
  function devOf(key){
    var s=null;
    try{ s=localStorage.getItem(key); }catch(e){}
    var b=s?dec(s):null;
    if(!b || b.length<10){ var a=new Uint8Array(10); crypto.getRandomValues(a); b=a; try{ localStorage.setItem(key, enc(a)); }catch(e){} }
    return b.slice(0,10);
  }
  function expMs(days){ if(days===0xFFFF) return 0; var d=new Date(EPOCH+days*DAY); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()+1).getTime(); }
  function pubKey(pub){ return crypto.subtle.importKey("raw", unb64u(pub), ECDSA, false, ["verify"]); }
  function verifyActivation(code, app, pub, devBytes){
    return new Promise(function(resolve){
      try{
        var s=String(code||'').trim();
        if(!/^ACT-/i.test(s)){ resolve({ok:false,reason:"format"}); return; }
        var b=dec(s.slice(4));
        if(!b || b.length!==82){ resolve({ok:false,reason:"format"}); return; }
        var p=b.slice(0,18), sig=b.slice(18);
        if(p[0]!==1){ resolve({ok:false,reason:"format"}); return; }
        var a=String.fromCharCode(p[1],p[2]);
        if(a!==app){ resolve({ok:false,reason:"wrongapp",app:a}); return; }
        pubKey(pub).then(function(k){
          return crypto.subtle.verify(SIG, k, sig, cat(ascii("A3A"), p));
        }).then(function(good){
          if(!good){ resolve({ok:false,reason:"badsig"}); return; }
          var dev=p.slice(3,13), same=dev.length===devBytes.length;
          for(var i=0;i<dev.length && same;i++){ if(dev[i]!==devBytes[i]) same=false; }
          if(!same){ resolve({ok:false,reason:"wrongdevice"}); return; }
          var serial=(p[13]<<16)|(p[14]<<8)|p[15], days=(p[16]<<8)|p[17];
          resolve({ok:true, serial:serial, exp:expMs(days), days:days});
        }).catch(function(){ resolve({ok:false,reason:"crypto"}); });
      }catch(e){ resolve({ok:false,reason:"format"}); }
    });
  }
  function verifyOwner(code, app, pub, devBytes){
    return new Promise(function(resolve){
      try{
        var s=String(code||'').trim();
        if(!/^OWN-/i.test(s)){ resolve({ok:false,reason:'format'}); return; }
        var b=dec(s.slice(4));
        if(!b || b.length!==82){ resolve({ok:false,reason:'format'}); return; }
        var p=b.slice(0,18), sig=b.slice(18);
        if(p[0]!==2){ resolve({ok:false,reason:'format'}); return; }
        var a=String.fromCharCode(p[1],p[2]);
        if(a!==app){ resolve({ok:false,reason:'wrongapp',app:a}); return; }
        pubKey(pub).then(function(k){
          return crypto.subtle.verify(SIG, k, sig, cat(ascii("A3O"), p));
        }).then(function(good){
          if(!good){ resolve({ok:false,reason:'badsig'}); return; }
          var dev=p.slice(3,13), same=dev.length===devBytes.length;
          for(var i=0;i<dev.length && same;i++){ if(dev[i]!==devBytes[i]) same=false; }
          if(!same){ resolve({ok:false,reason:'wrongdevice'}); return; }
          resolve({ok:true, owner:true, serial:(p[13]<<16)|(p[14]<<8)|p[15]});
        }).catch(function(){ resolve({ok:false,reason:'crypto'}); });
      }catch(e){ resolve({ok:false,reason:'format'}); }
    });
  }
  return { enc:enc, dec:dec, makeRequest:makeRequest, devOf:devOf, expMs:expMs, verifyActivation:verifyActivation, verifyOwner:verifyOwner, b64u:b64u, unb64u:unb64u };
})();
function licRequestCode(){ return A3LIB.makeRequest(A3_APP, A3LIB.devOf('karm_a3dev')); }
function licEnsure(){
  if(!S.lic) S.lic = {};
  if(!S.lic.trialStart){ S.lic.trialStart = Date.now(); saveData(); }
}
function licTrialDaysLeft(){
  try{
    licEnsure();
    var days = (typeof A3_TRIAL_DAYS === 'number' && A3_TRIAL_DAYS > 0) ? A3_TRIAL_DAYS : 3;
    var end = Number(S.lic.trialStart) + days*86400000;
    var left = end - Date.now();
    return left > 0 ? Math.ceil(left/86400000) : 0;
  }catch(e){ return 3; }
}
function licOwnerUnlock(txt){
  txt = String(txt || '');
  if(!txt) return Promise.resolve(false);
  var now = Date.now(), rec = null;
  try{ rec = JSON.parse(localStorage.getItem('karm_own_try') || 'null'); }catch(e){ rec = null; }
  if(!rec || !rec.t || (now - rec.t) > 600000) rec = { t: now, n: 0 };
  if(rec.n >= 5) return Promise.resolve('limit');
  rec.n++; try{ localStorage.setItem('karm_own_try', JSON.stringify(rec)); }catch(e){}
  if(typeof crypto === 'undefined' || !crypto.subtle) return Promise.resolve(false);
  var salt = new Uint8Array(A3_OWNER_SALT.match(/../g).map(function(h){ return parseInt(h, 16); }));
  return crypto.subtle.importKey('raw', new TextEncoder().encode(txt), 'PBKDF2', false, ['deriveBits'])
    .then(function(k){ return crypto.subtle.deriveBits({ name:'PBKDF2', salt:salt, iterations:A3_OWNER_ITER, hash:'SHA-256' }, k, 256); })
    .then(function(bits){
      var b = new Uint8Array(bits), hex = '';
      for(var i=0;i<b.length;i++) hex += ('0' + b[i].toString(16)).slice(-2);
      if(hex === A3_OWNER_HASH){
        S.lic = S.lic || {};
        S.lic.owner = true;
        saveData();
        try{ localStorage.removeItem('karm_own_try'); }catch(e){}
        return true;
      }
      return false;
    }).catch(function(){ return false; });
}
function licIsOwner(){
  try{
    if(S.lic && S.lic.owner) return true;
    if(typeof A3LIB === 'undefined' || !A3_OWNER_REQ) return false;
    var body = String(A3_OWNER_REQ).replace(/[^0-9A-Za-z]/g,'').replace(/^[A-Za-z]{2}/, '').slice(0, 16);
    var want = A3LIB.dec(body);
    if(!want || want.length < 10) return false;
    var mine = A3LIB.devOf('karm_a3dev');
    for(var i=0;i<10;i++){ if(want[i] !== mine[i]) return false; }
    return true;
  }catch(e){ return false; }
}
function licActive(){
  if(licIsOwner()) return true;
  /* جهاز مربوط برعية (لينك الربط) مش محتاج تفعيل — النسخة دي بتتسلّم للكهنة */
  try{ if(window.KarmBox && KarmBox.has()) return true; }catch(e){}
  return Number(S.lic && S.lic.exp) > 0 && Number(S.lic.exp) > Date.now();
}
/* مفتاح القفل: بيتفعّل بعد ما نتأكد إن كود التفعيل الحقيقي بيشتغل على جهاز أبونا.
   طالما false: التجربة بتظهر في بانر، وشاشة التفعيل شغالة، لكن مفيش قفل بيقفل البرنامج.
   وأي حال، لو مكتبة التفعيل مش متحمّلة، البرنامج بيفضل مفتوح. */
var LIC_ENFORCE = true;
function licLocked(){
  try{
    if(typeof A3LIB === 'undefined' || typeof A3_PUB === 'undefined') return false;
    if(!LIC_ENFORCE) return false;
    return !licActive() && licTrialDaysLeft() <= 0;
  }catch(e){ return false; }
}
function licStatusText(){
  if(licIsOwner()) return 'مفعّل — جهاز صاحب البرنامج';
  try{ if(window.KarmBox && KarmBox.has()) return 'مفعّل — نسخة رعية مربوطة'; }catch(e){}
  if(licActive()){
    var exp = Number(S.lic.exp);
    if(!exp) return 'مفعّل';
    return 'مفعّل لحد ' + arDate(exp);
  }
  var d = licTrialDaysLeft();
  return d > 0 ? ('تجربة — باقي ' + d + ' يوم') : 'مش مفعّل';
}
function licMsg(text, ok){
  var box = document.getElementById('licMsg');
  if(!box){ if(!ok) alert(text); return; }
  box.style.display = '';
  box.className = 'loc-msg' + (ok ? ' ok' : ' bad');
  box.textContent = text;
}
function licOwnerCode(raw){
  if(typeof A3LIB.verifyOwner !== 'function'){ licMsg('مكتبة التفعيل قديمة. حدّث الصفحة وجرّب تاني.', false); return Promise.resolve(false); }
  return A3LIB.verifyOwner(raw, A3_APP, A3_PUB, A3LIB.devOf('karm_a3dev')).then(function(r){
    if(!r.ok){
      var msg = {
        format: 'كود المالك مش مظبوط. اتأكد إنه متلصق كامل ويبدأ بـ OWN-.',
        wrongapp: 'كود المالك ده لتطبيق تاني.',
        badsig: 'كود المالك مش صالح (التوقيع غلط).',
        wrongdevice: 'كود المالك ده لجهاز تاني. خد كود الطلب من الشاشة دي واطلب كود مالك جديد.',
        crypto: 'المتصفح مش بيدعم التحقق.'
      }[r.reason] || 'كود المالك مش صالح.';
      licMsg(msg, false); return false;
    }
    S.lic = S.lic || {};
    S.lic.owner = true;
    S.lic.ownerAt = Date.now();
    saveData(); render();
    licMsg('تم ✓ الجهاز ده بقى جهاز صاحب البرنامج — من غير كلمة سر ومن غير مدة.', true);
    try{ setTimeout(function(){ go('#/'); }, 1200); }catch(e){}
    return true;
  }).catch(function(){ licMsg('مقدرناش نتحقق من كود المالك. جرّب تاني.', false); return false; });
}
function activateLicense(code){
  var _raw = String(code || '').trim();
  /* كود المالك: يفتح الجهاز ده كجهاز صاحب البرنامج — بدون كلمة سر وبدون مدة */
  if(/^OWN-/i.test(_raw)) return licOwnerCode(_raw);
  return A3LIB.verifyActivation(_raw, A3_APP, A3_PUB, A3LIB.devOf('karm_a3dev')).then(function(r){
    if(!r.ok){
      var msg = {
        format: 'الكود مش مظبوط. اتأكد إنه متلصق كامل ويبدأ بـ ACT-.',
        wrongapp: 'الكود ده لتطبيق تاني، مش لكرم الرب.',
        badsig: 'الكود مش صالح (التوقيع غلط).',
        wrongdevice: 'الكود ده لجهاز تاني. لازم يتعمل كود للجهاز ده بكود الطلب بتاعه.',
        crypto: 'المتصفح مش بيدعم التحقق. جرّب Chrome أو Safari حديث.'
      }[r.reason] || 'الكود مش صالح.';
      licMsg(msg, false); return false;
    }
    S.lic = S.lic || {};
    S.lic.act = String(code).trim().toUpperCase();
    S.lic.exp = r.exp;   // 0 = مدى الحياة
    S.lic.serial = r.serial;
    if(r.exp === 0){ S.lic.exp = Date.UTC(2099,0,1); }
    saveData(); render();
    licMsg('تم التفعيل ✓ ' + (r.exp ? ('مفعّل لحد ' + arDate(r.exp)) : 'مفعّل دائم'), true);
    try{ setTimeout(function(){ go('#/'); }, 1200); }catch(e){}
    return true;
  });
}

function copyText(t){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(t).then(function(){ alert('اتنسخ. الصقه في واتساب أو في صفحة الاكتيفيشن.'); },
      function(){ alert(t); });
  } else alert(t);
}

/* ---------- تراجع (Undo) ---------- */
var UNDO_MAX = 10;
var UNDO_STACK = [];
function pushUndo(label){
  try{
    if(typeof UNDO_STACK === 'undefined' || !UNDO_STACK) return;
    UNDO_STACK.push({ label: label || 'حركة', at: Date.now(), nodes: JSON.parse(JSON.stringify(S.nodes)) });
    while(UNDO_STACK.length > UNDO_MAX) UNDO_STACK.shift();
  }catch(e){}
}
function undoCount(){ return (typeof UNDO_STACK !== 'undefined' && UNDO_STACK) ? UNDO_STACK.length : 0; }
function undoLabel(){ return undoCount() ? UNDO_STACK[UNDO_STACK.length-1].label : ''; }
function undoLast(){
  if(!undoCount()){ alert('مفيش حركة ممكن ترجعها.'); return; }
  var last = UNDO_STACK.pop();
  S.nodes = last.nodes;
  S.updatedAt = Date.now();
  logAdd('', 'تراجع', 'رجع عن: ' + (last.label || 'حركة'));
  saveData(); render();
  alert('رجعت آخر حركة: ' + (last.label || 'حركة'));
}

/* ---------- تصفير البرنامج (محمي بكلمة سر) ---------- */
function sha256hex(s){
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s||''))).then(function(h){
    var a = new Uint8Array(h), o = '';
    for(var i=0;i<a.length;i++) o += ('0'+a[i].toString(16)).slice(-2);
    return o;
  });
}
function hasResetPass(){ return !!(S.admin && S.admin.resetPass); }
function resetSheet(){
  var has = hasResetPass();
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>تصفير البرنامج</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="banner warn"><div class="b-txt">ده هيمسح كل المناطق والمراكز والقرى والأرقام والملاحظات نهائيًا. الترخيص هيفضل زي ما هو.</div></div>' +
    (has ? '' :
      '<label class="f"><span>ظبط كلمة سر للتصفير (مرة واحدة)</span><input type="password" id="rpNew" dir="ltr" autocomplete="new-password"></label>' +
      '<label class="f"><span>أعد كتابة كلمة السر</span><input type="password" id="rpNew2" dir="ltr" autocomplete="new-password"></label>' +
      '<button class="btn sm" data-act="save-reset-pass">احفظ كلمة السر</button>') +
    (has ?
      '<label class="f" style="margin-top:10px"><span>كلمة سر التصفير</span><input type="password" id="rpPass" dir="ltr" autocomplete="current-password"></label>' +
      '<label class="f"><span>اكتب كلمة «امسح» للتأكيد</span><input type="text" id="rpWord" dir="ltr" placeholder="امسح"></label>' +
      '<button class="btn danger block" data-act="do-reset">امسح كل البيانات نهائيًا</button>' : ''));
}
function saveResetPass(){
  var a = document.getElementById('rpNew'), b = document.getElementById('rpNew2');
  var v1 = a ? a.value : '', v2 = b ? b.value : '';
  if(!v1 || v1.length < 4){ alert('كلمة السر لازم ٤ حروف أو أرقام على الأقل.'); return; }
  if(v1 !== v2){ alert('كلمتين السر مش زي بعض.'); return; }
  sha256hex(v1).then(function(h){
    S.admin = S.admin || {};
    S.admin.resetPass = h;
    saveData(); closeSheet(); render();
    alert('اتحفظت كلمة السر. خد بالك منها.');
  });
}
function doReset(){
  var pw = document.getElementById('rpPass'), wd = document.getElementById('rpWord');
  var word = ((wd && wd.value) || '').trim();
  if(word !== 'امسح'){ alert('لازم تكتب كلمة «امسح» في الخانة للتأكيد.'); return; }
  sha256hex((pw && pw.value) || '').then(async function(h){
    if(!S.admin || S.admin.resetPass !== h){ alert('كلمة السر غلط.'); return; }
    if(!(await uiConfirm('تأكيد أخير: كل البيانات هتتمسح نهائيًا. تحب نكمل؟'))) return;
    var bk = saveLocalBackup();   // نسخة احتياطية قبل المسح
    if(!bk) return;
    var keptAdmin = JSON.parse(JSON.stringify(S.admin || {}));
    var keptLic = JSON.parse(JSON.stringify(S.lic || {}));
    var fresh = (typeof newEmpty === 'function') ? newEmpty() : S;
    fresh.admin = keptAdmin;
    fresh.lic = keptLic;
    S = fresh;
    if(typeof UNDO_STACK !== 'undefined' && UNDO_STACK) UNDO_STACK.length = 0;
    try{ saveData(); }catch(e){}
    closeSheet(); go('#/'); render();
    alert('اتصفّر البرنامج. اتعملت نسخة احتياطية قبل المسح باسم: ' + (bk && bk.name ? bk.name : 'نسخة محلية'));
  });
}

/* ربط مباشر لزرار التراجع (احتياطي لو أي حاجة في الأحداث اتلخبطت) */
(function(){
  var uf = document.getElementById('undoFab');
  if(uf && !uf.__bound){
    uf.__bound = true;
    uf.addEventListener('click', function(ev){
      ev.preventDefault();
      if(typeof undoLast === 'function') undoLast();
    });
  }
})();

/* ---------- نوافذ التطبيق بدل alert/confirm ---------- */
function uiModal(opts){
  return new Promise(function(resolve){
    var wrap = document.createElement('div');
    wrap.className = 'ui-modal';
    wrap.innerHTML = '<div class="ui-modal-card">' +
      '<div class="ui-modal-txt"></div>' +
      '<div class="ui-modal-row">' +
        (opts.cancel ? '<button class="btn" data-r="0">'+esc(opts.cancel)+'</button>' : '') +
        '<button class="btn primary" data-r="1">'+esc(opts.ok || 'تمام')+'</button>' +
      '</div></div>';
    wrap.querySelector('.ui-modal-txt').textContent = String(opts.text == null ? '' : opts.text);
    document.body.appendChild(wrap);
    function done(v){ try{ wrap.remove(); }catch(e){} resolve(v); }
    wrap.addEventListener('click', function(ev){
      var b = ev.target.closest('[data-r]');
      if(b) done(b.getAttribute('data-r') === '1');
      else if(ev.target === wrap) done(false);
    });
    setTimeout(function(){ var k = wrap.querySelector('[data-r="1"]'); if(k) k.focus(); }, 30);
  });
}
function uiPrompt(opts){
  opts = opts || {};
  return new Promise(function(resolve){
    var wrap = document.createElement('div');
    wrap.className = 'ui-modal';
    var two = !!opts.confirm;
    var inpStyle = 'width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.18);color:inherit;font:inherit;margin:6px 0;direction:'+(opts.ltr?'ltr':'rtl');
    wrap.innerHTML = '<div class="ui-modal-card">' +
      '<div class="ui-modal-txt"></div>' +
      '<div class="ui-modal-hint" style="opacity:.75;font-size:13px;margin:4px 0 6px"></div>' +
      '<input class="ui-modal-in" type="'+(opts.password?'password':'text')+'" autocomplete="off" autocapitalize="off" spellcheck="false" style="'+inpStyle+'">' +
      (two ? '<input class="ui-modal-in2" type="password" autocomplete="off" spellcheck="false" style="'+inpStyle+'">' : '') +
      '<div class="ui-modal-err" style="color:#ff9d8f;font-size:13px;min-height:18px"></div>' +
      '<div class="ui-modal-row"><button class="btn" data-r="0">'+esc(opts.cancel||'إلغاء')+'</button>' +
      '<button class="btn primary" data-r="1">'+esc(opts.ok||'تمام')+'</button></div></div>';
    wrap.querySelector('.ui-modal-txt').textContent = String(opts.text||'');
    var hintEl = wrap.querySelector('.ui-modal-hint');
    if(opts.hint) hintEl.textContent = opts.hint; else hintEl.remove();
    document.body.appendChild(wrap);
    function done(v){ try{ wrap.remove(); }catch(e){} resolve(v); }
    function submit(){
      var a = wrap.querySelector('.ui-modal-in').value;
      var err = wrap.querySelector('.ui-modal-err');
      if(!String(a||'').length){ err.textContent = 'اكتب القيمة الأول.'; return; }
      if(two){ var b2 = wrap.querySelector('.ui-modal-in2').value; if(a !== b2){ err.textContent = 'الكلمتين مش زي بعض.'; return; } }
      done(a);
    }
    wrap.addEventListener('click', function(ev){
      var b = ev.target.closest('[data-r]');
      if(b){ if(b.getAttribute('data-r')==='1') submit(); else done(null); }
      else if(ev.target === wrap) done(null);
    });
    wrap.addEventListener('keydown', function(ev){ if(ev.key === 'Enter'){ ev.preventDefault(); submit(); } });
    setTimeout(function(){ var i = wrap.querySelector('.ui-modal-in'); if(i) i.focus(); }, 30);
  });
}
function uiAlert(msg){ return uiModal({ text: msg, ok: 'تمام' }); }
function uiConfirm(msg){ return uiModal({ text: msg, ok: 'موافق', cancel: 'إلغاء' }); }
window.alert = function(m){ try{ uiAlert(m); }catch(e){} };
window.confirm = function(){ return false; };   /* أي نداء قديم لـconfirm يتلغي بأمان */

