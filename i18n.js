/* كرم الرب — طبقة اللغات (عربي / إنجليزي / إيطالي) */
var LANG = (function(){ try { return localStorage.getItem('karm_lang') || 'ar'; } catch(e){ return 'ar'; } })();
var LANGS = [{c:'ar',n:'عربي'},{c:'en',n:'English'},{c:'it',n:'Italiano'}];

var DICT = {
en: {
"الرئيسية":"Home","الأحد":"Sunday","الاثنين":"Monday","الثلاثاء":"Tuesday","الأربعاء":"Wednesday","الخميس":"Thursday","الجمعة":"Friday","السبت":"Saturday","المواعيد":"Schedule","موعد جديد":"New appointment","اسم الخدمة":"Service name","المعاد":"Time","＋ موعد":"＋ Time","مفيش مواعيد":"No appointments","مواعيد الرعي في":"Service times in","بحث":"Search","إحصائيات":"Statistics","الموقع الجغرافي":"Location map","تقارير":"Reports","الدليل":"Guide",
"بحث وفلاتر":"Search and filters","مقارنة المناطق":"Regions comparison","الموقع الجغرافي":"Location map","تقرير رسمي":"Official report",
"النسخ والرجوع":"Backup and restore","بيانات المسؤول":"Admin data","سجل التعديلات":"Change log","تنبيهات":"Alerts","احتياجات":"Needs",
"إعداد الرعايا":"Parish statistics","إعداد الرعايا في مطرانية أسيوط":"Parish statistics in the Diocese of Assiut","كرم الرب":"Karm Elrab",
"المطرانية":"Diocese","منطقة":"Region","مركز":"Centre","قرية":"Village","مناطق":"Regions","مراكز":"Centres","قرى":"Villages",
"أسرة":"Family","أسر":"Families","فرد":"Person","أفراد":"People","رجال":"Men","نساء":"Women","أطفال":"Children","شباب":"Youth","شمامسة":"Deacons",
"الخدمات":"Services","الخدمة":"Service","المسؤول":"Leader","المخدومين":"Served","الراعي":"Priest","الكنيسة":"Church",
"بيانات الكنيسة":"Church data","اسم الكنيسة":"Church name","اسم الراعي":"Priest name","تليفون الراعي":"Priest phone","إيميل الراعي":"Priest email",
"عنوان الكنيسة":"Church address","أسماء لجنة الكنيسة":"Committee names","لجنة الكنيسة":"Church committee","حسابات الكنيسة":"Church accounts",
"إجمالي الدخل":"Total income","إجمالي المصاريف":"Total expenses","الفارق":"Difference","الفرق":"Difference","الرصيد":"Balance",
"الميزانية السنوية":"Annual budget","الميزانية":"Budget","المستحقات":"Dues","السنة المالية":"Fiscal year",
"تبرعات":"Donations","عشور ونذور":"Tithes and vows","إيجار قاعات":"Hall rental","مساهمات":"Contributions",
"كهرباء ومياه":"Electricity and water","صيانة":"Maintenance","رواتب":"Salaries","أنشطة وخدمة":"Activities and service","مساعدات":"Aid","أخرى":"Other",
"ج.م":"EGP","المزيد":"More","اعتماد":"Approve","الغِ الاعتماد":"Remove approval","إلغاء اعتماد":"Remove approval",
"معتمد":"Approved","لسه ما اعتمدش":"Not approved yet","ناقص":"Missing",
"تعديل":"Edit","حذف":"Delete","نقل":"Move","تغيير الاسم":"Rename","حفظ":"Save","إلغاء":"Cancel","تم":"Done","رجّع":"Restore","رجوع":"Back",
"إضافة":"Add","أضف":"Add","ضيف حاجة":"Add item","ضيف خدمة":"Add service","امسح بيانات التجربة":"Clear sample data","امسح الصورة":"Remove image","امسح اللوجو":"Remove logo",
"ارفع لوجو":"Upload logo","لوجو الكنيسة":"Church logo","ختم الكنيسة":"Church seal","لوجو المطرانية":"Diocese logo","لوجو التقرير":"Report logo",
"لوجو":"Logo","ختم":"Seal","الهوية البصرية للكنيسة":"Church identity",
"صباح الخير":"Good morning","مساء الخير":"Good evening","أبونا":"Father",
"بحث بالاسم أو الراعي أو التليفون":"Search by name, priest or phone","اكتب كلمة... أو دوس الميكروفون":"Type a word... or tap the mic",
"مفيش نتايج بالفلاتر دي":"No results with these filters","مسح الفلاتر":"Clear filters","الكل":"All","كل المناطق":"All regions",
"إجمالي المركز":"Centre total","إجمالي المنطقة":"Region total","مع كل اللي تحته":"With everything under it","الأربعة الأساسيين":"The four basics",
"مجموع الفئات":"Sum of categories","نمو الأفراد":"People growth","نمو الأسر":"Families growth","عن السنة اللي فاتت":"vs last year",
"أرقام السنة اللي فاتت (للمقارنة)":"Last year's numbers (for comparison)",
"الأفراد في كل منطقة":"People by region","الأسر في كل منطقة":"Families by region",
"نصيب كل منطقة من الأفراد":"Each region's share of people","مقارنة المناطق نصيب كل منطقة من إجمالي المطرانية":"Regions comparison: each region's share of the diocese",
"تقرير إعداد الرعايا":"Parish statistics report","طباعة":"Print","نسخ الجدول":"Copy table","نزّل نسخة":"Download a copy",
"احفظ نسخة في الدرايف":"Save a copy to Drive","استرجع من ملف":"Restore from file","نسخة احتياطية":"Backup","نسخة":"Copy",
"آخر نسخة احتياطية":"Last backup","آخر تحديث":"Last update","آخر التعديلات":"Recent changes","مفيش تعديلات مسجلة لسه":"No changes recorded yet",
"مفيش بيانات":"No data","مفيش احتياجات مسجلة":"No needs recorded","احتياجات مفتوحة":"Open needs","الاحتياجات والمشاريع":"Needs and projects",
"ملاحظات":"Notes","ملاحظة":"Note","الوضع الليلي":"Dark mode","شغّل الليلي":"Dark mode","شغّل النهاري":"Light mode",
"الصفحة دي مش موجودة":"This page does not exist","اسم":"Name","النوع":"Type","الصفة":"Role","التليفون":"Phone","العنوان":"Address",
"الموقع":"Location","التاريخ":"Date","السنة":"Year","الاسم الجديد":"New name","حفظ الاسم":"Save name","حفظ الموقع":"Save location",
"حدد الموقع":"Set location","من غير موقع":"No location","مفيش مكان تنقله ليه لسه":"Nowhere to move it yet",
"تحت أي منطقة":"Any region","تحت أي مركز":"Any centre","المطرانية كلها":"The whole diocese","الرعيّة":"Parish","داخل الرعيّة":"Inside the parish",
"على السريع":"Quick","رسمي كلاسيكي":"Classic official","حديث":"Modern","مختصر":"Brief","شكل التقرير":"Report style","شكل التقرير:":"Report style:",
"بيانات قديمة":"Old data","محتاجة اعتماد":"Needs approval","راجع الأرقام دي":"Review these numbers","أرقام محتاجة مراجعة":"Numbers to review",
"حاجة":"Item","مفتوح":"Open","مفيش":"Nothing","لسه":"Not yet","مفيش مناطق لسه":"No regions yet","مفيش مراكز لسه":"No centres yet",
"بدون قرى":"No villages","بدون مراكز":"No centres","داخل":"Inside","جنب دي":"Next to this","مشاركة":"Share","واتساب":"WhatsApp",
"صورة من الجهاز":"Image from device","صورة المسؤول":"Admin photo","اسم الأب":"Father's name","مسؤول إعداد الرعايا":"Parish statistics officer",
"اسم المطرانية":"Diocese name","توقيع المسؤول":"Officer signature","ختم المطرانية":"Diocese seal","رقم التقرير:":"Report no.:",
"أرقام الرعيّة":"Parish numbers","أرقام الكنيسة لوحدها":"This church's own numbers","أرقام القرية":"Village numbers",
"الخدمات والمسؤولون":"Services and leaders","الخدمات والمواعيد":"Services and times","عدد الخدام":"Servants count","عدد المخدومين":"Served count","عدد الشباب":"Youth count",
"اسم الخدمة":"Service name","ضيف مناطق الأول":"Add regions first","مفيش خدمات مسجلة. اضغط تعديل واكتبها":"No services recorded. Tap edit to add them",
"مفيش حسابات مسجلة. اضغط تعديل واكتبها":"No accounts recorded. Tap edit to add them","مفيش لوجو مرفوع":"No logo uploaded","مفيش لوجو للتقرير":"No report logo",
"المنطقة":"Region","المركز":"Centre","القرية":"Village","المناطق":"Regions","تحتها مناطق":"Regions under it","تحتها مراكز":"Centres under it",
"تحتها قرى":"Villages under it","الاعتماد":"Approval","اضغط تعديل واكتب بياناته":"Tap edit to fill its data",
"الاحتياجات":"Needs","مشروع":"Project","التكلفة":"Cost","الحالة":"Status"
},
it: {
"الرئيسية":"Home","الأحد":"Sunday","الاثنين":"Monday","الثلاثاء":"Tuesday","الأربعاء":"Wednesday","الخميس":"Thursday","الجمعة":"Friday","السبت":"Saturday","المواعيد":"Schedule","موعد جديد":"New appointment","اسم الخدمة":"Service name","المعاد":"Time","＋ موعد":"＋ Time","مفيش مواعيد":"No appointments","مواعيد الرعي في":"Service times in","بحث":"Cerca","إحصائيات":"Statistiche","الموقع الجغرافي":"Mappa","تقارير":"Report","الدليل":"Guida",
"بحث وفلاتر":"Ricerca e filtri","مقارنة المناطق":"Confronto regioni","الموقع الجغرافي":"Mappa","تقرير رسمي":"Report ufficiale",
"النسخ والرجوع":"Backup e ripristino","بيانات المسؤول":"Dati amministratore","سجل التعديلات":"Registro modifiche","تنبيهات":"Avvisi","احتياجات":"Necessità",
"إعداد الرعايا":"Statistiche parrocchiali","إعداد الرعايا في مطرانية أسيوط":"Statistiche parrocchiali nella Diocesi di Assiut","كرم الرب":"Karm Elrab",
"المطرانية":"Diocesi","منطقة":"Regione","مركز":"Centro","قرية":"Villaggio","مناطق":"Regioni","مراكز":"Centri","قرى":"Villaggi",
"أسرة":"Famiglia","أسر":"Famiglie","فرد":"Persona","أفراد":"Persone","رجال":"Uomini","نساء":"Donne","أطفال":"Bambini","شباب":"Giovani","شمامسة":"Diaconi",
"الخدمات":"Servizi","الخدمة":"Servizio","المسؤول":"Responsabile","المخدومين":"Assistiti","الراعي":"Parroco","الكنيسة":"Chiesa",
"بيانات الكنيسة":"Dati della chiesa","اسم الكنيسة":"Nome della chiesa","اسم الراعي":"Nome del parroco","تليفون الراعي":"Telefono del parroco","إيميل الراعي":"Email del parroco",
"عنوان الكنيسة":"Indirizzo della chiesa","أسماء لجنة الكنيسة":"Nomi del comitato","لجنة الكنيسة":"Comitato della chiesa","حسابات الكنيسة":"Conti della chiesa",
"إجمالي الدخل":"Entrate totali","إجمالي المصاريف":"Uscite totali","الفارق":"Differenza","الفرق":"Differenza","الرصيد":"Saldo",
"الميزانية السنوية":"Bilancio annuale","الميزانية":"Bilancio","المستحقات":"Debiti","السنة المالية":"Anno fiscale",
"تبرعات":"Donazioni","عشور ونذور":"Decime e voti","إيجار قاعات":"Affitto sale","مساهمات":"Contributi",
"كهرباء ومياه":"Elettricità e acqua","صيانة":"Manutenzione","رواتب":"Stipendi","أنشطة وخدمة":"Attività e servizio","مساعدات":"Aiuti","أخرى":"Altro",
"ج.م":"EGP","المزيد":"Altro","اعتماد":"Approva","الغِ الاعتماد":"Rimuovi approvazione","إلغاء اعتماد":"Rimuovi approvazione",
"معتمد":"Approvato","لسه ما اعتمدش":"Non ancora approvato","ناقص":"Mancante",
"تعديل":"Modifica","حذف":"Elimina","نقل":"Sposta","تغيير الاسم":"Rinomina","حفظ":"Salva","إلغاء":"Annulla","تم":"Fatto","رجّع":"Ripristina","رجوع":"Indietro",
"إضافة":"Aggiungi","أضف":"Aggiungi","ضيف حاجة":"Aggiungi voce","ضيف خدمة":"Aggiungi servizio","امسح بيانات التجربة":"Cancella dati di prova","امسح الصورة":"Rimuovi immagine","امسح اللوجو":"Rimuovi logo",
"ارفع لوجو":"Carica logo","لوجو الكنيسة":"Logo della chiesa","ختم الكنيسة":"Sigillo della chiesa","لوجو المطرانية":"Logo della diocesi","لوجو التقرير":"Logo del report",
"لوجو":"Logo","ختم":"Sigillo","الهوية البصرية للكنيسة":"Identità visiva della chiesa",
"صباح الخير":"Buongiorno","مساء الخير":"Buonasera","أبونا":"Padre",
"بحث بالاسم أو الراعي أو التليفون":"Cerca per nome, parroco o telefono","اكتب كلمة... أو دوس الميكروفون":"Scrivi una parola... o tocca il microfono",
"مفيش نتايج بالفلاتر دي":"Nessun risultato con questi filtri","مسح الفلاتر":"Cancella filtri","الكل":"Tutti","كل المناطق":"Tutte le regioni",
"إجمالي المركز":"Totale centro","إجمالي المنطقة":"Totale regione","مع كل اللي تحته":"Con tutto ciò che contiene","الأربعة الأساسيين":"I quattro fondamentali",
"مجموع الفئات":"Somma delle categorie","نمو الأفراد":"Crescita persone","نمو الأسر":"Crescita famiglie","عن السنة اللي فاتت":"rispetto all'anno scorso",
"أرقام السنة اللي فاتت (للمقارنة)":"Numeri dell'anno scorso (per confronto)",
"الأفراد في كل منطقة":"Persone per regione","الأسر في كل منطقة":"Famiglie per regione",
"نصيب كل منطقة من الأفراد":"Quota di persone per regione","مقارنة المناطق نصيب كل منطقة من إجمالي المطرانية":"Confronto regioni: quota di ciascuna sul totale della diocesi",
"تقرير إعداد الرعايا":"Report statistiche parrocchiali","طباعة":"Stampa","نسخ الجدول":"Copia tabella","نزّل نسخة":"Scarica una copia",
"احفظ نسخة في الدرايف":"Salva una copia su Drive","استرجع من ملف":"Ripristina da file","نسخة احتياطية":"Backup","نسخة":"Copia",
"آخر نسخة احتياطية":"Ultimo backup","آخر تحديث":"Ultimo aggiornamento","آخر التعديلات":"Modifiche recenti","مفيش تعديلات مسجلة لسه":"Nessuna modifica registrata",
"مفيش بيانات":"Nessun dato","مفيش احتياجات مسجلة":"Nessuna necessità registrata","احتياجات مفتوحة":"Necessità aperte","الاحتياجات والمشاريع":"Necessità e progetti",
"ملاحظات":"Note","ملاحظة":"Nota","الوضع الليلي":"Modalità scura","شغّل الليلي":"Modalità scura","شغّل النهاري":"Modalità chiara",
"الصفحة دي مش موجودة":"Questa pagina non esiste","اسم":"Nome","النوع":"Tipo","الصفة":"Ruolo","التليفون":"Telefono","العنوان":"Indirizzo",
"الموقع":"Posizione","التاريخ":"Data","السنة":"Anno","الاسم الجديد":"Nuovo nome","حفظ الاسم":"Salva nome","حفظ الموقع":"Salva posizione",
"حدد الموقع":"Imposta posizione","من غير موقع":"Senza posizione","مفيش مكان تنقله ليه لسه":"Nessun posto dove spostarlo",
"تحت أي منطقة":"Qualsiasi regione","تحت أي مركز":"Qualsiasi centro","المطرانية كلها":"Tutta la diocesi","الرعيّة":"Parrocchia","داخل الرعيّة":"Dentro la parrocchia",
"على السريع":"Veloce","رسمي كلاسيكي":"Ufficiale classico","حديث":"Moderno","مختصر":"Breve","شكل التقرير":"Stile del report","شكل التقرير:":"Stile del report:",
"بيانات قديمة":"Dati vecchi","محتاجة اعتماد":"Da approvare","راجع الأرقام دي":"Controlla questi numeri","أرقام محتاجة مراجعة":"Numeri da rivedere",
"حاجة":"Voce","مفتوح":"Aperto","مفيش":"Niente","لسه":"Non ancora","مفيش مناطق لسه":"Nessuna regione","مفيش مراكز لسه":"Nessun centro",
"بدون قرى":"Senza villaggi","بدون مراكز":"Senza centri","داخل":"Dentro","جنب دي":"Accanto","مشاركة":"Condividi","واتساب":"WhatsApp",
"صورة من الجهاز":"Immagine dal dispositivo","صورة المسؤول":"Foto amministratore","اسم الأب":"Nome del padre","مسؤول إعداد الرعايا":"Responsabile statistiche",
"اسم المطرانية":"Nome della diocesi","توقيع المسؤول":"Firma del responsabile","ختم المطرانية":"Sigillo della diocesi","رقم التقرير:":"N. report:",
"أرقام الرعيّة":"Numeri della parrocchia","أرقام الكنيسة لوحدها":"Numeri di questa chiesa","أرقام القرية":"Numeri del villaggio",
"الخدمات والمسؤولون":"Servizi e responsabili","الخدمات والمواعيد":"Servizi e orari","عدد الخدام":"Servitori","عدد المخدومين":"Assistiti","عدد الشباب":"Giovani",
"اسم الخدمة":"Nome del servizio","ضيف مناطق الأول":"Aggiungi prima le regioni","مفيش خدمات مسجلة. اضغط تعديل واكتبها":"Nessun servizio registrato. Tocca modifica per aggiungerli",
"مفيش حسابات مسجلة. اضغط تعديل واكتبها":"Nessun conto registrato. Tocca modifica per aggiungerli","مفيش لوجو مرفوع":"Nessun logo caricato","مفيش لوجو للتقرير":"Nessun logo del report",
"المنطقة":"Regione","المركز":"Centro","القرية":"Villaggio","المناطق":"Regioni","تحتها مناطق":"Regioni sotto","تحتها مراكز":"Centri sotto",
"تحتها قرى":"Villaggi sotto","الاعتماد":"Approvazione","اضغط تعديل واكتب بياناته":"Tocca modifica per inserire i dati",
"الاحتياجات":"Necessità","مشروع":"Progetto","التكلفة":"Costo","الحالة":"Stato"
}
};

