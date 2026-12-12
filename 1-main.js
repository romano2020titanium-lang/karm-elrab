/* ===== كرم الرب — التوجيه والأحداث ===== */
var APP_NAME = 'كرم الرب';
var APP_SUB = 'إعداد الرعايا في مطرانية أسيوط';
function appSub(){ return (window.S && S.subtitle) ? S.subtitle : APP_SUB; }
window.EXP = {};
window.F = { q:'', type:'all', region:'', famMin:'', famMax:'', indMin:'', indMax:'', noPriest:false, stale:false, unapproved:false };

/* ---------- الوضع الليلي ---------- */
function applyTheme(){
  var t = localStorage.getItem('karm_theme') || 'light';
  document.documentElement.setAttribute('data-theme', t);
}
function toggleTheme(){
  var t = (localStorage.getItem('karm_theme') || 'light') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('karm_theme', t);
  applyTheme();
  render();
}

/* ---------- التوجيه ---------- */
function route(){
  var h = location.hash.replace(/^#\/?/, '');
  var p = h.split('/');
  if(p[0] === 'n' && p[1]) return { name:'node', id:p[1] };
  if(p[0] === 'search') return { name:'search' };
  if(p[0] === 'stats') return { name:'stats' };
  if(p[0] === 'compare') return { name:'compare' };
  if(p[0] === 'map') return { name:'map' };
  if(p[0] === 'report') return { name:'report' };
  if(p[0] === 'backup') return { name:'backup' };
  if(p[0] === 'guide') return { name:'guide' };
  if(p[0] === 'admin') return { name:'admin' };
  if(p[0] === 'log') return { name:'log' };
  if(p[0] === 'alerts') return { name:'alerts' };
  if(p[0] === 'needs') return { name:'needs' };
  if(p[0] === 'more') return { name:'more' };
  if(p[0] === 'activate') return { name:'activate' };
  if(p[0] === 'archive') return { name:'archive' };
  if(p[0] === 'fill' && p[1]) return { name:'fill', d:p[1] };
  if(p[0] === 'links') return { name:'links' };
  if(p[0] === 'inbox') return { name:'inbox' };
  if(p[0] === 'fam' && p[1]) return { name:'fam', d:p[1] };
  if(p[0] === 'fam-inbox') return { name:'famInbox' };
  if(p[0] === 'people' && p[1]) return { name:'people', id:p[1] };
  return { name:'home' };
}
var TITLES = { home:APP_NAME, search:'بحث وفلاتر', stats:'إحصائيات', compare:'مقارنة المناطق', map:'الموقع الجغرافي', report:'تقرير رسمي',
  backup:'النسخ والرجوع', guide:'الدليل', admin:'بيانات المسؤول', log:'سجل التعديلات', alerts:'تنبيهات', needs:'احتياجات', more:'المزيد', activate:'تفعيل التطبيق', archive:'أرشيف السنين', fill:'تعبئة الرعية', links:'لينكات القرى', inbox:'وارد من الكهنة', fam:'استمارة أسرة', famInbox:'استيراد أسرة', people:'الشعب' };

function topbar(r){
  var title = TITLES[r.name] || APP_NAME;
  var html = '';
  html += (r.name !== 'home')
    ? '<button class="tb-btn" data-act="back">'+ico('back',20)+'</button>'
    : '<button class="tb-btn" data-act="go" data-to="#/guide">'+ico('help',20)+'</button>';
  html += '<div class="ttl">'+title+'</div>';
  html += '<button class="tb-btn" data-act="lang" title="اللغة">'+(LANG === 'ar' ? 'ع' : LANG.toUpperCase())+'</button>';
  if(r.name === 'node') html += '<button class="tb-btn" data-act="edit" data-id="'+r.id+'">'+ico('pencil',18)+'</button>';
  else html += '<button class="tb-btn" data-act="theme">'+(document.documentElement.getAttribute('data-theme')==='dark'?'☀':'☾')+'</button>';
  return html;
}

function render(){
  var r = route();
  var app = document.getElementById('app');
  if(r.name === 'fam'){
    app.innerHTML = vFam(r.d);
    var tbF = document.getElementById('topbar');
    if(tbF) tbF.innerHTML = '<div class="ttl">استمارة أسرة</div>';
    document.title = 'استمارة أسرة';
    var ufF = document.getElementById('undoFab'); if(ufF) ufF.hidden = true;
    var tbF2 = document.getElementById('tabbar'); if(tbF2) tbF2.style.display = 'none';
    return;
  }
  if(r.name === 'fill'){
    app.innerHTML = vFill(r.d);
    var tb0 = document.getElementById('topbar');
    if(tb0) tb0.innerHTML = '<div class="ttl">تعبئة رعية</div>';
    document.title = 'تعبئة رعية';
    var nf = document.getElementById('undoFab'); if(nf) nf.hidden = true;
    var nb = document.getElementById('tabbar'); if(nb) nb.style.display = 'none';
    return;
  }
  var tbReset = document.getElementById('tabbar'); if(tbReset) tbReset.style.display = '';
  if(typeof licLocked === 'function' && licLocked() && typeof vLock === 'function'){
    try{
      var lockHtml = vLock();
      if(lockHtml && lockHtml.length > 50){
        app.innerHTML = lockHtml;
        document.getElementById('topbar').innerHTML = '<div class="ttl">'+APP_NAME+'</div>';
        document.title = APP_NAME + ' — تفعيل';
        return;
      }
    }catch(e){ /* لو شاشة التفعيل وقعت، منمنعش التطبيق */ }
  }
  if(r.name === 'node') app.innerHTML = vNode(r.id);
  else if(r.name === 'search') app.innerHTML = vSearch();
  else if(r.name === 'stats') app.innerHTML = vStats();
  else if(r.name === 'compare') app.innerHTML = vCompare();
  else if(r.name === 'map') app.innerHTML = vMap();
  else if(r.name === 'report') app.innerHTML = vReport();
  else if(r.name === 'backup') app.innerHTML = vBackup();
  else if(r.name === 'guide') app.innerHTML = vGuide();
  else if(r.name === 'admin') app.innerHTML = vAdmin();
  else if(r.name === 'log') app.innerHTML = vLog();
  else if(r.name === 'alerts') app.innerHTML = vAlerts();
  else if(r.name === 'needs') app.innerHTML = vNeeds();
  else if(r.name === 'more') app.innerHTML = vMore();
  else if(r.name === 'activate') app.innerHTML = vActivate();
  else if(r.name === 'archive') app.innerHTML = vArchive();
  else if(r.name === 'links') app.innerHTML = vLinks();
  else if(r.name === 'inbox') app.innerHTML = vInbox();
  else if(r.name === 'famInbox') app.innerHTML = vFamInbox();
  else if(r.name === 'people') app.innerHTML = vPeople(r.id);
  else app.innerHTML = vHome();
  document.getElementById('topbar').innerHTML = topbar(r);
  var tabs = document.querySelectorAll('#tabbar a');
  for(var i=0;i<tabs.length;i++){
    var t = tabs[i].getAttribute('data-tab');
    var on = (r.name === 'home' && t === 'home') || t === r.name || (r.name==='node' && t==='home');
    tabs[i].className = on ? 'on' : '';
  }
  var uf = document.getElementById('undoFab');
  if(uf){
    var uc = (typeof undoCount === 'function') ? undoCount() : 0;
    uf.hidden = uc <= 0;
    uf.textContent = '↶ تراجع';
    if(uc > 0) uf.setAttribute('title', 'رجوع عن: ' + undoLabel());
  }
  window.scrollTo(0,0);
  document.title = APP_NAME + ' — ' + APP_SUB;
  bindFilterInputs();
  if(r.name === 'search') setupVoice();
  if(r.name === 'archive') bindArchiveSelects();
  if(typeof applyI18n === 'function') applyI18n(document.body);
}
function go(to){ location.hash = to; }

/* ---------- الشيت ---------- */
function openSheet(html){
  document.getElementById('sheet').innerHTML = html;
  document.getElementById('sheetWrap').hidden = false;
  document.body.classList.add('lock');
}
var _needRenderOnClose = false;
function closeSheet(){
  document.getElementById('sheetWrap').hidden = true;
  document.getElementById('sheet').innerHTML = '';
  document.body.classList.remove('lock');
  if(_needRenderOnClose){
    _needRenderOnClose = false;
    try{ render(); }catch(e){}
  }
}
/* رسالة تحت زرار «موقعي الحالي» — من غير أي نافذة تقفل الصفحة */
function locMsgShow(text, ok){
  var btn = document.getElementById('locBtn');
  var box = document.getElementById('locMsg');
  if(!box){
    box = document.createElement('div');
    box.id = 'locMsg';
    box.className = 'loc-msg';
    if(btn && btn.parentNode) btn.parentNode.appendChild(box);
  }
  box.className = 'loc-msg' + (ok ? ' ok' : ' bad');
  box.textContent = text;
}

function svcRowEdit(x){
  var fixed = !!x.fixed;
  return '<div class="neededit svcedit" data-sid="'+(x.id||'')+'" data-fixed="'+(fixed?1:0)+'">' +
    '<input type="text" class="sv-name" value="'+esc(x.name||'')+'" placeholder="اسم الخدمة"'+(fixed?' readonly':'')+'>' +
    '<div class="ne-row">' +
      '<label class="svf"><span>المسؤول</span><input type="text" class="sv-leader" value="'+esc(x.leader||'')+'"></label>' +
    '</div>' +
    '<div class="ne-row">' +
      '<label class="svf"><span>عدد الخدام</span><input type="number" min="0" inputmode="numeric" class="sv-servants" value="'+(Number(x.servants)||'')+'"></label>' +
      '<label class="svf"><span>عدد المخدومين</span><input type="number" min="0" inputmode="numeric" class="sv-served" value="'+(Number(x.served)||'')+'"></label>' +
      (fixed ? '' : '<button type="button" class="mini danger svdel" data-act="sv-del">حذف</button>') +
    '</div>' +
    '<input type="hidden" class="sv-youth" value="'+(Number(x.youth)||0)+'">' +
    '</div>';
}
function needRowEdit(x){
  return '<div class="neededit" data-nid="'+x.id+'">' +
    '<input type="text" class="ne-text" value="'+esc(x.text)+'" placeholder="ترميم مبنى الكنيسة">' +
    '<div class="ne-row">' +
      '<select class="ne-type">'+NEED_TYPES.map(function(t){ return '<option value="'+t[0]+'"'+(x.type===t[0]?' selected':'')+'>'+t[1]+'</option>'; }).join('')+'</select>' +
      '<select class="ne-status"><option value="open"'+(x.status!=='done'?' selected':'')+'>مفتوح</option><option value="done"'+(x.status==='done'?' selected':'')+'>تم</option></select>' +
      '<button type="button" class="mini danger" data-act="ne-del">حذف</button>' +
    '</div></div>';
}
function nodeForm(n, type, parentId, kind){
  var isNew = !n;
  if(isNew) n = { id:'', name:'', priest:'', phone:'', kind:(kind||'قرية'), stats:blankStats(), statsPrev:blankStats(),
    services:blankServices(), needsList:[], sched:[], note:'', lat:null, lng:null, approvedAt:null, updatedAt:Date.now() };
  type = type || n.type;
  var t = TYPES[type];
  var parentSel = '';
  if(type !== 'region'){
    var opts = type === 'center'
      ? S.nodes.filter(function(x){ return x.type==='region'; })
      : S.nodes.filter(function(x){ return x.type==='center'; });
    if(!opts.length){
      parentSel = '<div class="banner warn">'+(type==='center' ? 'مفيش مناطق لسه — أضف منطقة الأول عشان المركز يتضاف جوّاها.' : 'مفيش مراكز لسه — أضف مركز الأول عشان القرية تتضاف جوّه.')+'</div>';
    } else {
      var selId = parentId || (n.parentId || '') || opts[0].id;
      parentSel = '<label class="f"><span>'+(type==='center'?'تحت أي منطقة':'تحت أي مركز')+'</span><select name="parentId" required>' +
        opts.map(function(o){ return '<option value="'+o.id+'"'+(selId===o.id?' selected':'')+'>'+esc(o.name)+'</option>'; }).join('') +
        '</select></label>';
    }
  }
  var html = '<div class="grab"></div><div class="sheet-head"><h3>'+(isNew?'أضف '+t.label:'تعديل: '+esc(n.name))+'</h3>' +
    '<button data-act="close-sheet">✕</button></div>' +
    '<form id="nodeForm" data-id="'+n.id+'" data-type="'+type+'">' +
    '<label class="f"><span>الاسم</span><input type="text" name="name" required value="'+esc(n.name)+'" placeholder="مركز صدفا"></label>' +
    (type === 'village'
      ? '<label class="f"><span>النوع</span><select name="kind">' +
          '<option value="قرية"'+((n.kind||'قرية')!=='حي'?' selected':'')+'>قرية</option>' +
          '<option value="حي"'+(n.kind==='حي'?' selected':'')+'>حي</option>' +
        '</select></label>'
      : '') +
    parentSel;
  if(type !== 'region'){
    html += '<div class="fsec">بيانات الكنيسة</div>' +
      '<label class="f"><span>اسم الكنيسة</span><input type="text" name="church" value="'+esc(n.church||'')+'" placeholder="كنيسة مار جرجس"></label>' +
      '<label class="f"><span>اسم الراعي</span><input type="text" name="priest" value="'+esc(n.priest)+'" placeholder="اسم الأب"></label>' +
      '<div class="grid2">' +
        '<label class="f"><span>رقم تليفون الراعي</span><input type="tel" name="phone" value="'+esc(n.phone)+'" dir="ltr" placeholder="01xxxxxxxxx"></label>' +
        '<label class="f"><span>إيميل الراعي</span><input type="email" name="email" value="'+esc(n.email||'')+'" dir="ltr"></label>' +
      '</div>' +
      '<label class="f"><span>مساعدة الراعي في رعايا أخرى</span><input type="text" name="helpPriest" value="'+esc(n.helpPriest||'')+'" placeholder="اسم الرعيّة أو الكنيسة اللي بيخدمها"></label>' +
      '<label class="f"><span>راعي مساعد</span><input type="text" name="assistPriest" value="'+esc(n.assistPriest||'')+'" placeholder="اسم الكاهن المساعد — اختياري"></label>' +
      '<div class="hint">أسماء لجنة الكنيسة</div>' +
      '<div class="grid2">' +
        [0,1,2,3,4,5].map(function(i){
          return '<label class="f"><span>عضو '+(i+1)+'</span><input type="text" name="cm_'+i+'" value="'+esc((n.committee||[])[i]||'')+'"></label>';
        }).join('') +
      '</div>' +
      '<label class="f"><span>عنوان الكنيسة</span><input type="text" name="address" value="'+esc(n.address||'')+'" placeholder="الشارع / علامة مميزة"></label>' +
      (isNew ? '' :
        '<div class="hint">الهوية البصرية للكنيسة</div>' +
        '<div class="row">' +
          '<button type="button" class="btn sm" data-act="pick-node-img" data-id="'+n.id+'" data-kind="logo">'+ico('upload',15)+' لوجو الكنيسة</button>' +
          '<button type="button" class="btn sm" data-act="pick-node-img" data-id="'+n.id+'" data-kind="seal">'+ico('upload',15)+' ختم الكنيسة</button>' +
          '<button type="button" class="btn sm" data-act="pick-node-img" data-id="'+n.id+'" data-kind="photo">'+ico('upload',15)+' صورة واجهة الكنيسة</button>' +
          '<button type="button" class="btn sm" data-act="pick-node-img" data-id="'+n.id+'" data-kind="gallery">'+ico('upload',15)+' صور الكنيسة (متعددة)</button>' +
        '</div>' +
        (photoSrc(n.logoImg) || photoSrc(n.sealImg) ? '<div class="church-imgs" style="margin-top:8px">' +
          (photoSrc(n.logoImg) ? '<img src="'+photoSrc(n.logoImg)+'" class="ch-img" alt="لوجو">' : '') +
          (photoSrc(n.sealImg) ? '<img src="'+photoSrc(n.sealImg)+'" class="ch-img seal" alt="ختم">' : '') + '</div>' : '') +
        (photoSrc(n.photoImg) ? '<div style="margin-top:8px"><img src="'+photoSrc(n.photoImg)+'" class="ch-photo" alt="واجهة الكنيسة"></div>' : '') +
        ((n.gallery||[]).length ? '<div class="gal-grid">' + n.gallery.map(function(g,i){
            return '<div class="gal-item"><img src="'+photoSrc(g)+'" alt="صورة"><button type="button" class="mini danger" data-act="del-gallery" data-id="'+n.id+'" data-idx="'+i+'">✕</button></div>';
          }).join('') + '</div>' : '') +
        '<input type="file" id="nodeImgFile" accept="image/*" hidden>') +

      '<div class="fsec">الأعداد</div>' +
      '<div class="hint" style="font-weight:700">⬅ أعداد السنة الحالية — هي دي اللي بتظهر في التقارير</div>' +
      '<div class="hint">الأعداد: رجال، نساء، أطفال، شباب. الشباب جزء من الأفراد مش زيادة عليهم.</div>' +
      '<div class="grid3" style="border:2px solid #2e7d5b;border-radius:12px;padding:8px">' +
      STAT_KEYS.filter(function(k){ return k[0] !== 'deacons'; }).map(function(k){
        return '<label class="f"><span>'+k[1]+'</span><input type="number" min="0" name="st_'+k[0]+'" value="'+(Number(n.stats[k[0]])||'')+'"></label>';
      }).join('') + '</div>' +
      annualEditor(n,true) + '<div class="hint">الخدمات</div>' +
      SVC_SHOW.map(function(k){
        return '<label class="f"><span>'+k[1]+'</span><textarea name="sv_'+k[0]+'" placeholder="سطر لكل حاجة">'+esc(n.services[k[0]])+'</textarea></label>';
      }).join('') +
      '<div class="hint">خدمات الرعية بأعداد (داخل الرعيّة، مش زيادة على الأفراد)</div>' +
      '<div id="svcRows">' + (n.svcList||[]).map(svcRowEdit).join('') + '</div>' +
      '<button type="button" class="btn sm" data-act="svc-add">'+ico('plus',15)+' ضيف خدمة</button>' +

      '<div class="fsec">المواعيد</div>' +
      '<div class="hint">الجدول من الأحد للسبت. دوس «＋ موعد» جنب اليوم عشان تزود موعد.</div>' +
      '<div id="schEdit">' + schEditRows(n) + '</div>' +

      '<div class="fsec">الحسابات</div>' +
      '<div class="hint">بالجنيه — سيبها فاضية لو مش عارف</div>' +
      '<div class="grid2">' +
        FIN_INCOME.map(function(k){ return '<label class="f"><span>دخل: '+k[1]+'</span><input type="number" inputmode="numeric" name="fi_'+k[0]+'" dir="ltr" value="'+(Number((n.fin||{}).income&&n.fin.income[k[0]])||'')+'"></label>'; }).join('') +
      '</div>' +
      '<div class="grid2">' +
        FIN_EXPENSE.map(function(k){ return '<label class="f"><span>مصروف: '+k[1]+'</span><input type="number" inputmode="numeric" name="fe_'+k[0]+'" dir="ltr" value="'+(Number((n.fin||{}).expenses&&n.fin.expenses[k[0]])||'')+'"></label>'; }).join('') +
      '</div>' +
      '<div class="grid2">' +
        '<label class="f"><span>الرصيد الموجود</span><input type="number" inputmode="numeric" name="fin_balance" dir="ltr" value="'+(Number((n.fin||{}).balance)||'')+'"></label>' +
        '<label class="f"><span>الميزانية السنوية</span><input type="number" inputmode="numeric" name="fin_budget" dir="ltr" value="'+(Number((n.fin||{}).budget)||'')+'"></label>' +
      '</div>' +
      '<div class="grid2">' +
        FIN_DUES.map(function(k){ return '<label class="f"><span>مستحق: '+k[1]+'</span><input type="number" inputmode="numeric" name="fd_'+k[0]+'" dir="ltr" value="'+(Number((n.fin||{}).dues&&n.fin.dues[k[0]])||'')+'"></label>'; }).join('') +
        '<label class="f"><span>السنة المالية</span><input type="text" name="fin_year" value="'+esc(((n.fin||{}).year)||'')+'" placeholder="2026"></label>' +
      '</div>' +

      '<div class="fsec">الاحتياجات والمشاريع</div>' +
      '<div id="needsRows">' + (n.needsList||[]).map(needRowEdit).join('') + '</div>' +
      '<button type="button" class="btn sm" data-act="ne-add">'+ico('plus',15)+' ضيف حاجة</button>' +

      '<div class="fsec">الملاحظات</div>';
  }
  if(type !== 'region'){
    html += '<label class="f"><span>ملاحظة</span><textarea name="note">'+esc(n.note)+'</textarea></label>' +
      '<label class="f"><span>الموقع الجغرافي</span>' +
      '<input type="text" name="loc" id="locInput" dir="ltr" value="'+(n.lat!==null&&n.lat!==undefined&&n.lat!==''?(n.lat+', '+n.lng):'')+'"></label>' +
      '<div class="row" style="margin:-4px 0 8px">' +
        '<button type="button" class="btn primary" id="locBtn" data-act="my-loc">'+ico('pin',15)+' موقعي الحالي</button>' +
      '</div>';
  }
  if(type!=='region') html+=annualEditor(n,false);
  html += '<div class="row"><button class="btn primary" type="submit">حفظ</button><button class="btn" type="button" data-act="close-sheet">إلغاء</button></div>' +
    '</form>';
  openSheet(html);
  bindStatsCheck();
}

function schEditRowHtml(day, x){
  return '<div class="schrow" data-sch="'+((x&&x.id)||'')+'" data-day="'+day+'">' +
    '<input type="text" class="sch-in-name" value="'+esc((x&&x.name)||'')+'" placeholder="اسم الخدمة">' +
    '<input type="time" class="sch-in-time" dir="ltr" value="'+esc((x&&x.time)||'18:00')+'">' +
    '<button type="button" class="mini danger" data-act="sch-row-del">حذف</button></div>';
}
function schEditRows(n){
  var sc = n.sched || [];
  return DAYS.map(function(dn, di){
    var items = sc.filter(function(x){ return Number(x.day) === di; });
    return '<div class="schday"><div class="schday-h"><b>'+dn+'</b>' +
      '<button type="button" class="mini" data-act="sch-row-add" data-day="'+di+'">＋ موعد</button></div>' +
      '<div class="schrows" data-day="'+di+'">' + items.map(function(x){ return schEditRowHtml(di, x); }).join('') + '</div>' +
      '</div>';
  }).join('');
}

function schedSheet(id, day){
  var n = byId(id); if(!n) return;
  var dn = (typeof DAYS !== 'undefined' && DAYS[day]) ? DAYS[day] : '';
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>موعد جديد — '+dn+'</h3><button data-act="close-sheet">✕</button></div>' +
    '<form id="schForm">' +
      '<label class="f"><span>اسم الخدمة</span><input name="name" required placeholder="قداس الصباح"></label>' +
      '<label class="f"><span>المعاد</span><input name="time" type="time" value="18:00"></label>' +
      '<div class="row"><button class="btn primary" type="submit">حفظ</button><button class="btn" type="button" data-act="close-sheet">إلغاء</button></div>' +
    '</form>');
  var f = document.getElementById('schForm');
  f.addEventListener('submit', function(ev){
    ev.preventDefault();
    if(!mainSaveGate()) return;
    var nm = (f.querySelector('[name=name]').value || '').trim();
    if(!nm){ alert('اكتب اسم الخدمة الأول'); return; }
    n.sched = n.sched || [];
    n.sched.push({ id: uid(), day: day, name: nm, time: f.querySelector('[name=time]').value || '' });
    n.updatedAt = Date.now();
    if(!saveWorkspace()){n.sched.pop();return;}
    closeSheet();
    window.CH = window.CH || {};
    window.CH[n.id] = true;
    render();
  });
}

