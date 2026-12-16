/* ===== كرم الرب — البيانات والحسابات ===== */
var DEMO = (typeof window !== 'undefined' && !!window.KARM_DEMO);
var IS_APP_PAGE = (typeof location !== 'undefined' && /\/app\.html$/.test(location.pathname));
var KEY = window.KARM_KEY || (DEMO ? 'parish_stats_demo_v1' : (IS_APP_PAGE ? 'karm_app_v1' : 'parish_stats_v1'));
var TYPES = {
  region:  { label:'منطقة', plural:'مناطق', ic:'🗺️' },
  center:  { label:'مركز',  plural:'مراكز', ic:'🏙️' },
  village: { label:'قرية',  plural:'قرى',   ic:'🏡' }
};
var ANNUAL_FIELDS = [
  ['bap','المعموديات'],
  ['mar','الزيجات: الإجمالي'], ['marCC','الزيجات: كاثوليكي مع كاثوليكي'], ['marCO','الزيجات: كاثوليكي مع غير كاثوليكي'],
  ['deaths','الوفيات'], ['engagements','الخطوبات']
];
var ANNUAL_CENSUS=[['workingAway','شباب يعملون خارج الرعية'],['familiesMoved','عدد الأسر التي انتقلت من الرعية إلى رعية أخرى']];
var ANNUAL_ALL=ANNUAL_FIELDS.concat(ANNUAL_CENSUS);
function annualYear(){ return new Intl.DateTimeFormat('en',{timeZone:'Africa/Cairo',year:'numeric'}).format(new Date()); }
function annualValidYear(y){ return /^\d{4}$/.test(y) && Number(y)>=1900 && Number(y)<=Number(annualYear())+1; }
function annualValidNum(v){ return typeof v==='number'&&Number.isSafeInteger(v)&&v>=0; }
function annualFixed(obj){
  var out={};
  Object.keys(obj||{}).filter(annualValidYear).forEach(function(y){
    var v=obj[y], line={};
    if(!v||typeof v!=='object') return;
    ANNUAL_ALL.forEach(function(k){if(annualValidNum(v[k[0]])) line[k[0]]=v[k[0]];});
    if(!annualValidNum(line.bap) && ['bap0','bap1','bap8'].every(function(k){return annualValidNum(v[k]);})) line.bap=v.bap0+v.bap1+v.bap8;
    if(Object.keys(line).length) out[y]=line;
  });
  return out;
}
function annualValue(row,key){
  if(annualValidNum(row[key])) return row[key];
  var kids=key==='mar'?['marCC','marCO']:[];
  if(kids.length && kids.every(function(k){return annualValidNum(row[k]);})) return kids.reduce(function(a,k){return a+row[k];},0);
  return null;
}
var STAT_KEYS = [
  ['families','أسر'], ['individuals','أفراد'], ['men','رجال'], ['women','نساء'],
  ['children','أطفال'], ['youth','شباب'], ['deacons','شمامسة']
];
/* الحقول النصية القديمة للخدمات — بتتحفظ زي ما هي للبيانات القديمة، بس مش بتظهر في الفورم ولا الصفحة ولا التقرير */
var SVC_SHOW = [['social','الخدمات الاجتماعية']];
var SVC_KEYS = [
  ['liturgies','مواعيد القداسات'], ['sunday','مدارس الأحد'], ['meetings','الاجتماعات'],
  ['visitation','الافتقاد'], ['social','الخدمات الاجتماعية']
];
/* الصفوف الدراسية: قائمة اختيار واحدة — بنفس الترتيب ده بالظبط */
/* ---------- الأسرار: زواجات، معموديات، وفيات ---------- */
function sacrYmd(ts){
  var d = new Date(Number(ts)||Date.now());
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function blankSacr(){ return { marriages:[], baptisms:[], deaths:[] }; }
function sacrFixed(d){
  d = d || {};
  var out = { marriages:[], baptisms:[], deaths:[] };
  (Array.isArray(d.marriages)?d.marriages:[]).forEach(function(x){
    if(!x || typeof x !== 'object') return;
    out.marriages.push({ id:x.id||uid(), at:Number(x.at)||Date.now(),
      hName:String(x.hName||''), hFid:String(x.hFid||''), hFromForm:!!x.hFid,
      wName:String(x.wName||''), wFid:String(x.wFid||''), wFromForm:!!x.wFid,
      date:String(x.date||'') || sacrYmd(x.at), church:String(x.church||''), priest:String(x.priest||''),
      witnesses:String(x.witnesses||''), notes:String(x.notes||''), nodeId:String(x.nodeId||'') });
  });
  (Array.isArray(d.baptisms)?d.baptisms:[]).forEach(function(x){
    if(!x || typeof x !== 'object') return;
    out.baptisms.push({ id:x.id||uid(), at:Number(x.at)||Date.now(),
      cName:String(x.cName||''), cFid:String(x.cFid||''),
      fName:String(x.fName||''), fFid:String(x.fFid||''), fFromForm:!!x.fFid,
      mName:String(x.mName||''),
      date:String(x.date||'') || sacrYmd(x.at), birth:String(x.birth||''), church:String(x.church||''),
      priest:String(x.priest||''), notes:String(x.notes||''), nodeId:String(x.nodeId||''),
      kidAdded:(x.kidAdded && x.kidAdded.fid) ? { fid:String(x.kidAdded.fid), name:String(x.kidAdded.name||'') } : null });
  });
  (Array.isArray(d.deaths)?d.deaths:[]).forEach(function(x){
    if(!x || typeof x !== 'object') return;
    var role = String(x.role||'');
    if(['head','mother','child'].indexOf(role) < 0) role = 'other';
    out.deaths.push({ id:x.id||uid(), at:Number(x.at)||Date.now(),
      name:String(x.name||''), role:role, fid:String(x.fid||''), fromForm:!!x.fid,
      date:String(x.date||'') || sacrYmd(x.at), notes:String(x.notes||''), nodeId:String(x.nodeId||'') });
  });
  function byDate(a,b){ return (a.date===b.date) ? b.at-a.at : (a.date<b.date?1:-1); }
  out.marriages.sort(byDate); out.baptisms.sort(byDate); out.deaths.sort(byDate);
  return out;
}
function sacrOf(){ if(!S.sacr) S.sacr = blankSacr(); return S.sacr; }
function sacrList(kind){
  var sc = sacrOf();
  return kind === 'm' ? sc.marriages : (kind === 'b' ? sc.baptisms : sc.deaths);
}
function sacrYearOf(r){ var d = String((r||{}).date||''); return /^\d{4}/.test(d) ? d.slice(0,4) : ''; }
function sacrYears(){
  var set = {}, y0 = annualYear();
  set[y0] = 1;
  var sc = sacrOf();
  sc.marriages.concat(sc.baptisms, sc.deaths).forEach(function(r){ var y = sacrYearOf(r); if(y) set[y] = 1; });
  return Object.keys(set).sort(function(a,b){ return String(b).localeCompare(String(a)); });
}
/* الرعايا = القرى والمراكز */
function sacrParishes(){
  return (S.nodes||[]).filter(function(n){ return n && (n.type === 'village' || n.type === 'center'); });
}
function sacrFiltered(kind, year, nodeId){
  return sacrList(kind).filter(function(r){
    if(year && sacrYearOf(r) !== String(year)) return false;
    if(nodeId && String(r.nodeId||'') !== String(nodeId)) return false;
    return true;
  });
}
/* إجمالي سنة: الثلاثة + تفصيل لكل رعية */
function sacrTotals(year){
  var out = { m:0, b:0, d:0, byNode:{} };
  ['m','b','d'].forEach(function(k){
    sacrFiltered(k, year, '').forEach(function(r){
      out[k]++;
      var nid = String(r.nodeId||'');
      var e = out.byNode[nid] || (out.byNode[nid] = { m:0, b:0, d:0 });
      e[k]++;
    });
  });
  return out;
}
/* ---------- المتوفين في ملف الأسرة ---------- */
function famDeadOf(f){
  var d = (f && f.dead) || {};
  var out = { head:String(d.head||''), mother:String(d.mother||''), kids:[] };
  (Array.isArray(d.kids)?d.kids:[]).forEach(function(k){
    if(k && String(k.n||'').trim()) out.kids.push({ n:String(k.n), d:String(k.d||'') });
  });
  return out;
}
function famDeadKidSet(f){
  var s = {};
  famDeadOf(f).kids.forEach(function(k){ s[svcNorm(k.n)] = k.d || '1'; });
  return s;
}
function famKidDead(f, name){
  var s = famDeadKidSet(f);
  return !!s[svcNorm(name)];
}
function famAliveKids(f){
  return famKidsList((f||{}).children).filter(function(k){ return !famKidDead(f, k.n); });
}
function famDeadKidsList(f){
  return famKidsList((f||{}).children).filter(function(k){ return famKidDead(f, k.n); });
}
function famDeadCount(f){
  var dd = famDeadOf(f), n = 0;
  if(dd.head) n++;
  if(dd.mother) n++;
  n += famDeadKidsList(f).length;
  return n;
}
/* عدد أفراد البيت الأحياء = المسجل ناقص المتوفين (المخزّن نفسه ما بيتغيرش) */
function famMembersAlive(f){
  var m = Number((f||{}).members) || 0;
  var n = m - famDeadCount(f);
  return n > 0 ? n : 0;
}
function famMarkDead(f, role, name, date){
  if(!f) return;
  var d = famDeadOf(f);
  if(role === 'head') d.head = String(date||'') || '1';
  else if(role === 'mother') d.mother = String(date||'') || '1';
  else {
    var found = false;
    d.kids.forEach(function(k){ if(svcNorm(k.n) === svcNorm(name)){ k.d = String(date||'') || '1'; found = true; } });
    if(!found && String(name||'').trim()) d.kids.push({ n:String(name), d:String(date||'') || '1' });
  }
  f.dead = d;
}
function famUnmarkDead(f, role, name){
  if(!f) return;
  var d = famDeadOf(f);
  if(role === 'head') d.head = '';
  else if(role === 'mother') d.mother = '';
  else d.kids = d.kids.filter(function(k){ return svcNorm(k.n) !== svcNorm(name); });
  f.dead = d;
}
/* بحث في الاستمارات: أرباب الأسر + الأمهات + الأطفال */
function famPeopleSearch(q, limit){
  var qq = svcNorm(q), out = [];
  if(!qq || qq.length < 2) return out;
  (S.families||[]).forEach(function(f){
    if(!f) return;
    var n = byId(f.nodeId);
    var ctx = { fid:f.id, head:f.head||'', village: n ? n.name : '', phone:(f.phones||[])[0]||'' };
    function push(kind, name){
      var nm = String(name||'').trim(); if(!nm) return;
      if(svcNorm(nm).indexOf(qq) < 0) return;
      if(kind === 'head' && famDeadOf(f).head) return;
      if(kind === 'mother' && famDeadOf(f).mother) return;
      if(kind === 'child' && famKidDead(f, nm)) return;
      out.push({ kind:kind, name:nm, fid:ctx.fid, head:ctx.head, village:ctx.village, phone:ctx.phone });
    }
    push('head', f.head);
    push('mother', f.mother);
    famKidsList(f.children).forEach(function(k){ push('child', k.n); });
  });
  out.sort(function(a,b){
    var ai = svcNorm(a.name).indexOf(qq) === 0 ? 0 : 1;
    var bi = svcNorm(b.name).indexOf(qq) === 0 ? 0 : 1;
    if(ai !== bi) return ai - bi;
    return String(a.name).localeCompare(String(b.name), 'ar');
  });
  return out.slice(0, limit || 8);
}
var GRADE_LIST = ['كي جي 1','كي جي 2','أولى ابتدائي','ثانية ابتدائي','ثالثة ابتدائي','رابعة ابتدائي',
  'خامسة ابتدائي','سادسة ابتدائي','أولى إعدادي','ثانية إعدادي','ثالثة إعدادي',
  'أولى ثانوي فني','ثانية ثانوي فني','ثالثة ثانوي فني','أولى ثانوي عام','ثانية ثانوي عام','ثالثة ثانوي عام',
  'أولى كلية','ثانية كلية','ثالثة كلية','رابعة كلية','خريج'];
function gradeInList(g){ return GRADE_LIST.indexOf(String(g||'').trim()) >= 0; }
/* خيارات الصف: القائمة، ولو القيمة المحفوظة قديمة/مختلفة بتفضل معروضة ومختارة */
function gradeOptionsHtml(cur){
  var v = String(cur||'').trim();
  var html = '<option value="">الصف الدراسي</option>' +
    GRADE_LIST.map(function(g){ return '<option value="'+g+'"'+(g===v?' selected':'')+'>'+g+'</option>'; }).join('');
  if(v && !gradeInList(v)) html += '<option value="'+esc(v)+'" selected>'+esc(v)+' (محفوظ)</option>';
  return html;
}
var SVC_DEFAULT = ['مدارس الأحد','إعدادي','ثانوي','شباب','شمامسة'];
function blankSvcList(){
  return SVC_DEFAULT.map(function(nm){ return { id:uid(), name:nm, leader:'', servants:0, served:0, servedSrc:'', youth:0, fixed:true }; });
}
function blankCommittee(){ return ['','','','','','']; }
var FIN_INCOME = [['donations','التبرعات'],['tithes','العشور والنذور'],['halls','إيجار القاعات'],['contributions','مساهمات'],['otherIncome','أخرى']];
var FIN_EXPENSE = [['utilities','كهرباء ومياه'],['maintenance','صيانة'],['salaries','رواتب'],['activities','أنشطة وخدمة'],['aid','مساعدات'],['otherExpenses','أخرى']];
var FIN_DUES = [['eparchy','للمطرانية'],['taxes','تأمينات وضرائب'],['otherDues','التزامات أخرى']];
function blankFin(){
  var o = { income:{}, expenses:{}, dues:{}, balance:0, budget:0, year:'' };
  FIN_INCOME.forEach(function(k){ o.income[k[0]] = 0; });
  FIN_EXPENSE.forEach(function(k){ o.expenses[k[0]] = 0; });
  FIN_DUES.forEach(function(k){ o.dues[k[0]] = 0; });
  return o;
}
function finIncome(f){ return FIN_INCOME.reduce(function(a,k){ return a + (Number((f.income||{})[k[0]])||0); }, 0); }
function finExpense(f){ return FIN_EXPENSE.reduce(function(a,k){ return a + (Number((f.expenses||{})[k[0]])||0); }, 0); }
function finDues(f){ return FIN_DUES.reduce(function(a,k){ return a + (Number((f.dues||{})[k[0]])||0); }, 0); }
function finDiff(f){ return finIncome(f) - finExpense(f); }
function hasFin(f){
  if(!f) return false;
  return finIncome(f) + finExpense(f) + finDues(f) + (Number(f.balance)||0) + (Number(f.budget)||0) > 0 || !!String(f.year||'').trim();
}
var NEED_TYPES = [['restore','ترميم'],['help','مساعدة'],['other','حاجات تانية']];
var STALE_DAYS = 365;
var BACKUP_DAYS = 7;
function backupOverdue(){ return !S.lastBackup || daysSince(S.lastBackup) >= BACKUP_DAYS; }

function fixAdmin(){ if(!S.admin) S.admin = {}; if(!S.admin.signName) S.admin.signName = 'الأب شربل سمير'; }
var APP_VERSION = '1.6.78';
/* إصدار التطبيق (APK) بيوصل للصفحة من لينك التطبيق نفسه: index.html?apk=1.6.7 */
function apkVer(){ try{ var m=/[?&]apk=([0-9A-Za-z._-]+)/.exec(location.search||''); return m?m[1]:''; }catch(e){ return ''; } }
/* أنواع الوحدة الرعوية: قرية / حي / مربع — الحي اللي جواه مربعات أو قرى مش بيتحسب لوحده عشان ما يحصلش عد مزدوج */
var VKINDS = ['قرية','حي','مربع'];
function kindOf(n){ if(!n || n.type !== 'village') return ''; return (VKINDS.indexOf(n.kind) >= 0) ? n.kind : 'قرية'; }
function isHay(n){ return kindOf(n) === 'حي'; }
function isContainer(n){ return isHay(n) && kids(n.id).length > 0; }
function newTally(){ return { families:0, individuals:0, men:0, women:0, children:0, youth:0, deacons:0,
  centers:0, villages:0, districts:0, blocks:0, regions:0, prevFamilies:0, prevIndividuals:0 }; }
function tallyNode(t, n){
  if(!n) return t;
  if(n.type !== 'region' && !isContainer(n)){
    STAT_KEYS.forEach(function(k){ t[k[0]] += Number(n.stats[k[0]])||0; });
    t.prevFamilies += Number(n.statsPrev.families)||0;
    t.prevIndividuals += Number(n.statsPrev.individuals)||0;
  }
  if(n.type === 'region') t.regions++;
  if(n.type === 'center') t.centers++;
  if(n.type === 'village'){
    var k = kindOf(n);
    if(k === 'حي') t.districts++;
    else if(k === 'مربع') t.blocks++;
    else t.villages++;
  }
  return t;
}
function nWord(n){ if(!n) return ''; if(n.type==='village') return kindOf(n); return (TYPES[n.type]||{}).label || ''; }
function priestNames(){ var out=[]; (S.nodes||[]).forEach(function(n){ var p=(n.priest||'').trim(); if(p && out.indexOf(p)<0) out.push(p); }); return out.sort(); }
function blankStats(){ var o={}; STAT_KEYS.forEach(function(k){o[k[0]]=0}); return o; }
function blankServices(){ var o={}; SVC_KEYS.forEach(function(k){o[k[0]]=''}); return o; }
function uid(){ return 'n' + Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-3); }