var PATTERNS = [
  {re:/^(\d+)\s*فرد$/, en:"$1 people", it:"$1 persone"},
  {re:/^(\d+)\s*أسرة$/, en:"$1 families", it:"$1 famiglie"},
  {re:/^(\d+)\s*قرية$/, en:"$1 villages", it:"$1 villaggi"},
  {re:/^(\d+)\s*مركز$/, en:"$1 centres", it:"$1 centri"},
  {re:/^(\d+)\s*منطقة$/, en:"$1 regions", it:"$1 regioni"},
  {re:/^(\d+)\s*شماس$/, en:"$1 deacons", it:"$1 diaconi"},
  {re:/^(\d+)\s*خدمة$/, en:"$1 services", it:"$1 servizi"},
  {re:/^(\d+)\s*حاجة$/, en:"$1 items", it:"$1 voci"},
  {re:/^تحت\s+(.+)$/, en:"under $1", it:"sotto $1"},
  {re:/^أضف\s+(.+)$/, en:"Add $1", it:"Aggiungi $1"}
];

function normTxt(s){ return String(s).replace(/\s+/g,' ').trim(); }

function tr(s){
  if(LANG === 'ar') return null;
  var k = normTxt(s); if(!k) return null;
  var d = DICT[LANG]; if(!d) return null;
  if(d[k] !== undefined) return d[k];
  var m = k.match(/^(.*?)([\.\!\:\،\؟\?]+)$/);
  if(m && d[m[1]] !== undefined) return d[m[1]] + m[2];
  for(var i=0;i<PATTERNS.length;i++){
    var mm = k.match(PATTERNS[i].re);
    if(mm){
      var out = PATTERNS[i][LANG];
      for(var j=1;j<mm.length;j++) out = out.split('$'+j).join(mm[j]);
      return out;
    }
  }
  return null;
}