function bindStatsCheck(){
  var f = document.getElementById('nodeForm');
  if(!f) return;
  var box = document.createElement('div');
  box.className = 'statscheck';
  var ind = f.querySelector('[name=st_individuals]');
  if(!ind) return;
  ind.parentNode.parentNode.parentNode.insertBefore(box, ind.parentNode.parentNode.nextSibling);
  function update(){
    var st = { individuals: Number(ind.value)||0 };
    ['men','women','children','youth','deacons'].forEach(function(k){
      var el = f.querySelector('[name=st_'+k+']');
      st[k] = el ? Number(el.value)||0 : 0;
    });
    var sum = catSum(st), d = (st.individuals||0) - sum;
    box.className = 'statscheck' + (d === 0 ? ' ok' : ' bad');
    box.innerHTML = d === 0
      ? 'رجال + نساء + أطفال + شباب = '+fmt(sum)+' = الأفراد ✓ (الشمامسة برّه المجموع)'
      : 'رجال + نساء + أطفال + شباب = '+fmt(sum)+' • الأفراد = '+fmt(st.individuals)+' • الفرق '+fmt(Math.abs(d))+' <button type="button" class="mini" data-act="form-fix">اضبط الأفراد على '+fmt(sum)+'</button>';
  }
  ['men','women','children','youth','individuals'].forEach(function(k){
    var el = f.querySelector('[name=st_'+k+']');
    if(el) el.addEventListener('input', update);
  });
  update();
  f.addEventListener('click', function(ev){
    var b = ev.target.closest('[data-act=form-fix]');
    if(!b) return;
    var sum = 0;
    ['men','women','children','youth'].forEach(function(k){
      var el = f.querySelector('[name=st_'+k+']');
      sum += el ? Number(el.value)||0 : 0;
    });
    ind.value = sum; update();
  });
}

function resolveParent(type, parentId){
  if(type === 'region') return null;
  var p = parentId ? byId(parentId) : null;
  if(type === 'center'){
    if(p && p.type === 'region') return p;
    var regs = S.nodes.filter(function(x){ return x.type === 'region'; });
    return regs.length ? regs[0] : null;
  }
  if(type === 'village'){
    if(p && p.type === 'center') return p;
    var cs = S.nodes.filter(function(x){ return x.type === 'center'; });
    return cs.length ? cs[0] : null;
  }
  return null;
}

function kindSheet(parentId){
  var parent = byId(parentId);
  var html = '<div class="grab"></div><div class="sheet-head"><h3>أضف تحت '+esc(parent?parent.name:'')+'</h3>' +
    '<button data-act="close-sheet">✕</button></div>' +
    '<div class="muted" style="margin:4px 0 10px">اختار النوع الأول، وبعدها هيفتح فورم الاسم على طول.</div>' +
    '<div class="row">' +
      '<button class="btn primary" data-act="add" data-type="village" data-kind="قرية" data-parent="'+parentId+'">أضف قرية</button>' +
      '<button class="btn primary" data-act="add" data-type="village" data-kind="حي" data-parent="'+parentId+'">أضف حي</button>' +
    '</div>';
  openSheet(html);
}
function addNameSheet(type, parentId, kind){
  var t = TYPES[type];
  var parent = resolveParent(type, parentId);
  var where = type === 'region'
    ? 'هتتضاف كمنطقة جديدة في المطرانية.'
    : (parent ? 'هتتضاف تحت: <b>'+esc(parent.name)+'</b>' : '');
  if(type !== 'region' && !parent){
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>أضف '+t.label+'</h3><button data-act="close-sheet">✕</button></div>' +
      '<div class="empty">'+(type === 'center' ? 'لازم تضيف منطقة الأول، وبعدها تضيف المركز جوّاها.' : 'لازم تضيف مركز الأول، وبعدها تضيف القرية جوّه.')+'</div>');
    return;
  }
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>أضف '+t.label+'</h3><button data-act="close-sheet">✕</button></div>' +
    (where ? '<div class="muted" style="margin-bottom:8px">'+where+'</div>' : '') +
    '<form id="addNameForm" data-type="'+type+'" data-parent="'+(parent ? parent.id : '')+'">' +
    (type === 'village'
      ? '<label class="f"><span>النوع</span><select name="kind"><option value="قرية">قرية</option><option value="حي">حي</option></select></label>'
      : '<label class="f"><span>النوع</span><input type="text" class="rotype" value="'+t.label+'" readonly tabindex="-1"></label>') +
    '<label class="f"><span>الاسم</span><input type="text" name="name" required autofocus placeholder="'+(type==='region'?'المنطقة الجنوبية':(type==='center'?'مركز صدفا':'قرية النصر'))+'"></label>' +
    '<div class="hint">الاسم بس. الأرقام والبيانات والخدمات تملأها بعدين من صفحة '+t.label+'.</div>' +
    '<button class="btn primary block" type="submit">أضف</button>' +
    '</form>');
}

function saveAddName(form){
  var before=JSON.parse(JSON.stringify(S));
  var undoBefore=(typeof UNDO_STACK!=='undefined' && UNDO_STACK)?UNDO_STACK.slice():null;
  var type = form.getAttribute('data-type');
  var parentId = form.getAttribute('data-parent') || '';
  var fd = new FormData(form);
  var name = (fd.get('name')||'').trim();
  if(!name) return;
  var parent = resolveParent(type, parentId);
  if(type !== 'region' && !parent){
    alert(type === 'center' ? 'لازم يكون فيه منطقة الأول.' : 'لازم يكون فيه مركز الأول.');
    return;
  }
  var n = { id:uid(), type:type, parentId: parent ? parent.id : null, name:name,
    kind: (type === 'village' ? ((fd.get('kind') === 'حي') ? 'حي' : 'قرية') : undefined),
    church:'', priest:'', phone:'', email:'', committee:blankCommittee(),
    stats:blankStats(), statsPrev:blankStats(), services:blankServices(),
    needsList:[], svcList:blankSvcList(), note:'', lat:null, lng:null, approvedAt:null,
    updatedAt:Date.now(), demo:false };
  S.nodes.push(n);
  logAdd(n.id, 'إضافة', 'أضاف '+TYPES[type].label+': '+name + (parent ? ' تحت '+parent.name : ''));
  if(!saveWorkspace()){ if(S.updatedAt===before.updatedAt) S=before; if(undoBefore) UNDO_STACK=undoBefore; return; }
  closeSheet(); render();
}

function quickCentersFor(regionId){
  return S.nodes.filter(function(x){ return x.type === 'center' && x.parentId === regionId; });
}
function fillQuickSelects(prefRegion, prefCenter){
  var qt = document.getElementById('qtype');
  if(!qt) return;
  var t = qt.value;
  var regWrap = document.getElementById('qregionWrap');
  var cenWrap = document.getElementById('qcenterWrap');
  var regSel = document.getElementById('qregion');
  var cenSel = document.getElementById('qcenter');
  var regions = S.nodes.filter(function(x){ return x.type === 'region'; });

  if(t === 'region'){
    if(regWrap) regWrap.style.display = 'none';
    if(cenWrap) cenWrap.style.display = 'none';
    return;
  }
  if(regWrap){
    regWrap.style.display = '';
    regSel.innerHTML = '<option value="">— اختار المنطقة —</option>' + regions.map(function(r){
      return '<option value="'+r.id+'">'+esc(r.name)+'</option>';
    }).join('');
    var want = prefRegion || '';
    if(!want && regions.length === 1) want = regions[0].id;
    regSel.value = want;
  }
  var needCenter = (t === 'village' || t === 'villageHay');
  if(!needCenter){
    if(cenWrap) cenWrap.style.display = 'none';
    return;
  }
  if(cenWrap) cenWrap.style.display = '';
  var rid = regSel ? regSel.value : '';
  var centers = rid ? quickCentersFor(rid) : [];
  cenSel.innerHTML = '<option value="">— اختار المركز —</option>' + centers.map(function(c){
    return '<option value="'+c.id+'">'+esc(c.name)+'</option>';
  }).join('');
  var wantC = prefCenter || '';
  if(!wantC && centers.length === 1) wantC = centers[0].id;
  cenSel.value = wantC;
}
function quickAddSheet(type, parentId){
  var t = (type === 'village') ? 'village' : (type || 'region');
  var prefRegion = '', prefCenter = '';
  var p = parentId ? byId(parentId) : null;
  if(p && p.type === 'region') prefRegion = p.id;
  if(p && p.type === 'center'){ prefCenter = p.id; prefRegion = p.parentId || ''; }
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>أضف بالاسم — أي مستوى</h3><button data-act="close-sheet">✕</button></div>' +
    '<label class="f"><span>النوع</span><select id="qtype">' +
      [['region','منطقة'],['center','مركز'],['village','قرية'],['villageHay','حي']].map(function(o){
        return '<option value="'+o[0]+'"'+(o[0]===t?' selected':'')+'>'+o[1]+'</option>';
      }).join('') +
    '</select></label>' +
    '<label class="f" id="qregionWrap"><span>تبع منطقة إيه</span><select id="qregion"></select></label>' +
    '<label class="f" id="qcenterWrap"><span>تبع مركز إيه</span><select id="qcenter"></select></label>' +
    '<label class="f"><span>الأسماء</span><textarea id="qnames" rows="7" placeholder="اسم أول\nاسم تاني\nاسم تالت"></textarea></label>' +
    '<div class="muted" style="margin-bottom:8px">اسم في كل سطر، أو بينهم فاصلة. الاسم المكرر بيتجاهل ويتقالك.</div>' +
    '<button class="btn primary block" data-act="do-quick-add">أضفهم</button>');
  fillQuickSelects(prefRegion, prefCenter);
  var q = document.getElementById('qtype');
  if(q) q.addEventListener('change', function(){ fillQuickSelects(null, null); });
  var r = document.getElementById('qregion');
  if(r) r.addEventListener('change', function(){ fillQuickSelects(r.value, null); });
}
function moveSheet(n){
  var opts = n.type === 'center'
    ? S.nodes.filter(function(x){ return x.type==='region' && x.id !== n.id; })
    : S.nodes.filter(function(x){ return x.type==='center'; });
  var html = '<div class="grab"></div><div class="sheet-head"><h3>نقل: '+esc(n.name)+'</h3><button data-act="close-sheet">✕</button></div>' +
    '<label class="f"><span>'+(n.type==='center'?'تحت أي منطقة':'تحت أي مركز')+'</span><select id="moveTo">' +
    opts.map(function(o){ return '<option value="'+o.id+'"'+(n.parentId===o.id?' selected':'')+'>'+esc(o.name)+'</option>'; }).join('') +
    '</select></label>' +
    (opts.length ? '<button class="btn primary block" data-act="do-move" data-id="'+n.id+'">انقل</button>'
                 : '<div class="empty">مفيش مكان تنقله ليه لسه.</div>');
  openSheet(html);
}