function newSeed(){
  var now = Date.now();
  function mk(o){
    var base = { id:uid(), type:'region', parentId:null, name:'', church:'', priest:'', phone:'', email:'', address:'', committee:blankCommittee(),
      stats:blankStats(), statsPrev:blankStats(), services:blankServices(),
      needsList:[], svcList:[], note:'', lat:null, lng:null, approvedAt:null,
      updatedAt:now, demo:true };
    for(var k in o) base[k]=o[k];
    return base;
  }
  var r = mk({ type:'region', name:'المنطقة الجنوبية', demo:true });
  var c = mk({ type:'center', parentId:r.id, name:'مركز صدفا', demo:true,
    church:'كنيسة مار جرجس', priest:'الأب …', phone:'', email:'', note:'امسحه وابدأ ببياناتك.',
    stats:{families:120,individuals:528,men:150,women:175,children:145,youth:58,deacons:12},
    statsPrev:{families:110,individuals:495,men:145,women:165,children:135,youth:50,deacons:10},
    committee:['م. مينا فهميم','أ. بيتر سمير','أ. ماريان فؤاد','أ. مينا صفوت','',''],
    svcList:[{id:uid(),name:'مدارس الأحد',leader:'أ. بيتر سمير',servants:8,served:120,youth:22,fixed:true},
             {id:uid(),name:'إعدادي',leader:'أ. ماريان فؤاد',servants:5,served:60,youth:18,fixed:true},
             {id:uid(),name:'ثانوي',leader:'أ. مينا صفوت',servants:4,served:45,youth:30,fixed:true},
             {id:uid(),name:'شباب',leader:'أ. مينا صفوت',servants:3,served:38,youth:38,fixed:true},
             {id:uid(),name:'شمامسة',leader:'أ. مينا فهميم',servants:2,served:12,youth:6,fixed:true},
             {id:uid(),name:'خدمة إيمان ونور',leader:'أ. مارينا',servants:4,served:38,youth:10,fixed:false}],
    services:{liturgies:'الجمعة ٦ م\nالأحد ٩ ص', sunday:'كل جمعة ١١ ص', meetings:'اجتماع عام كل أربع ٦ م', visitation:'', social:''},
    needsList:[{id:uid(),text:'مبنى لكنيسة جديدة',type:'restore',status:'open'},
               {id:uid(),text:'مساعدات لأسر محتاجة',type:'help',status:'done'}],
    lat:26.8550, lng:31.3600 });
  var v = mk({ type:'village', parentId:c.id, name:'قرية النصر', demo:true,
    church:'كنيسة السيدة العذراء',
    stats:{families:45,individuals:186,men:52,women:60,children:55,youth:19,deacons:4},
    statsPrev:{families:42,individuals:177,men:50,women:58,children:52,youth:17,deacons:4},
    committee:['أ. جرجس','','','','',''],
    svcList:[{id:uid(),name:'مدارس الأحد',leader:'أ. جرجس',servants:8,served:45,youth:12,fixed:true}],
    services:{liturgies:'الأحد ٨ ص', sunday:'كل أحد بعد القداس', meetings:'', visitation:'افتقاد الأسر كل أسبوعين', social:''},
    lat:26.8100, lng:31.4200 });
  return { eparchy:'مطرانية أسيوط للأقباط الكاثوليك', subtitle:'إعداد الرعايا في مطرانية أسيوط', nodes:[r,c,v], lastBackup:null,
    updatedAt:now, reportNo:0, log:[], snapshots:[],
    admin:{ name:'', title:'مسؤول إعداد الرعايا', phone:'', photo:'', signName:'الأب شربل سمير' }, driveLinked:false, lastDriveUpload:0, archive:[], lic:{}, links:[], inbox:[] };
}

