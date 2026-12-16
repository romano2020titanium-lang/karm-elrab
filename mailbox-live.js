/* صندوق استمارات المطرانية: نقل فقط، بدون أي عنوان أو مفتاح ثابت في الكود. */
(function(g){
  'use strict';
  // The install/start page and app.html share only the mailbox, not parish data.
  var SKEY = DEMO ? KEY + ':mailbox-v1' : 'karm-elrab:mailbox-v2';
  var legacy = DEMO ? [] : ['parish_stats_v1:mailbox-v1', 'karm_app_v1:mailbox-v1'];
  function read(k){ try{ return JSON.parse(localStorage.getItem(k)||'null'); }catch(e){ return null; } }
  function valid(c){
    if(!c || !/^[A-Za-z0-9_-]{43,200}$/.test(c.key||'') || !/^[A-Za-z0-9_-]{25,}$/.test(c.sheet||'')) return null;
    try{ return {sheet:c.sheet,key:c.key,url:endpoint(c.url)}; }catch(e){ return null; }
  }
  var legacyDone = false;
  function dropLegacy(){
    if(legacyDone) return;
    legacyDone = true;
    legacy.forEach(function(k){ try{ localStorage.removeItem(k); }catch(e){} });
  }
  /* نسخة واحدة بس من الربط على الجهاز: بنختار الربط المستخدم فعلًا، بننقله للمفتاح
     الرسمي، وبنمسح أي نسخة قديمة — فمافيش اتنين نقارن بينهم تاني. */
  function migrate(){
    var saved = read(SKEY);
    if(saved && saved.unlinked){ dropLegacy(); return; }
    if(valid(saved)){ dropLegacy(); return; }
    var pick = valid(read(KEY + ':mailbox-v1'));
    for(var i = 0; i < legacy.length && !pick; i++) pick = valid(read(legacy[i]));
    if(pick && saveConf(pick)) dropLegacy();
  }
  function conf(){
    var saved = read(SKEY);
    if(saved && saved.unlinked){ dropLegacy(); return null; }
    var c = valid(saved); if(c){ dropLegacy(); return c; }
    migrate();
    return valid(read(SKEY));
  }
  function saveConf(c){
    try{
      if(!valid(c)) return false;
      var saved = JSON.stringify(c);
      localStorage.setItem(SKEY, saved);
      return localStorage.getItem(SKEY) === saved;
    }catch(e){ return false; }
  }
  function canSave(){
    try{ var probe = SKEY + ':probe'; localStorage.setItem(probe, '1'); localStorage.removeItem(probe); return true; }
    catch(e){ return false; }
  }
  function unlink(){
    try{
      // Remove old copies first so a previous build cannot resurrect the binding.
      legacy.forEach(function(k){ localStorage.removeItem(k); });
      localStorage.setItem(SKEY, JSON.stringify({unlinked:true}));
      return true;
    }catch(e){ return false; }
  }
  function endpoint(v){
    var u = new URL(String(v||''));
    if(u.origin !== 'https://script.google.com' || u.username || u.password || u.search || u.hash) throw new Error('endpoint');
    if(!/^\/macros\/s\/[A-Za-z0-9_-]{30,}\/exec$/.test(u.pathname)) throw new Error('endpoint');
    return u.href;
  }
  function rid(){ var a=new Uint8Array(16); crypto.getRandomValues(a); return Array.from(a,function(x){return ('0'+x.toString(16)).slice(-2);}).join(''); }
  function b64url(buf){ var b=''; new Uint8Array(buf).forEach(function(x){ b+=String.fromCharCode(x); }); return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
  async function post(body, timeout, url){
    var c = conf(); var target = url || (c && c.url); if(!target) throw new Error('no-config');
    var ctl = new AbortController(), t = setTimeout(function(){ ctl.abort(); }, timeout||20000);
    try{
      var r = await fetch(endpoint(target), { method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(body), credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer', signal:ctl.signal });
      if(!r.ok) throw new Error('http-'+r.status);
      var j = await r.json();
      if(!j || j.ok !== true) throw new Error((j && j.error) || 'bad-response');
      return j;
    } finally { clearTimeout(t); }
  }
  async function owner(params){
    var c = conf(); if(!c) throw new Error('no-config');
    var q = Object.assign({ ts: Date.now(), nonce: rid() }, params);
    var msg = [q.action, q.ts, q.nonce, q.village||'', q.kind||'', q.days||0, q.after||0, q.check===true?'1':'0'].join('|');
    var enc = new TextEncoder();
    var key = await crypto.subtle.importKey('raw', enc.encode(c.key), { name:'HMAC', hash:'SHA-256' }, false, ['sign']);
    q.auth = b64url(await crypto.subtle.sign('HMAC', key, enc.encode('karm-admin-v1:'+msg)));
    return post(q);
  }
  g.KarmBox = {
    conf: conf,
    set: saveConf,
    canSave: canSave,
    unlink: unlink,
    endpoint: endpoint,
    /* تسجيل مفتاح جديد على الخدمة (مرة واحدة بس) — بيرجع {ok:true} أو يرمي error */
    register: function(url, sheet, key){
      var target;
      try{ target = endpoint(url); }catch(e){ return Promise.reject(new Error('endpoint')); }
      return post({ action:'register', key:String(key||''), sheet:String(sheet||''), ts:Date.now(), nonce:rid() }, 25000, target);
    },
    has: function(){ return !!conf(); },
    check: function(){ return owner({ action:'pull', check:true }); },
    issue: function(village, kind, days){ return owner({ action:'issue', village:village, kind:kind, days:days }); },
    pull: function(after){ return owner({ action:'pull', after: after||0 }); },
    submit: function(cap, request, data, url, fp){ return post({ action:'submit', cap:cap, request:request, data:data, fp:String(fp||'') }, 20000, url); }
  };
})(window);
/* الرعية: صندوق المطرانية + استمارة الأسرة + الكود + الاستيراد */
/* تحويل الأرقام العربية-الهندية والفارسية إلى إنجليزية قبل أي حساب */
function arNum(v){
  if(v === null || v === undefined) return 0;
  var t = String(v).replace(/[\u0660-\u0669]/g, function(c){ return String(c.charCodeAt(0) - 0x0660); })
                   .replace(/[\u06F0-\u06F9]/g, function(c){ return String(c.charCodeAt(0) - 0x06F0); })
                   .replace(/[^0-9.-]/g, '');
  var n = Number(t);
  return isFinite(n) ? n : 0;
}
function arDigits(v){ return String(v == null ? '' : v).replace(/[\u0660-\u0669]/g, function(c){ return String(c.charCodeAt(0) - 0x0660); }).replace(/[\u06F0-\u06F9]/g, function(c){ return String(c.charCodeAt(0) - 0x06F0); }); }

/* ---------- صندوق استمارات المطرانية ---------- */
function boxState(){ return (window.KarmBox && KarmBox.has()) ? 'مربوط' : 'مش مضبوط'; }
function boxSave(){
  var sh=(document.getElementById('boxSheet')||{}).value||'';
  var key=(document.getElementById('boxKey')||{}).value||'';
  var url=(document.getElementById('boxUrl')||{}).value||'';
  var msg=document.getElementById('boxMsg');
  function bad(t){ if(msg){ msg.className='loc-msg bad'; msg.textContent=t; } }
  var id=String(sh).trim().match(/[-\w]{25,}/);
  if(!id){ bad('رقم الشيت مش صحيح.'); return; }
  if(!/^[A-Za-z0-9_-]{43,200}$/.test(String(key).trim())){ bad('المفتاح السري مش صحيح.'); return; }
  try{ KarmBox.endpoint(url); }catch(e){ bad('لينك السكربت مش صحيح.'); return; }
  if(!KarmBox.set({ sheet:id[0], key:String(key).trim(), url:String(url).trim() })){ bad('المتصفح ما قدرش يحفظ الربط. افتح التطبيق في متصفح عادي يسمح بحفظ البيانات.'); return; }
  if(msg){ msg.className='loc-msg ok'; msg.textContent='الإعداد تم. بنتأكد من الاتصال…'; }
  KarmBox.check().then(function(){
    if(msg){ msg.className='loc-msg ok'; msg.textContent='الإعداد تم ✓ والاتصال باستمارات الرعية شغال.'; }
    boxPull(true);
  }).catch(function(e){
    if(msg){ msg.className='loc-msg bad'; msg.textContent='الإعداد اتسجل، لكن الاتصال ما تمش ('+((e&&e.message)||'؟')+'). راجع المفتاح والرابط.'; }
  });
}
var BOX_OVERLAP = 30;      /* صفحة تداخل: بتمسك أي زحزحة من حذف صف */
var BOX_MAX_PAGES = 6;     /* سقف الصفحات في السحبة الواحدة */
/* بنسحب من آخر موضع ناقص صفحة تداخل. الموضع مجرد وسيلة نقل — الهوية دايمًا request. */
function boxFetchPages(startAt){
  var after = startAt, pages = 0, more = true, out = [];
  function step(){
    if(!more || pages >= BOX_MAX_PAGES) return Promise.resolve();
    pages++;
    return KarmBox.pull(after).then(function(r){
      var items = (r && r.items) || [];
      for(var i=0;i<items.length;i++) out.push(items[i]);
      var next = Number(r && r.next);
      if(!isFinite(next) || next < after){ more = false; return; }
      after = next;
      more = !!(r && r.more);
      return step();
    });
  }
  return step().then(function(){ return { items: out, after: after }; });
}
function boxApply(items, after, manual){
  items = items || [];
  var known = Number(S.boxCursor);
  var cursorMoved = !(isFinite(known) && known === Number(after));
  if(!items.length && !manual && !cursorMoved) return;
  S.boxItems = S.boxItems || [];
  var seen = {}; S.boxItems.forEach(function(x){ seen[x.request] = 1; });
  var beforePend = JSON.stringify(S.boxPending||[]);
  var pool = (S.boxPending||[]).filter(function(x){ return x && x.request && !seen[x.request]; }).concat(items);
  var added = 0, stillPending = [];
  pool.forEach(function(it){
    if(!it || !it.request || seen[it.request]) return;
    if((S.boxDropped||[]).indexOf(String(it.request)) >= 0){ seen[it.request] = 1; return; }   /* اتحذفت من الوارد */
    if(!it.village || !byId(it.village)){ stillPending.push(it); return; }   /* القرية مش موجودة: بنحتفظ بيها بدل ما تضيع */
    seen[it.request] = 1; added++;
    var d0 = it.data || {};
    var hasId0 = !!(d0.head || (d0.phones||[])[0]);
    var fp0 = String(it.fp||'') || (hasId0 ? famFp(it.village, d0.head, (d0.phones||[])[0]) : '');
    /* لو الأسرة دي مسجلة خلاص بالكود، مش بنكررها تاني تحت «الرعية» */
    if(fp0 && (S.families||[]).some(function(f){ return f && f.fp === fp0; })){ seen[it.request] = 1; return; }
    S.boxItems.push({ request:it.request, village:it.village, kind:it.kind, at:Number(it.at)||Date.now(), data:d0, fp:fp0 });
  });
  S.boxPending = stillPending;
  S.boxCursor = Number(after) || 0;
  if(added || cursorMoved || JSON.stringify(stillPending) !== beforePend) saveData();
  if(manual){
    var extra = stillPending.length ? (' وفي '+stillPending.length+' استمارة لقرى مش موجودة عندك — هتظهر أول ما تضيف القرية.') : '';
    alert(added ? ('اتضافت '+added+' استمارة.'+extra) : ('مفيش استمارات جديدة.'+extra));
  } else if(added){
    alert('وصلت '+added+' استمارة أسرة جديدة.');
  }
  if(added || manual) render();
}
function boxPull(manual){
  if(!window.KarmBox || !KarmBox.has()){ if(manual) alert('لسه ما اتربطتش استمارات الرعية. اربطها من «المزيد» ← «ربط استمارات الرعية».'); return Promise.resolve(); }
  if(navigator.onLine === false){ if(manual) alert('مفيش نت دلوقتي. الاستمارات هتظهر أول ما النت يرجع.'); return Promise.resolve(); }
  /* السحب بقى متزايد: من آخر موضع ناقص صفحة تداخل (٣٠ صف) بدل الرعية كلها.
     الموضع بيتكرر بعد أي حذف صف، فالهوية دايمًا رقم الطلب وبنشيل التكرار بيه. */
  var known = Number(S.boxCursor);
  var startAt = (isFinite(known) && known > 0) ? Math.max(0, known - BOX_OVERLAP) : 0;
  return boxFetchPages(startAt).then(function(res){
    return boxApply(res.items, res.after, manual);
  }).catch(function(e){
    var msg = String((e && e.message) || '');
    if(startAt !== 0 && /cursor/i.test(msg)){
      return boxFetchPages(0).then(function(res){ return boxApply(res.items, res.after, manual); });
    }
    throw e;
  }).catch(function(e){
    if(manual) alert('التحديث ما تمش: '+((e&&e.message)||'حاول تاني'));
  });
}
function boxFamList(nodeId){
  var seenFp = {};
  return (S.boxItems||[]).filter(function(x){ return x.kind === 'family' && x.village === nodeId; }).filter(function(x){
    if((S.boxDropped||[]).indexOf(String(x.request||'')) >= 0) return false;   /* اتحذفت من الوارد */
    var d = x.data || {};
    var hasId = !!(d.head || (d.phones||[])[0]);
    /* لو مفيش بيانات كافية نبني بصمة محليًا؛ ولو لسه مجهولة ما ندمجش خالص */
    var fp = String(x.fp || '') || (hasId ? famFp(x.village, d.head, (d.phones||[])[0]) : '');
    var key = (hasId && fp) ? ('fp:' + fp) : ('req:' + String(x.request || Math.random()));
    if(seenFp[key]) return false;          /* نفس الأسرة مرتين = سطر واحد */
    seenFp[key] = 1; return true;
  }).map(function(x){
    var d = x.data || {};
    var fpM = String(x.fp||'') || ((d.head || (d.phones||[])[0]) ? famFp(x.village, d.head, (d.phones||[])[0]) : '');
    return { head:String(d.head||'بدون اسم'), mother:String(d.mother||''), members:String(d.members||''),
      children:famKidsList(d.children),
      phones:(Array.isArray(d.phones)?d.phones:[]).map(String), address:String(d.address||''), notes:String(d.notes||''),
      at:x.at, fromBox:true, req:String(x.request||''), village:String(x.village||''), fp:fpM };
  });
}
/* نطاق الرعية: القرية وكل ما تحتها */
function peopleScopeIds(id){
  var seen = {}, list = [];
  function walk(nid){
    if(!nid || seen[nid]) return;
    seen[nid] = 1; list.push(nid);
    (S.nodes||[]).forEach(function(x){ if(x && x.parentId === nid) walk(x.id); });
  }
  walk(id);
  return list;
}
/* كل أسر النطاق: المسجّلة + الواردة، من غير تكرار */
function peopleAllFamilies(id){
  var ids = peopleScopeIds(id), seen = {}, out = [];
  (S.families||[]).forEach(function(f){
    if(!f || ids.indexOf(f.nodeId) < 0) return;
    var k = String(f.fp||'') || ('f:'+String(f.id||''));
    if(seen[k]) return; seen[k] = 1;
    out.push({ f:f, fromBox:false, nodeId:f.nodeId, fp:k });
  });
  if(typeof boxFamList === 'function'){
    ids.forEach(function(vid){
      boxFamList(vid).forEach(function(x){
        var k = String(x.fp||'') || ('r:'+String(x.req||''));
        if(seen[k]) return; seen[k] = 1;
        out.push({ f:x, fromBox:true, nodeId:vid, fp:k });
      });
    });
  }
  return out;
}
/* عدد الاستمارات لقرية/مركز (بنفس نطاق صفحة الرعية) */
function peopleFormsCount(nodeId){
  return (typeof peopleAllFamilies === 'function') ? peopleAllFamilies(nodeId).length : 0;
}
/* ---------- كاش لينك الاستمارة: نفس القرية = نفس اللينك، من غير سؤال كل مرة ---------- */
function famCapGet(nodeId){
  var c = (S.famCaps||{})[String(nodeId)];
  if(!c || typeof c.cap !== 'string' || !c.cap) return null;
  if(!(Number(c.exp) > Date.now() + 2*86400000)) return null;   /* بنجدد قبل الانتهاء بيومين */
  return c;
}
function famCapPut(nodeId, r){
  S.famCaps = S.famCaps || {};
  S.famCaps[String(nodeId)] = { cap:String(r.cap||''), exp:Number(r.expires)||(Date.now()+FAM_DAYS*86400000),
    mb:((KarmBox.conf()||{}).url||''), at:Date.now() };
  saveData();
}
function famLinkFrom(n, cap, exp, mb){
  var base = location.origin + location.pathname.replace(/[^/]*$/,'') + 'app.html';
  var pay = { tp:'fam', v:n.id, name:n.name, church:n.church||'', ex:Number(exp), cap:cap||null, mb:mb||'' };
  return base + '#/fam/' + enc64(JSON.stringify(pay));
}
function famCapFetch(nodeId){
  return KarmBox.issue(nodeId, 'family', FAM_DAYS).then(function(r){
    if(!r || typeof r.cap !== 'string') throw new Error('bad');
    famCapPut(nodeId, r);
    return famCapGet(nodeId);
  });
}
/* تجهيز مسبق في الخلفية أول ما صفحة الرعية تفتح — عشان أول دوسة تبقى فورية */
function famCapPrefetch(nodeId){
  try{
    if(!window.KarmBox || !KarmBox.has() || navigator.onLine === false) return;
    if(famCapGet(nodeId)) return;
    famCapPrefetch.busy = famCapPrefetch.busy || {};
    if(famCapPrefetch.busy[String(nodeId)]) return;
    famCapPrefetch.busy[String(nodeId)] = 1;
    famCapFetch(nodeId).catch(function(){}).then(function(){ delete famCapPrefetch.busy[String(nodeId)]; });
  }catch(e){}
}
function boxLink(id){
  var n = byId(id); if(!n) return;
  var base0 = location.origin + location.pathname.replace(/[^/]*$/,'') + 'app.html';
  if(!window.KarmBox || !KarmBox.has()){
    /* من غير ربط استمارات الرعية: لينك بدون cap — الاستمارة تطلع كود والكاهن يلزقه في «استيراد أسرة» */
    var pay0 = { tp:'fam', v:n.id, name:n.name, church:n.church||'', ex:Date.now()+FAM_DAYS*86400000, cap:null, mb:'' };
    showLinkSheet('fam', base0 + '#/fam/' + enc64(JSON.stringify(pay0)), 'لـ«'+n.name+'» — صالح '+FAM_DAYS+' يوم. الاستمارة هتوصل كود على واتساب لحد ما تربط استمارات الرعية.');
    return;
  }
  var hit = famCapGet(n.id);
  if(hit){
    showLinkSheet('fam', famLinkFrom(n, hit.cap, hit.exp, hit.mb), 'لـ«'+n.name+'» — صالح '+FAM_DAYS+' يوم');
    return;
  }
  /* الشيت بيفتح فورًا، واللينك بيتحط أول ما يوصل — مفيش انتظار من غير ما يشوف حاجة */
  showLinkSheetPending(n);
  famCapFetch(n.id).then(function(c){
    linkSheetFill(famLinkFrom(n, c.cap, c.exp, c.mb), 'اللينك جاهز لـ«'+n.name+'» — صالح '+FAM_DAYS+' يوم. دوس «انسخ اللينك».');
  }).catch(function(e){
    linkSheetFail('مقدرناش نجهز اللينك: '+((e&&e.message)||'حاول تاني'));
  });
}
function famShowAgain(){
  var again = document.getElementById('famAgain'); if(again) again.style.display = 'block';
  var send = document.getElementById('famBtnSend'); if(send) send.style.display = 'none';
}
function famAgain(){
  ['famHead','famMother','famMembers','famAddress','famNotes'].forEach(function(id){
    var el = document.getElementById(id); if(el) el.value = '';
  });
  var ch = document.getElementById('famChildren'); if(ch) ch.innerHTML = famChildRow();
  var ph = document.getElementById('famPhones'); if(ph) ph.innerHTML = famPhoneRow();
  var m = document.getElementById('famMsg'); if(m){ m.style.display = 'none'; m.textContent = ''; }
  var r = document.getElementById('famResult'); if(r){ r.style.display = 'none'; r.innerHTML = ''; }
  var again = document.getElementById('famAgain'); if(again) again.style.display = 'none';
  var send = document.getElementById('famBtnSend'); if(send) send.style.display = '';
  var head = document.getElementById('famHead'); if(head){ try{ head.focus(); }catch(e){} }
  window.scrollTo(0,0);
}
function boxSubmit(o, data){
  var req = (window.__boxReq = window.__boxReq || {});
  var key = o.cap.slice(-24);
  if(!req[key]) req[key] = { id:null, body:null };
  if(req[key].body !== JSON.stringify(data)){ req[key] = { id:(crypto.getRandomValues(new Uint8Array(16)) ? Array.from(crypto.getRandomValues(new Uint8Array(16)),function(x){return ('0'+x.toString(16)).slice(-2);}).join('') : String(Date.now())+Math.random()), body:JSON.stringify(data) }; }
  var slot = req[key];
  var hasId = !!(data.head || (data.phones||[])[0]);
  var fp = hasId ? famFp(o.v, data.head, (data.phones||[])[0]) : '';
  S.boxSentFp = S.boxSentFp || [];
  if(fp && S.boxSentFp.indexOf(fp) >= 0){
    famMsg('الأسرة دي اتبعتت قبل كده من الجهاز ده ✓ — مش محتاجة تتبعت تاني.', false);
    famShowAgain();
    return;
  }
  var btnBox = document.getElementById('famBtnSend'); if(btnBox) btnBox.style.display = 'none';
  famMsg('بنرسل الاستمارة…', false);
  KarmBox.submit(o.cap, slot.id, data, o.mb, fp).then(function(){
    if(fp) S.boxSentFp.push(fp);
    try{ saveData(); }catch(e){}
    famMsg('الاستمارة وصلت ✓ هتظهر عند أبوك الكاهن تحت ' + (o.name || 'القرية') + '. لو فيه أسرة تانية، دوس «استمارة أسرة تانية».', false);
    famShowAgain();
  }).catch(function(e){
    var why = (e && e.message) || '';
    if(why === 'invalid-link'){ famMsg('اللينك ده مش صالح. اطلب لينك جديد من أبوك الكاهن.', true); return; }
    famMsg('الاستمارة لسه ما وصلتش. جرّب تاني بعد شوية، أو ابعت الكود لأبوك.', true);
    var b2 = document.getElementById('famBtnSend'); if(b2) b2.style.display = '';   /* يفضل يقدر يعيد المحاولة */
    var r = document.getElementById('famResult');
    if(r){ r.style.display='block'; r.innerHTML='<button class="btn" type="button" data-act="fam-code" data-b="'+esc(window.__boxB64||'')+'">اعمل كود بدل الإرسال</button>'; }
  });
}
/* ---------- الرعية: استمارة الأسرة + الكود + الاستيراد ---------- */
var FAM_DAYS = 10;
function famNode(b64){
  try{
    var o = JSON.parse(dec64(String(b64||'')));
    if(!o || typeof o.v !== 'string' || !o.v) return null;
    // لينك الكنيسة مش لينك أسرة — منرجّعهوش هنا
    if(o.tp && o.tp !== 'fam') return null;
    o.name = famClean(o.name, 80);
    o.church = famClean(o.church, 80);
    return o;
  }catch(e){ return null; }
}
function famFp(vid, head, phone){
  var raw = String(vid) + '|' + String(head||'').trim() + '|' + String(phone||'').replace(/[^0-9]/g,'');
  var h = 2166136261;
  for(var i=0;i<raw.length;i++){ h ^= raw.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return ('0000000' + h.toString(16)).slice(-8);
}
function famClean(v, n){ return String(v==null?'':v).replace(/[<>]/g,'').trim().slice(0, n||80); }
function famCollect(){
  function v(id){ var e = document.getElementById(id); return e ? String(e.value||'').trim() : ''; }
  var children = [], phones = [];
  children = famKidsCollect('#famChildren');
  document.querySelectorAll('#famPhones .fam-ph').forEach(function(row){
    var p = String(row.querySelector('.fph-v').value||'').replace(/[^0-9+]/g,'');
    if(p.length >= 7) phones.push(p.slice(0,15));
  });
  return { head:famClean(v('famHead'),80), mother:famClean(v('famMother'),60), members:famClean(v('famMembers'),3),
    fatherJob:famClean(v('famFatherJob'),60), motherJob:famClean(v('famMotherJob'),60),
    catholic:(v('famCatholic') === 'yes' || v('famCatholic') === 'no') ? v('famCatholic') : '',
    specialNeeds:famClean(v('famSpecial'),160),
    serves:famServesParse(v('famServes')),
    children:children.slice(0,15), phones:phones.slice(0,4), address:famClean(v('famAddress'),120), notes:famClean(v('famNotes'),240) };
}
function famSubmit(b64){
  window.__boxB64 = b64;
  var o = famNode(b64);
  if(!o){ famMsg('اللينك مش مظبوط. اطلب لينك جديد من أبوك الكاهن.', true); return; }
  var d = famCollect();
  if(!d.head){ famMsg('اكتب اسم رب الأسرة الأول.', true); return; }
  if(!d.phones.length){ famMsg('اكتب رقم تليفون واحد على الأقل.', true); return; }
  if(o.cap && window.KarmBox && (o.mb || KarmBox.has())){ boxSubmit(o, d); return; }
  var pay = { v:1, id:o.v, at:Date.now(), d:d, k:famFp(o.v, d.head, d.phones[0]) };
  var code = 'KAMF-' + enc64(JSON.stringify(pay));
  var el = document.getElementById('famResult');
  if(el){
    el.style.display = 'block';
    el.innerHTML = '<div style="font-weight:700;margin-bottom:4px">الكود جاهز</div>' +
      '<div class="muted">ابعته لأبوك الكاهن على واتساب، وهو يدوس «استيراد أسرة» ويلزقه.</div>' +
      '<textarea id="famCode" readonly rows="5" dir="ltr" style="margin-top:8px;font-size:12px;width:100%">' + esc(code) + '</textarea>' +
      '<div class="row" style="margin-top:8px">' +
      '<button class="btn primary sm" type="button" data-act="fam-copy">انسخ الكود</button>' +
      '<a class="btn sm" href="' + esc(fillWaHref(code)) + '" target="_blank" rel="noopener">ابعته على واتساب</a>' +
      '</div>';
  }
  famMsg('اتعمل الكود. ابعته لأبوك الكاهن عشان يضيفه. لو فيه أسرة تانية، دوس «استمارة أسرة تانية».', false);
  famShowAgain();
}
function famMsg(txt, bad){
  var el = document.getElementById('famMsg');
  if(!el) return;
  el.style.display = 'block';
  el.className = 'loc-msg ' + (bad ? 'bad' : 'ok');
  el.textContent = txt;
}
function famParse(code){
  var raw = String(code||'').trim().replace(/\s+/g,'');
  if(raw.indexOf('KARM-') === 0) return { err:'ده كود استمارة كنيسة، مش أسرة. استخدم «وارد من الكهنة» من «المزيد».' };
  if(raw.indexOf('KAMF-') !== 0) return { err:'الكود لازم يبدأ بـKAMF- (كود استمارة أسرة).' };
  var o = null;
  try{ o = JSON.parse(dec64(raw.slice(5))); }catch(e){ return { err:'الكود مش مكتمل أو فيه حرف ناقص.' }; }
  if(!o || o.v !== 1 || !o.id || !o.d || typeof o.d !== 'object') return { err:'الكود مش مفهوم.' };
  var n = byId(o.id);
  if(!n) return { err:'القرية اللي في الكود مش موجودة عندك. راجع إن الكود من نفس النسخة.' };
  var d = { head:famClean(o.d.head,80), mother:famClean(o.d.mother,60), members:famClean(o.d.members,3),
    children:famKidsList(o.d.children).slice(0,15),
    phones:(Array.isArray(o.d.phones)?o.d.phones:[]).slice(0,4).map(function(p){ return String(p).replace(/[^0-9+]/g,'').slice(0,15); }).filter(function(p){ return p.length>=7; }),
    address:famClean(o.d.address,120), notes:famClean(o.d.notes,240) };
  if(!d.head) return { err:'الكود مش فيه اسم رب الأسرة.' };
  if(!d.phones.length) return { err:'الكود مش فيه رقم تليفون صحيح.' };
  var fp = famFp(o.id, d.head, d.phones[0]);
  return { node:n, d:d, fp:fp, dup:(S.families||[]).some(function(f){ return f.fp === fp; }) };
}
function famPreview(){
  var out = document.getElementById('famPrev');
  if(!out) return;
  var p = famParse((document.getElementById('famCodeIn')||{}).value || '');
  if(p.err){ out.innerHTML = '<div class="loc-msg bad">'+esc(p.err)+'</div>'; return; }
  var d = p.d;
  out.innerHTML = '<div class="card"><div class="kv"><span class="k">القرية</span><span class="v">'+esc(p.node.name)+'</span></div>' +
    '<div class="kv"><span class="k">رب الأسرة</span><span class="v">'+esc(d.head)+'</span></div>' +
    (d.mother?'<div class="kv"><span class="k">الأم</span><span class="v">'+esc(d.mother)+'</span></div>':'') +
    (d.members?'<div class="kv"><span class="k">عدد الأفراد</span><span class="v">'+esc(d.members)+'</span></div>':'') +
    (d.children.length?'<div class="kv"><span class="k">الأطفال</span><span class="v">'+esc(d.children.map(function(c){ return c.n + (c.a?' ('+c.a+')':''); }).join('، '))+'</span></div>':'') +
    '<div class="kv"><span class="k">التليفونات</span><span class="v" dir="ltr">'+esc(d.phones.join(' — '))+'</span></div>' +
    (d.address?'<div class="kv"><span class="k">العنوان</span><span class="v">'+esc(d.address)+'</span></div>':'') +
    (d.notes?'<div class="kv"><span class="k">ملاحظات</span><span class="v">'+esc(d.notes)+'</span></div>':'') +
    (p.dup ? '<div class="loc-msg bad">الأسرة دي مضافة قبل كده (نفس الاسم والرقم). مش هتتكرر.</div>'
           : '<button class="btn primary block" style="margin-top:10px" data-act="fam-import">أضف الأسرة تحت '+esc(p.node.name)+'</button>') +
    '</div>';
}
function famImport(){
  var p = famParse((document.getElementById('famCodeIn')||{}).value || '');
  if(p.err){ alert(p.err); return; }
  if(p.dup){ alert('الأسرة دي مضافة قبل كده.'); return; }
  pushUndo('إضافة أسرة ' + p.d.head);
  S.families = S.families || [];
  S.families.push({ id:uid(), nodeId:p.node.id, head:p.d.head, mother:p.d.mother, members:p.d.members,
    children:p.d.children, phones:p.d.phones, address:p.d.address, notes:p.d.notes,
    at:Date.now(), up:Date.now(), fp:p.fp });
  logAdd(p.node.id, 'أسرة', 'أضاف أسرة ' + p.d.head + ' تحت ' + p.node.name);
  if(!saveWorkspace()){ S.families.pop(); return; }
  var t = document.getElementById('famCodeIn'); if(t) t.value = '';
  render();
  alert('اتضافت أسرة «' + p.d.head + '» تحت ' + p.node.name + '.');
}
function famCreateLink(id){
  var n = byId(id); if(!n) return;
  var pay = { tp:'fam', v:n.id, name:n.name, ex: Date.now() + FAM_DAYS*86400000 };
  var base = location.origin + location.pathname.replace(/[^/]*$/,'') + 'app.html';
  var link = base + '#/fam/' + enc64(JSON.stringify(pay));
  showLinkSheet('fam', link, 'لـ«' + n.name + '» — صالح ' + FAM_DAYS + ' يوم');
}
/* ---------- الأطفال: اسم + سن + صف دراسي + تليفون (كل طفل في سطر) ---------- */
function famKidNorm(c){
  if(c == null) return null;
  if(typeof c === 'string' || typeof c === 'number'){ var t = famClean(c, 60); return t ? { n:t, a:'', g:'', p:'' } : null; }
  var o = { n:famClean(c.n, 60), a:famClean(c.a, 3), g:famClean(c.g, 40),
            p:String(c.p == null ? '' : c.p).replace(/[^0-9+]/g,'').slice(0,15) };
  return (o.n || o.a || o.g || o.p) ? o : null;
}
function famKidsList(children){
  return (Array.isArray(children) ? children : []).map(famKidNorm).filter(Boolean);
}
function famKidParts(c){
  var out = [];
  if(c.a) out.push('السن ' + c.a);
  if(c.g) out.push(c.g);
  if(c.p) out.push(c.p);
  return out;
}
function famKidsText(f){
  return famKidsList((f||{}).children).map(function(c){
    var p = famKidParts(c);
    return c.n ? (c.n + (p.length ? ' (' + p.join(' · ') + ')' : '')) : p.join(' · ');
  }).filter(Boolean).join('، ');
}
function famKidsHtml(f){
  return famKidsList((f||{}).children).map(function(c){
    var p = famKidParts(c);
    return esc(c.n || '—') + (p.length ? ' — ' + esc(p.join(' · ')) : '');
  }).join('<br>');
}
function famChildRow(c){
  c = famKidNorm(c) || { n:'', a:'', g:'', p:'' };
  return '<div class="frow fam-ch" style="display:block;border:1px solid rgba(0,0,0,.08);border-radius:10px;padding:8px;margin-bottom:8px">' +
    '<div style="display:flex;gap:6px;align-items:center">' +
      '<input class="fch-n" type="text" placeholder="اسم الطفل" value="'+esc(c.n)+'" style="flex:1">' +
      '<button class="xclose mini danger" type="button" data-act="fam-del-row">✕</button></div>' +
    '<div style="display:flex;gap:6px;margin-top:6px">' +
      '<input class="fch-a" type="number" inputmode="numeric" dir="ltr" min="0" placeholder="السن" value="'+esc(c.a)+'" style="flex:1">' +
      '<select class="fch-g" style="flex:2" aria-label="الصف الدراسي">'+gradeOptionsHtml(c.g)+'</select>' +
      '<input class="fch-p" type="tel" dir="ltr" placeholder="تليفون الطفل" value="'+esc(c.p)+'" style="flex:2">' +
    '</div></div>';
}
function famKidsCollect(sel){
  var out = [];
  document.querySelectorAll(sel + ' .fam-ch').forEach(function(row){
    function g(cl){ var e = row.querySelector('.' + cl); return e ? String(e.value||'').trim() : ''; }
    var k = famKidNorm({ n:g('fch-n'), a:g('fch-a'), g:g('fch-g'), p:g('fch-p') });
    if(k) out.push(k);
  });
  return out.slice(0,15);
}

function famMatch(f, q){
  q = String(q||'').trim().toLowerCase();
  if(!q) return true;
  var digits = q.replace(/[^0-9]/g,'');
  if(digits && (f.phones||[]).join(' ').replace(/[^0-9]/g,'').indexOf(digits) >= 0) return true;
  return [f.head,f.mother,f.address,f.notes].join(' ').toLowerCase().indexOf(q) >= 0;
}
function famExportCsv(nodeId){
  var n = byId(nodeId);
  var rows = [['رب الأسرة','وظيفة الأب','الأم','وظيفة الأم','عدد الأفراد','أصل كاثوليكي','بيخدم في الكنيسة','الأطفال','التليفونات','العنوان','ملاحظات']];
  (S.families||[]).filter(function(f){ return f.nodeId === nodeId; }).forEach(function(f){
    rows.push([f.head||'', f.fatherJob||'', f.mother||'', f.motherJob||'', f.members||'', famCathLabel(f.catholic), famServesText(f.serves), famKidsText(f), (f.phones||[]).join(' — '), f.address||'', f.notes||'']);
  });
  download('الرعية-' + ((n && n.name) || 'الرعية') + '-' + stamp() + '.csv', csvText(rows), 'text/csv;charset=utf-8');
}



/* ---------- إعداد ربط استمارات الرعية من لينك واحد ---------- */
/* اللينك: app.html#/setup/<base64url({"u":scriptUrl,"s":sheetId})>
   المفتاح السري بيتولّد على الجهاز — مش في اللينك ولا في الكود ولا في الريبو. */
function setupB64url(buf){
  var b = '';
  new Uint8Array(buf).forEach(function(x){ b += String.fromCharCode(x); });
  return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function setupKey(){
  var b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return setupB64url(b);
}
function setupParse(tok){
  var o;
  try{ o = JSON.parse(dec64(String(tok||''))); }catch(e){ return { err:'اللينك مش مكتمل — ممكن اتقصّ عند النسخ. اطلب لينك جديد.' }; }
  if(!o || typeof o !== 'object') return { err:'اللينك مش مفهوم.' };
  var u = String(o.u || o.url || '').trim();
  var s = String(o.s || o.sheet || '').trim();
  var idm = s.match(/[-\w]{25,}/);
  if(!idm) return { err:'اللينك مش فيه رقم شيت صحيح.' };
  try{ u = window.KarmBox.endpoint(u); }
  catch(e){ return { err:'لينك السكربت مش صحيح — لازم يبدأ بـ script.google.com ويكون آخره /exec.' }; }
  var pp = null;
  if(o.p && typeof o.p === 'object' && o.p.id){
    pp = { id:String(o.p.id), name:String(o.p.name||''), type:(o.p.type==='center'?'center':'village'),
           parentId:String(o.p.parentId||''), church:String(o.p.church||'') };
  }
  return { u:u, s:idm[0], p:pp };
}
function setupMsg(cls, txt){
  var el = document.getElementById('setupMsg');
  if(el){ el.className = 'loc-msg ' + cls; el.textContent = txt; }
}
function setupStep(txt){
  var el = document.getElementById('setupSteps');
  if(el) el.innerHTML += '<div>• ' + esc(txt) + '</div>';
}
function setupDone(){
  var d = document.getElementById('setupDone');
  if(d) d.style.display = 'block';
}
function setupTokenFromInput(v){
  var t = String(v||'').trim();
  if(!t) return '';
  var i = t.indexOf('#/setup/');
  if(i >= 0) t = t.slice(i + 8);
  t = t.split(/[\s?#]/)[0];
  return t.replace(/[^A-Za-z0-9_-]/g,'');
}
/* الرعية اللي جوه لينك الربط: بتتضاف في شجرة التطبيق لو مش موجودة، والتطبيق بيفتح عليها */
function setupApplyParish(pp){
  if(!pp || !pp.id) return '';
  S.nodes = S.nodes || [];
  var n = null;
  for(var i=0;i<S.nodes.length;i++){ if(S.nodes[i] && S.nodes[i].id === pp.id){ n = S.nodes[i]; break; } }
  if(!n){
    n = { id:pp.id, type:pp.type||'village', name:pp.name||'الرعية', parentId:pp.parentId||'',
          church:pp.church||'', priest:'' };
    S.nodes.push(n);
  } else {
    if(pp.name && !n.name) n.name = pp.name;
    if(pp.church && !n.church) n.church = pp.church;
  }
  try{ saveData(); }catch(e){}
  return n.id;
}
/* المسار المشترك: شاشة اللينك (setupRun) وخانة «لينك الربط» في «المزيد» (setupLinkStart) */
function setupFlow(tok, ui){
  var p = setupParse(tok);
  if(p.err){ ui.msg('bad', p.err); return; }
  var cur = null;
  try{ cur = (window.KarmBox && KarmBox.conf()) || null; }catch(e){ cur = null; }
  if(cur && cur.url === p.u && cur.sheet === p.s){
    ui.msg('ok', 'الاستمارات مربوطة بالفعل على الجهاز ده. بنتأكد من الاتصال…');
    KarmBox.check().then(function(){
      ui.msg('ok', 'الربط شغال ✓ — الاستمارات بتوصل على الجهاز ده.');
      var pid = setupApplyParish(p.p);
      ui.done();
      if(pid) setTimeout(function(){ location.hash = '#/people/' + pid; }, 900);
    }).catch(function(e){
      var w = String((e && e.message) || '');
      if(w === 'auth'){
        ui.msg('bad', 'المفتاح اللي على الجهاز مش مقبول من الخدمة — يمكن اتغيّر من مكان تاني. اضغط «اربط من جديد» وافتح اللينك اللي وصلك.');
        var host = document.getElementById('setupMsg');
        if(host && host.parentNode && !document.getElementById('setupRelinkBtn')){
          var b = document.createElement('button');
          b.id = 'setupRelinkBtn'; b.className = 'btn primary block'; b.type = 'button';
          b.textContent = 'اربط من جديد';
          b.addEventListener('click', setupRelink);
          host.parentNode.insertBefore(b, host.nextSibling);
        }
      } else {
        ui.msg('bad', 'الربط محفوظ على الجهاز، لكن الاتصال ما تمش (' + (w || 'حاول تاني') + ').');
      }
      ui.done();
    });
    return;
  }
  if(cur && (cur.url !== p.u || cur.sheet !== p.s)){
    ui.msg('bad', 'الجهاز ده مربوط بخدمة تانية بالفعل. مش هنغيّرها من اللينك ده.');
    return;
  }
  if(!KarmBox.canSave()){ ui.msg('bad', 'المتصفح ما قدرش يحفظ الربط. افتح التطبيق في متصفح عادي يسمح بحفظ البيانات.'); return; }
  ui.step('بنولّد مفتاح سري على الجهاز…');
  var key;
  try{ key = setupKey(); }catch(e){ ui.msg('bad', 'المتصفح ده مش بيدعم توليد مفتاح آمن. جرّب تفتح اللينك من كروم.'); return; }
  ui.step('بنسجّل المفتاح على خدمة الاستمارات…');
  ui.msg('ok', 'بنجهز الربط…');
  KarmBox.register(p.u, p.s, key).then(function(){
    if(!KarmBox.set({ url:p.u, sheet:p.s, key:key })) throw new Error('storage');
    ui.step('بنحفظ الإعداد على الجهاز…');
    ui.step('بنتأكد من الاتصال…');
    return KarmBox.check();
  }).then(function(){
    ui.msg('ok', 'تم الربط ✓ — استمارات الرعية بقت واصلة على الجهاز ده.');
    var pid = setupApplyParish(p.p);
    ui.done();
    if(pid) setTimeout(function(){ location.hash = '#/people/' + pid; }, 1200);
  }).catch(function(e){
    var why = String((e && e.message) || '');
    if(why === 'already-registered' || why === 'already_registered'){
      ui.msg('bad', 'اللينك ده اتفتح على جهاز قبل كده — كل رعية بتقبل جهاز واحد بس. لو ده جهازك انت، خلّي المسؤول يصفّر المفتاح واضغط «جرّب تاني».');
      var host2 = document.getElementById('setupMsg');
      if(host2 && host2.parentNode && !document.getElementById('setupRetryBtn')){
        var b2 = document.createElement('button');
        b2.id = 'setupRetryBtn'; b2.className = 'btn primary block'; b2.type = 'button';
        b2.textContent = 'جرّب تاني';
        b2.addEventListener('click', function(){
          try{ b2.remove(); }catch(e){}
          var m = document.getElementById('setupMsg');
          if(m) m.setAttribute('data-run','');
          setTimeout(function(){ try{ setupRun(window.__setupTok); }catch(e){} }, 150);
        });
        host2.parentNode.insertBefore(b2, host2.nextSibling);
      }
    } else if(why === 'storage'){
      ui.msg('bad', 'تم التسجيل على الخدمة، لكن المتصفح ما حفظش الربط. الإعداد مش مكتمل.');
    } else if(why === 'endpoint' || why === 'no-config'){
      ui.msg('bad', 'لينك السكربت مش صحيح.');
    } else if(why.indexOf('http-') === 0){
      ui.msg('bad', 'خدمة الاستمارات ردّت بخطأ (' + why + '). جرّب تاني بعد شوية.');
    } else if(!why || /fetch|network|abort/i.test(why)){
      ui.msg('bad', 'مفيش اتصال بخدمة الاستمارات. اتأكد من النت وجرّب اللينك تاني.');
    } else {
      ui.msg('bad', 'الربط ما تمش: ' + (why || 'مفيش اتصال') + '. اتأكد من النت وجرّب اللينك تاني.');
    }
    if(KarmBox.has()) ui.done();
  });
}
function setupRelink(){
  var tok = window.__setupTok || '';
  if(!tok){ alert('افتح لينك الربط تاني من الرسالة اللي وصلك.'); return; }
  try{ KarmBox.unlink(); }catch(e){}
  var msgEl = document.getElementById('setupMsg');
  if(msgEl) msgEl.setAttribute('data-run','');
  setTimeout(function(){ try{ setupRun(tok); }catch(e){} }, 200);
}
function setupRun(tok){
  window.__setupTok = tok || window.__setupTok || '';
  var msgEl = document.getElementById('setupMsg');
  if(!msgEl) return;
  /* الراوت ممكن يتنفذ أكتر من مرة عند التحميل — منسجّلش المفتاح مرتين.
     العلامة على عنصر الشاشة نفسه، فأول ما الشاشة تتبني من جديد المسار بيشتغل تاني. */
  if(msgEl.getAttribute('data-run') === tok) return;
  msgEl.setAttribute('data-run', tok);
  setupFlow(tok, { msg:setupMsg, step:setupStep, done:setupDone });
}
/* من «المزيد» ← «ربط استمارات الرعية»: نفس المسار بالظبط، من غير أي راوت */
function setupLinkStart(){
  var inp = document.getElementById('boxLink');
  var msgEl = document.getElementById('boxLinkMsg');
  function msg(cls, txt){
    if(!msgEl) return;
    msgEl.style.display = 'block';
    msgEl.className = 'loc-msg ' + cls;
    msgEl.textContent = txt;
  }
  var tok = setupTokenFromInput(inp ? inp.value : '');
  if(!tok){ msg('bad', 'الصق لينك الربط الأول.'); return; }
  if(msgEl && msgEl.getAttribute('data-run') === tok) return;
  if(msgEl) msgEl.setAttribute('data-run', tok);
  setupFlow(tok, {
    msg: msg,
    step: function(t){ msg('ok', t); },
    done: function(){
      try{ if(inp) inp.value = ''; }catch(e){}
      setTimeout(function(){
        try{ render(); }catch(e){}
        setTimeout(function(){          /* بعد ما الشاشة تتبني من جديد نرجّع رسالة النجاح ظاهرة */
          var m2 = document.getElementById('boxLinkMsg');
          if(m2){ m2.style.display = 'block'; m2.className = 'loc-msg ok';
                  m2.textContent = 'الربط محفوظ على الجهاز ده.'; }
        }, 80);
      }, 1500);
    }
  });
}
function vSetup(){
  return '<div class="card" id="setupCard">' +
    '<div class="sec-head"><h2>ربط استمارات الرعية</h2></div>' +
    '<div class="muted" style="margin-bottom:8px">إعداد من لينك واحد — مفيش أرقام ولا مفاتيح تتكتب.</div>' +
    '<div id="setupMsg" class="loc-msg">بنجهز الربط…</div>' +
    '<div id="setupSteps" class="muted" style="margin-top:10px;line-height:1.9"></div>' +
    '<div id="setupDone" style="display:none;margin-top:12px"><a class="btn primary block" href="#/">افتح التطبيق</a></div>' +
    '<div class="muted" style="margin-top:14px;font-size:12px">الإعداد بيتحفظ على الجهاز ده بس.</div>' +
    '</div>';
}

/* ---------- تعبئة «عدد المخدومين» تلقائيًا من أطفال أسر الرعية ---------- */
function svcArNum(s){ return String(s==null?'':s).replace(/[٠-٩]/g,function(d){ return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }).replace(/[۰-۹]/g,function(d){ return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); }); }
function svcNorm(s){
  var t = svcArNum(s).toLowerCase();
  t = t.replace(/[\u064B-\u0652\u0640]/g,'');
  t = t.replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ئ/g,'ي').replace(/ؤ/g,'و');
  t = t.replace(/[.\-_\/\\]+/g,' ').replace(/\s+/g,' ').trim();
  return t;
}
function svcStageFromGrade(g){
  var t = svcNorm(g);
  if(!t) return '';
  /* كلية/خريج: كبار — مش بيتحسبوا في مدارس الأحد ولا إعدادي ولا ثانوي */
  if(/كليه|خريج|جامعه|جامعي|معاهد|معهد/.test(t)) return 'adult';
  if(/^kg/.test(t) || /(^|\s)(kg|كي\s*جي|كيجي|حضانه|تمهيدي|تمهيدى|بيبي)(\s|$|[0-9])/.test(t)) return 'kg';
  if(/ابتدائ|ابتداي|primary|بريمر/.test(t)) return 'prim';
  if(/اعداد|prep/.test(t)) return 'prep';
  if(/ثانو|second/.test(t)) return 'sec';
  return '';
}
function svcStageFromAge(age){
  var a = Number(svcArNum(age));
  if(!a || a < 3) return '';
  if(a <= 5) return 'kg';
  if(a <= 11) return 'prim';
  if(a <= 14) return 'prep';
  if(a <= 17) return 'sec';
  return 'big';
}
function svcStageOfChild(c){
  var k = famKidNorm(c);
  if(!k) return '';
  var st = svcStageFromGrade(k.g);
  if(st) return st;                 /* adult كمان مرحلة مقروءة — مش بنرجع للسن */
  return svcStageFromAge(k.a);
}
function svcBucketOfStage(st){
  if(st === 'kg' || st === 'prim') return 'sunday';
  if(st === 'prep') return 'prep';
  if(st === 'sec') return 'sec';
  return '';
}
function svcBucketForName(name){
  var t = svcNorm(name);
  if(!t) return '';
  if(/مدارس\s*الاحد|مدرسه\s*الاحد|مدارس/.test(t)) return 'sunday';
  if(/اعداد/.test(t)) return 'prep';
  if(/ثانو/.test(t)) return 'sec';
  return '';
}
/* أطفال أسر الرعية المسجّلة تحت الوحدة وكل اللي تحتها */
function svcAutoInfo(nodeId){
  var ids = peopleScopeIds(nodeId);
  var out = { families:0, kids:0, sunday:0, prep:0, sec:0, unplaced:0 };
  (S.families||[]).forEach(function(f){
    if(!f || ids.indexOf(f.nodeId) < 0) return;
    out.families++;
    famKidsList(f.children).forEach(function(k){
      out.kids++;
      var b = svcBucketOfStage(svcStageOfChild(k));
      if(b) out[b]++; else out.unplaced++;
    });
  });
  return out;
}
/* بيكتب القيمة التلقائية في صفوف الخدمات اللي مصدرها الاستمارات، وما بيلمسش أرقامه اليدوية */
function svcAutoSync(){
  var changed = false;
  (S.nodes||[]).forEach(function(n){
    if(!n || !Array.isArray(n.svcList)) return;
    var info = null;
    n.svcList.forEach(function(x){
      if(!x) return;
      var b = svcBucketForName(x.name);
      if(!b) return;
      if(x.servedSrc !== 'auto' && x.servedSrc !== 'manual'){
        x.servedSrc = Number(x.served) > 0 ? 'manual' : 'auto';
        changed = true;
      }
      if(x.servedSrc === 'manual') return;
      if(!info) info = svcAutoInfo(n.id);
      var v = Number(info[b]) || 0;
      if(Number(x.served) !== v){ x.served = v; changed = true; }
    });
  });
  if(changed){ try{ saveData(); }catch(e){} }
  return changed;
}

/* ---------- سحب تلقائي: الاستمارة توصل لوحدها من غير ما يدوس حاجة ---------- */
var BOX_AUTO_AT = 0;
function boxAutoPull(){
  try{
    if(!window.KarmBox || !KarmBox.has()) return;
    if(navigator.onLine === false) return;
    if(Date.now() - BOX_AUTO_AT < 60000) return;   /* مرة كل دقيقة بالكتير */
    BOX_AUTO_AT = Date.now();
    boxPull(false);
  }catch(e){}
}
if(typeof window !== 'undefined'){
  window.addEventListener('load', function(){ setTimeout(boxAutoPull, 1500); });
  document.addEventListener('visibilitychange', function(){ if(!document.hidden) boxAutoPull(); });
}

/* ---------- حقول الأسرة (مشتركة بين الوارد والأسرة المسجّلة) ---------- */
function famPhoneRow(p){
  return '<div class="frow fam-ph" style="display:flex;gap:6px;align-items:center;margin-bottom:6px">' +
    '<input class="fph-v" type="tel" dir="ltr" placeholder="01xxxxxxxxx" value="'+esc(p||'')+'" style="flex:1">' +
    '<button class="xclose mini danger" type="button" data-act="fam-del-row">✕</button></div>';
}
function famPhonesCollect(sel){
  var out = [];
  document.querySelectorAll(sel + ' .fam-ph').forEach(function(row){
    var e = row.querySelector('.fph-v');
    var p = e ? String(e.value||'').replace(/[^0-9+]/g,'') : '';
    if(p.length >= 7) out.push(p.slice(0,15));
  });
  return out.slice(0,6);
}
/* وظايف مقترحة من أسر الرعية نفسها — اقتراح بس، والكتابة الحرة شغالة */
function famJobList(kind){
  var seen = {}, out = [];
  function add(v){ v = String(v||'').trim(); if(!v || v.length > 60) return; if(seen[v]) return; seen[v] = 1; out.push(v); }
  (S.families||[]).forEach(function(f){ if(f) add(kind === 'father' ? f.fatherJob : f.motherJob); });
  (S.boxItems||[]).forEach(function(x){ var d = (x && x.data) || {}; add(kind === 'father' ? d.fatherJob : d.motherJob); });
  return out.sort(function(a,b){ return a.localeCompare(b,'ar'); }).slice(0, 60);
}
function famJobDatalists(){
  return '<datalist id="famJobF">'+famJobList('father').map(function(v){ return '<option value="'+esc(v)+'"></option>'; }).join('')+'</datalist>' +
         '<datalist id="famJobM">'+famJobList('mother').map(function(v){ return '<option value="'+esc(v)+'"></option>'; }).join('')+'</datalist>';
}
/* ---------- تفاصيل إضافية للأسرة: أصل كاثوليكي / احتياجات خاصة / خدمة في الكنيسة ---------- */
var FAM_SERVE_OPTS = ['مدارس الأحد','شمامسة','كورال','اجتماع شباب'];
function famCathLabel(v){ return v === 'yes' ? 'أيوه' : (v === 'no' ? 'لا' : 'مش محدد'); }
function famCathButtons(cur){
  return '<div class="row" style="gap:8px">' +
    '<button class="btn sm'+(cur==='yes'?' primary':'')+'" type="button" data-act="fam-cath" data-v="yes">أيوه</button>' +
    '<button class="btn sm'+(cur==='no'?' primary':'')+'" type="button" data-act="fam-cath" data-v="no">لا</button>' +
    '<input id="foCath" type="hidden" value="'+esc(cur||'')+'"></div>';
}
function famServeRow(x){
  x = x || {};
  return '<div class="frow fam-srv" style="display:block;border:1px solid rgba(0,0,0,.08);border-radius:10px;padding:8px;margin-bottom:8px">' +
    '<div style="display:flex;gap:6px;align-items:center">' +
      '<input class="fsv-n" type="text" placeholder="الاسم" value="'+esc(x.n||'')+'" style="flex:1">' +
      '<button class="xclose mini danger" type="button" data-act="fam-del-row">✕</button></div>' +
    '<input class="fsv-w" type="text" list="famServeOpts" placeholder="بيخدم في إيه؟ (مدارس الأحد، شمامسة، كورال…)" value="'+esc(x.w||'')+'" style="margin-top:6px;width:100%">' +
    '</div>';
}
function famServesCollect(sel){
  var out = [];
  document.querySelectorAll(sel + ' .fam-srv').forEach(function(row){
    var n = row.querySelector('.fsv-n'), w = row.querySelector('.fsv-w');
    var nm = famClean(n ? n.value : '', 60), wh = famClean(w ? w.value : '', 60);
    if(nm || wh) out.push({ n:nm, w:wh });
  });
  return out.slice(0, 12);
}
function famServesParse(text){
  return String(text||'').split(/\n+/).map(function(line){
    var t = famClean(line, 120); if(!t) return null;
    var parts = t.split(/\s*[—–-]\s*|\s*:\s*/);
    return { n: famClean(parts[0]||t, 60), w: famClean(parts.slice(1).join(' - '), 60) };
  }).filter(Boolean).slice(0, 12);
}
function famServesText(list){ return (Array.isArray(list)?list:[]).map(function(x){ return (x.n||'') + (x.w ? ' — ' + x.w : ''); }).join(' | '); }
function famSectionsHtml(d){
  d = d || {};
  var dd = famDeadOf(d);
  var deadKids = famKidsList(d.children).filter(function(k){ return dd.kids.some(function(x){ return svcNorm(x.n) === svcNorm(k.n); }); });
  var deadBanner = '';
  if(dd.head || dd.mother || deadKids.length){
    var parts = [];
    if(dd.head) parts.push('رب الأسرة' + (dd.head !== '1' ? ' — ' + dd.head : ''));
    if(dd.mother) parts.push('الأم' + (dd.mother !== '1' ? ' — ' + dd.mother : ''));
    deadKids.forEach(function(k){
      var e = dd.kids.filter(function(x){ return svcNorm(x.n) === svcNorm(k.n); })[0];
      parts.push(k.n + (e && e.d !== '1' ? ' — ' + e.d : ''));
    });
    deadBanner = '<div class="banner warn" style="margin:6px 0">متوفي: ' + esc(parts.join(' · ')) +
      '<div class="muted" style="font-size:12px;margin-top:4px">المتوفي مش بيتحسب في أعداد الأسرة الحية. الأسرة نفسها زي ما هي.</div></div>';
  }
  var kids = famKidsList(d.children).map(famChildRow).join('');
  var phones = (Array.isArray(d.phones)?d.phones:[]).map(famPhoneRow).join('');
  return '<div class="fsec">بيانات الأسرة</div>' + deadBanner +
    famJobDatalists() +
    '<label class="f"><span>رب الأسرة'+(dd.head?' — متوفي':'')+'</span><input id="foHead" type="text" value="'+esc(d.head||'')+'"></label>' +
    '<label class="f"><span>وظيفة الأب</span><input id="foFatherJob" type="text" list="famJobF" placeholder="اختياري" value="'+esc(d.fatherJob||'')+'"></label>' +
    '<label class="f"><span>الأم'+(dd.mother?' — متوفية':'')+'</span><input id="foMother" type="text" value="'+esc(d.mother||'')+'"></label>' +
    '<label class="f"><span>وظيفة الأم</span><input id="foMotherJob" type="text" list="famJobM" placeholder="اختياري" value="'+esc(d.motherJob||'')+'"></label>' +
    '<label class="f"><span>عدد أفراد البيت</span><input id="foMembers" type="number" inputmode="numeric" dir="ltr" min="0" value="'+esc(d.members||'')+'"></label>' +
    '<div class="fsec">الأطفال</div><div id="foKids">'+kids+'</div>' +
    '<button class="btn sm" type="button" data-act="fam-kid-add">＋ ضيف طفل</button>' +
    '<div class="fsec">التليفونات</div><div id="foPhones">'+(phones || famPhoneRow(''))+'</div>' +
    '<button class="btn sm" type="button" data-act="fam-ph-add">＋ ضيف رقم</button>' +
    '<div class="fsec">العنوان والملاحظات</div>' +
    '<label class="f"><span>العنوان</span><input id="foAddress" type="text" value="'+esc(d.address||'')+'"></label>' +
    '<label class="f"><span>ملاحظات</span><textarea id="foNotes" rows="2">'+esc(d.notes||'')+'</textarea></label>' +
    '<div class="fsec">الأسرة من أصل كاثوليكي؟</div>' +
    famCathButtons(d.catholic) +
    '<div class="muted" style="font-size:12px;margin-top:4px">لو ما اتحددتش بتتسجل «مش محدد».</div>' +
    '<div class="fsec">مين في الأسرة بيخدم في الكنيسة</div>' +
    '<datalist id="famServeOpts">'+FAM_SERVE_OPTS.map(function(v){ return '<option value="'+esc(v)+'"></option>'; }).join('')+'</datalist>' +
    '<div id="foServes">'+(Array.isArray(d.serves)&&d.serves.length ? d.serves.map(famServeRow).join('') : famServeRow({}))+'</div>' +
    '<button class="btn sm" type="button" data-act="fam-serve-add">＋ ضيف واحد بيخدم</button>' +
    '<div class="fsec">احتياجات خاصة أو مرض مزمن</div>' +
    '<label class="f"><span>التفاصيل (اختياري)</span><input id="foSpecial" type="text" value="'+esc(d.specialNeeds||'')+'"></label>' +
    '<div class="muted" style="font-size:12px;margin-top:4px">ده بيظهر في ملف الأسرة عندك بس — مش في أي تقرير ولا تصدير ولا PDF.</div>';
}
function famFieldsRead(){
  function val(id){ var e = document.getElementById(id); return e ? String(e.value||'') : ''; }
  var head = famClean(val('foHead'), 80);
  if(!head) return { err:'اكتب اسم رب الأسرة.' };
  var phones = famPhonesCollect('#foPhones');
  var kids = famKidsCollect('#foKids');
  return { d: { head:head, mother:famClean(val('foMother'),60), members:famClean(val('foMembers'),3),
    fatherJob:famClean(val('foFatherJob'),60), motherJob:famClean(val('foMotherJob'),60),
    catholic:(val('foCath') === 'yes' || val('foCath') === 'no') ? val('foCath') : '',
    specialNeeds:famClean(val('foSpecial'),160),
    serves:famServesCollect('#foServes'),
    children:kids, phones:phones, address:famClean(val('foAddress'),120), notes:famClean(val('foNotes'),240) } };
}
function famInfoHtml(o){
  o = o || {};
  var n = o.villageId ? byId(o.villageId) : null;
  var path = n ? pathOf(n.id) : '—';
  var rows = '';
  rows += '<div class="kv"><span class="k">القرية</span><span class="v">'+esc(n ? n.name : '—')+'</span></div>';
  if(n && path && path !== n.name) rows += '<div class="kv"><span class="k">المسار</span><span class="v">'+esc(path)+'</span></div>';
  if(o.at) rows += '<div class="kv"><span class="k">وصلت</span><span class="v">'+arDateTime(Number(o.at))+'</span></div>';
  if(o.up && Number(o.up) > Number(o.at||0)) rows += '<div class="kv"><span class="k">آخر تعديل</span><span class="v">'+arDateTime(Number(o.up))+'</span></div>';
  var kindAr = ({family:'أسرة', fam:'أسرة'})[String(o.kind||'')] || (o.kind ? String(o.kind) : 'أسرة');
  rows += '<div class="kv"><span class="k">النوع</span><span class="v">'+esc(kindAr)+'</span></div>';
  if(o.request) rows += '<div class="kv"><span class="k">رقم الطلب</span><span class="v" dir="ltr" style="font-size:12px;word-break:break-all">'+esc(o.request)+'</span></div>';
  if(o.fp) rows += '<div class="kv"><span class="k">بصمة الأسرة</span><span class="v" dir="ltr">'+esc(o.fp)+'</span></div>';
  rows += '<div class="kv"><span class="k">في الرعية</span><span class="v">'+(o.reg ? 'مسجّلة' : 'لسه ما اتسجلتش')+'</span></div>';
  return '<div class="fsec">عن الاستمارة</div>' + rows;
}
function famLogHtml(o){
  o = o || {};
  var head = String(o.head||'').trim();
  var fp = String(o.fp||'');
  var list = (S.log||[]).filter(function(e){
    if(!e) return false;
    if(fp && e.fid && e.fid === fp) return true;
    if(fp && e.fid) return false;
    return !!(head && e.nodeId === o.villageId && String(e.detail||'').indexOf(head) >= 0);
  }).slice(0, 8);
  if(!list.length) return '<div class="fsec">سجل التعديلات</div><div class="muted" style="font-size:12.5px">مفيش تعديلات مسجلة على الأسرة دي.</div>';
  return '<div class="fsec">سجل التعديلات</div>' + list.map(function(e){
    return '<div class="logrow"><span class="lt">'+arDateTime(e.ts)+'</span><span class="lb">'+esc(e.by)+'</span><span class="ld">'+esc(e.detail)+'</span></div>';
  }).join('');
}

/* ---------- فتح استمارة أسرة وصلت من اللينك ---------- */
function famBoxItem(req){
  var r = String(req||'');
  return (S.boxItems||[]).filter(function(x){ return String(x.request||'') === r; })[0] || null;
}
function famBoxFp(it){
  var d = it.data || {};
  var hasId = !!(d.head || (d.phones||[])[0]);
  return String(it.fp||'') || (hasId ? famFp(it.village, d.head, (d.phones||[])[0]) : '');
}
function famKv(k, v){ return '<div class="kv"><span class="k">'+esc(k)+'</span><span class="v">'+esc(v)+'</span></div>'; }
function famOpenSheet(req){
  var it = famBoxItem(req);
  if(!it){ alert('الاستمارة دي مش موجودة في الوارد.'); return; }
  var d = it.data || {};
  var fp = famBoxFp(it);
  var reg = (S.families||[]).some(function(f){ return f && f.fp === fp; });
  var rid = esc(String(it.request||''));
  var html = '<div class="grab"></div><div class="sheet-head"><h3>استمارة أسرة</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    famInfoHtml({ villageId:it.village, at:it.at, kind:it.kind, request:it.request, fp:fp, reg:reg }) +
    famSectionsHtml(d) +
    famLogHtml({ head:d.head, fp:fp, villageId:it.village }) +
    '<button class="btn primary block" style="margin-top:10px" data-act="fam-save-edits" data-req="'+rid+'">حفظ التعديلات</button>' +
    (reg ? '<div class="loc-msg ok" style="margin-top:8px">الأسرة دي مسجلة عندك بالفعل.</div>'
         : '<button class="btn block" style="margin-top:8px" data-act="fam-register" data-req="'+rid+'">أضف الأسرة للرعية</button>') +
    '<button class="btn danger block" style="margin-top:8px" data-act="fam-drop" data-req="'+rid+'">حذف من الوارد</button>' +
    '</div>';
  openSheet(html);
}
function famSaveEdits(req){
  var it = famBoxItem(req);
  if(!it){ alert('الاستمارة دي مش موجودة في الوارد.'); return; }
  var r = famFieldsRead();
  if(r.err){ alert(r.err); return; }
  var fp = famBoxFp(it);
  it.data = r.d;
  if(!it.fp) it.fp = fp;
  (S.families||[]).forEach(function(f){
    if(f && f.fp === fp){
      f.head=it.data.head; f.mother=it.data.mother; f.members=it.data.members;
      f.fatherJob=it.data.fatherJob; f.motherJob=it.data.motherJob;
      f.catholic=it.data.catholic||''; f.specialNeeds=it.data.specialNeeds||''; f.serves=it.data.serves||[];
      f.children=it.data.children; f.phones=it.data.phones; f.address=it.data.address; f.notes=it.data.notes; f.up=Date.now();
    }
  });
  logAdd(it.village, 'أسرة', 'عدّل استمارة أسرة ' + (r.d.head||''), fp);
  try{ svcAutoSync(); }catch(e){}
  saveData();
  closeSheet();
  render();
  alert('اتحفظت التعديلات.');
}
/* ---------- فتح أسرة مسجّلة في الرعية ---------- */
function famRegItem(fid){
  var id = String(fid||'');
  return (S.families||[]).filter(function(f){ return String(f.id||'') === id; })[0] || null;
}
function famOpenReg(fid){
  var f = famRegItem(fid);
  if(!f){ alert('الأسرة دي مش موجودة عندك.'); return; }
  var fp = String(f.fp||'');
  var html = '<div class="grab"></div><div class="sheet-head"><h3>أسرة مسجّلة</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    famInfoHtml({ villageId:f.nodeId, at:f.at, up:f.up, kind:'أسرة', request:'', fp:fp, reg:true }) +
    famSectionsHtml(f) +
    famLogHtml({ head:f.head, fp:fp, villageId:f.nodeId }) +
    '<div class="muted" style="margin-top:8px;font-size:12.5px">دي أسرة مسجّلة في الرعية. التعديل بيتحفظ في التطبيق بس — الاستمارة الأصلية في الشيت مش بتتغير.</div>' +
    '<button class="btn primary block" style="margin-top:10px" data-act="fam-save-reg" data-fid="'+esc(String(f.id||''))+'">حفظ التعديلات</button>' +
    '</div>';
  openSheet(html);
}
function famSaveReg(fid){
  var f = famRegItem(fid);
  if(!f){ alert('الأسرة دي مش موجودة عندك.'); return; }
  var r = famFieldsRead();
  if(r.err){ alert(r.err); return; }
  f.head=r.d.head; f.mother=r.d.mother; f.members=r.d.members;
  f.fatherJob=r.d.fatherJob; f.motherJob=r.d.motherJob;
  f.catholic=r.d.catholic||''; f.specialNeeds=r.d.specialNeeds||''; f.serves=r.d.serves||[];
  f.children=r.d.children; f.phones=r.d.phones; f.address=r.d.address; f.notes=r.d.notes;
  f.up = Date.now();
  logAdd(f.nodeId, 'أسرة', 'عدّل أسرة ' + f.head, String(f.fp||''));
  try{ svcAutoSync(); }catch(e){}
  saveData();
  closeSheet();
  render();
  alert('اتحفظت التعديلات.');
}
function famRegister(req){
  var it = famBoxItem(req);
  if(!it){ alert('الاستمارة دي مش موجودة في الوارد.'); return; }
  var n = byId(it.village);
  if(!n){ alert('القرية اللي في الاستمارة مش موجودة عندك.'); return; }
  var d = it.data || {};
  var fp = famBoxFp(it);
  if((S.families||[]).some(function(f){ return f && f.fp === fp; })){ alert('الأسرة دي مسجلة عندك بالفعل.'); return; }
  pushUndo('إضافة أسرة ' + (d.head||''));
  S.families = S.families || [];
  S.families.push({ id:uid(), nodeId:it.village, head:String(d.head||''), mother:String(d.mother||''), members:String(d.members||''),
    fatherJob:String(d.fatherJob||''), motherJob:String(d.motherJob||''),
    catholic:String(d.catholic||''), specialNeeds:String(d.specialNeeds||''), serves:famServesParse('').concat(Array.isArray(d.serves)?d.serves:[]),
    children:famKidsList(d.children), phones:(Array.isArray(d.phones)?d.phones:[]).map(String), address:String(d.address||''), notes:String(d.notes||''),
    at:Number(it.at)||Date.now(), up:Date.now(), fp:fp });
  logAdd(it.village, 'أسرة', 'أضاف أسرة ' + (d.head||'') + ' من استمارة وصلت', fp);
  if(!saveWorkspace()){ S.families.pop(); return; }
  S.boxItems = (S.boxItems||[]).filter(function(x){ return String(x.request||'') !== String(req); });
  try{ svcAutoSync(); }catch(e){}
  saveData();
  closeSheet();
  render();
  alert('اتضافت أسرة «' + (d.head||'') + '» تحت ' + n.name + '.');
}
function famDrop(req){
  var it = famBoxItem(req);
  var fp = it ? famBoxFp(it) : '';
  function same(x){
    if(String(x.request||'') === String(req)) return true;
    return !!(fp && String(x.fp||'') === fp);
  }
  uiConfirm('تحذف الاستمارة دي من الوارد؟ البيانات اللي في الشيت مش هتتأثر.').then(function(ok){
    if(!ok) return;
    S.boxDropped = S.boxDropped || [];
    (S.boxItems||[]).forEach(function(x){
      if(!same(x)) return;
      var r = String(x.request||'');
      if(r && S.boxDropped.indexOf(r) < 0) S.boxDropped.push(r);
    });
    S.boxItems = (S.boxItems||[]).filter(function(x){ return !same(x); });
    saveData();
    closeSheet();
    render();
  });
}

function famScrollToList(){
  setTimeout(function(){
    try{
      var el = document.getElementById('famArrived') || document.getElementById('peopleFilterCard');
      if(el && el.scrollIntoView) el.scrollIntoView({ block:'start' });
    }catch(e){}
  }, 80);
}

/* الفلتر بيفضل تحت الشريط العلوي وهو بينزل في القائمة */
function famFilterFix(){
  try{
    var tb = document.getElementById('topbar');
    var h = tb ? Math.round(tb.getBoundingClientRect().height) : 0;
    ['famFilterCard','peopleFilterCard'].forEach(function(id){
      var bar = document.getElementById(id);
      if(bar) bar.style.top = h + 'px';
    });
  }catch(e){}
}

/* ================= استيراد أسر من Excel / CSV ================= */
/* الأعمدة: القرية، رب الأسرة، الأم، عدد أفراد البيت، الأطفال، التليفونات، العنوان، ملاحظات */
var FAMIMP = null;   /* {rows:[...], ok:n, bad:n, dup:n, fileName:''} */
function famImpNorm(s){
  return String(s==null?'':s).replace(/[\u064B-\u0652\u0640]/g,'')
    .replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().toLowerCase();
}
function famImpHead(txt){
  var t = famImpNorm(txt).replace(/[()\[\]:.،,"']/g,' ').replace(/\s+/g,' ').trim();
  var map = {
    'القرية':'node','قريه':'node','الحي':'node','الحي / القرية':'node','الرعية':'node','الرعيه':'node','المنطقة':'node',
    'رب الاسرة':'head','اسم رب الاسرة':'head','رب الاسره':'head','الاسرة':'head','اسم الاسرة':'head','الاب':'head',
    'الام':'mother','اسم الام':'mother','الوالدة':'mother','الوالده':'mother',
    'عدد افراد البيت':'members','عدد الافراد':'members','افراد البيت':'members','العدد':'members',
    'الاطفال':'children','الابناء':'children','الاولاد':'children',
    'التليفونات':'phones','التليفون':'phones','الموبايل':'phones','الهاتف':'phones','ارقام التليفون':'phones',
    'العنوان':'address','الشارع':'address',
    'ملاحظات':'notes','ملاحظة':'notes'
  };
  return map[t] || '';
}
function famImpFindNode(name){
  var want = famImpNorm(name);
  if(!want) return null;
  var cands = (S.nodes||[]).filter(function(n){ return n && n.name && n.type !== 'region'; });
  var hit = cands.filter(function(n){ return famImpNorm(n.name) === want; })[0];
  if(hit) return hit;
  hit = cands.filter(function(n){ return famImpNorm(n.name).replace(/^(حي|مربع)\s+/,'') === want.replace(/^(حي|مربع)\s+/,''); })[0];
  return hit || null;
}
function famImpSplitList(s){
  return String(s==null?'':s).split(/[،,;؛|\/]+/).map(function(x){ return String(x).trim(); }).filter(Boolean);
}
function famImpParse(txt){
  var lines = String(txt||'').replace(/^\uFEFF/,'').replace(/\r/g,'').split('\n').filter(function(l){ return l.trim(); });
  if(!lines.length) return { rows:[], ok:0, bad:0, dup:0, error:'الملف فاضي.' };
  var head = csvSplit(lines[0]);
  var idx = {}; var found = 0;
  head.forEach(function(h,i){ var k = famImpHead(h); if(k && idx[k]==null){ idx[k]=i; found++; } });
  if(!idx.head) return { rows:[], ok:0, bad:0, dup:0, error:'مفيش عمود «رب الأسرة» في أول صف. نزّل القالب واستخدم نفس الأعمدة.' };
  var rows = [], okN = 0, badN = 0, dupN = 0, seen = {};
  for(var i=1;i<lines.length;i++){
    var c = csvSplit(lines[i]);
    var get = function(k){ var j = idx[k]; return (j==null) ? '' : String(c[j]==null?'':c[j]).trim(); };
    var head2 = get('head'), mother = get('mother'), nodeName = get('node');
    if(!head2 && !mother && !nodeName) continue;   /* سطر فاضي */
    var r = { n:i+1, head:head2, mother:mother, members:get('members'), children:famImpSplitList(get('children')),
      phones:famImpSplitList(get('phones')), address:get('address'), notes:get('notes'), node:null, status:'', reason:'' };
    var node = famImpFindNode(nodeName);
    if(!nodeName){ r.status='bad'; r.reason='القرية فاضية'; }
    else if(!node){ r.status='bad'; r.reason='القرية «'+nodeName+'» مش موجودة في البرنامج'; }
    else if(!head2){ r.status='bad'; r.reason='اسم رب الأسرة فاضي'; }
    else {
      r.node = node;
      var k = node.id + '|' + famImpNorm(head2);
      if(seen[k]){ r.status='bad'; r.reason='مكرر جوه الملف نفسه'; }
      else if(((S.families||[]).some(function(f){ return f && f.nodeId === node.id && famImpNorm(f.head) === famImpNorm(head2); }))){
        r.status='dup'; r.reason='الأسرة دي موجودة بالفعل في «'+node.name+'»';
      } else { r.status='ok'; seen[k] = 1; }
    }
    if(r.status==='ok') okN++; else if(r.status==='dup') dupN++; else badN++;
    rows.push(r);
  }
  return { rows:rows, ok:okN, bad:badN, dup:dupN, error:'' };
}
function famImpHtml(){
  if(!FAMIMP) return '';
  if(FAMIMP.error) return '<div class="loc-msg bad" style="margin-top:10px">'+esc(FAMIMP.error)+'</div>';
  var h = '<div style="margin-top:10px"><b>معاينة قبل الحفظ</b>' +
    '<div class="muted" style="margin:4px 0 8px">هيتضاف <b>'+FAMIMP.ok+'</b> أسرة' +
    (FAMIMP.dup?(' — و<b>'+FAMIMP.dup+'</b> موجودة بالفعل (مش هتتلمس)'):'') +
    (FAMIMP.bad?(' — و<b>'+FAMIMP.bad+'</b> صف مرفوض'):'') + '.</div>' +
    '<div class="tscroll"><table><tr><th>#</th><th>رب الأسرة</th><th>القرية</th><th>الحالة</th></tr>' +
    FAMIMP.rows.slice(0,300).map(function(r){
      var st = r.status==='ok' ? '<span class="chip ok">مقبول</span>'
        : r.status==='dup' ? '<span class="chip wait">موجودة</span>'
        : '<span class="chip bad">مرفوض</span>';
      return '<tr><td>'+r.n+'</td><td class="name">'+esc(r.head||'—')+'</td><td>'+esc(r.node?r.node.name:(r.reason||''))+'</td><td>'+st+
        (r.status==='bad'?'<div class="muted" style="font-size:12px">'+esc(r.reason)+'</div>':'')+'</td></tr>';
    }).join('') + '</table></div>';
  if(FAMIMP.rows.length>300) h += '<div class="muted">الجدول بيعرض أول ٣٠٠ صف بس — كله هيتحفظ زي ما هو.</div>';
  if(FAMIMP.ok>0) h += '<div class="row" style="margin-top:10px"><button class="btn primary" data-act="famimp-save">أضف '+FAMIMP.ok+' أسرة</button>' +
    (FAMIMP.dup>0?'<button class="btn" data-act="famimp-save-dup">أضف المكرر كمان ('+FAMIMP.dup+')</button>':'') +
    '<button class="btn" data-act="famimp-cancel">إلغاء</button></div>';
  else h += '<div class="row" style="margin-top:10px"><button class="btn" data-act="famimp-cancel">إلغاء</button></div>';
  return h;
}
function famImpReadFile(file){
  if(!file) return;
  var nm = (file && file.name) || '';
  var done = function(txt){ FAMIMP = famImpParse(txt); FAMIMP.fileName = nm; render(); };
  if(/\.(xlsx|xlsm)$/i.test(nm)){
    var rb = new FileReader();
    rb.onload = function(){
      xlsxReadRows(rb.result).then(function(rows){ done(rowsToCsv(rows)); })
        .catch(function(){ alert('مش عارف أقرا ملف Excel ده.\nافتحه في Excel واعمله: File ← Save as ← CSV UTF-8، وارفع ملف الـCSV.'); });
    };
    rb.readAsArrayBuffer(file);
    return;
  }
  var fr = new FileReader();
  fr.onload = function(){ done(String(fr.result||'')); };
  fr.readAsText(file, 'utf-8');
}
function famImpSave(includeDup){
  if(!FAMIMP || !FAMIMP.rows) return;
  var add = FAMIMP.rows.filter(function(r){ return r.status==='ok' || (includeDup && r.status==='dup'); });
  if(!add.length){ alert('مفيش صفوف تتضاف.'); return; }
  pushUndo('استيراد أسر من ملف');
  S.families = S.families || [];
  var before = S.families.length;
  add.forEach(function(r){
    S.families.push({ id:uid(), nodeId:r.node.id, head:r.head, mother:r.mother||'', members:r.members||'',
      children:r.children||[], phones:r.phones||[], address:r.address||'', notes:r.notes||'',
      at:Date.now(), up:Date.now(), fp:'' });
    try{ logAdd(r.node.id, 'أسرة', 'استيراد أسرة ' + r.head + ' من ملف'); }catch(e){}
  });
  if(typeof saveWorkspace === 'function' && !saveWorkspace()){ S.families.length = before; alert('مش قادر أحفظ على الجهاز.'); return; }
  saveData();
  var n = add.length;
  FAMIMP = null;
  render();
  alert('تمت إضافة ' + n + ' أسرة. اللي اترفض متسجل في المعاينة قبل الحفظ.');
}
function famImpTemplate(){
  var node = (S.nodes||[]).filter(function(n){ return n && n.name && n.type !== 'region'; })[0];
  var head = ['القرية','رب الأسرة','الأم','عدد أفراد البيت','الأطفال','التليفونات','العنوان','ملاحظات'];
  var row = [node ? node.name : '', 'مثال: سمير يوسف', 'سميرة', '6', 'مريم، يوسف', '01556252525، 01000000000', 'البربا', ''];
  var csv = '\uFEFF' + head.join(',') + '\n' + row.map(function(x){ return '"' + String(x).replace(/"/g,'""') + '"'; }).join(',') + '\n';
  download('قالب-استيراد-أسر.csv', csv, 'text/csv');
  alert('القالب نزل على جهازك.\nافتحه في Excel، امسح صف المثال، واكتب أسرك. القرية لازم تكون اسمها زي ما هو في البرنامج بالظبط.');
}