function saveNodeForm(form){
  var before=JSON.parse(JSON.stringify(S));
  var undoBefore=(typeof UNDO_STACK!=='undefined' && UNDO_STACK)?UNDO_STACK.slice():null;
  var id = form.getAttribute('data-id');
  var type = form.getAttribute('data-type');
  var fd = new FormData(form);
  var annual;
  try{annual=readAnnualForm(form,fd,byId(id));}catch(e){alert(e.message);return;}
  var isNew = !id;
  var undoTxt = (isNew ? 'إضافة ' : 'تعديل ') + ((TYPES[type] && TYPES[type].label) || '') + ': ' + ((fd.get('name')||'').trim() || 'بدون اسم');
  pushUndo(undoTxt);
  var n = id ? byId(id) : null;
  if(!n){
    n = { id:uid(), type:type, parentId:null, name:'', priest:'', phone:'', stats:blankStats(),
      statsPrev:blankStats(), services:blankServices(), needsList:[], note:'', lat:null, lng:null,
      approvedAt:null, updatedAt:Date.now(), demo:false };
    S.nodes.push(n);
  }
  var oldInd = n.stats.individuals;
  n.name = (fd.get('name')||'').trim() || 'بدون اسم';
  if(type !== 'region'){
    n.annual=annual;
    n.church = (fd.get('church')||'').trim();
    n.priest = (fd.get('priest')||'').trim();
    n.phone = (fd.get('phone')||'').trim();
    n.email = (fd.get('email')||'').trim();
    n.committee = [0,1,2,3,4,5].map(function(i){ return (fd.get('cm_'+i)||'').trim(); });
    n.address = (fd.get('address')||'').trim();
    n.fin = n.fin || blankFin();
    FIN_INCOME.forEach(function(k){ n.fin.income[k[0]] = Number(fd.get('fi_'+k[0]))||0; });
    FIN_EXPENSE.forEach(function(k){ n.fin.expenses[k[0]] = Number(fd.get('fe_'+k[0]))||0; });
    FIN_DUES.forEach(function(k){ n.fin.dues[k[0]] = Number(fd.get('fd_'+k[0]))||0; });
    n.fin.balance = Number(fd.get('fin_balance'))||0;
    n.fin.budget = Number(fd.get('fin_budget'))||0;
    n.fin.year = (fd.get('fin_year')||'').trim();
    STAT_KEYS.forEach(function(k){
      n.stats[k[0]] = Number(fd.get('st_'+k[0])) || 0;
    });
    SVC_KEYS.forEach(function(k){
      if(fd.has('sv_'+k[0])) n.services[k[0]] = (fd.get('sv_'+k[0])||'').trim();  // الحقول المخفية بتفضل زي ما هي
    });
    var rows = document.querySelectorAll('#needsRows .neededit');
    var list = [];
    for(var i=0;i<rows.length;i++){
      var txt = (rows[i].querySelector('.ne-text').value||'').trim();
      if(!txt) continue;
      list.push({ id: rows[i].getAttribute('data-nid') || uid(), text: txt,
        type: rows[i].querySelector('.ne-type').value,
        status: rows[i].querySelector('.ne-status').value });
    }
    n.needsList = list;
    var svRows = document.querySelectorAll('#svcRows .svcedit');
    var svList = [];
    for(var j=0;j<svRows.length;j++){
      var nm = (svRows[j].querySelector('.sv-name').value||'').trim();
      if(!nm) continue;
      svList.push({ id: svRows[j].getAttribute('data-sid') || uid(), name: nm,
        leader: (svRows[j].querySelector('.sv-leader').value||'').trim(),
        servants: Number(svRows[j].querySelector('.sv-servants').value)||0,
        served: Number(svRows[j].querySelector('.sv-served').value)||0,
        youth: Number((svRows[j].querySelector('.sv-youth')||{value:0}).value)||0,
        fixed: svRows[j].getAttribute('data-fixed') === '1' });
    }
    n.svcList = svList;
    var schRowEls = document.querySelectorAll('#schEdit .schrow');
    var schList = [];
    for(var q=0;q<schRowEls.length;q++){
      var snm = (schRowEls[q].querySelector('.sch-in-name').value||'').trim();
      if(!snm) continue;
      schList.push({ id: schRowEls[q].getAttribute('data-sch') || uid(), day: Number(schRowEls[q].getAttribute('data-day'))||0,
        name: snm, time: schRowEls[q].querySelector('.sch-in-time').value||'' });
    }
    n.sched = schList;
    var locRaw = (fd.get('loc')||'').trim();
    var ll = parseLatLng(locRaw);
    if(locRaw && ll){ n.lat = ll.lat; n.lng = ll.lng; }
    else if(!locRaw){ n.lat = null; n.lng = null; }
    n.approvedAt = null;
  }
  n.note = (fd.get('note')||'').trim();
  n.helpPriest = (fd.get('helpPriest')||'').trim();
  n.assistPriest = (fd.get('assistPriest')||'').trim();
  if(type === 'village') n.kind = (fd.get('kind') === 'حي') ? 'حي' : 'قرية';
  var pid = fd.get('parentId');
  if(type === 'region'){
    n.parentId = null;
  } else {
    var par = pid ? byId(pid) : null;
    var want = type === 'center' ? 'region' : 'center';
    if(!par || par.type !== want){ par = resolveParent(type, n.parentId); }
    if(!par){
      alert(type === 'center' ? 'لازم يكون فيه منطقة الأول عشان المركز يتضاف جوّاها.' : 'لازم يكون فيه مركز الأول عشان القرية أو الحي يتضاف جوّه.');
      return;
    }
    n.parentId = par.id;
  }
  n.updatedAt = Date.now();
  n.demo = false;
  logAdd(n.id, isNew?'إضافة':'تعديل', isNew ? ('أضاف '+TYPES[type].label+': '+n.name) : ('عدّل '+n.name + (oldInd !== n.stats.individuals ? ' — الأفراد '+fmt(oldInd)+' ← '+fmt(n.stats.individuals) : '')));
  if(!saveWorkspace()){ if(S.updatedAt===before.updatedAt) S=before; if(undoBefore) UNDO_STACK=undoBefore; return; }
  closeSheet(); render();
}