var _restore = [];
function applyI18n(root){
  root = root || document.body;
  for(var i=_restore.length-1;i>=0;i--){
    var p = _restore[i];
    if(p.kind === 'text'){ if(p.node && p.node.isConnected) p.node.nodeValue = p.orig; }
    else { if(p.el && p.el.isConnected) p.el.setAttribute(p.attr, p.orig); }
    _restore.splice(i,1);
  }
  document.documentElement.dir = (LANG === 'ar') ? 'rtl' : 'ltr';
  document.documentElement.lang = LANG;
  if(LANG === 'ar') return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  var nodes = [], n;
  while((n = w.nextNode())) nodes.push(n);
  for(var a=0;a<nodes.length;a++){
    var node = nodes[a];
    var v = node.nodeValue;
    if(!v || !/[\u0600-\u06FF]/.test(v)) continue;
    var pn = node.parentNode && node.parentNode.nodeName;
    if(pn === 'SCRIPT' || pn === 'STYLE') continue;
    var t = tr(v);
    if(t !== null){ _restore.push({kind:'text', node:node, orig:v}); node.nodeValue = t; }
  }
  var attrs = ['placeholder','title','alt','aria-label'];
  var els = root.querySelectorAll('*');
  for(var e=0;e<els.length;e++){
    for(var q=0;q<attrs.length;q++){
      var av = els[e].getAttribute(attrs[q]);
      if(av && /[\u0600-\u06FF]/.test(av)){
        var tt = tr(av);
        if(tt !== null){ _restore.push({kind:'attr', el:els[e], attr:attrs[q], orig:av}); els[e].setAttribute(attrs[q], tt); }
      }
    }
  }
}

function setLang(l){
  LANG = l;
  try { localStorage.setItem('karm_lang', l); } catch(e){}
}
function nextLang(){
  var i = 0;
  for(var k=0;k<LANGS.length;k++) if(LANGS[k].c === LANG) i = k;
  setLang(LANGS[(i+1) % LANGS.length].c);
  if(typeof render === 'function') render();
}