function newEmpty(){
  return { eparchy:'مطرانية أسيوط للأقباط الكاثوليك', subtitle:'إعداد الرعايا في مطرانية أسيوط', nodes:[],
    lastBackup:null, updatedAt:Date.now(), reportNo:0, log:[], snapshots:[],
    admin:{ name:'', title:'مسؤول إعداد الرعايا', phone:'', photo:'', signName:'الأب شربل سمير' }, driveLinked:false, lastDriveUpload:0 };
}
var S = loadData();

function loadData(){
  try{
    var raw = localStorage.getItem(KEY);
    if(raw){ var d = JSON.parse(raw); if(d && d.nodes) return fix(d); }
  }catch(e){}
  return DEMO ? newEmpty() : newEmpty();
}
function rolloverCensus(){
  var y=annualYear(), prior=String(S.censusYear||'');
  if(!prior){ S.censusYear=y; if(!saveData()) { delete S.censusYear;return false; } return true; }
  if(!annualValidYear(prior)||Number(prior)>=Number(y)) return false;
  var old=S.archive||[], before=old.slice();
  if(S.nodes.length&&!old.some(function(a){return String(a.year)===prior;})){
    var t=eparchyTotals(), t0={};
    STAT_KEYS.forEach(function(k){t0[k[0]]=Number(t[k[0]])||0;});
    S.archive=old.concat({year:prior,at:Date.now(),totals:t0,nodes:S.nodes.map(function(n){return {
      id:n.id,name:n.name,type:n.type,parentId:n.parentId,church:n.church||'',stats:Object.assign({},n.stats),annual:annualFixed(n.annual)[prior]||{}
    };})});
  }
  S.censusYear=y;
  if(!saveData(true)){ S.censusYear=prior; S.archive=before;return false; }
  return true;
}
// الحضور: { sun: متوسط حضور قداس الأحد, feast: متوسط حضور الأعياد, period: 'YYYY-MM' }
function attMonthNow(){ var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth()+1)).slice(-2); }
function attLabel(p){
  p = String(p||'').trim();
  if(!/^\d{4}-\d{2}$/.test(p)) return '';
  var y = Number(p.slice(0,4)), m = Number(p.slice(5,7));
  if(!(y > 1900 && m >= 1 && m <= 12)) return '';
  try{ return new Date(y, m-1, 1).toLocaleDateString('ar-EG-u-nu-latn', { month:'long', year:'numeric' }); }
  catch(e){ return p; }
}
// قائمة الشهور بالعربي (آخر 24 شهر) عشان الاختيار يبقى بلغة التطبيق
function attMonthOptions(sel){
  var out = [], seen = {}, d = new Date();
  var cur = /^\d{4}-\d{2}$/.test(String(sel||'')) ? String(sel) : '';
  function push(v){ if(seen[v]) return; seen[v] = 1; out.push({ v:v, l:attLabel(v) || v }); }
  if(cur) push(cur);
  for(var i=0;i<24;i++){ push(d.getFullYear() + '-' + ('0' + (d.getMonth()+1)).slice(-2)); d.setMonth(d.getMonth()-1); }
  return out;
}
function attMonthSelect(id, name, sel){
  var chosen = /^\d{4}-\d{2}$/.test(String(sel||'')) ? String(sel) : attMonthNow();
  return '<select' + (id ? ' id="'+id+'"' : '') + (name ? ' name="'+name+'"' : '') + '>' +
    attMonthOptions(sel).map(function(o){ return '<option value="'+o.v+'"'+(o.v === chosen ? ' selected' : '')+'>'+esc(o.l)+'</option>'; }).join('') +
    '</select>';
}
function attNum(v){ return (v === null || v === undefined || v === '') ? null : (isFinite(Number(v)) ? Number(v) : null); }
function attHas(a){ return !!(a && (attNum(a.sun) !== null || attNum(a.feat) !== null)); }
/* ---------- متوسط الحضور: سجل اجتماعات لكل خدمة (رقم واحد لكل خدمة في كل اجتماع) ---------- */
var ATT_WINDOW = 4;
function attLogFixed(list){
  return (Array.isArray(list)?list:[]).filter(function(e){ return e && typeof e === 'object'; }).map(function(e){
    return { id:e.id||uid(), svcId:String(e.svcId||''), svcName:String(e.svcName||''),
      date:String(e.date||'').slice(0,10), count:Math.max(0, Number(e.count)||0), at:Number(e.at)||Date.now() };
  }).filter(function(e){ return e.svcId && e.date; })
    .sort(function(a,b){ return (a.date === b.date) ? (b.at - a.at) : (a.date < b.date ? 1 : -1); });
}
function attLogOf(n){ return (n && Array.isArray(n.attLog)) ? n.attLog : []; }
function attSvcList(n){
  var seen = {}, out = [];
  attLogOf(n).forEach(function(e){ if(!seen[e.svcId]){ seen[e.svcId] = 1; out.push({ id:e.svcId, name:e.svcName || e.svcId }); } });
  return out;
}
function attSvcAvg(n, svcId, k){
  var list = attLogOf(n).filter(function(e){ return e.svcId === svcId; }).slice(0, k || ATT_WINDOW);
  if(!list.length) return null;
  return Math.round(list.reduce(function(s,e){ return s + e.count; }, 0) / list.length);
}
function attSvcMeetings(n, svcId, k){
  return attLogOf(n).filter(function(e){ return e.svcId === svcId; }).slice(0, k || ATT_WINDOW).length;
}
function attOverall(n, k){
  var vals = [];
  attSvcList(n).forEach(function(s){ var v = attSvcAvg(n, s.id, k); if(v !== null) vals.push(v); });
  if(!vals.length) return null;
  return Math.round(vals.reduce(function(s,v){ return s + v; }, 0) / vals.length);
}
function attOverallMeetings(n){ return attLogOf(n).length; }
// الرهبنات المساعدة: كل صف { o: اسم الرهبنة, n: اسم الراهب أو الراهبة, r: الخدمة أو الدور }
// monasteries القديمة (أسماء لوحدها) بتتقرا هنا كمان لحد ما تتعدل من الفورم.
function religList(node){
  var out = [];
  ((node && node.relig) || []).forEach(function(x){
    if(!x) return;
    var o = String(x.o||'').trim(), nm = String(x.n||'').trim(), r = String(x.r||'').trim();
    if(o || nm) out.push({ o:o, n:nm, r:r });
  });
  ((node && node.monasteries) || []).forEach(function(s){
    s = String(s||'').trim();
    if(s) out.push({ o:s, n:'', r:'' });
  });
  return out;
}
function fix(d){
  if(!d.archive) d.archive = [];
  if(!d.links) d.links = [];
  if(!d.inbox) d.inbox = [];
  if(!d.lic) d.lic = {};
  if(!d.inboxAt) d.inboxAt = 0;
  if(!d.linksAt) d.linksAt = 0;
  d.nodes = (d.nodes||[]).map(function(n){
    if(!n.gallery) n.gallery = [];
    if(!Array.isArray(n.monasteries)) n.monasteries = [];
    if(!Array.isArray(n.relig)) n.relig = [];
    n.att = { sun: attNum((n.att||{}).sun), feast: attNum((n.att||{}).feast), period: String((n.att||{}).period||'') };
    n.attLog = attLogFixed(n.attLog);
    if(!Array.isArray(n.consecrated)) n.consecrated = [];
    if(!n.photoImg) n.photoImg = '';
    n.stats = Object.assign(blankStats(), n.stats||{});
    n.statsPrev = Object.assign(blankStats(), n.statsPrev||{});
    n.services = Object.assign(blankServices(), n.services||{});
    STAT_KEYS.forEach(function(k){
      n.stats[k[0]] = Number(n.stats[k[0]])||0;
      n.statsPrev[k[0]] = Number(n.statsPrev[k[0]])||0;
    });
    if(!n.id) n.id = uid();
    if(!n.updatedAt) n.updatedAt = Date.now();
    if(n.name) n.name = String(n.name).replace(/\s*[\(（]\s*مثال\s*[\)）]/g,'').trim();
    if(n.name) n.name = String(n.name).replace(/قرية\s+المثال/g,'قرية النصر').replace(/\bمثال\b/g,'').replace(/\s{2,}/g,' ').trim();
    if(n.church) n.church = String(n.church).replace(/\s*[\(（]\s*مثال\s*[\)）]/g,'').trim();
    if(n.note) n.note = String(n.note).replace(/[^\n]*مثال[^\n]*/g,'').replace(/\n{2,}/g,'\n').trim();
    if(!Array.isArray(n.needsList)){
      n.needsList = String(n.needs||'').split(/\n+/).map(function(t){ return t.trim(); })
        .filter(Boolean).map(function(t){ return { id:uid(), text:t, type:'other', status:'open' }; });
    }
    delete n.needs;
    if(n.church === undefined) n.church = '';
    if(n.email === undefined) n.email = '';
    if(n.helpPriest === undefined) n.helpPriest = '';
    if(n.assistPriest === undefined) n.assistPriest = '';
    n.annual = annualFixed(n.annual);
    if(n.type === 'village' && VKINDS.indexOf(n.kind) < 0) n.kind = 'قرية';
    if(n.address === undefined) n.address = '';
    if(n.logoImg === undefined) n.logoImg = '';
    if(n.sealImg === undefined) n.sealImg = '';
    n.fin = Object.assign(blankFin(), n.fin||{});
    if(!Array.isArray(n.sched)) n.sched = [];
    n.sched = n.sched.filter(function(x){ return x && typeof x === 'object'; }).map(function(x){
      return { id: x.id || uid(), day: (Number(x.day)||0), name: String(x.name||''), time: String(x.time||'') };
    });
    FIN_INCOME.forEach(function(k){ n.fin.income[k[0]] = Number(n.fin.income[k[0]])||0; });
    FIN_EXPENSE.forEach(function(k){ n.fin.expenses[k[0]] = Number(n.fin.expenses[k[0]])||0; });
    FIN_DUES.forEach(function(k){ n.fin.dues[k[0]] = Number(n.fin.dues[k[0]])||0; });
    n.fin.balance = Number(n.fin.balance)||0;
    n.fin.budget = Number(n.fin.budget)||0;
    if(!Array.isArray(n.committee)){
      n.committee = blankCommittee();
      if(n.team && n.team.committee) n.committee[0] = n.team.committee;
    }
    while(n.committee.length < 6) n.committee.push('');
    var oldTeam = n.team || {};
    var list = Array.isArray(n.svcList) ? n.svcList : [];
    list = list.map(function(x){
      return { id:x.id||uid(), name:x.name||'', leader:x.leader||'', servants:Number(x.servants)||0,
               served:Number(x.served!=null?x.served:(x.count||0))||0,
               servedSrc:(x.servedSrc === 'manual' ? 'manual' : (x.servedSrc === 'auto' ? 'auto' : '')),
               youth:Number(x.youth)||0, fixed:(x.fixed!==undefined?!!x.fixed:(SVC_DEFAULT.indexOf(x.name)>-1)) };
    });
    SVC_DEFAULT.forEach(function(nm){
      var hit = list.filter(function(x){ return x.name===nm; })[0];
      if(!hit){
        var leader = nm==='مدارس الأحد' ? (oldTeam.sunday||'') : nm==='إعدادي' ? (oldTeam.prep||'') :
                     nm==='ثانوي' ? (oldTeam.secondary||'') : nm==='شباب' ? (oldTeam.youth||'') : '';
        list.push({ id:uid(), name:nm, leader:leader, servants:0, served:0, servedSrc:'', youth:0, fixed:true });
      }
    });
    list.sort(function(a,b){
      var ia = SVC_DEFAULT.indexOf(a.name), ib = SVC_DEFAULT.indexOf(b.name);
      if(ia < 0) ia = 99; if(ib < 0) ib = 99;
      return ia - ib;
    });
    n.svcList = list;
    delete n.team;
    if(!Array.isArray(n.svcList)) n.svcList = [];
    if(n.approvedAt === undefined) n.approvedAt = null;
    if(n.lat === undefined) n.lat = null;
    if(n.lng === undefined) n.lng = null;
    return n;
  });
  if(!d.eparchy) d.eparchy = 'مطرانية أسيوط للأقباط الكاثوليك';
  if(!d.subtitle) d.subtitle = 'إعداد الرعايا في مطرانية أسيوط';
  d.reportTemplate = Number(d.reportTemplate) || 1;
  if(d.reportHeader === undefined) d.reportHeader = '';
  d.admin = Object.assign({ name:'', title:'مسؤول إعداد الرعايا', phone:'', photo:'', logo:'', reportLogo:'' }, d.admin||{});
  d.log = Array.isArray(d.log) ? d.log : [];
  d.snapshots = Array.isArray(d.snapshots) ? d.snapshots : [];
  d.reportNo = Number(d.reportNo)||0;
  d.sacr = sacrFixed(d.sacr);
  return d;
}
/* ===== حماية من كتابة تاب قديم فوق تاب أحدث ===== */
function adoptStored(){
  try{
    var raw = localStorage.getItem(KEY);
    if(!raw) return false;
    var inc = JSON.parse(raw);
    if(!inc || !inc.nodes) return false;
    if(Number(inc.updatedAt||0) > Number(S.updatedAt||0)){
      S = fix(inc);
      try{ if(typeof closeSheet === 'function') closeSheet(); }catch(e){}
      try{ render(); }catch(e){}
      return true;
    }
  }catch(e){}
  return false;
}
if(typeof window !== 'undefined'){
  window.addEventListener('storage', function(e){
    if(!e || e.key !== KEY) return;
    try{
      var inc = JSON.parse(e.newValue || 'null');
      if(inc && inc.nodes && Number(inc.updatedAt||0) > Number(S.updatedAt||0)){
        S = fix(inc);
        try{ if(typeof closeSheet === 'function') closeSheet(); }catch(x){}
        try{ render(); }catch(x){}
      }
    }catch(err){}
  });
  window.addEventListener('focus', function(){ try{ adoptStored(); }catch(e){} });
  document.addEventListener('visibilitychange', function(){ if(!document.hidden){ try{ adoptStored(); }catch(e){} } });
}
function saveData(workspace){
  /* لو تاب تاني كتب بيانات أحدث من اللي في الذاكرة، منكتبش فوقها */
  try{
    var rawNow = localStorage.getItem(KEY);
    if(rawNow){
      var cur = JSON.parse(rawNow);
      if(cur && cur.nodes && Number(cur.updatedAt||0) > Number(S.updatedAt||0) + 2000){
        S = fix(cur);
        try{ alert('البيانات اتحدثت في نافذة تانية. التعديل ده ما اتحفظش. راجع البيانات الأحدث قبل ما تحاول تاني.'); }catch(e){}
        return false;
      }
    }
  }catch(e){}
  var oldStamp = S.updatedAt, oldSave=S.lastWorkspaceSave;
  S.updatedAt = Math.max(Date.now(),Number(oldStamp||0)+1);
  if(workspace) S.lastWorkspaceSave=S.updatedAt;
  try{ localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch(e){
    S.updatedAt = oldStamp;
    S.lastWorkspaceSave=oldSave;
    var msg = String((e && e.name) || '');
    if(msg.indexOf('Quota') >= 0 || msg.indexOf('quota') >= 0 || /exceed/i.test(String(e && e.message))){
      alert('المساحة على الجهاز مليت. امسح شوية صور قديمة (صور الكنيسة أو صور المسؤول) وبعدين جرّب تاني. بياناتك اللي فاتت محفوظة زي ما هي.');
    } else {
      alert('مش قادر أحفظ على الجهاز: ' + e.message);
    }
    return false;
  }
}

/* ===== سجل التعديلات ===== */
function whoami(){ return (S.admin && S.admin.name) ? S.admin.name : 'المسؤول'; }
function logAdd(nodeId, action, detail, fid){
  S.log.unshift({ ts:Date.now(), by:whoami(), nodeId:nodeId||'', action:action||'', detail:detail||'', fid:String(fid||'') });
  if(S.log.length > 400) S.log.length = 400;
}
function logFor(id){ return S.log.filter(function(e){ return e.nodeId === id; }).slice(0,12); }

/* ===== نسخ محلية للرجوع ===== */
function snapshot(label){
  var payload = JSON.stringify({ eparchy:S.eparchy, nodes:S.nodes, admin:S.admin, log:S.log, reportNo:S.reportNo });
  S.snapshots.unshift({ ts:Date.now(), label:label||'يدوي', size:payload.length, payload:payload });
  if(S.snapshots.length > 4) S.snapshots.length = 4;
}
function newerSnapshot(){
  var sn = (S.snapshots && S.snapshots[0]) ? S.snapshots[0] : null;
  if(!sn) return null;
  if(Number(sn.ts) > Number(S.updatedAt || 0) + 60000) return sn;
  return null;
}
function autoSnapshot(){
  var last = S.snapshots[0];
  if(!last || daysSince(last.ts) >= 1){ snapshot('تلقائي'); saveData(); }
}
function restoreSnapshot(i){
  var snap = S.snapshots[i];
  if(!snap) return false;
  var d = JSON.parse(snap.payload);
  S.eparchy = d.eparchy; S.nodes = d.nodes; S.admin = d.admin; S.log = d.log; S.reportNo = d.reportNo;
  fix(S); saveData(); return true;
}

/* ===== الشجرة ===== */
function kids(pid){ return S.nodes.filter(function(n){ return n.parentId === pid; }); }
function byId(id){ for(var i=0;i<S.nodes.length;i++){ if(S.nodes[i].id===id) return S.nodes[i]; } return null; }
function descendants(id){
  var out = [];
  (function walk(pid){ kids(pid).forEach(function(k){ out.push(k); walk(k.id); }); })(id);
  return out;
}
function totals(id){
  var t = newTally();
  var self = byId(id); if(self) tallyNode(t, self);
  descendants(id).forEach(function(n){ tallyNode(t, n); });
  return t;
}
function eparchyTotals(){
  var t = newTally();
  S.nodes.forEach(function(n){ tallyNode(t, n); });
  return t;
}
function allPlaces(){ return S.nodes.filter(function(n){ return n.type==='center' || n.type==='village'; }); }
function pathOf(id){
  var parts = [], n = byId(id), guard = 0;
  while(n && guard++ < 12){ parts.unshift(n.name); n = n.parentId ? byId(n.parentId) : null; }
  return parts.join(' › ');
}
function regionOf(n){
  var cur = n, guard = 0;
  while(cur && cur.type !== 'region' && guard++ < 12){ cur = cur.parentId ? byId(cur.parentId) : null; }
  return cur;
}
function demoCount(){ return S.nodes.filter(function(n){ return n.demo; }).length; }
function staleNodes(){
  return allPlaces().filter(function(n){ return daysSince(n.updatedAt) >= STALE_DAYS; });
}
function unapprovedNodes(){ return allPlaces().filter(function(n){ return !n.approvedAt; }); }
function openNeeds(){
  var out = [];
  S.nodes.forEach(function(n){ (n.needsList||[]).forEach(function(x){ if(x.status !== 'done') out.push({ node:n, item:x }); }); });
  return out;
}


/* ===== فحص الأرقام المستحيلة ===== */
function nodeWarnings(n){
  var w = [];
  if(!n || n.type === 'region') return w;
  var st = n.stats || {};
  var ind = Number(st.individuals)||0, fam = Number(st.families)||0, cat = catSum(st);
  if(ind > 0 && cat > 0 && ind !== cat){
    w.push('الأفراد ('+fmt(ind)+') مش مساوي مجموع الفئات: رجال + نساء + أطفال + شباب = '+fmt(cat));
  }
  if(fam > 0 && ind > 0 && fam > ind) w.push('عدد الأسر ('+fmt(fam)+') أكتر من عدد الأفراد — مستحيل');
  if(Number(st.children) > ind && ind > 0) w.push('الأطفال ('+fmt(st.children)+') أكتر من إجمالي الأفراد');
  if(Number(st.deacons) > ind && ind > 0) w.push('الشمامسة ('+fmt(st.deacons)+') أكتر من إجمالي الأفراد');
  if(Number(st.youth) > ind && ind > 0) w.push('الشباب ('+fmt(st.youth)+') أكتر من إجمالي الأفراد');
  if(fam > 0 && ind > 0 && (ind / fam) > 12) w.push('متوسط الفرد في الأسرة '+ (Math.round(ind/fam*10)/10) +' — عالي جدًا، راجع الأرقام');
  if(fam > 0 && ind > 0 && (ind / fam) < 1) w.push('متوسط الفرد في الأسرة أقل من واحد — راجع الأرقام');
  ['families','individuals','men','women','children','youth','deacons'].forEach(function(k){
    if(Number(st[k]) < 0) w.push('في رقم سالب في '+({families:'الأسر',individuals:'الأفراد',men:'الرجال',women:'النساء',children:'الأطفال',youth:'الشباب',deacons:'الشمامسة'}[k]));
  });
  (n.svcList||[]).forEach(function(x){
    if(ind > 0 && Number(x.served) > ind) w.push('مخدومين «'+x.name+'» ('+fmt(x.served)+') أكتر من أفراد الرعية');
    if(Number(x.servants) > Number(x.served) && Number(x.served) > 0) w.push('خدام «'+x.name+'» أكتر من مخدوميها');
  });
  return w;
}
function allWarnings(){
  var out = [];
  allPlaces().forEach(function(n){
    var w = nodeWarnings(n);
    if(w.length) out.push({ n:n, list:w });
  });
  return out;
}

/* ===== أدوات ===== */
function catSum(st){
  st = st || {};
  return (Number(st.men)||0) + (Number(st.women)||0) + (Number(st.children)||0) + (Number(st.youth)||0);
}
function statsDiff(st){
  st = st || {};
  return (Number(st.individuals)||0) - catSum(st);
}
function fmt(n){ return Number(n||0).toLocaleString('en-US'); }
function pct(cur, prev){
  cur = Number(cur)||0; prev = Number(prev)||0;
  if(!prev) return null;
  return Math.round((cur - prev) / prev * 1000) / 10;
}
function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function arDate(ts){
  if(!ts) return '—';
  try{ return new Date(ts).toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'long',year:'numeric'}); }
  catch(e){ return new Date(ts).toLocaleDateString(); }
}
function arDateTime(ts){
  if(!ts) return '—';
  try{ return new Date(ts).toLocaleString('ar-EG-u-nu-latn',{day:'numeric',month:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}); }
  catch(e){ return arDate(ts); }
}
function lines(txt){ return String(txt||'').split(/\n+/).map(function(s){ return s.trim(); }).filter(Boolean); }
function telHref(p){ return 'tel:' + String(p||'').replace(/[^\d+]/g,''); }
function waHref(p){
  var d = String(p||'').replace(/\D/g,'');
  if(d.indexOf('00') === 0) d = d.slice(2);
  if(d.charAt(0) === '0') d = '20' + d.slice(1);
  return 'https://wa.me/' + d;
}
function daysSince(ts){ return ts ? Math.floor((Date.now()-ts)/86400000) : null; }
function parseLatLng(txt){
  var s = String(txt||'');
  var m = s.match(/!3d(-?\d{1,3}\.\d+)!4d(-?\d{1,3}\.\d+)/);
  if(!m) m = s.match(/(-?\d{1,3}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/);
  if(!m) return null;
  var lat = parseFloat(m[1]), lng = parseFloat(m[2]);
  if(isNaN(lat) || isNaN(lng)) return null;
  return { lat:lat, lng:lng };
}
function mapsLink(n){
  return 'https://www.google.com/maps/search/?api=1&query=' + n.lat + ',' + n.lng;
}

/* ===== تخزين الصور في IndexedDB (بدل ما تتخزن جوه البيانات) ===== */
var PHOTO_CACHE = {};
var PHOTO_DB = null;
function photosDb(){
  return new Promise(function(res, rej){
    if(PHOTO_DB) return res(PHOTO_DB);
    if(typeof indexedDB === 'undefined') return rej(new Error('no-idb'));
    var r = indexedDB.open('karm_photos', 1);
    r.onupgradeneeded = function(){ var d = r.result; if(!d.objectStoreNames.contains('photos')) d.createObjectStore('photos'); };
    r.onsuccess = function(){ PHOTO_DB = r.result; res(PHOTO_DB); };
    r.onerror = function(){ rej(r.error || new Error('idb')); };
  });
}
function photoPut(id, dataUrl){
  return photosDb().then(function(db){
    return new Promise(function(res, rej){
      var tx = db.transaction('photos','readwrite');
      tx.objectStore('photos').put(dataUrl, id);
      tx.oncomplete = function(){ PHOTO_CACHE[id] = dataUrl; res(id); };
      tx.onerror = function(){ rej(tx.error || new Error('idb-put')); };
      tx.onabort = function(){ rej(tx.error || new Error('idb-abort')); };
    });
  });
}
function photoDel(id){
  return photosDb().then(function(db){
    return new Promise(function(res){
      var tx = db.transaction('photos','readwrite');
      tx.objectStore('photos').delete(id);
      tx.oncomplete = function(){ delete PHOTO_CACHE[id]; res(true); };
    });
  });
}
function photosLoadAll(){
  return photosDb().then(function(db){
    return new Promise(function(res){
      var out = {};
      var tx = db.transaction('photos','readonly');
      var cur = tx.objectStore('photos').openCursor();
      cur.onsuccess = function(){
        var c = cur.result;
        if(c){ out[c.key] = c.value; c.continue(); }
        else { PHOTO_CACHE = out; res(out); }
      };
      cur.onerror = function(){ res(PHOTO_CACHE); };
    });
  });
}
function photoIsRef(v){ return typeof v === 'string' && v.indexOf('p:') === 0; }
function photoSrc(ref){
  if(!ref) return '';
  if(photoIsRef(ref)) return PHOTO_CACHE[String(ref).slice(2)] || '';
  return ref;
}
function photoSave(dataUrl){
  var id = 'ph' + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  return photoPut(id, dataUrl).then(function(){ return 'p:' + id; });
}
function photoStoreErr(){
  alert('المساحة على الجهاز مليت. امسح شوية صور قديمة (صور الكنيسة أو صور المسؤول) وبعدين جرّب تاني.');
}
/* نقل أي صور متخزنة جوه البيانات (base64) لمكانها الجديد */
function photosMigrate(){
  var changed = false;
  var jobs = [];
  function take(v){
    if(typeof v === 'string' && v.indexOf('data:image') === 0){ changed = true; return photoSave(v); }
    return Promise.resolve(v);
  }
  (S.nodes||[]).forEach(function(n){
    ['logoImg','sealImg','photoImg'].forEach(function(k){
      if(n[k] && String(n[k]).indexOf('data:image') === 0){
        var key = k;
        jobs.push(take(n[k]).then(function(ref){ n[key] = ref; }));
      }
    });
    if(Array.isArray(n.gallery) && n.gallery.length){
      n.gallery = n.gallery.map(function(g,i){
        if(String(g).indexOf('data:image') === 0){
          var idx = i;
          var p = take(g).then(function(ref){ n.gallery[idx] = ref; });
          jobs.push(p);
          return g;
        }
        return g;
      });
    }
  });
  if(!S.admin) S.admin = {};
  ['photo','logo','reportLogo'].forEach(function(k){
    if(S.admin[k] && String(S.admin[k]).indexOf('data:image') === 0){
      var key = k;
      jobs.push(take(S.admin[k]).then(function(ref){ S.admin[key] = ref; }));
    }
  });
  return Promise.all(jobs).then(function(){
    if(changed){ try{ saveData(); }catch(e){} }
    return changed;
  });
}