/* ---------- التصدير ---------- */
function stamp(){
  var d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
/* مؤشر انتظار: بيظهر فورًا قبل أي عملية طويلة (تقرير/طباعة) */
var _busyT = null;
function busyShow(title, sub){
  busyHide();
  var d = document.createElement('div');
  d.id = 'busyWrap'; d.className = 'busy-wrap noprint';
  d.innerHTML = '<div class="busy-box"><div class="busy-spin"></div><div class="busy-t">'+esc(title)+'</div>'+
    (sub ? '<div class="busy-s">'+esc(sub)+'</div>' : '')+'</div>';
  document.body.appendChild(d);
  return d;
}
function busyHide(){
  var d = document.getElementById('busyWrap');
  if(d && d.parentNode) d.parentNode.removeChild(d);
  if(_busyT){ clearTimeout(_busyT); _busyT = null; }
}
try{ window.addEventListener('afterprint', function(){ busyHide(); document.body.classList.remove('fill-print-mode'); }); }catch(e){}
/* الطباعة: في المتصفح window.print، وفي الـAPK بنستخدم الطباعة الأصلية */
function karmPrint(){
  try{
    if(window.KarmNative && typeof KarmNative.print === 'function'){ KarmNative.print(); busyHide(); return; }
  }catch(e){}
  try{ window.print(); }finally{ setTimeout(busyHide, 400); }
}
function download(name, text, mime){
  mime = mime || 'text/plain;charset=utf-8';
  try{
    if(window.KarmNative && typeof KarmNative.saveBase64 === 'function'){
      var b64 = btoa(unescape(encodeURIComponent(text)));
      KarmNative.saveBase64(name, mime.split(';')[0], b64);
      return;
    }
  }catch(e){}
  var blob = new Blob([text], { type: mime });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function(){ document.body.removeChild(a); URL.revokeObjectURL(url); }, 1000);
}
function driveBackup(){
  if(!saveLocalBackup()) return;
  refreshSaveStatus();
  flushBackupQueue(false);
}
function shareBackup(){
  var txt = JSON.stringify(S, null, 2);
  var name = 'karm-elrab-' + stamp() + '.json';
  try{
    var file = new File([txt], name, { type:'application/json' });
    if(navigator.canShare && navigator.canShare({ files:[file] })){
      navigator.share({ files:[file], title:'نسخة كرم الرب', text:'نسخة احتياطية — ' + stamp() })
        .then(function(){ S.lastBackup = Date.now(); logAdd('','نسخة','حفظ نسخة في الدرايف'); saveData(); render(); })
        .catch(function(err){
          if(err && err.name === 'AbortError') return;
          alert('المشاركة ما اشتغلتش على المتصفح ده. هنزّل الملف على الجهاز بدل منها، وبعدها ارفعه على الدرايف.');
          exportData();
        });
      return;
    }
  }catch(e){}
  exportData();
}
function csvSplit(line){
  var out = [], cur = '', q = false;
  for(var i=0;i<line.length;i++){
    var ch = line[i];
    if(ch === '"'){
      if(q && line[i+1] === '"'){ cur += '"'; i++; } else { q = !q; }
    } else if((ch === ',' || ch === ';') && !q){ out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out.map(function(x){ return x.trim(); });
}
function findOrMake(type, name, parentId){
  var hit = S.nodes.filter(function(n){ return n.type === type && n.name === name && (parentId ? n.parentId === parentId : true); })[0];
  if(hit) return hit;
  var n = { id:uid(), type:type, name:name, parentId:parentId||null, church:'', priest:'', phone:'', email:'', address:'',
    helpPriest:'', assistPriest:'', committee:blankCommittee(), stats:blankStats(), statsPrev:blankStats(), services:blankServices(),
    svcList:blankSvcList(), needsList:[], sched:[], fin:blankFin(), note:'', lat:null, lng:null,
    logoImg:'', sealImg:'', photoImg:'', gallery:[], approvedAt:null, updatedAt:Date.now() };
  if(type === 'village') n.kind = 'قرية';
  S.nodes.push(n);
  return n;
}
function importCSV(file){
  if(!mainSaveGate()) return;
  var nm = (file && file.name) || '';
  if(/\.(xlsx|xlsm)$/i.test(nm)){
    var rb = new FileReader();
    rb.onload = function(){
      xlsxReadRows(rb.result).then(function(rows){
        var t = rowsToCsv(rows);
        if(!t.trim()){ alert('الملف فاضي أو مفيهوش صفوف بيانات.'); return; }
        importText(t);
      }).catch(function(){
        alert('مش عارف أقرا ملف Excel ده.\nافتحه في Excel واعمله: File ← Save as ← CSV UTF-8، وارفع ملف الـCSV.');
      });
    };
    rb.readAsArrayBuffer(file);
    return;
  }
  var fr = new FileReader();
  fr.onload = function(){ importText(String(fr.result||'')); };
  fr.readAsText(file, 'utf-8');
}
function importText(rawTxt){
    pushUndo('استيراد ملف');
    var txt = String(rawTxt||'').replace(/^\uFEFF/,'');
    var lines = txt.split(/\r?\n/).filter(function(l){ return l.trim(); });
    if(lines.length < 2){ alert('الملف فاضي أو مفيهوش صفوف بيانات.'); return; }
    var head = csvSplit(lines[0]);
    function idx(names){
      for(var i=0;i<head.length;i++){
        for(var j=0;j<names.length;j++){ if(head[i].indexOf(names[j]) > -1) return i; }
      }
      return -1;
    }
    var iReg = idx(['المنطقة','منطقة']), iCen = idx(['المركز','مركز']), iVil = idx(['القرية','الحي','قرية','حي']);
    var iCh = idx(['الكنيسة']), iPri = idx(['الراعي']), iPh = idx(['التليفون','تليفون']), iEm = idx(['ايميل','إيميل','الايميل']);
    var iFam = idx(['أسر','اسر']), iInd = idx(['أفراد']), iMen = idx(['رجال']), iWom = idx(['نساء']);
    var iCh2 = idx(['أطفال','اطفال']), iYo = idx(['شباب']), iDea = idx(['شمامسة']);
    var iKind = idx(['النوع','نوع']);
    if(iReg < 0 || iCen < 0){ alert('مش لاقي عمود «المنطقة» و«المركز» في أول صف. راجع عناوين الأعمدة.'); return; }
    var added = 0, updated = 0;
    for(var r=1;r<lines.length;r++){
      var c = csvSplit(lines[r]);
      var regName = (c[iReg]||'').trim();
      var cenName = (c[iCen]||'').trim();
      if(!regName || !cenName) continue;
      var vilName = iVil >= 0 ? (c[iVil]||'').trim() : '';
      var reg = findOrMake('region', regName, null);
      var cen = findOrMake('center', cenName, reg.id);
      var target = vilName ? findOrMake('village', vilName, cen.id) : cen;
      if(iKind >= 0 && target.type === 'village'){
        var kk = (c[iKind]||'').trim();
        if(kk === 'حي' || kk === 'حى') target.kind = 'حي';
        else if(kk === 'قرية' || kk === 'قريه') target.kind = 'قرية';
        else if(!kk && vilName.indexOf('حي') === 0) target.kind = 'حي';
      }
      var before = JSON.stringify(target.stats);
      if(iCh >= 0 && c[iCh]) target.church = c[iCh];
      if(iPri >= 0 && c[iPri]) target.priest = c[iPri];
      if(iPh >= 0 && c[iPh]) target.phone = c[iPh];
      if(iEm >= 0 && c[iEm]) target.email = c[iEm];
      var map = {families:iFam, individuals:iInd, men:iMen, women:iWom, children:iCh2, youth:iYo, deacons:iDea};
      Object.keys(map).forEach(function(k){
        var ix = map[k];
        if(ix >= 0 && c[ix] !== '' && c[ix] != null){
          var v2 = Number(String(c[ix]).replace(/[^0-9.-]/g,''));
          if(isFinite(v2)) target.stats[k] = v2;
        }
      });
      target.updatedAt = Date.now();
      if(JSON.stringify(target.stats) === before) updated++; else added++;
    }
    logAdd('', 'استيراد', 'استورد ملف Excel/CSV — ' + added + ' صف فيه أرقام جديدة');
    if(!saveWorkspace()) return;
    render();
    alert('تم الاستيراد.\nصفوف فيها أرقام: ' + added + '\nصفوف اتقرأت: ' + (lines.length-1) + '\nراجع الأرقام في الشجرة قبل ما تعتمدها.');
}

/* ---------- طابور الرفع على الدرايف ---------- */
var QKEY = KEY + ':drive-backup-v2';
function qRead(){ try{ return JSON.parse(localStorage.getItem(QKEY)||'null'); }catch(e){ return null; } }
function qWrite(v){ try{ if(v) localStorage.setItem(QKEY, JSON.stringify(v)); else localStorage.removeItem(QKEY); return true; }catch(e){ return false; } }
function persistedStamp(key){ try{ return Number(localStorage.getItem(KEY+':'+key))||0; }catch(e){ return 0; } }
function savedRevision(){ try{var raw=localStorage.getItem(KEY);return Number(raw&&JSON.parse(raw).lastWorkspaceSave)||0;}catch(e){return 0;} }
function putStamp(key,value){ try{ localStorage.setItem(KEY+':'+key,String(value)); return true; }catch(e){ return false; } }
function mainSaveGate(){
  if(DEMO || navigator.onLine===false || (window.KARM_DRIVE && KARM_DRIVE.bound())) return true;
  if(savedRevision() || S.nodes.some(function(n){return !n.demo;})) return true;
  alert('اربط حساب جوجل الأول عشان الحفظ يتم');
  return false;
}
function driveBound(){ return !!(window.KARM_DRIVE&&KARM_DRIVE.bound()); }
function markLocalSaved(){
  if(DEMO || route().name==='fill') return;
  refreshSaveStatus();
  setTimeout(function(){flushBackupQueue(true);},500);
}
function saveWorkspace(){
  if(!saveData(true)) return false;
  markLocalSaved();
  return true;
}
function refreshSaveStatus(){
  document.querySelectorAll('[data-drive-state]').forEach(function(out){ out.textContent=driveStateText(); });
}
function backupPending(){ return !!qRead() || savedRevision()>persistedStamp('drive-save'); }
function saveLocalBackup(){
  var item={at:Date.now(),name:'karm-elrab-'+stamp()+'.json',data:JSON.stringify(withPhotos(S)),account:window.KARM_DRIVE?KARM_DRIVE.bound():''};
  if(!qWrite(item)){ alert('مقدرتش أحفظ النسخة الاحتياطية على الجهاز. مساحة التخزين ممكن تكون خلصت.'); return null; }
  return item;
}
var DRIVE_LIST = null;
var DRIVE_LIST_AT = 0;
function driveList(){
  if(!window.KARM_DRIVE || !KARM_DRIVE.listBackups){ alert('ربط الدرايف مطلوب الأول.'); return; }
  DRIVE_LIST = 'loading';
  render();
  KARM_DRIVE.listBackups().then(function(files){
    DRIVE_LIST = files || [];
    DRIVE_LIST_AT = Date.now();
    render();
  }).catch(function(err){
    DRIVE_LIST = 'error';
    render();
    alert('مش قادر أجيب نسخ الدرايف: ' + ((err && err.message) || 'حاول تاني') + '\nلو الربط محتاج موافقة، اضغط «اربط الدرايف» الأول.');
  });
}
function driveRestore(fid){
  var item = (DRIVE_LIST && DRIVE_LIST.filter) ? DRIVE_LIST.filter(function(x){ return x.id === fid; })[0] : null;
  if(!item){ alert('النسخة مش موجودة في القايمة. اضغط «اعرض النسخ» تاني.'); return; }
  var when = item.updatedAt ? arDateTime(item.updatedAt) : arDateTime(Date.parse(item.created));
  uiConfirm('هترجع نسخة الدرايف دي:\nآخر تعديل فيها: ' + when + '\nعدد السجلات: ' + item.nodes + '\n\nده هيستبدل البيانات اللي على الجهاز (وهنحفظ نسخة أمان من اللي عندك الأول). متأكد؟')
    .then(function(ok){
      if(!ok) return;
      var d = null;
      try{ d = JSON.parse(item.raw); }catch(e){ d = null; }
      if(!d || !d.nodes || !d.nodes.length){ alert('الملف ده مش سليم.'); return; }
      snapshot('قبل استرجاع من الدرايف');
      S = fix(d); saveData();
      photosLoadAll().then(photosMigrate).then(function(){ render(); }).catch(function(){ render(); });
      logAdd('','استرجاع','استرجاع نسخة من الدرايف: ' + when);
      alert('اترجعت النسخة. راجع الأرقام.');
    });
}
var DRIVE_FLUSHING=false;
function flushBackupQueue(silent){
  if(DEMO || (route().name==='fill') || DRIVE_FLUSHING || !backupPending()) return;
  var account=window.KARM_DRIVE && KARM_DRIVE.bound();
  if(!account || !KARM_DRIVE.isLinked() || navigator.onLine===false){
    refreshSaveStatus();
    if(!silent) alert(navigator.onLine===false?'اتحفظ على الجهاز. الرفع هيتحاول لما النت يرجع.':'اتحفظ على الجهاز. اربط حساب جوجل عشان يتم الرفع.');
    return;
  }
  var item=qRead(), stampNow=savedRevision();
  if(item && item.account && item.account!==account) return;
  if(!item){
    try{
      var data=JSON.parse(localStorage.getItem(KEY)||'null');
      if(!data || Number(data.updatedAt)<stampNow) return;
      item={at:0,name:'karm-elrab-'+stamp()+'-'+stampNow+'.json',data:JSON.stringify(withPhotos(data))};
    }catch(e){return;}
  }
  DRIVE_FLUSHING=true;
  KARM_DRIVE.upload(item.name,item.data).then(function(){
    DRIVE_FLUSHING=false;
    if(item.at){var q=qRead();if(q&&q.at===item.at) qWrite(null);}
    else putStamp('drive-save',Math.max(stampNow,persistedStamp('drive-save')));
    putStamp('drive-last-ok',Date.now());
    refreshSaveStatus();
    if(!silent) alert('اترفع للدرايف');
    if(backupPending() && (stampNow<savedRevision() || (item.at && !qRead()))) flushBackupQueue(true);
  }).catch(function(){
    DRIVE_FLUSHING=false;
    refreshSaveStatus();
    if(!silent) alert('اتحفظ على الجهاز، بس الرفع للدرايف ما تمش. راجع النت أو أعد ربط نفس حساب جوجل.');
  });
}
window.addEventListener('online',function(){flushBackupQueue(true);});
window.addEventListener('focus',function(){flushBackupQueue(true);});
setTimeout(function(){flushBackupQueue(true);},2500);
function withPhotos(o){
  var copy = JSON.parse(JSON.stringify(o));
  function put(ref){ return photoSrc(ref) || ''; }
  (copy.nodes||[]).forEach(function(n){
    if(n.logoImg) n.logoImg = put(n.logoImg);
    if(n.sealImg) n.sealImg = put(n.sealImg);
    if(n.photoImg) n.photoImg = put(n.photoImg);
    if(Array.isArray(n.gallery)) n.gallery = n.gallery.map(put).filter(function(x){ return !!x; });
  });
  if(copy.admin){
    if(copy.admin.photo) copy.admin.photo = put(copy.admin.photo);
    if(copy.admin.logo) copy.admin.logo = put(copy.admin.logo);
    if(copy.admin.reportLogo) copy.admin.reportLogo = put(copy.admin.reportLogo);
  }
  return copy;
}
function exportData(){
  download('karm-elrab-' + stamp() + '.json', JSON.stringify(withPhotos(S), null, 2), 'application/json');
  S.lastBackup = Date.now(); saveData(); render();
  alert('النسخة نزلت على جهازك.\nاحفظها في الدرايف أو ابعتها لنفسك.');
}
function tableRows(){
  var head = ['المنطقة','المركز','القرية / الحي','الكنيسة','الراعي','التليفون','إيميل الراعي','لجنة الكنيسة','أسر','أفراد','رجال','نساء','أطفال','شباب','شمامسة','آخر تحديث','الاعتماد'];
  var rows = [head];
  S.nodes.filter(function(n){ return n.type==='region'; }).forEach(function(r){
    var rt = totals(r.id);
    rows.push([r.name,'','','','','','','', rt.families, rt.individuals, rt.men, rt.women, rt.children, rt.youth, rt.deacons, arDate(r.updatedAt),'']);
    kids(r.id).forEach(function(c){
      var cs = c.stats;
      rows.push([r.name, c.name, '', c.church||'', c.priest, c.phone, c.email||'', (c.committee||[]).filter(function(x){return x&&x.trim();}).join(' — '), cs.families, cs.individuals, cs.men, cs.women, cs.children, cs.youth, cs.deacons, arDate(c.updatedAt), c.approvedAt?arDate(c.approvedAt):'']);
      kids(c.id).forEach(function(v){
        var vs = v.stats;
        rows.push([r.name, c.name, v.name, v.church||'', v.priest, v.phone, v.email||'', (v.committee||[]).filter(function(x){return x&&x.trim();}).join(' — '), vs.families, vs.individuals, vs.men, vs.women, vs.children, vs.youth, vs.deacons, arDate(v.updatedAt), v.approvedAt?arDate(v.approvedAt):'']);
      });
    });
  });
  rows.push([]);
  rows.push(['خدمات الرعية (أعداد داخل الرعيّة، مش زيادة على الأفراد)']);
  rows.push(['المنطقة','المركز','القرية / الحي','الخدمة','المسؤول','عدد الخدام','عدد المخدومين']);
  S.nodes.filter(function(n){ return n.type==='region'; }).forEach(function(r){
    kids(r.id).forEach(function(c){
      (c.svcList||[]).forEach(function(x){ if(x.name) rows.push([r.name, c.name, '', x.name, x.leader||'', x.servants||0, x.served||0]); });
      kids(c.id).forEach(function(v){
        (v.svcList||[]).forEach(function(x){ if(x.name) rows.push([r.name, c.name, v.name, x.name, x.leader||'', x.servants||0, x.served||0]); });
      });
    });
  });
  return rows;
}
function csvText(rows){
  return '\uFEFF' + rows.map(function(r){
    return r.map(function(v){
      var t = String(v==null?'':v);
      return /[",\n\r]/.test(t) ? '"' + t.replace(/"/g,'""') + '"' : t;
    }).join(',');
  }).join('\r\n');
}
function tsvText(rows){
  return rows.map(function(r){ return r.map(function(v){ return String(v==null?'':v).replace(/[\t\n]/g,' '); }).join('\t'); }).join('\n');
}
function exportExcel(){
  download('karm-elrab-' + stamp() + '.csv', csvText(tableRows()), 'text/csv;charset=utf-8');
  alert('ملف الإكسل نزل على جهازك. بيفتح في Excel أو Google Sheets زي ما هو.');
}
function copyTable(){
  var t = tsvText(tableRows());
  function ok(){ alert('الجدول اتنسخ كله. افتح شيت فاضي واضغط لصق.'); }
  function fallback(){
    var ta = document.createElement('textarea');
    ta.value = t; ta.style.position = 'fixed'; ta.style.top = '-1000px';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); ok(); }catch(e){ alert('مش قادر أنسخ. استخدم زرار Excel.'); }
    ta.remove();
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(t).then(ok, fallback);
  } else fallback();
}
function importData(file){
  var rd = new FileReader();
  rd.onload = async function(){
    try{
      var d = JSON.parse(rd.result);
      if(!d || !d.nodes || !d.nodes.length) throw new Error('الملف مش فيه بيانات');
      var when = d.updatedAt ? arDateTime(d.updatedAt) : 'غير معروف';
      var cnt = (d.nodes||[]).length;
      var mine = Number(S.updatedAt || 0);
      var theirs = Number(d.updatedAt || 0);
      var older = theirs && mine && theirs < mine - 60000;
      var warn = older
        ? ('\n\n⚠ الملف ده أقدم من اللي عندك دلوقتي (آخر تعديل عندك: ' + arDateTime(mine) + '). لو رجّعته هتخسر أحدث تعديلاتك.')
        : '';
      if(!(await uiConfirm('الملف ده آخر تعديل عليه: ' + when + ' — عدد السجلات: ' + cnt + '.' + warn + '\n\nهيتم استبدال كل البيانات الحالية باللي في الملف (وهنحفظ نسخة أمان من اللي عندك قبلها). متأكد؟'))) return;
      snapshot('قبل الاسترجاع');
      S = fix(d); saveData();
      photosLoadAll().then(photosMigrate).then(function(){ render(); }).catch(function(){ render(); });
      alert('تم الاسترجاع: ' + S.nodes.length + ' سجل.');
    }catch(e){ alert('مش قادر أقرأ الملف: ' + e.message); }
  };
  rd.readAsText(file);
}

/* ---------- الفلاتر ---------- */
function bindFilterInputs(){
  if(route().name !== 'search') return;
  var map = { q:'q', fType:'type', fRegion:'region', famMin:'famMin', famMax:'famMax', indMin:'indMin', indMax:'indMax' };
  Object.keys(map).forEach(function(elId){
    var el = document.getElementById(elId);
    if(!el) return;
    el.addEventListener('input', function(){
      window.F[map[elId]] = el.value;
      // حفظ مؤجل + رسم مرة واحدة بعد ما يوقف كتابة (مش مع كل حرف)
      if(window.__fTimer) clearTimeout(window.__fTimer);
      window.__fTimer = setTimeout(function(){
        var act = document.activeElement;
        var actId = act && act.id ? act.id : null;
        var selStart = act && act.selectionStart !== undefined ? act.selectionStart : null;
        var scroll = window.scrollY;
        render();
        window.scrollTo(0, scroll);
        if(actId){
          var again = document.getElementById(actId);
          if(again && again.focus){ again.focus(); try{ if(selStart !== null) again.setSelectionRange(selStart, selStart); }catch(e){} }
        }
      }, 220);
    });
  });
  [['noPriest','noPriest'],['stale','stale'],['unapproved','unapproved']].forEach(function(pair){
    var el = document.getElementById(pair[0]);
    if(el) el.addEventListener('change', function(){ window.F[pair[1]] = el.checked; render(); });
  });
}

/* ---------- البحث بالصوت ---------- */
function setupVoice(){
  var btn = document.getElementById('micBtn');
  if(!btn) return;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ btn.style.display = 'none'; return; }
  btn.addEventListener('click', function(){
    try{
      var rec = new SR();
      rec.lang = 'ar-EG';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      btn.classList.add('rec');
      rec.onresult = function(ev){
        var said = ev.results[0][0].transcript || '';
        window.F.q = said.trim();
        render();
        var hits = allPlaces().filter(function(n){ return n.name.indexOf(window.F.q) > -1; });
        if(hits.length === 1){ location.hash = '#/n/' + hits[0].id; }
      };
      rec.onerror = function(){ alert('مش سمعتك. جرّب تاني أو اكتب الاسم.'); };
      rec.onend = function(){ btn.classList.remove('rec'); };
      rec.start();
    }catch(e){ alert('البحث بالصوت مش متاح هنا. اكتب الاسم.'); }
  });
}

/* ---------- الأحداث ---------- */
document.addEventListener('click', async function(ev){
  var el = ev.target.closest('[data-act]');
  if(!el) return;
  var act = el.getAttribute('data-act');
  var id = el.getAttribute('data-id');
  if(['save-eparchy','save-subtitle','save-loc','my-loc','do-quick-add','save-rename','do-move','del','fix-stats','approve','need-toggle','inbox-apply','inbox-reject','inbox-read'].indexOf(act)>=0 && !mainSaveGate()) return;

  if(act === 'go'){ go(el.getAttribute('data-to')); return; }
  if(act === 'back'){ history.length > 1 ? history.back() : go('#/'); return; }
  if(act === 'close-sheet'){ closeSheet(); return; }
  if(act === 'theme'){ toggleTheme(); return; }
  if(act === 'lang'){ nextLang(); return; }
  if(act === 'sch-row-add'){
    var d0 = el.getAttribute('data-day');
    var box = document.querySelector('#schEdit .schrows[data-day="'+d0+'"]');
    if(box) box.insertAdjacentHTML('beforeend', schEditRowHtml(Number(d0), null));
    return;
  }
  if(act === 'sch-row-del'){ var rr = el.closest('.schrow'); if(rr) rr.remove(); return; }
  if(act === 'sch-add'){ schedSheet(el.getAttribute('data-id'), Number(el.getAttribute('data-day'))); return; }
  if(act === 'sch-del'){
    var sn3 = byId(el.getAttribute('data-id'));
    if(sn3){ sn3.sched = (sn3.sched||[]).filter(function(x){ return x.id !== el.getAttribute('data-sch'); }); sn3.updatedAt = Date.now(); saveData(); render(); }
    return;
  }
  if(act === 'toggle'){
    var tid = el.getAttribute('data-id');
    var tn = byId(tid);
    var cur = (tn && tn.type !== 'village') ? (window.EXP[tid] !== false) : !!window.EXP[tid];
    window.EXP[tid] = !cur;
    render();
    return;
  }
  if(act === 'add'){ addNameSheet(el.getAttribute('data-type'), el.getAttribute('data-parent'), el.getAttribute('data-kind')); return; }
  if(act === 'add-kind'){ kindSheet(el.getAttribute('data-parent')); return; }
  if(act === 'quick-add'){ quickAddSheet(el.getAttribute('data-type'), el.getAttribute('data-parent')); return; }
  if(act === 'do-quick-add'){
    var qSelType = (document.getElementById('qtype') || {}).value || 'region';
    var qKindSel = (qSelType === 'villageHay') ? 'حي' : 'قرية';
    var qType = (qSelType === 'villageHay') ? 'village' : qSelType;
    var regEl = document.getElementById('qregion');
    var cenEl = document.getElementById('qcenter');
    var qPid = null;
    if(qType === 'center'){
      qPid = (regEl && regEl.value) || null;
      if(!qPid){ alert('اختار «تبع منطقة إيه» الأول.'); return; }
    } else if(qType === 'village'){
      qPid = (cenEl && cenEl.value) || null;
      if(!qPid){ alert('اختار «تبع منطقة إيه» و«تبع مركز إيه» الأول.'); return; }
    }
    var qParent = qPid ? byId(qPid) : null;
    var raw = (document.getElementById('qnames').value || '');
    var names = raw.split(/[\n\r،,;]+/).map(function(x){ return x.trim(); }).filter(Boolean);
    if(!names.length){ alert('اكتب اسم واحد على الأقل.'); return; }
    var qKind = qKindSel;
    var norm = function(s){ return String(s||'').replace(/\s+/g,' ').trim(); };
    var existing = {};
    S.nodes.forEach(function(x){ if((x.parentId||null) === (qPid||null) && x.type === qType) existing[norm(x.name)] = true; });
    var added = 0, dup = 0;
    pushUndo('إضافة ' + names.length + ' اسم');
    names.forEach(function(nm){
      var key = norm(nm);
      if(!key || existing[key]){ if(key) dup++; return; }
      existing[key] = true; added++;
      var node = { id:uid(), type:qType, parentId:qPid, name:nm, church:'', priest:'', phone:'',
        stats:blankStats(), statsPrev:blankStats(), services:blankServices(), needsList:[], note:'',
        lat:null, lng:null, approvedAt:null, updatedAt:Date.now(), demo:false };
      if(qType === 'village') node.kind = qKind;
      S.nodes.push(node);
    });
    if(!added){ if(typeof UNDO_STACK!=='undefined' && UNDO_STACK.length) UNDO_STACK.pop(); closeSheet(); render(); alert('كل الأسماء دي موجودة قبل كده — مفيش جديد اتضاف.'); return; }
    if(typeof UNDO_STACK!=='undefined' && UNDO_STACK.length) UNDO_STACK[UNDO_STACK.length-1].label = 'إضافة ' + added + ' ' + TYPES[qType].plural + (dup ? ' (اتجاهل ' + dup + ' مكرر)' : '');
    logAdd(qPid||'', 'إضافة سريعة', 'أضاف '+added+' '+TYPES[qType].label+' بالاسم' + (dup ? ' (اتجاهل '+dup+' مكرر)' : ''));
    if(!saveWorkspace()) return; closeSheet(); render();
    alert('اتضافوا: ' + added + (dup ? '\nاتجاهل: ' + dup + ' اسم مكرر كان موجود قبل كده.' : ''));
    return;
  }
  if(act === 'edit'){ var n = byId(id); if(n) nodeForm(n); return; }
  if(act === 'move'){ var m = byId(id); if(m) moveSheet(m); return; }
  if(act === 'do-move'){
    var nn = byId(id); var to = document.getElementById('moveTo');
    if(nn && to && to.value){
      pushUndo('نقل ' + nn.name);
      nn.parentId = to.value; nn.updatedAt = Date.now();
      logAdd(nn.id, 'نقل', 'نقل '+nn.name+' تحت '+((byId(to.value)||{}).name||''));
      if(!saveWorkspace()) return; closeSheet(); render();
    }
    return;
  }
  if(act === 'del'){
    var d = byId(id); if(!d) return;
    var count = descendants(id).length;
    var msg = 'تحذف «' + d.name + '»؟' + (count ? '\nومعاه ' + count + ' سجل تاني تحته.' : '');
    if(await uiConfirm(msg)){
      pushUndo('حذف ' + d.name);
      var doomed = descendants(id).map(function(x){ return x.id; });
      logAdd('', 'حذف', 'حذف '+d.name + (count?(' و'+count+' سجل تحته'):''));
      S.nodes = S.nodes.filter(function(x){ return x.id !== id && doomed.indexOf(x.id) === -1; });
      if(!saveWorkspace()) return; go('#/'); render();
    }
    return;
  }
  if(act === 'fix-stats'){
    var fs2 = byId(id);
    if(fs2){ pushUndo('تصحيح أفراد ' + fs2.name); fs2.stats.individuals = catSum(fs2.stats); fs2.updatedAt = Date.now();
      logAdd(fs2.id,'تصحيح','ظبط الأفراد على مجموع الفئات ('+fs2.stats.individuals+')');
      if(!saveWorkspace()) return; render(); }
    return;
  }
  if(act === 'approve'){
    var a = byId(id); if(!a) return;
    pushUndo((a.approvedAt ? 'إلغاء اعتماد ' : 'اعتماد ') + a.name);
    if(a.approvedAt){ a.approvedAt = null; logAdd(a.id,'إلغاء اعتماد','ألغى اعتماد '+a.name); }
    else { a.approvedAt = Date.now(); logAdd(a.id,'اعتماد','اعتمد بيانات '+a.name); }
    if(!saveWorkspace()) return; render(); return;
  }
  if(act === 'need-toggle'){
    var p = byId(id); var nid = el.getAttribute('data-nid');
    if(p){
      p.needsList.forEach(function(x){ if(x.id === nid){ x.status = x.status === 'done' ? 'open' : 'done'; logAdd(p.id,'احتياج',(x.status==='done'?'تم':'اتفتح')+': '+x.text); } });
      if(!saveWorkspace()) return; render();
    }
    return;
  }
  if(act === 'svc-add'){
    var sbox = document.getElementById('svcRows');
    if(sbox){ var t2 = document.createElement('div'); t2.innerHTML = svcRowEdit({ id:uid(), name:'', leader:'', servants:0, served:0, youth:0, fixed:false }); sbox.appendChild(t2.firstChild); }
    return;
  }
  if(act === 'svc-del'){
    var srow = el.closest('.svcedit'); if(srow) srow.remove(); return;
  }
  if(act === 'ne-add'){
    var box = document.getElementById('needsRows');
    if(box){
      var tmp = document.createElement('div');
      tmp.innerHTML = needRowEdit({ id:uid(), text:'', type:'other', status:'open' });
      box.appendChild(tmp.firstChild);
    }
    return;
  }
  if(act === 'ne-del'){
    var row = el.closest('.neededit');
    if(row) row.remove();
    return;
  }
  if(act === 'set-loc'){
    var ln = byId(id); if(!ln) return;
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>موقع: '+esc(ln.name)+'</h3><button data-act="close-sheet">✕</button></div>' +
      '<div class="muted" style="margin-bottom:10px">من جوجل مابس: دوس مطول على المكان ← «مشاركة» ← «نسخ الرابط»، والصقه هنا.</div>' +
      '<label class="f"><span>رابط أو إحداثيات</span><input type="text" id="locVal" dir="ltr" value="'+(ln.lat!==null&&ln.lat!==undefined&&ln.lat!==''?(ln.lat+', '+ln.lng):'')+'" placeholder="26.855, 31.360"></label>' +
      '<button class="btn primary block" data-act="save-loc" data-id="'+ln.id+'">حفظ الموقع</button>');
    return;
  }
  if(act === 'save-loc'){
    var sn = byId(id); var v = document.getElementById('locVal').value;
    var ll = parseLatLng(v);
    if(!sn) return;
    if(ll){ sn.lat = ll.lat; sn.lng = ll.lng; logAdd(sn.id,'موقع','حدّد موقع '+sn.name); if(saveWorkspace()){ closeSheet(); render(); } }
    else alert('مش لاقي إحداثيات في الكلام ده. جرّب تلصق رابط جوجل مابس أو رقمين زي: 26.855, 31.360');
    return;
  }
  if(act === 'clear-demo'){
    if(!(await uiConfirm('هيتمسح كل السجلات اللي اتضافت للتجربة. متأكد؟'))) return;
    pushUndo('مسح بيانات التجربة');
    S.nodes = S.nodes.filter(function(x){ return !x.demo; });
    saveData(); render(); return;
  }
  if(act === 'rename-eparchy'){
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>اسم المطرانية</h3><button data-act="close-sheet">✕</button></div>' +
      '<label class="f"><span>الاسم</span><input type="text" id="epName" value="'+esc(S.eparchy)+'"></label>' +
      '<button class="btn primary block" data-act="save-eparchy">حفظ</button>');
    return;
  }
  if(act === 'rename-subtitle'){
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>السطر اللي تحت الاسم</h3><button data-act="close-sheet">✕</button></div>' +
      '<label class="f"><span>النص</span><input type="text" id="subVal" value="'+esc(appSub())+'"></label>' +
      '<div class="hint">ده السطر اللي بيظهر تحت «'+esc(APP_NAME)+'» في الصفحة الرئيسية.</div>' +
      '<button class="btn primary block" data-act="save-subtitle">حفظ</button>');
    return;
  }
  if(act === 'save-subtitle'){
    var sv = (document.getElementById('subVal').value || '').trim();
    S.subtitle = sv || APP_SUB;
    logAdd('','اسم','غيّر السطر التعريفي إلى '+S.subtitle);
    if(saveWorkspace()){ closeSheet(); render(); }
    return;
  }
  if(act === 'save-eparchy'){
    var val = (document.getElementById('epName').value || '').trim();
    if(val){ S.eparchy = val; logAdd('','اسم','غيّر اسم المطرانية إلى '+val); if(saveWorkspace()){ closeSheet(); render(); } }
    return;
  }
  if(act === 'share-backup'){ driveBackup(); return; }
  if(act === 'drive-list'){ driveList(); return; }
  if(act === 'drive-restore'){
    driveRestore(el.getAttribute('data-fid'));
    return;
  }
  if(act === 'drive-link'){
    if(DEMO||route().name==='fill') return;
    if(window.KARM_DRIVE && window.KARM_DRIVE.link){
      window.KARM_DRIVE.link().then(function(){ S.driveLinked = true; if(route().name==='more' && document.getElementById('sheetWrap').hidden) render(); refreshSaveStatus(); flushBackupQueue(true); })
        .catch(function(err){
          if(err && err.message==='link-cancelled') return;
          refreshSaveStatus();
          alert(err && err.message==='wrong-account' ? 'المتصفح ده مربوط بحساب جوجل تاني. اختار نفس الحساب، أو استخدم ملف متصفح منفصل للمطرانية التانية. بياناتك ما اتنقلتش.' : 'ربط جوجل ما تمش. جرّب تاني من «المزيد».'); });
    } else {
      S.driveLinked = false; saveData(); render();
      alert('الربط بالدرايف لسه محتاج إعداد تسجيل دخول جوجل على السيرفر (شغال عليه).\nنسختك على الموبايل محفوظة ومش هتضيع، والزرار هيفضل موجود هنا.');
    }
    return;
  }
  if(act === 'toggle-church'){
    if(!window.CH) window.CH = {};
    window.CH[id] = !window.CH[id];
    render();
    return;
  }
  if(act === 'rename'){
    var rn = byId(id); if(!rn) return;
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>تغيير الاسم</h3><button data-act="close-sheet">✕</button></div>' +
      '<label class="f"><span>الاسم الجديد</span><input type="text" id="rnVal" value="'+esc(rn.name)+'"></label>' +
      '<button class="btn primary block" data-act="save-rename" data-id="'+rn.id+'">حفظ الاسم</button>');
    return;
  }
  if(act === 'save-rename'){
    var sn2 = byId(id); if(!sn2) return;
    var nv = (document.getElementById('rnVal').value || '').trim();
    if(!nv){ alert('اكتب الاسم.'); return; }
    var oldName = sn2.name;
    sn2.name = nv; sn2.updatedAt = Date.now();
    logAdd(sn2.id, 'تعديل', 'غيّر الاسم: '+oldName+' ← '+nv);
    if(!saveWorkspace()) return; closeSheet(); render();
    return;
  }
  if(act === 'export'){ exportData(); return; }
  if(act === 'excel'){ exportExcel(); return; }
  if(act === 'copy-table'){ copyTable(); return; }
  if(act === 'import'){ document.getElementById('importFile').click(); return; }
  if(act === 'go-more'){ go('#/more'); return; }
  if(act === 'go-activate'){ go('#/activate'); return; }
  if(act === 'copy-req'){ copyText(licRequestCode()); return; }
  if(act === 'own-open'){
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>أنا صاحب البرنامج</h3><button data-act="close-sheet">✕</button></div>' +
      '<div class="muted" style="margin-bottom:8px">اكتب كلمة السر بتاعة صاحب البرنامج. الجهاز ده هيفتح على طول من غير كود.</div>' +
      '<label class="f"><span>كلمة السر</span><input id="ownPass" type="password" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
      '<div id="ownMsg" class="loc-msg" style="display:none"></div>' +
      '<button class="btn primary block" data-act="own-try">افتح البرنامج</button>');
    return;
  }
  if(act === 'own-try'){
    var ownInp = document.getElementById('ownPass');
    var ownVal = ownInp ? ownInp.value : '';
    if(ownInp) ownInp.value = '';
    var ownMsgEl = document.getElementById('ownMsg');
    if(ownMsgEl){ ownMsgEl.style.display = 'block'; ownMsgEl.className = 'loc-msg'; ownMsgEl.textContent = 'بنتأكد…'; }
    licOwnerUnlock(ownVal).then(function(r){
      if(r === true){
        closeSheet();
        render();
        alert('تم. الجهاز ده بقى جهاز صاحب البرنامج — بيفتح على طول من غير كود.');
      } else if(r === 'limit'){
        if(ownMsgEl){ ownMsgEl.className = 'loc-msg bad'; ownMsgEl.textContent = 'محاولات كتير. استنى ١٠ دقايق وجرب تاني.'; }
      } else {
        if(ownMsgEl){ ownMsgEl.className = 'loc-msg bad'; ownMsgEl.textContent = 'كلمة السر مش مظبوطة.'; }
      }
    });
    return;
  }
  if(act === 'lic-activate'){
    var ci = document.getElementById('licCode');
    var cv = ci ? ci.value : '';
    if(!cv || cv.trim().length < 10){ licMsg('الصق كود التفعيل الأول.', false); return; }
    activateLicense(cv); return;
  }
  if(act === 'archive-del'){
    var dy = el.getAttribute('data-year');
    if(!(await uiConfirm('تحذف أرشيف سنة ' + dy + '؟'))) return;
    S.archive = (S.archive||[]).filter(function(a){ return a.year !== dy; });
    saveData(); render(); return;
  }
  if(act === 'del-gallery'){
    var gn = byId(el.getAttribute('data-id')), gi = Number(el.getAttribute('data-idx'));
    if(gn && gn.gallery && gn.gallery[gi] != null){
      var old = gn.gallery.splice(gi,1)[0];
      if(photoIsRef(old)) photoDel(String(old).slice(2)).catch(function(){});
      saveData(); render();
    }
    return;
  }
  if(act === 'import-csv'){ document.getElementById('csvFile').click(); return; }
  if(act === 'download-template'){
    download('كرم-الرب-تمبلت-الاستيراد.xlsx', buildTemplateXlsx(), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    return;
  }
  if(act === 'my-loc'){
    var btn = document.getElementById('locBtn');
    if(!navigator.geolocation){ locMsgShow('المتصفح ده مش بيدعم تحديد الموقع.', false); return; }
    if(btn){ btn.disabled = true; btn.textContent = 'بيحدد موقعك…'; }
    locMsgShow('بندوّر على موقعك…', true);
    navigator.geolocation.getCurrentPosition(function(pos){
      var la = pos.coords.latitude.toFixed(6), ln = pos.coords.longitude.toFixed(6);
      var inp = document.getElementById('locInput');
      if(inp) inp.value = la + ', ' + ln;
      var f = document.getElementById('nodeForm');
      var nid = f ? (f.getAttribute('data-id') || '') : '';
      var n = nid ? byId(nid) : null;
      if(n){
        var oldLat=n.lat, oldLng=n.lng, oldLog=S.log.slice();
        n.lat = Number(la); n.lng = Number(ln); n.updatedAt = Date.now();
        logAdd(n.id, 'تعديل', 'حدّد موقع ' + n.name);
        if(!saveWorkspace()){ n.lat=oldLat; n.lng=oldLng; S.log=oldLog; locMsgShow('الموقع اتحدد لكن ما اتحفظش على الجهاز.', false); return; }
        locMsgShow('اتسجّل الموقع ✓ ' + la + ', ' + ln + ' — الصفحة هتفضل مفتوحة زي ما هي.', true);
        _needRenderOnClose = true;
      } else {
        locMsgShow('الموقع اتحدد ✓ ' + la + ', ' + ln + ' — هيتربط بالسجل أول ما تحفظ.', true);
      }
      if(btn){ btn.disabled = false; btn.textContent = 'تحديث الموقع'; }
    }, function(err){
      if(btn){ btn.disabled = false; btn.textContent = 'حاول تاني'; }
      locMsgShow('مقدرتش أحدد الموقع. لازم تسمح للمتصفح بالوصول للموقع، وبعدها دوس «حاول تاني».', false);
    }, { enableHighAccuracy:true, timeout:20000, maximumAge:0 });
    return;
  }
  if(act === 'fill-link'){ fillCreateLink(el.getAttribute('data-id'), Number(el.getAttribute('data-days'))||FILL_DAYS_DEFAULT); return; }
  if(act === 'fill-links-all'){ fillAllLinks(); return; }
  if(act === 'fill-pdf'){
    var pdf = fillReadPayload(el.getAttribute('data-tk') || '');
    if(!pdf || fillExpired(pdf)) return;
    var draft = fillCollectForm();
    if(!draft.who){ fillSetMsg('اكتب اسم الكاهن قبل حفظ PDF.', 'err'); document.getElementById('fWho').focus(); return; }
    var old = document.getElementById('fillPrint');
    if(old) old.remove();
    document.body.insertAdjacentHTML('beforeend', fillPrintHtml(pdf, draft));
    document.body.classList.add('fill-print-mode');
    busyShow('جاري تحضير التقرير…');
    setTimeout(karmPrint, 80);
    return;
  }
  if(act === 'fill-save'){
    var tkv0 = el.getAttribute('data-tk') || '';
    var pay0 = fillReadPayload(tkv0);
    if(!pay0){ alert('اللينك مش مظبوط.'); return; }
    var okSave = fillSaveDraft(pay0.v, fillCollectForm());
    fillSetMsg(okSave ? 'اتحفظ على جهازك. تقدر تقفل وترجع تكمل من نفس اللينك.' : 'المساحة على جهازك مليت — نزّل نسخة من البيانات.', okSave ? '' : 'err');
    return;
  }
  if(act === 'fill-submit'){
    var tkv = el.getAttribute('data-tk') || '';
    var pay = fillReadPayload(tkv);
    if(!pay){ alert('اللينك مش مظبوط.'); return; }
    fillSubmit(pay.v, pay);
    return;
  }
  if(act === 'fill-addmon'){
    var box = document.getElementById('fillMon');
    if(box){
      var d = document.createElement('div');
      d.className = 'frow';
      d.innerHTML = '<input class="f-mn" placeholder="اسم الرهبنة"><button class="btn sm ghost" data-act="fill-delmon" type="button">حذف</button>';
      box.appendChild(d);
    }
    return;
  }
  if(act === 'fill-delmon'){
    var rw = el.closest ? el.closest('.frow') : null;
    if(rw && rw.parentNode) rw.parentNode.removeChild(rw);
    return;
  }
  if(act === 'copy-loc'){
    var ln = byId(el.getAttribute('data-id'));
    if(ln && ln.lat != null) copyText(Number(ln.lat).toFixed(5) + ', ' + Number(ln.lng).toFixed(5));
    return;
  }
  if(act === 'fill-geo'){
    var st = document.getElementById('fillGeoState');
    if(!navigator.geolocation){ if(st){ st.className='loc-msg bad'; st.textContent='المتصفح ده مش بيدعم تحديد الموقع. الفورم شغال من غير موقع.'; } return; }
    if(st){ st.className='loc-msg'; st.textContent='بنحدد موقعك… اسمح للمتصفح بالوصول للموقع.'; }
    navigator.geolocation.getCurrentPosition(function(pos){
      FILL_GEO = { lat: Number(pos.coords.latitude.toFixed(6)), lng: Number(pos.coords.longitude.toFixed(6)) };
      if(st){ st.className='loc-msg ok'; st.textContent='الموقع اتسجل ✓ ' + FILL_GEO.lat + ', ' + FILL_GEO.lng; }
    }, function(err){
      if(st){ st.className='loc-msg bad'; st.textContent='من غير موقع — تقدر تبعت الاستمارة عادي.'; }
    }, { enableHighAccuracy:true, timeout:20000, maximumAge:0 });
    return;
  }
  if(act === 'fill-copy'){
    var ce = document.getElementById('fillCode');
    if(ce){ ce.focus(); ce.select(); copyText(ce.value); }
    return;
  }
  if(act === 'fill-svc-add'){
    var box = document.getElementById('fillSvc');
    if(box){
      var d = document.createElement('div');
      d.className = 'frow';
      d.innerHTML = '<input class="f-nm" placeholder="اسم الخدمة"><div class="ne-row">' +
        '<label class="svf"><span>المسؤول</span><input class="f-ld"></label>' +
        '<label class="svf"><span>خدام</span><input class="f-sv" type="number" min="0"></label>' +
        '<label class="svf"><span>مخدومين</span><input class="f-sd" type="number" min="0"></label></div>' +
        '<button type="button" class="mini danger" data-act="fill-svc-del">✕</button>';
      box.appendChild(d);
    }
    return;
  }
  if(act === 'fill-svc-del'){ var r1 = el.closest ? el.closest('.frow') : null; if(r1 && r1.parentNode) r1.parentNode.removeChild(r1); return; }
  if(act === 'fill-sch-add'){
    var day = el.closest ? el.closest('.schday') : null;
    if(day){
      var rows = day.querySelector('.schrows');
      var r = document.createElement('div');
      r.className = 'frow';
      r.innerHTML = '<label class="svf"><span>الساعة</span><input class="f-tm" type="time" value="18:00"></label>' +
        '<input class="f-nm" placeholder="اسم الموعد"><button type="button" class="mini danger" data-act="fill-sch-del">✕</button>';
      rows.appendChild(r);
    }
    return;
  }
  if(act === 'fill-sch-del'){ var r2 = el.closest ? el.closest('.frow') : null; if(r2 && r2.parentNode) r2.parentNode.removeChild(r2); return; }
  if(act === 'fill-ne-add'){
    var nb = document.getElementById('fillNeeds');
    if(nb){
      var r3 = document.createElement('div');
      r3.className = 'frow';
      r3.innerHTML = '<input class="f-nt" placeholder="احتياج أو مشروع"><select class="f-ty">' +
        NEED_TYPES.map(function(t){ return '<option value="'+t[0]+'">'+t[1]+'</option>'; }).join('') +
        '</select><button type="button" class="mini danger" data-act="fill-ne-del">✕</button>';
      nb.appendChild(r3);
    }
    return;
  }
  if(act === 'fill-ne-del'){ var r4 = el.closest ? el.closest('.frow') : null; if(r4 && r4.parentNode) r4.parentNode.removeChild(r4); return; }
  if(act === 'fam-submit'){ famSubmit(el.getAttribute('data-b')); return; }
  if(act === 'fam-code'){ famSubmit(el.getAttribute('data-b')); return; }
  if(act === 'box-save'){ boxSave(); return; }
  if(act === 'box-pull'){ boxPull(true); return; }
  if(act === 'box-link'){ boxLink(el.getAttribute('data-id')); return; }
  if(act === 'fam-copy'){ var fc = document.getElementById('famCode'); if(fc){ fc.focus(); fc.select(); copyText(fc.value); } return; }
  if(act === 'fam-add-child'){ var cbox = document.getElementById('famChildren'); if(cbox) cbox.insertAdjacentHTML('beforeend', famChildRow()); return; }
  if(act === 'fam-add-phone'){ var pbox = document.getElementById('famPhones'); if(pbox) pbox.insertAdjacentHTML('beforeend', famPhoneRow()); return; }
  if(act === 'fam-del-row'){ var rr = el.closest('.frow'); if(rr) rr.remove(); return; }
  if(act === 'fam-link'){ boxLink(el.getAttribute('data-id')); return; }
  if(act === 'fam-preview'){ famPreview(); return; }
  if(act === 'fam-import'){ famImport(); return; }
  if(act === 'people-search'){ S.peopleQ = (document.getElementById('peopleQ')||{}).value || ''; render(); return; }
  if(act === 'fam-export'){ famExportCsv(el.getAttribute('data-id')); return; }
  if(act === 'inbox-read'){ inboxReadCode(); return; }
  if(act === 'inbox-apply'){ inboxApply(Number(el.getAttribute('data-row'))); return; }
  if(act === 'inbox-reject'){ inboxReject(Number(el.getAttribute('data-row'))); return; }
  if(act === 'link-copy'){ var ln = el.getAttribute('data-link') || ''; if(ln) copyText(ln); return; }
  if(act === 'link-new'){ fillCreateLink(el.getAttribute('data-id'), FILL_DAYS_DEFAULT); return; }
  if(act === 'undo'){ undoLast(); return; }
  if(act === 'reset-sheet'){ resetSheet(); return; }
  if(act === 'save-reset-pass'){ saveResetPass(); return; }
  if(act === 'do-reset'){ doReset(); return; }
  if(act === 'restore'){
    var idx = Number(el.getAttribute('data-idx'));
    if(await uiConfirm('ترجع للنسخة دي؟ أي تعديل بعدها هيتمسح.')){ if(restoreSnapshot(idx)){ alert('تم الرجوع.'); render(); } }
    return;
  }
  if(act === 'print' || act === 'share-report'){
    document.body.classList.remove('fill-print-mode');
    S.reportNo = (S.reportNo||0) + 1;
    var el2 = document.getElementById('repNo'); if(el2) el2.textContent = reportNo();
    logAdd('','تقرير','أصدر تقرير رقم '+reportNo());
    saveData();
    busyShow('جاري تحضير التقرير…',
      act === 'share-report'
        ? 'لما تفتح نافذة الطباعة اختار «حفظ كـ PDF» وبعدها شارك الملف. التقرير الكبير بياخد ثواني أطول.'
        : 'لما تفتح نافذة الطباعة اختار «حفظ كـ PDF». التقرير الكبير بياخد ثواني أطول — سيب الموبايل يخلّص.');
    setTimeout(function(){ karmPrint(); }, 60);
    return;
  }
  if(act === 'pick-photo'){ document.getElementById('photoFile').click(); return; }
  if(act === 'clear-photo'){ S.admin.photo = ''; saveData(); render(); return; }
  if(act === 'pick-logo'){ document.getElementById('logoFile').click(); return; }
  if(act === 'clear-logo'){ S.admin.logo = ''; saveData(); render(); return; }
  if(act === 'pick-report-logo'){ document.getElementById('reportLogoFile').click(); return; }
  if(act === 'clear-report-logo'){ S.admin.reportLogo = ''; saveData(); render(); return; }
  if(act === 'pick-node-img'){
    var inp = document.getElementById('nodeImgFile');
    var kk = el.getAttribute('data-kind');
    if(inp){
      inp.setAttribute('data-nid', id);
      inp.setAttribute('data-kind', kk);
      if(kk === 'gallery'){ inp.setAttribute('multiple','multiple'); } else { inp.removeAttribute('multiple'); }
      inp.value = '';
      inp.click();
    }
    return;
  }
  if(act === 'set-tpl'){ S.reportTemplate = Number(el.getAttribute('data-n'))||1; saveData(); render(); return; }
  if(act === 'set-scope-type'){
    S.reportScopeType = el.getAttribute('data-n') || 'eparchy';
    if(S.reportScopeType === 'priest'){
      var prs = priestNames();
      if(!S.reportScopePriest || prs.indexOf(S.reportScopePriest) < 0) S.reportScopePriest = prs[0] || '';
    } else if(S.reportScopeType !== 'eparchy'){
      var first = S.nodes.filter(function(n){ return n.type === S.reportScopeType; })[0];
      var cur = byId(S.reportScopeId);
      if(!cur || cur.type !== S.reportScopeType) S.reportScopeId = first ? first.id : '';
    }
    saveData(); render(); return;
  }
  if(act === 'set-report-mode'){ S.reportMode = (el.getAttribute('data-n') === 'numbers') ? 'numbers' : 'full'; saveData(); render(); return; }
  if(act === 'reset-filters'){
    window.EXP = {};
window.F = { q:'', type:'all', region:'', famMin:'', famMax:'', indMin:'', indMax:'', noPriest:false, stale:false, unapproved:false };
    render(); return;
  }
});

document.addEventListener('submit', function(ev){
  if(ev.target && ev.target.id === 'nodeForm'){ ev.preventDefault(); if(mainSaveGate()) saveNodeForm(ev.target); }
  if(ev.target && ev.target.id === 'addNameForm'){ ev.preventDefault(); if(mainSaveGate()) saveAddName(ev.target); }
  if(ev.target && ev.target.id === 'adminForm'){
    ev.preventDefault();
    if(!mainSaveGate()) return;
    var fd = new FormData(ev.target);
    var oldAdmin = Object.assign({},S.admin);
    S.admin.name = (fd.get('name')||'').trim();
    S.admin.title = (fd.get('title')||'').trim();
    S.admin.phone = (fd.get('phone')||'').trim();
    S.admin.signName = (fd.get('signName')||'').trim() || 'الأب شربل سمير';
    if(!saveWorkspace()){ S.admin=oldAdmin; return; }
    render(); alert('اتحفظ على الجهاز');
  }
});
document.addEventListener('change', function(ev){
  if(ev.target && ev.target.id === 'repScopeSel'){ S.reportScopeId = ev.target.value; saveData(); render(); return; }
  if(ev.target && ev.target.id === 'repPriestSel'){ S.reportScopePriest = ev.target.value; saveData(); render(); return; }
  if(ev.target && ev.target.id === 'importFile' && ev.target.files && ev.target.files[0]) importData(ev.target.files[0]);
  if(ev.target && ev.target.id === 'csvFile' && ev.target.files && ev.target.files[0]) importCSV(ev.target.files[0]);
  if(ev.target && ev.target.id === 'photoFile' && ev.target.files && ev.target.files[0]) shrinkPhoto(ev.target.files[0]);
  if(ev.target && ev.target.id === 'logoFile' && ev.target.files && ev.target.files[0]) shrinkPhoto(ev.target.files[0], 'logo');
  if(ev.target && ev.target.id === 'reportLogoFile' && ev.target.files && ev.target.files[0]) shrinkPhoto(ev.target.files[0], 'reportLogo');
  if(ev.target && ev.target.id === 'nodeImgFile' && ev.target.files && ev.target.files[0]){
    if(ev.target.getAttribute('data-kind') === 'gallery') nodeGallery(ev.target); else nodeImage(ev.target);
  }
});
function nodeImage(input){
  var nid = input.getAttribute('data-nid'), kind = input.getAttribute('data-kind');
  var node = byId(nid); if(!node) return;
  var file = input.files[0];
  var img = new Image(); var url = URL.createObjectURL(file);
  img.onload = function(){
    var max = 800, w = img.width, h = img.height;
    var k = Math.min(1, max/Math.max(w,h));
    var cv = document.createElement('canvas');
    cv.width = Math.round(w*k); cv.height = Math.round(h*k);
    var ctx = cv.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,cv.width,cv.height);
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    var data = cv.toDataURL('image/jpeg', 0.6);
    URL.revokeObjectURL(url);
    if(kind === 'gallery'){
      node.gallery = node.gallery || [];
      if(node.gallery.length >= 12){ alert('الحد الأقصى ١٢ صورة للكنيسة.'); return; }
    }
    photoSave(data).then(function(ref){
      if(kind === 'seal') node.sealImg = ref;
      else if(kind === 'photo') node.photoImg = ref;
      else if(kind === 'gallery') node.gallery.push(ref);
      else node.logoImg = ref;
      try{ saveData(); }catch(e){}
      render();
    }).catch(function(){ photoStoreErr(); });
  };
  img.onerror = function(){ alert('مش قادر أقرأ الصورة دي.'); };
  img.src = url;
}
function nodeGallery(input){
  var nid = input.getAttribute('data-nid');
  var node = byId(nid); if(!node) return;
  var files = Array.prototype.slice.call(input.files || []);
  if(!files.length) return;
  node.gallery = node.gallery || [];
  var room = 12 - node.gallery.length;
  if(room <= 0){ alert('الحد الأقصى ١٢ صورة للكنيسة.'); return; }
  files = files.slice(0, room);
  var done = 0;
  files.forEach(function(file){
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function(){
      var max = 800, w = img.width, h = img.height, k = Math.min(1, max/Math.max(w,h));
      var cv = document.createElement('canvas');
      cv.width = Math.round(w*k); cv.height = Math.round(h*k);
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,cv.width,cv.height);
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
      var durl = cv.toDataURL('image/jpeg', 0.6);
      URL.revokeObjectURL(url);
      photoSave(durl).then(function(ref){
        node.gallery.push(ref);
      }).catch(function(){ photoStoreErr(); }).then(function(){
        done++;
        if(done === files.length){ try{ saveData(); }catch(e){} render(); }
      });
    };
    img.onerror = function(){ URL.revokeObjectURL(url); done++; };
    img.src = url;
  });
}
function shrinkPhoto(file, kind){
  var img = new Image();
  var url = URL.createObjectURL(file);
  img.onload = function(){
    var max = kind === 'logo' ? 600 : 800, w = img.width, h = img.height;
    var k = Math.min(1, max/Math.max(w,h));
    var cv = document.createElement('canvas');
    cv.width = Math.round(w*k); cv.height = Math.round(h*k);
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    var data = (kind === 'logo' || kind === 'reportLogo') ? cv.toDataURL('image/png') : cv.toDataURL('image/jpeg', 0.62);
    URL.revokeObjectURL(url);
    photoSave(data).then(function(ref){
      if(kind === 'logo'){ S.admin.logo = ref; }
      else if(kind === 'reportLogo'){ S.admin.reportLogo = ref; }
      else { S.admin.photo = ref; }
      try{ saveData(); }catch(e){}
      render();
    }).catch(function(){ photoStoreErr(); });
  };
  img.onerror = function(){ alert('مش قادر أقرأ الصورة دي. جرّب صورة تانية.'); };
  img.src = url;
}
document.getElementById('sheetWrap').addEventListener('click', function(ev){
  if(ev.target.id === 'sheetWrap') closeSheet();
});
window.addEventListener('hashchange', render);
window.addEventListener('focus',function(){if(!DEMO&&route().name!=='fill'&&rolloverCensus()&&document.getElementById('sheetWrap').hidden)render();});

applyTheme();
if(route().name!=='fill'){
  if(!DEMO) rolloverCensus();
  autoSnapshot();
  photosLoadAll().then(function(){ return photosMigrate(); }).then(function(){ try{ render(); }catch(e){} }).catch(function(){ try{ render(); }catch(e){} });
}
render();
try{ flushBackupQueue(true); }catch(e){}
if(!DEMO && 'serviceWorker' in navigator && location.protocol.indexOf('http') === 0){
  window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
}

/* ---------- الدرايف: رفع النسخة بضغطة واحدة ---------- */
var DRIVE_CLIENT_ID = '1069364775527-coum7eu0r4mngbui973n3kdt0mnt9o53.apps.googleusercontent.com';
var DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
var DRIVE_FOLDER = 'كرم الرب';
window.KARM_DRIVE = (function(){
  var TKEY = KEY + ':drive-token-v2';
  var AKEY = KEY + ':drive-account-v2';
  function bound(){ try{ return localStorage.getItem(AKEY)||''; }catch(e){ return ''; } }
  function readTok(){
    try{
      var j = JSON.parse(sessionStorage.getItem(TKEY) || 'null');
      return (j && j.account && j.account === bound() && j.t && Date.now() < j.e - 60000) ? j.t : null;
    }catch(e){ return null; }
  }
  function driveJson(url,token,opts){
    opts = Object.assign({}, opts||{}); opts.cache='no-store'; opts.headers=Object.assign({},opts.headers||{},{Authorization:'Bearer '+token});
    return fetch(url,opts).then(function(r){
      if(!r.ok){ if(r.status===401) sessionStorage.removeItem(TKEY); throw new Error(r.status===401?'need-link':'drive-'+r.status); }
      return r.json();
    });
  }
  function bindToken(t,secs){
    return driveJson('https://www.googleapis.com/drive/v3/about?fields=user(permissionId)',t).then(async function(j){
      var id=j&&j.user&&j.user.permissionId;
      if(!id) throw new Error('identity');
      if(bound() && id!==bound()) throw new Error('wrong-account');
      if(!bound() && localStorage.getItem(KEY) && (S.nodes.length || S.lastBackup || S.driveLinked) && !(await uiConfirm('فيه بيانات محفوظة على المتصفح ده. اربط حساب جوجل الخاص بالبيانات دي فقط. لو ده حساب مطرانية تانية، استخدم ملف متصفح منفصل. هل الحساب المختار يخص البيانات الموجودة؟'))) throw new Error('link-cancelled');
      localStorage.setItem(AKEY,id);
      sessionStorage.setItem(TKEY, JSON.stringify({ t:t, e:Date.now()+(Number(secs)||3600)*1000, account:id }));
      return t;
    });
  }
  var gisLoading = null;
  function loadGis(){
    if(gisLoading) return gisLoading;
    gisLoading = new Promise(function(res, rej){
      if(window.google && google.accounts && google.accounts.oauth2) return res();
      var sc = document.createElement('script');
      sc.src = 'https://accounts.google.com/gsi/client';
      sc.async = true;
      sc.onload = function(){ res(); };
      sc.onerror = function(){ rej(new Error('gis-load')); };
      document.head.appendChild(sc);
    });
    return gisLoading;
  }
  function goAuth(){
    if(location.protocol !== 'http:' && location.protocol !== 'https:'){
      alert('ربط الدرايف بيشتغل من نسخة المتصفح. النسخة المحلية على الموبايل شغالة عادي، وتقدر تنزّل نسخة احتياطية وتستوردها.');
      return Promise.reject(new Error('need-browser'));
    }
    return loadGis().then(function(){
      return new Promise(function(res, rej){
        var done = false;
        var tc = google.accounts.oauth2.initTokenClient({
          client_id: DRIVE_CLIENT_ID,
          scope: DRIVE_SCOPE,
          callback: function(r){
            done = true;
            if(r && r.access_token){
              bindToken(r.access_token,r.expires_in).then(res,rej);
            } else { rej(new Error('no-token')); }
          },
          error_callback: function(e){
            done = true;
            rej(new Error((e && (e.type || e.message)) || 'auth-error'));
          }
        });
        try{ tc.requestAccessToken({ prompt:'select_account' }); }
        catch(e){ rej(e); }
      });
    });
  }
  function ensureFolder(tk){
    var q = encodeURIComponent("name='" + DRIVE_FOLDER + "' and mimeType='application/vnd.google-apps.folder' and 'me' in owners and trashed=false");
    return driveJson('https://www.googleapis.com/drive/v3/files?q='+q+'&fields=files(id,name,ownedByMe,shared)',tk).then(function(j){
      var pick=(j.files||[]).find(function(f){ return f.ownedByMe && f.shared===false; });
      if(pick) return pick.id;
      return driveJson('https://www.googleapis.com/drive/v3/files?fields=id,ownedByMe,shared',tk,{
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ name:DRIVE_FOLDER, mimeType:'application/vnd.google-apps.folder' })
      }).then(function(f){ if(!f.id || !f.ownedByMe || f.shared!==false) throw new Error('folder-failed'); return f.id; });
    });
  }
  function put(tk, fid, name, data){
    var b = 'karm' + Date.now();
    var body = '--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' +
        JSON.stringify({ name: name, parents: [fid] }) +
        '\r\n--' + b + '\r\nContent-Type: application/json\r\n\r\n' + data + '\r\n--' + b + '--';
    return fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + tk, 'Content-Type': 'multipart/related; boundary=' + b },
      body: body
    }).then(function(r){ return r.json(); }).then(function(j){
      if(!j || !j.id) throw new Error('upload-failed');
      return j;
    });
  }
  function link(){
    if(readTok()) return Promise.resolve(true);
    return goAuth().then(function(){ return true; });
  }
  function upload(name, data){
    var t = readTok();
    if(!t) return Promise.reject(new Error('need-link'));
    return ensureFolder(t).then(function(fid){ return put(t, fid, name, data); });
  }
  function listBackups(){
    var t = readTok();
    if(!t) return Promise.reject(new Error('need-link'));
    return ensureFolder(t).then(function(fid){
      var q = encodeURIComponent("'" + fid + "' in parents and 'me' in owners and trashed=false and mimeType='application/json'");
      return fetch('https://www.googleapis.com/drive/v3/files?q=' + q + '&orderBy=createdTime desc&pageSize=30&fields=files(id,name,createdTime,size)',
        { headers: { Authorization: 'Bearer ' + t } });
    }).then(function(r){ return r.json(); }).then(function(j){
      var files = (j && j.files) || [];
      return Promise.all(files.map(function(f){
        return fetch('https://www.googleapis.com/drive/v3/files/' + f.id + '?alt=media', { headers: { Authorization: 'Bearer ' + t } })
          .then(function(r){ return r.text(); })
          .then(function(txt){
            var d = null;
            try{ d = JSON.parse(txt); }catch(e){ d = null; }
            return { id:f.id, name:f.name, created:f.createdTime, size:Number(f.size)||0, raw:txt,
              nodes:(d && d.nodes) ? d.nodes.length : 0, updatedAt:(d && d.updatedAt) || 0 };
          })
          .catch(function(){ return { id:f.id, name:f.name, created:f.createdTime, size:Number(f.size)||0, nodes:0, updatedAt:0 }; });
      }));
    });
  }
  return { link: link, upload: upload, listBackups: listBackups, bound: bound, isLinked: function(){ return !!readTok(); } };
})();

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
  return { enc:enc, dec:dec, makeRequest:makeRequest, devOf:devOf, expMs:expMs, verifyActivation:verifyActivation, b64u:b64u, unb64u:unb64u };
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
function licActive(){ if(licIsOwner()) return true; return Number(S.lic && S.lic.exp) > 0 && Number(S.lic.exp) > Date.now(); }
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
function activateLicense(code){
  return A3LIB.verifyActivation(code, A3_APP, A3_PUB, A3LIB.devOf('karm_a3dev')).then(function(r){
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
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>تصفير البرنامج</h3><button data-act="close-sheet">✕</button></div>' +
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
function uiAlert(msg){ return uiModal({ text: msg, ok: 'تمام' }); }
function uiConfirm(msg){ return uiModal({ text: msg, ok: 'موافق', cancel: 'إلغاء' }); }
window.alert = function(m){ try{ uiAlert(m); }catch(e){} };
window.confirm = function(){ return false; };   /* أي نداء قديم لـconfirm يتلغي بأمان */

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
  KarmBox.set({ sheet:id[0], key:String(key).trim(), url:String(url).trim() });
  if(msg){ msg.className='loc-msg ok'; msg.textContent='الإعداد تم. بنتأكد من الاتصال…'; }
  KarmBox.check().then(function(){
    if(msg){ msg.className='loc-msg ok'; msg.textContent='الإعداد تم ✓ والاتصال بالصندوق شغال.'; }
    boxPull(true);
  }).catch(function(e){
    if(msg){ msg.className='loc-msg bad'; msg.textContent='الإعداد اتسجل، لكن الاتصال ما تمش ('+((e&&e.message)||'؟')+'). راجع المفتاح والرابط.'; }
  });
}
function boxPull(manual){
  if(!window.KarmBox || !KarmBox.has()){ if(manual) alert('اضبط الصندوق الأول من «المزيد».'); return; }
  if(navigator.onLine === false){ if(manual) alert('مفيش نت دلوقتي. الاستمارات هتظهر أول ما النت يرجع.'); return; }
  var after = Number(S.boxCursor)||0;
  KarmBox.pull(after).then(function(r){
    var items = r.items || [];
    if(!items.length && !manual) return;
    S.boxItems = S.boxItems || [];
    var seen = {}; S.boxItems.forEach(function(x){ seen[x.request] = 1; });
    var added = 0;
    items.forEach(function(it){
      if(!it || !it.request || seen[it.request]) return;
      if(!it.village || !byId(it.village)) return;
      seen[it.request] = 1; added++;
      S.boxItems.push({ request:it.request, village:it.village, kind:it.kind, at:Number(it.at)||Date.now(), data:it.data||{} });
    });
    S.boxCursor = Number(r.next)||after;
    if(added){ saveData(); }
    if(manual) alert(added ? ('اتضافت '+added+' استمارة.' ) : 'مفيش استمارات جديدة.');
    if(added || manual) render();
  }).catch(function(e){ if(manual) alert('التحديث ما تمش: '+((e&&e.message)||'حاول تاني')); });
}
function boxFamList(nodeId){
  return (S.boxItems||[]).filter(function(x){ return x.kind === 'family' && x.village === nodeId; }).map(function(x){
    var d = x.data || {};
    return { head:String(d.head||'بدون اسم'), mother:String(d.mother||''), members:String(d.members||''),
      children:(Array.isArray(d.children)?d.children:[]).map(function(c){ return { n:String((c&&c.n)||''), a:String((c&&c.a)||'') }; }),
      phones:(Array.isArray(d.phones)?d.phones:[]).map(String), address:String(d.address||''), notes:String(d.notes||''),
      at:x.at, fromBox:true };
  });
}
function boxLink(id){
  var n = byId(id); if(!n) return;
  if(!window.KarmBox || !KarmBox.has()){ alert('اضبط الصندوق الأول من «المزيد» ← إعداد الصندوق.'); return; }
  KarmBox.issue(n.id, 'family', FAM_DAYS).then(function(r){
    if(!r || typeof r.cap !== 'string') throw new Error('bad');
    var base = location.origin + location.pathname.replace(/[^/]*$/,'') + 'app.html';
    var pay = { v:n.id, name:n.name, church:n.church||'', ex:Number(r.expires)||(Date.now()+FAM_DAYS*86400000), cap:r.cap, mb:(KarmBox.conf()||{}).url||'' };
    var link = base + '#/fam/' + enc64(JSON.stringify(pay));
    copyText(link);
    alert('اتعمل لينك استمارة أسرة لـ«'+n.name+'» صالح '+FAM_DAYS+' يوم، واتنسخ. ابعته للأسر.');
  }).catch(function(e){ alert('مقدرناش نعمل اللينك: '+((e&&e.message)||'حاول تاني')); });
}
function boxSubmit(o, data){
  var req = (window.__boxReq = window.__boxReq || {});
  var key = o.cap.slice(-24);
  if(!req[key]) req[key] = { id:null, body:null };
  if(req[key].body !== JSON.stringify(data)){ req[key] = { id:(crypto.getRandomValues(new Uint8Array(16)) ? Array.from(crypto.getRandomValues(new Uint8Array(16)),function(x){return ('0'+x.toString(16)).slice(-2);}).join('') : String(Date.now())), body:JSON.stringify(data) }; }
  var slot = req[key];
  var btnBox = document.getElementById('famBtnSend'); if(btnBox) btnBox.style.display='none';
  famMsg('بنرسل الاستمارة…', false);
  KarmBox.submit(o.cap, slot.id, data, o.mb).then(function(){
    famMsg('الاستمارة وصلت ✓ هتظهر عند أبوك الكاهن تحت '+ (o.name||'القرية') +'.', false);
  }).catch(function(e){
    var why = (e && e.message) || '';
    if(why === 'invalid-link'){ famMsg('اللينك ده مش صالح. اطلب لينك جديد من أبوك الكاهن.', true); return; }
    famMsg('الاستمارة لسه ما وصلتش. جرّب تاني بعد شوية، أو ابعت الكود لأبوك.', true);
    var r = document.getElementById('famResult');
    if(r){ r.style.display='block'; r.innerHTML='<button class="btn" type="button" data-act="fam-code" data-b="'+esc(window.__boxB64||'')+'">اعمل كود بدل الإرسال</button>'; }
  });
}

/* ---------- الشعب: استمارة الأسرة + الكود + الاستيراد ---------- */
var FAM_DAYS = 10;
function famNode(b64){
  try{
    var o = JSON.parse(dec64(String(b64||'')));
    if(!o || typeof o.v !== 'string' || !o.v) return null;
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
  document.querySelectorAll('#famChildren .fam-ch').forEach(function(row){
    var nm = famClean(row.querySelector('.fch-n').value, 60), ag = famClean(row.querySelector('.fch-a').value, 3);
    if(nm || ag) children.push({ n:nm, a:ag });
  });
  document.querySelectorAll('#famPhones .fam-ph').forEach(function(row){
    var p = String(row.querySelector('.fph-v').value||'').replace(/[^0-9+]/g,'');
    if(p.length >= 7) phones.push(p.slice(0,15));
  });
  return { head:famClean(v('famHead'),80), mother:famClean(v('famMother'),60), members:famClean(v('famMembers'),3),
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
  famMsg('اتعمل الكود. ابعته لأبوك الكاهن عشان يضيفه.', false);
  var b = document.getElementById('famBtnSend'); if(b) b.style.display = 'none';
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
  if(raw.indexOf('KAMF-') !== 0) return { err:'الكود لازم يبدأ بـKAMF-.' };
  var o = null;
  try{ o = JSON.parse(dec64(raw.slice(5))); }catch(e){ return { err:'الكود مش مكتمل أو فيه حرف ناقص.' }; }
  if(!o || o.v !== 1 || !o.id || !o.d || typeof o.d !== 'object') return { err:'الكود مش مفهوم.' };
  var n = byId(o.id);
  if(!n) return { err:'القرية اللي في الكود مش موجودة عندك. راجع إن الكود من نفس النسخة.' };
  var d = { head:famClean(o.d.head,80), mother:famClean(o.d.mother,60), members:famClean(o.d.members,3),
    children:(Array.isArray(o.d.children)?o.d.children:[]).slice(0,15).map(function(c){ return { n:famClean(c&&c.n,60), a:famClean(c&&c.a,3) }; }),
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
  var pay = { v:n.id, name:n.name, ex: Date.now() + FAM_DAYS*86400000 };
  var base = location.origin + location.pathname.replace(/[^/]*$/,'') + 'app.html';
  var link = base + '#/fam/' + enc64(JSON.stringify(pay));
  copyText(link);
  alert('اتعمل لينك استمارة أسرة لـ«' + n.name + '» صالح ' + FAM_DAYS + ' يوم، واتنسخ. ابعته للأسر.');
}
function famKidsText(f){ return (f.children||[]).map(function(c){ return c.n + (c.a ? ' (' + c.a + ')' : ''); }).join('، '); }
function famMatch(f, q){
  q = String(q||'').trim().toLowerCase();
  if(!q) return true;
  var digits = q.replace(/[^0-9]/g,'');
  if(digits && (f.phones||[]).join(' ').replace(/[^0-9]/g,'').indexOf(digits) >= 0) return true;
  return [f.head,f.mother,f.address,f.notes].join(' ').toLowerCase().indexOf(q) >= 0;
}
function famExportCsv(nodeId){
  var n = byId(nodeId);
  var rows = [['رب الأسرة','الأم','عدد الأفراد','الأطفال','التليفونات','العنوان','ملاحظات']];
  (S.families||[]).filter(function(f){ return f.nodeId === nodeId; }).forEach(function(f){
    rows.push([f.head||'', f.mother||'', f.members||'', famKidsText(f), (f.phones||[]).join(' — '), f.address||'', f.notes||'']);
  });
  download('شعب-' + ((n && n.name) || 'الرعية') + '-' + stamp() + '.csv', csvText(rows), 'text/csv;charset=utf-8');
}
function famChildRow(){ return '<div class="frow fam-ch" style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><input class="fch-n" placeholder="اسم الطفل" style="flex:2"><input class="fch-a" type="number" inputmode="numeric" dir="ltr" placeholder="السن" style="flex:1"><button class="mini danger" type="button" data-act="fam-del-row">✕</button></div>'; }
function famPhoneRow(){ return '<div class="frow fam-ph" style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><input class="fph-v" type="tel" dir="ltr" placeholder="01xxxxxxxxx" style="flex:1"><button class="mini danger" type="button" data-act="fam-del-row">✕</button></div>'; }

/* ---------- لينكات تعبئة الرعايا ---------- */
/* ===== تدفق اللينكات بدون أكواد — Apps Script Web App ===== */
var FILL_DAYS_DEFAULT = 10;
var FILL_GRACE_HOURS = 12;
function enc64(s){
  var b = new TextEncoder().encode(s), o = '';
  for(var i=0;i<b.length;i++) o += String.fromCharCode(b[i]);
  return btoa(o).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function dec64(s){
  s = String(s||'').replace(/-/g,'+').replace(/_/g,'/');
  while(s.length % 4) s += '=';
  var raw = atob(s), u = new Uint8Array(raw.length);
  for(var i=0;i<raw.length;i++) u[i] = raw.charCodeAt(i);
  return new TextDecoder().decode(u);
}
function fillNames(n){
  var c = n && n.parentId ? byId(n.parentId) : null;
  var r = c && c.parentId ? byId(c.parentId) : null;
  return { center: c ? c.name : '', region: r ? r.name : '' };
}
function fillPayload(n, days){
  var nm = fillNames(n);
  return { v:n.id, name:n.name, center:nm.center, region:nm.region, tp:n.type, kd:n.kind||'',
    ex: Date.now() + (Number(days)||FILL_DAYS_DEFAULT)*86400000 };
}
function fillLink(n, days){
  var base = location.origin + location.pathname.replace(/[^/]*$/,'') + 'app.html';
  return base + '#/fill/' + enc64(JSON.stringify(fillPayload(n, days)));
}
function fillRec(n, days){
  S.links = S.links || [];
  var pay = fillPayload(n, days);
  var rec = S.links.filter(function(x){ return x.id === n.id; })[0];
  if(!rec){ rec = { id:n.id, name:n.name, at:Date.now(), exp:pay.ex, sentAt:0, replied:0, st:'' }; S.links.push(rec); }
  else { rec.at = Date.now(); rec.exp = pay.ex; rec.st = ''; }
  return rec;
}
function fillCreateLink(id, days){
  var n = byId(id); if(!n) return;
  var rec = fillRec(n, days);
  var link = fillLink(n, days);
  copyText(link);
  rec.sentAt = Date.now();
  saveData();
  alert('اتعمل لينك تعبئة لـ«' + n.name + '» صالح ' + (days||FILL_DAYS_DEFAULT) + ' يوم، واتنسخ. ابعته للكاهن على واتساب.');
  render();
}
function fillAllLinks(){
  var nodes = S.nodes.filter(function(n){ return n.type !== 'region'; });
  if(!nodes.length){ alert('مفيش قرى أو مراكز لسه.'); return; }
  var lines = nodes.map(function(n){ fillRec(n, FILL_DAYS_DEFAULT); return n.name + ': ' + fillLink(n, FILL_DAYS_DEFAULT); });
  saveData();
  copyText(lines.join('\n'));
  alert('اتعمل ' + nodes.length + ' لينك صالحين ' + FILL_DAYS_DEFAULT + ' يوم واتنسخوا كلهم.');
  render();
}
function fillReadPayload(b64){
  try{
    var o = JSON.parse(dec64(b64));
    if(!o || !o.v) return null;
    return o;
  }catch(e){ return null; }
}
function fillExpired(o){
  if(!o || !o.ex) return false;
  var now = Date.now();
  if(o.ex - now > 400 * 86400000) return false;
  return now > (o.ex + FILL_GRACE_HOURS * 3600000);
}
function fillDraftKey(vid){ return 'karm_fill_' + vid; }
function fillLoadDraft(vid){
  try{ return JSON.parse(localStorage.getItem(fillDraftKey(vid)) || 'null') || {}; }catch(e){ return {}; }
}
function fillSaveDraft(vid, data){
  try{ localStorage.setItem(fillDraftKey(vid), JSON.stringify(data)); return true; }catch(e){ return false; }
}
function fillDraftClear(vid){ try{ localStorage.removeItem(fillDraftKey(vid)); }catch(e){} }
var FILL_GEO = null;
function fillCollectForm(){
  function val(id){ var e = document.getElementById(id); return e ? e.value : ''; }
  function num(id){ return arNum(val(id)); }
  var svc = [];
  document.querySelectorAll('#fillSvc .frow').forEach(function(row){
    var nm = (row.querySelector('.f-nm').value||'').trim();
    if(!nm) return;
    svc.push({ id: row.getAttribute('data-id')||uid(), name: nm,
      leader: (row.querySelector('.f-ld').value||'').trim(),
      servants: Number(row.querySelector('.f-sv').value)||0,
      served: Number(row.querySelector('.f-sd').value)||0, youth:0, fixed:false });
  });
  var sched = [];
  document.querySelectorAll('#fillSched .schday').forEach(function(day){
    var di = Number(day.getAttribute('data-day'))||0;
    day.querySelectorAll('.schrows .frow').forEach(function(row){
      var nm = (row.querySelector('.f-nm').value||'').trim();
      if(!nm) return;
      sched.push({ id: uid(), day: di, name: nm, time: (row.querySelector('.f-tm').value||'') });
    });
  });
  var needs = [];
  document.querySelectorAll('#fillNeeds .frow').forEach(function(row){
    var t = (row.querySelector('.f-nt').value||'').trim();
    if(!t) return;
    var ty = row.querySelector('.f-ty') ? row.querySelector('.f-ty').value : 'other';
    needs.push({ id: uid(), text: t, type: ty || 'other', status:'open' });
  });
  var mon = [];
  document.querySelectorAll('#fillMon .frow').forEach(function(row){
    var t = (row.querySelector('.f-mn').value||'').trim();
    if(t) mon.push(t);
  });
  var cons = String(val('fConsecrated')||'').split('\n').map(function(x){ return x.trim(); }).filter(function(x){ return x; });
  var cm = [0,1,2,3,4,5].map(function(i){
    var e = document.querySelector('.f-cm[data-i="'+i+'"]');
    return e ? String(e.value||'').trim() : '';
  });
  var sv = {};
  SVC_SHOW.forEach(function(k){ sv[k[0]] = String(val('sv_'+k[0])||''); });
  var st = {};
  STAT_KEYS.forEach(function(k){ st[k[0]] = num('f_'+k[0]); });
  var fin = { income:{}, expenses:{}, dues:{}, balance:num('fin_balance'), budget:num('fin_budget'), year: val('fin_year').trim() };
  FIN_INCOME.forEach(function(k){ fin.income[k[0]] = num('fi_'+k[0]); });
  FIN_EXPENSE.forEach(function(k){ fin.expenses[k[0]] = num('fe_'+k[0]); });
  FIN_DUES.forEach(function(k){ fin.dues[k[0]] = num('fd_'+k[0]); });
  var geo = FILL_GEO || {};
  return {
    lat: (geo.lat != null ? Number(geo.lat) : null), lng: (geo.lng != null ? Number(geo.lng) : null),
    who: val('fWho').trim(),
    ch: val('fChurch').trim(), pr: val('fPriest').trim(), hp: val('fHelp').trim(), ap: val('fAssist').trim(),
    ph: val('fPhone').trim(), em: val('fEmail').trim(), ad: val('fAddress').trim(), nt: val('fNote').trim(),
    monasteries: mon, consecrated: cons, cm: cm,
    st: st, sv: sv, sl: svc, sc: sched, nd: needs, fn: fin
  };
}
function fillSetMsg(txt, kind){
  var el = document.getElementById('fillMsg');
  if(!el) return;
  el.className = 'card' + (kind === 'err' ? ' danger' : '');
  el.innerHTML = '<div style="font-weight:700;margin-bottom:4px">' + (kind === 'err' ? 'مش تم' : 'تم') + '</div><div class="muted">' + esc(txt) + '</div>';
  el.style.display = 'block';
}
function fillWaHref(txt){
  var ph = String((S.admin && S.admin.phone) || '').replace(/[^0-9]/g,'');
  var base = ph ? ('https://wa.me/' + ph) : 'https://wa.me/';
  return base + '?text=' + encodeURIComponent(txt);
}
function fillCompact(data){
  var o = {};
  Object.keys(data).forEach(function(k){
    var v = data[k];
    if(v === '' || v === null || typeof v === 'undefined') return;
    if(Array.isArray(v)){
      if(!v.length) return;
      var kept = v.filter(function(x){ return x && (typeof x !== 'string' || String(x).trim()); });
      if(!kept.length) return;
      o[k] = kept; return;
    }
    if(k === 'fn'){
      var inc = v.income||{}, exp = v.expenses||{}, due = v.dues||{};
      var any = Object.keys(inc).some(function(x){return Number(inc[x]);})
             || Object.keys(exp).some(function(x){return Number(exp[x]);})
             || Object.keys(due).some(function(x){return Number(due[x]);})
             || Number(v.balance) || Number(v.budget) || String(v.year||'').trim();
      if(any) o[k] = v;
      return;
    }
    if(k === 'pv' || k === 'st'){
      var anyN = Object.keys(v).some(function(x){ return Number(v[x]); });
      if(anyN) o[k] = v;
      return;
    }
    if(k === 'sv'){
      var anyT = Object.keys(v).some(function(x){ return String(v[x]||'').trim(); });
      if(anyT) o[k] = v;
      return;
    }
    o[k] = v;
  });
  return o;
}
function fillMakeCode(vid, nm, data){
  return 'KARM-' + enc64(JSON.stringify({ v:1, id:vid, nm:nm, at:Date.now(), d:fillCompact(data) }));
}
function fillSubmit(vid, payload){
  var data = fillCollectForm();
  var sum3 = arNum(data.st.men) + arNum(data.st.women) + arNum(data.st.children);
  var indv = arNum(data.st.individuals);
  if((sum3 || indv) && sum3 !== indv){
    fillSetMsg('الأعداد مش مظبوطة: رجال + نساء + أطفال = '+sum3+'، وإجمالي الأفراد = '+indv+'. ظبط الأعداد وابعت تاني.', 'err');
    var bw0 = document.getElementById('fillBtns'); if(bw0) bw0.style.display = '';
    return;
  }
  fillSaveDraft(vid, data);
  if(!data.who){ fillSetMsg('اكتب اسمك في أول خانة قبل الإرسال.', 'err'); return; }
  var code = fillMakeCode(vid, payload.name || '', data);
  fillShowCode(code);
}
function fillShowCode(code){
  var mEl = document.getElementById('fillMsg'); if(mEl){ mEl.style.display='none'; mEl.textContent=''; }
  var el = document.getElementById('fillResult');
  if(!el) return;
  el.style.display = 'block';
  el.innerHTML = '<div style="font-weight:700;margin-bottom:4px">الرسالة جاهزة</div>' +
    '<div class="muted">انسخها وابعتها لأبونا على واتساب. هو هيلزقها في التطبيق ويعتمدها.</div>' +
    '<textarea id="fillCode" readonly rows="5" dir="ltr" style="margin-top:8px;font-size:12px">' + esc(code) + '</textarea>' +
    '<div class="row" style="margin-top:8px">' +
    '<button class="btn primary sm" data-act="fill-copy" type="button">انسخ الكود</button>' +
    '<a class="btn sm" href="' + esc(fillWaHref(code)) + '" target="_blank" rel="noopener">ابعته على واتساب</a>' +
    '</div>';
  var b = document.getElementById('fillBtns');
  if(b) b.style.display = 'none';
}
function inboxReadCode(){
  var ta = document.getElementById('inboxCode');
  var raw = (ta && ta.value || '').trim();
  if(!raw){ alert('الصق الكود اللي وصلك من الكاهن.'); return; }
  var b64 = raw.replace(/^KARM-/i,'').trim().replace(/\s+/g,'');
  var obj = null;
  try{ obj = JSON.parse(dec64(b64)); }catch(e){ obj = null; }
  if(!obj || !obj.id || !obj.d){ alert('الكود مش مفهوم. اتأكد إنه متلصق كامل.'); return; }
  if(!byId(obj.id)){ alert('القرية اللي في الكود مش موجودة عندك'+(obj.nm?(' («'+obj.nm+'»)'):'')+'.\nضيف القرية الأول من «الرئيسية» ← المناطق، وبعدها الصق الكود تاني.'); return; }
  S.inbox = S.inbox || [];
  if(S.inbox.some(function(x){ return Number(x.row) === Number(obj.at); })){ alert('الكود ده متقرا قبل كده.'); return; }
  S.inbox.unshift({ row: obj.at || Date.now(), vid: obj.id, nm: obj.nm || '', who: (obj.d && obj.d.who) || '', at: obj.at || Date.now(), nums: obj.d });
  (S.links||[]).forEach(function(l){ if(l.id === obj.id) l.replied = obj.at || Date.now(); });
  if(!saveWorkspace()) return;
  if(ta) ta.value = '';
  render();
  alert('اتقرأ رد «' + (obj.nm || '') + '». راجعه تحت واضغط اعتماد.');
}
function inboxApply(row){
  var item = (S.inbox||[]).filter(function(x){ return Number(x.row) === Number(row); })[0];
  if(!item) return;
  var n = byId(item.vid);
  if(!n){ alert('القرية مش موجودة في التطبيق. ممكن تكون اتمسحت أو الاسم اتغير.'); return; }
  pushUndo('اعتماد رد ' + (item.nm || n.name));
  var d = item.nums || {};
  if(d.ch) n.church = d.ch;
  if(d.pr) n.priest = d.pr;
  if(typeof d.hp === 'string') n.helpPriest = d.hp;
  if(typeof d.ap === 'string') n.assistPriest = d.ap;
  if(d.ph) n.phone = arDigits(d.ph);
  var glat = arNum(d.lat), glng = arNum(d.lng);
  if(d.lat != null && d.lng != null && isFinite(glat) && isFinite(glng) && (glat !== 0 || glng !== 0)){ n.lat = glat; n.lng = glng; }
  if(d.em) n.email = d.em;
  if(d.ad) n.address = d.ad;
  if(typeof d.nt === 'string') n.note = d.nt;
  if(Array.isArray(d.cm)) n.committee = d.cm.slice(0,6);
  if(d.sv && typeof d.sv === 'object'){ n.services = n.services || blankServices(); Object.keys(d.sv).forEach(function(k){ n.services[k] = String(d.sv[k]||''); }); }
  if(d.pv && typeof d.pv === 'object'){ n.statsPrev = Object.assign(blankStats(), n.statsPrev||{}); STAT_KEYS.forEach(function(k){ n.statsPrev[k[0]] = arNum(d.pv[k[0]]); }); }
  if(d.who) n.fillWho = d.who;
  if(d.monasteries) n.monasteries = d.monasteries.slice();
  if(d.consecrated) n.consecrated = d.consecrated.slice();
  if(d.st){ STAT_KEYS.forEach(function(k){ n.stats[k[0]] = arNum(d.st[k[0]]); }); }
  if(d.sl && d.sl.length) n.svcList = d.sl.map(function(x){ return Object.assign({}, x, { servants: arNum(x.servants), served: arNum(x.served) }); });
  if(d.sc && d.sc.length) n.sched = d.sc;
  if(d.nd && d.nd.length) n.needsList = d.nd;
  if(d.fn){
    n.fin = n.fin || blankFin();
    n.fin.balance = arNum(d.fn.balance); n.fin.budget = arNum(d.fn.budget); n.fin.year = d.fn.year||'';
    if(d.fn.income){ Object.keys(d.fn.income).forEach(function(k){ n.fin.income[k] = arNum(d.fn.income[k]); }); }
    if(d.fn.expenses){ Object.keys(d.fn.expenses).forEach(function(k){ n.fin.expenses[k] = arNum(d.fn.expenses[k]); }); }
    if(d.fn.dues){ n.fin.dues = n.fin.dues || {}; Object.keys(d.fn.dues).forEach(function(k){ n.fin.dues[k] = arNum(d.fn.dues[k]); }); }
  }
  n.updatedAt = Date.now();
  S.inbox = (S.inbox||[]).filter(function(x){ return Number(x.row) !== Number(row); });
  (S.links||[]).forEach(function(l){ if(l.id === item.vid){ l.replied = Date.now(); l.st = 'معتمد'; } });
  logAdd(n.id, 'اعتماد رد', 'اعتمد رد ' + (item.who||'الكاهن') + ' على ' + (item.nm||n.name));
  if(!saveWorkspace()) return;
  render();
}
function inboxReject(row){
  var item = (S.inbox||[]).filter(function(x){ return Number(x.row) === Number(row); })[0];
  S.inbox = (S.inbox||[]).filter(function(x){ return Number(x.row) !== Number(row); });
  if(item) (S.links||[]).forEach(function(l){ if(l.id === item.vid) l.st = 'مرفوض'; });
  if(!saveWorkspace()) return;
  render();
}
