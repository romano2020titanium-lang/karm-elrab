var DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
/* ===== أيقونات ===== */
var ICONS = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  chart:'<path d="M5 20v-6M12 20V5M19 20v-9"/>',
  doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M8 3v18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  pencil:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',
  move:'<path d="M4 12h16"/><path d="M14 6l6 6-6 6"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
  phone:'<path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  chat:'<path d="M21 12a9 9 0 0 1-13 8L3 21l1-5a9 9 0 1 1 17-4z"/>',
  download:'<path d="M12 3v12M7 11l5 5 5-5M4 21h16"/>',
  upload:'<path d="M12 21V9M7 13l5-5 5 5M4 3h16"/>',
  print:'<path d="M6 9V3h12v6"/><path d="M6 18H4v-6h16v6h-2"/><path d="M8 14h8v7H8z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M8 3v6h8V3"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.1.9-1.1 1.7"/><path d="M12 17h.01"/>',
  tree:'<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V12M5 19v-2.5h14V19"/><path d="M12 12v4.5"/>',
  back:'<path d="M15 6l-6 6 6 6"/>',
  pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  check:'<path d="M4 12l5 5L20 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bell:'<path d="M6 16V10a6 6 0 1 1 12 0v6l2 2H4z"/><path d="M10 20h4"/>',
  xls:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 11l6 6M15 11l-6 6"/>'
};
function ico(name, size){
  return '<svg class="ico" viewBox="0 0 24 24" width="'+(size||20)+'" height="'+(size||20)+'" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>';
}

/* ===== قطع مشتركة ===== */
/* المربع مش خانة لوحده في العدّادات — بنقول عدده في سطر تحت عشان ما يبقاش في رقم ناقص */
function blocksNote(t){
  if(!t || !t.blocks) return '';
  return '<div class="hint">فيه '+fmt(t.blocks)+' مربع جوّه الأحياء — أعدادهم محسوبة في الأسر والأفراد.</div>';
}
function pills(t){
  return '<div class="pills">' +
    '<div class="pill"><b>'+fmt(t.families)+'</b><span>أسرة</span></div>' +
    '<div class="pill"><b>'+fmt(t.individuals)+'</b><span>فرد</span></div>' +
    '<div class="pill"><b>'+fmt(t.centers)+'</b><span>مركز</span></div>' +
    '<div class="pill"><b>'+fmt(t.villages)+'</b><span>قرية</span></div>' +
  '</div>' + blocksNote(t);
}
function homePills(t){
  return '<div class="pills">' +
      '<div class="pill"><b>'+fmt(t.regions)+'</b><span>منطقة</span></div>' +
      '<div class="pill"><b>'+fmt(t.centers)+'</b><span>مركز</span></div>' +
      '<div class="pill"><b>'+fmt(t.districts||0)+'</b><span>حي</span></div>' +
      '<div class="pill"><b>'+fmt(t.villages)+'</b><span>قرية</span></div>' +
    '</div>' +
    '<div class="pills five">' +
      '<div class="pill"><b>'+fmt(t.families)+'</b><span>أسرة</span></div>' +
      '<div class="pill"><b>'+fmt(t.individuals)+'</b><span>فرد</span></div>' +
      '<div class="pill"><b>'+fmt(t.men)+'</b><span>رجال</span></div>' +
      '<div class="pill"><b>'+fmt(t.women)+'</b><span>نساء</span></div>' +
      '<div class="pill"><b>'+fmt(t.children)+'</b><span>أطفال</span></div>' +
    '</div>';
}
function growthTag(cur, prev){
  var g = pct(cur, prev);
  if(g === null) return '';
  var cls = g > 0 ? 'up' : (g < 0 ? 'down' : 'flat');
  var sign = g > 0 ? '+' : '';
  return '<span class="growth '+cls+'" dir="ltr">'+sign+g+'%</span>';
}
function statsGrid(st, prev){
  return '<div class="stats">' + STAT_KEYS.filter(function(k){ return k[0] !== 'deacons'; }).map(function(k){
    var p = prev ? prev[k[0]] : null;
    return '<div class="st '+((k[0]==='families'||k[0]==='individuals')?'gold':'')+'">' +
      '<b>'+fmt(st[k[0]])+'</b><span>'+k[1]+(k[0]==='deacons'?' <i class="sub">داخل الرعيّة</i>':'')+'</span>' +
      (prev && p ? '<div class="grow">'+growthTag(st[k[0]], p)+'</div>' : '') +
    '</div>';
  }).join('') + '</div>';
}
function churchPlaceLabel(n,church){
  var name=String(church===undefined?n.church||'':church||'').trim();
  var place=String(n.name||'').trim();
  return name&&place&&name!==place?name+' '+String.fromCharCode(8212)+' '+place:name||place;
}
/* سطر أعداد الوحدات — مصدر واحد عشان الرئيسية والشجرة والبطاقات والتقرير يقولوا نفس الكلام */
function unitsLine(t, skipCenters){
  var parts = [];
  if(t.centers && !skipCenters) parts.push(t.centers + ' مركز');
  if(t.districts) parts.push(t.districts + ' حي');
  if(t.villages) parts.push(t.villages + ' قرية');
  if(t.blocks) parts.push(t.blocks + ' مربع');
  return parts.length ? parts.join(' · ') : 'بدون وحدات';
}
/* الوحدات اللي جوّه الوحدة نفسها (مش كل اللي تحتها) */
function kidsLine(n){
  var ch = kids(n.id), c = {villages:0, districts:0, blocks:0};
  ch.forEach(function(x){ var k = kindOf(x); if(k==='حي') c.districts++; else if(k==='مربع') c.blocks++; else c.villages++; });
  var parts = [];
  if(c.districts) parts.push(c.districts + ' حي');
  if(c.villages) parts.push(c.villages + ' قرية');
  if(c.blocks) parts.push(c.blocks + ' مربع');
  return parts.join(' · ');
}

function nodeCard(n){
  var t = totals(n.id);
  var sub = '';
  if(n.type === 'center') sub = unitsLine(t, true);
  else if(n.type === 'region') sub = unitsLine(t);
  if(n.church) sub += (sub ? ' • ' : '') + churchPlaceLabel(n);
  if(n.priest) sub += (sub ? ' • ' : '') + n.priest;
  var flags = '';

  if(n.approvedAt) flags += ' <span class="chip ok">معتمد</span>';
  else if(n.type !== 'region') flags += ' <span class="chip wait">لسه ما اعتمدش</span>';
  return '<a class="nodecard" href="#/n/'+n.id+'">' +
    '<div class="nc-main">' +
      '<div class="nc-name">'+esc(n.name)+flags+'</div>' +
      '<div class="nc-sub">'+esc(sub || nWord(n))+'</div>' +
    '</div>' +
    '<div class="nc-nums"><b>'+fmt(t.families)+'</b><span>أسرة</span></div>' +
    '<div class="nc-nums"><b>'+fmt(t.individuals)+'</b><span>فرد</span></div>' +
    '<span class="chev">‹</span></a>';
}
function timeAr(t){
  var m = String(t||'').match(/^(\d{1,2}):(\d{2})/);
  if(!m) return String(t||'');
  var h = Number(m[1]), mm = m[2], ap = h < 12 ? 'ص' : 'م';
  var h12 = h % 12; if(h12 === 0) h12 = 12;
  return fmt(h12)+':'+mm+' '+ap;
}
function schedBlock(n){
  var sc = n.sched || [];
  return DAYS.map(function(dn, di){
    var items = sc.filter(function(x){ return Number(x.day) === di; });
    return '<div class="schday">' +
      '<div class="schday-h"><b>'+dn+'</b>' +
        '<button class="mini" data-act="sch-add" data-id="'+n.id+'" data-day="'+di+'">＋ موعد</button></div>' +
      (items.length
        ? items.map(function(x){
            return '<div class="schrow"><span class="schname">'+esc(x.name || '—')+'</span>' +
              '<span class="schtime" dir="ltr">'+timeAr(x.time)+'</span>' +
              '<button class="mini danger" data-act="sch-del" data-id="'+n.id+'" data-sch="'+x.id+'">حذف</button></div>';
          }).join('')
        : '<div class="sch-empty">مفيش مواعيد</div>') +
    '</div>';
  }).join('');
}
function needRow(node, x, editable){
  var t = (NEED_TYPES.filter(function(a){ return a[0]===x.type; })[0]||['','حاجة'])[1];
  var done = x.status === 'done';
  return '<div class="need '+(done?'done':'')+'">' +
    '<div class="nd-main"><span class="nd-text">'+esc(x.text)+'</span>' +
      '<span class="chip '+(done?'ok':'wait')+'">'+t+' • '+(done?'تم':'مفتوح')+'</span></div>' +
    (editable ? '<button class="mini" data-act="need-toggle" data-id="'+node.id+'" data-nid="'+x.id+'">'+(done?'رجّع':'تم')+'</button>' : '') +
  '</div>';
}



/* ---------- ناقص بيانات ---------- */
function isIncomplete(n){
  if(n.type === 'region') return false;
  return !n.church && !n.priest && !(Number(n.stats.families)||0) && !(Number(n.stats.individuals)||0);
}

/* ---------- ألوان المناطق ---------- */
var PALETTE = ['#0e7c86','#c98f10','#7c3aed','#2f9e44','#c92a2a','#0b6bcb','#b5179e','#e8590c'];
function regionIndexOf(n){
  var reg = regionOf(n) || (n.type==='region' ? n : null);
  if(!reg) return -1;
  var regs = S.nodes.filter(function(x){ return x.type==='region'; });
  for(var i=0;i<regs.length;i++){ if(regs[i].id === reg.id) return i; }
  return -1;
}
function regionHex(n){
  var i = regionIndexOf(n);
  return i < 0 ? '#0e7c86' : PALETTE[i % PALETTE.length];
}
function hexToRgb(h){
  var m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h);
  if(!m) return '14,124,134';
  return parseInt(m[1],16)+','+parseInt(m[2],16)+','+parseInt(m[3],16);
}
function depthTint(n){
  var a = n.type === 'region' ? 0.16 : (n.type === 'center' ? 0.09 : 0.045);
  return 'rgba('+hexToRgb(regionHex(n))+','+a+')';
}

function greetingText(){
  var h = new Date().getHours();
  var base = h < 12 ? 'صباح الخير' : 'مساء الخير';
  var nm = (S.admin && S.admin.name ? String(S.admin.name).trim() : '');
  nm = nm.replace(/^(الأب|ابونا|أبونا|القمص|القس)\s+/, '');
  return nm ? (base + ' أبونا ' + nm) : base;
}

/* ---------- الشجرة القابلة للفتح ---------- */
function treeRow(n, depth){
  var t = totals(n.id);
  var ch = kids(n.id);
  var hasKids = ch.length > 0;
  var open = (n.type === 'village' && !hasKids) ? false : (window.EXP[n.id] !== false);
  var pad = depth * 16;
  var col = regionHex(n);
  var sub = '';
  if(n.type === 'region'){
    sub = '<div class="tnums"><b>'+fmt(t.families)+'</b> أسرة · <b>'+fmt(t.individuals)+'</b> فرد · '+unitsLine(t)+'</div>';
  } else if(n.type === 'center'){
    sub = '<div class="tch2">'+(n.church ? esc(churchPlaceLabel(n))+' • ' : '')+unitsLine(t, true)+'</div>';
  } else {
    var kl = kidsLine(n);
    var own = isHay(n) ? (kl || 'لسه مفيش حاجة جوّاها') : '';
    sub = '<div class="tch2">'+(n.church?esc(churchPlaceLabel(n)):'')+(own ? ((n.church?' • ':'')+own) : '')+'</div>';
  }
  var html = '<div class="trow" style="margin-right:'+pad+'px;border-right:4px solid '+col+';background:'+depthTint(n)+'">' +
    '<button class="tchev'+(open?' open':'')+'" data-act="toggle" data-id="'+n.id+'" style="color:'+col+'">' + (hasKids ? (open?'▾':'▸') : '·') + '</button>' +
    '<a class="tmain" href="#/n/'+n.id+'">' +
      '<div class="tname"><span class="tdot" style="background:'+col+'"></span>'+esc(n.name)+' <span class="ttype">'+esc(nWord(n))+'</span></div>' +
      sub +
    '</a>' +
    (isIncomplete(n) ? '<span class="chip miss">ناقص</span>' : '') +
    (childKindsOf(n).length
      ? '<button class="tadd" data-act="add-kind" data-parent="'+n.id+'" title="أضف جوّاها">＋</button>'
      : '') +
  '</div>';
  if(open && hasKids){
    html += '<div class="tkids">' + ch.map(function(c){ return treeRow(c, depth+1); }).join('') + '</div>';
  }
  return html;
}
function treeOf(list){ return '<div class="tree">' + list.map(function(n){ return treeRow(n,0); }).join('') + '</div>'; }

/* ---------- الرئيسية (لوحة) ---------- */
function vHome(){
  var t = eparchyTotals();
  var regions = S.nodes.filter(function(n){ return n.type === 'region'; });
  var stale = staleNodes(), unap = unapprovedNodes(), needs = openNeeds();
  var html = '';
  var heroLogo = photoSrc((S.admin && (S.admin.photo || S.admin.logo || S.admin.reportLogo)) || '');
  var heroPhoto = (S.admin && S.admin.photo) ? photoSrc(S.admin.photo) : '';
  html += '<section class="hero">' +
    '<div class="hero-head">' +
      (heroPhoto
        ? '<img class="hero-logo hero-photo" src="'+heroPhoto+'" alt="صورة المسؤول">'
        : (heroLogo ? '<img class="hero-logo" src="'+heroLogo+'" alt="لوجو المطرانية">' : '')) +
      '<div class="hh-txt">' +
        '<h1 class="greet">'+esc(greetingText())+'</h1>' +
        '<div class="eparchy-line">'+esc(S.eparchy)+'</div>' +
      '</div>' +
    '</div>' +
    homePills(t) +
    '</section>' +
    blocksNote(t);

  var ns = (typeof newerSnapshot === 'function') ? newerSnapshot() : null;
  if(ns){
    html += '<div class="banner" style="margin-top:10px"><div class="b-txt">فيه نسخة محفوظة على الجهاز أحدث من اللي معروضة (' + arDateTime(ns.ts) + '). تحب ترجعلها؟</div>' +
      '<button data-act="restore" data-idx="0">استرجع النسخة</button></div>';
  }
  if(S.updatedAt){
    html += '<div class="muted" style="margin-top:8px;font-size:12px;text-align:center">آخر تعديل على بياناتك: '+arDateTime(S.updatedAt)+'</div>';
  }
  if(typeof licTrialDaysLeft === 'function' && !licActive()){
    if(licTrialDaysLeft() > 0){
      html += '<div class="banner" style="margin-top:10px"><div class="b-txt">نسخة تجربة — فاضل '+licTrialDaysLeft()+' يوم. للتفعيل راسل أبونا شربل على واتساب 01556252525.</div>' +
        '<button data-act="go-activate">فعّل</button>' +
        '<a class="mini" style="margin-inline-start:6px" href="'+licWaUrl()+'" target="_blank" rel="noopener">واتساب</a></div>';
    } else {
      html += '<div class="banner" style="margin-top:10px"><div class="b-txt">التجربة خلصت. للتفعيل راسل أبونا شربل على واتساب 01556252525.</div>' +
        '<button data-act="go-activate">فعّل</button>' +
        '<a class="mini" style="margin-inline-start:6px" href="'+licWaUrl()+'" target="_blank" rel="noopener">واتساب</a></div>';
    }
  }
  if(demoCount()){
    html += '<div class="banner"><div class="b-txt">فيه بيانات للتجربة لعرض الشكل. امسحها عند البدء.</div>' +
      '<button data-act="clear-demo">امسح بيانات التجربة</button></div>';
  }

  html += '<div class="sec"><div class="sec-head"><h2>المناطق</h2><span class="count">'+regions.length+' منطقة</span></div>';
  if(!regions.length) html += '<div class="card"><div class="empty">ابدأ بإضافة أول منطقة، وبعدها تضيف تحتها المراكز والقرى.</div></div>';
  else html += treeOf(regions);
  html += '<div class="row" style="margin-top:8px">' +
    '<button class="btn primary" data-act="add" data-type="region" data-parent="">'+ico('plus',17)+' أضف منطقة</button>' +
    '<button class="btn" data-act="quick-add" data-type="region" data-parent="">قايمة أسماء</button></div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>تنبيهات</h2></div><div class="alertrow">' +
    '<a class="alert '+(stale.length?'hot':'')+'" href="#/alerts"><b>'+stale.length+'</b><span>بيانات قديمة</span></a>' +
    '<a class="alert '+(unap.length?'warm':'')+'" href="#/alerts"><b>'+unap.length+'</b><span>محتاجة اعتماد</span></a>' +
    '<a class="alert '+(needs.length?'warm':'')+'" href="#/needs"><b>'+needs.length+'</b><span>احتياجات مفتوحة</span></a>' +
  '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>اختصارات</h2></div>' +
    '<div class="grid2 btns">' +
    '<a class="btn" href="#/search">'+ico('search')+' بحث وفلاتر</a>' +
    '<a class="btn" href="#/stats">'+ico('chart')+' إحصائيات</a>' +
    '<a class="btn" href="#/report">'+ico('doc')+' تقرير رسمي</a>' +
    '</div></div>';

  var _apk = (typeof apkVer==='function') ? apkVer() : '';
  html += '<div class="home-ver">إصدار الموقع '+(typeof APP_VERSION!=='undefined'?APP_VERSION:'')+(_apk?' · إصدار التطبيق '+_apk:'')+'</div>' +
    '<div class="home-credit"><div>تم الإعداد بواسطة الأب شربل سمير</div><div style="font-size:12px;opacity:.85;margin-top:2px">كاهن قبطي كاثوليكي</div></div>';
  return html;
}

/* ---------- صفحة عقدة ---------- */
function vNode(id){
  var n = byId(id);
  if(!n) return '<div class="empty">الصفحة دي مش موجودة.</div>';
  var t = totals(id), ch = kids(id);
  var html = '';

  html += '<section class="hero"><h1>'+esc(n.name)+'</h1>' +
    '<div class="sub">'+(n.type === 'region' ? esc(nWord(n)) : esc(pathOf(n.id)))+'</div>' +
    (n.church ? '<div class="churchline">'+esc(churchPlaceLabel(n))+'</div>' : '') +
    (isIncomplete(n) ? '<div class="churchline" style="color:#ffd8a8">لسه ما اتملاش — اضغط تعديل واكتب بياناته</div>' : '') +
    pills(t) + '</section>';

  /* المقارنة بمجموع الفئات كاملًا (رجال + نساء + أطفال + شباب) — نفس حساب nodeWarnings */
  var catSumV = catSum(n.stats);
  var indV = Number(n.stats.individuals)||0;
  if(n.type !== 'region' && (catSumV || indV) && catSumV !== indV){
    html += '<div class="softwarn">التفصيل مش مطابق لإجمالي الأفراد — رجال + نساء + أطفال + شباب = '+fmt(catSumV)+'، والأفراد '+fmt(indV)+'.</div>';
  }

  var wl = nodeWarnings(n);
  if(wl.length){
    html += '<div class="card warncard"><b>راجع الأرقام دي</b><ul class="warnlist">' +
      wl.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div>';
  }

  if(n.type !== 'region'){
    html += '<div class="approve '+(n.approvedAt?'ok':'')+'">' +
      (n.approvedAt
        ? ico('check',16)+' <b>معتمد</b> — '+arDate(n.approvedAt)
        : ico('clock',16)+' <b>لسه ما اعتمدش</b>') +
      '<button class="mini" data-act="approve" data-id="'+n.id+'">'+(n.approvedAt?'الغِ الاعتماد':'اعتماد')+'</button>' +
    '</div>';
  }

  html += '<div class="row" style="margin-top:12px">' +
    '<button class="btn navy sm" data-act="edit" data-id="'+n.id+'">'+ico('pencil',17)+' تعديل</button>' +
    '<button class="btn sm" data-act="rename" data-id="'+n.id+'">'+ico('pencil',15)+' تغيير الاسم</button>' +
    '<button class="btn sm" data-act="move" data-id="'+n.id+'">'+ico('move',17)+' نقل</button>' +
    '<button class="btn danger sm" data-act="del" data-id="'+n.id+'">'+ico('trash',17)+' حذف</button>' +
    '<button class="btn sm" data-act="node-more" data-id="'+n.id+'">'+ico('clock',16)+' المزيد ('+((S.log||[]).filter(function(e){ return e.nodeId === n.id; }).length)+')</button></div>';
  if(n.type !== 'region' && n.lat != null && n.lng != null && (Number(n.lat) || Number(n.lng))){
    html += '<div class="card"><div class="kv"><span class="k">الموقع</span><span class="v" dir="ltr">'+Number(n.lat).toFixed(5)+', '+Number(n.lng).toFixed(5)+'</span></div>' +
      '<button class="btn sm" style="margin-top:8px" data-act="copy-loc" data-id="'+esc(n.id)+'">انسخ الموقع</button></div>';
  }
  if(n.type === 'village'){
    html += '<div class="row" style="margin-top:8px">' +
      '<a class="btn sm" href="#/people/'+esc(n.id)+'">'+ico('user',16)+' الاستمارات ('+(typeof peopleFormsCount==='function' ? peopleFormsCount(n.id) : (S.families||[]).filter(function(f){ return f.nodeId === n.id; }).length)+')</a>' +
      '<button class="btn sm" data-act="fam-link" data-id="'+esc(n.id)+'">'+ico('upload',16)+' لينك تسجيل أسرة</button></div>';
  }
  if(n.type !== 'region'){
    html += '<div class="row" style="margin-top:8px">' +
      '<button class="btn sm" data-act="fill-link" data-id="'+n.id+'" data-days="10">'+ico('upload',17)+' لينك تعبئة للكاهن</button></div>';
  }

  if(n.type !== 'region'){
    html += '<div class="sec"><div class="sec-head"><h2>'+(n.type === 'center' ? 'إجمالي المركز' : 'أرقام '+nWord(n))+'</h2><span class="count">مع كل اللي تحته</span></div>' + statsGrid(t) + '</div>';
  }

  if(n.type !== 'region'){
    if(!window.CH) window.CH = {};
    var churchOpen = !!window.CH[n.id];
    var diff = statsDiff(n.stats);
    var hasSvc = SVC_SHOW.some(function(k){ return (n.services[k[0]]||'').trim(); });
    var sv = n.svcList || [];
    html += '<div class="sec"><div class="churchblock">' +
      '<button class="churchhead" data-act="toggle-church" data-id="'+n.id+'">' +
        '<span class="ch-t">بيانات الكنيسة والخدمات</span>' +
        '<span class="ch-sub">'+esc(n.church?churchPlaceLabel(n):'بيانات الكنيسة والراعي والخدمات')+'</span>' +
        '<span class="ch-more">'+(churchOpen ? 'اقفل ▲' : 'افتح ▼')+'</span>' +
      '</button>';
    if(churchOpen){
      html += '<div class="churchbody">' +
        '<div class="ch-sec">النسخ الاحتياطي والمزامنة</div>' +
        '<div class="drivecard-in"><div class="drivecard-h"><b>النسخ الاحتياطي على الدرايف</b>' +
          '<span class="chip '+((typeof driveBound==='function'&&driveBound()) ? 'ok' : 'wait')+'">'+((typeof driveBound==='function'&&driveBound()) ? 'مربوط' : 'مش مربوط')+'</span></div>' +
          '<div class="muted" data-drive-state style="margin:4px 0 8px">'+driveStateText()+'</div>' +
          '<div class="row">' +
            '<button class="btn sm'+(S.driveLinked?'':' primary')+'" data-act="drive-link">'+ico('cloud',15)+' '+((window.KARM_DRIVE&&KARM_DRIVE.bound()) ? 'أعد ربط حساب جوجل' : 'اربط حساب جوجل')+'</button>' +
            (typeof backupPending === 'function' && backupPending() ? '<button class="btn sm" data-act="share-backup">ارفع النسخة المستنية</button>' : '') +
            '<button class="btn sm" data-act="share-backup">نسخة على الموبايل</button>' +
          '</div></div>' +
        '<div class="ch-sec">صور الكنيسة</div>' +
        (photoSrc(n.photoImg) ? '<div><img src="'+photoSrc(n.photoImg)+'" class="ch-photo" alt="واجهة الكنيسة"></div>' : '<div class="muted">لسه مفيش صورة واجهة.</div>') +
        ((n.gallery||[]).length
          ? '<div class="gal-grid">' + n.gallery.map(function(g,i){
              return '<div class="gal-item"><img src="'+photoSrc(g)+'" alt="صورة الكنيسة '+(i+1)+'"></div>';
            }).join('') + '</div>'
          : '') +
        (mapsLink(n)
          ? '<div class="row" style="margin:10px 0"><a class="btn sm" href="'+mapsLink(n)+'" target="_blank" rel="noopener">'+ico('pin',15)+' افتح على جوجل ماب</a></div>'
          : '') +
        '<div class="ch-sec">بيانات الكنيسة</div>' +
        ((n.logoImg || n.sealImg)
          ? '<div class="church-imgs">' +
              (photoSrc(n.logoImg) ? '<img src="'+photoSrc(n.logoImg)+'" class="ch-img" alt="لوجو الكنيسة">' : '') +
              (photoSrc(n.sealImg) ? '<img src="'+photoSrc(n.sealImg)+'" class="ch-img seal" alt="ختم الكنيسة">' : '') +
            '</div>' : '') +
        '<div class="kv"><span class="k">اسم الكنيسة</span><span class="v">'+esc(n.church?churchPlaceLabel(n):'—')+'</span></div>' +
        '<div class="kv"><span class="k">اسم الراعي</span><span class="v">'+esc(n.priest || '—')+'</span></div>' +
        ((n.helpPriest||'').trim() ? '<div class="kv"><span class="k">مساعدة الراعي في رعايا أخرى</span><span class="v">'+esc(n.helpPriest)+'</span></div>' : '') +
        ((n.assistPriest||'').trim() ? '<div class="kv"><span class="k">راعي مساعد</span><span class="v">'+esc(n.assistPriest)+'</span></div>' : '') +
        '<div class="kv"><span class="k">تليفون الراعي</span><span class="v" dir="ltr">'+esc(n.phone || '—')+'</span></div>' +
        '<div class="kv"><span class="k">إيميل الراعي</span><span class="v" dir="ltr">'+esc(n.email || '—')+'</span></div>' +
        (religList(n).length
          ? '<div class="ch-sec">الرهبنات المساعدة</div>' +
            '<div class="tscroll"><table class="minitbl"><tr><th>الرهبنة</th><th>الاسم</th><th>الخدمة</th></tr>' +
            religList(n).map(function(x){
              return '<tr><td class="name">'+esc(x.o||'—')+'</td><td>'+esc(x.n||'—')+'</td><td>'+esc(x.r||'—')+'</td></tr>';
            }).join('') + '</table></div>'
          : '') +
        ((n.consecrated||[]).filter(function(x){return x && String(x).trim();}).length
          ? '<div class="kv"><span class="k">أسماء المكرسين</span><span class="v">'+esc((n.consecrated||[]).filter(function(x){return x && String(x).trim();}).join(' — '))+'</span></div>'
          : '') +
        ((n.committee||[]).filter(function(x){return x && x.trim();}).length
          ? '<div class="kv"><span class="k">لجنة الكنيسة</span><span class="v">'+esc((n.committee||[]).filter(function(x){return x && x.trim();}).join(' — '))+'</span></div>'
          : '') +
        (n.address ? '<div class="kv"><span class="k">عنوان الكنيسة</span><span class="v">'+esc(n.address)+'</span></div>' : '') +
        '<div class="row" style="margin-top:10px">' +
          (n.phone ? '<a class="btn sm" href="'+telHref(n.phone)+'">'+ico('phone',17)+' اتصال</a>' +
                     '<a class="btn sm" href="'+waHref(n.phone)+'" target="_blank" rel="noopener">'+ico('chat',17)+' واتساب</a>' : '') +
          (n.email ? '<a class="btn sm" href="mailto:'+esc(n.email)+'">'+ico('doc',17)+' إيميل</a>' : '') +
        '</div>' +

        '<div class="ch-sec">الحضور</div>' +
        (function(){
          var a = n.att || {};
          var sun = attNum(a.sun), fea = attNum(a.feast);
          var pl = attLabel(a.period);
          return '<div class="kv"><span class="k">متوسط حضور قداس الأحد</span><span class="v">'+(sun===null?'—':fmt(sun))+'</span></div>' +
            '<div class="kv"><span class="k">متوسط حضور الأعياد</span><span class="v">'+(fea===null?'—':fmt(fea))+'</span></div>' +
            '<div class="kv"><span class="k">الشهر / السنة</span><span class="v">'+esc(pl || a.period || '—')+'</span></div>' +
            (attHas(a) ? '' : '<div class="muted" style="margin-top:4px">لسه ما اتسجلش. اضغط تعديل وزوّد الأرقام.</div>');
        })() +

        '<div class="ch-sec">أرقام الكنيسة لوحدها</div>' +
        (diff !== 0
          ? '<div class="banner warn"><div class="b-txt">مجموع الفئات = <b>'+fmt(catSum(n.stats))+'</b>، والأفراد <b>'+fmt(n.stats.individuals)+'</b>. الفرق <b>'+fmt(Math.abs(diff))+'</b>.</div>' +
            '<button data-act="fix-stats" data-id="'+n.id+'">اضبط الأفراد</button></div>'
          : '') +
        statsGrid(n.stats) +

        '<div class="ch-sec">الخدمات</div>' +
        (hasSvc ? SVC_SHOW.map(function(k){
            var v = (n.services[k[0]]||'').trim(); if(!v) return '';
            return '<div class="svc"><div class="sk">'+k[1]+'</div><div class="sv">'+esc(v)+'</div></div>';
          }).join('') : '<div class="empty">مفيش خدمات مسجلة. اضغط تعديل واكتبها.</div>') +

        '<div class="ch-sec">الخدمات والمسؤولون</div>' +
        '<div class="muted" style="margin-bottom:8px">عدد الخدام وعدد المخدومين <b>جوّه</b> الرعيّة — مش زيادة على الأفراد.</div>' +
        (sv.length
          ? '<div class="tscroll"><table class="minitbl"><tr><th>الخدمة</th><th>المسؤول</th><th>الخدام</th><th>المخدومين</th></tr>' +
            sv.map(function(x){
              var tag = x.servedSrc === 'auto' ? '<span class="svctag auto">تلقائي</span>'
                      : (x.servedSrc === 'manual' ? '<span class="svctag man">يدوي</span>' : '');
              var cell = '<button class="svcnum" data-act="svc-num" data-node="'+esc(String(n.id))+'" data-sid="'+esc(String(x.id||''))+'"><b>'+fmt(x.served)+'</b>'+tag+'</button>';
              return '<tr><td class="name">'+esc(x.name)+'</td><td>'+esc(x.leader||'—')+'</td><td>'+fmt(x.servants)+'</td><td class="numc">'+cell+'</td></tr>';
            }).join('') + '</table></div>' +
            (function(){
              var ai = svcAutoInfo(n.id);
              var anyAuto = sv.some(function(x){ return x.servedSrc === 'auto'; });
              if(!anyAuto) return '';
              return '<div class="muted svcnote">الأرقام التلقائية في «المخدومين» من أطفال الأسر المسجّلة في الرعية تحت «'+esc(n.name)+'» ('+fmt(ai.families)+' أسرة، '+fmt(ai.kids)+' طفل) — الاستمارات اللي وصلت ولسه ما اتضافتش مش محسوبة.</div>' +
                (ai.unplaced ? '<div class="muted svcnote">غير محدد: <b>'+fmt(ai.unplaced)+'</b> (صف مش مفهوم، أو كلية/خريج، أو أكبر من الثانوي) — مش داخل في أي خدمة.</div>' : '');
            })()
          : '<div class="empty">مفيش خدمات مسجلة. اضغط تعديل وزوّدها.</div>') +


        '<div class="ch-sec">متوسط الحضور</div>' +
        attBlockHtml(n) +

        '<div class="ch-sec">المواعيد</div>' +
        schedBlock(n) +
        '<div class="ch-sec">حسابات الكنيسة</div>' +
        (function(){
          var f = n.fin || blankFin();
          if(!hasFin(f)) return '<div class="empty">مفيش حسابات مسجلة. اضغط تعديل واكتبها.</div>';
          var rows = function(list, obj){
            return list.map(function(k){
              var v = Number((obj||{})[k[0]])||0;
              return '<div class="kv"><span class="k">'+k[1]+'</span><span class="v">'+fmt(v)+' ج.م</span></div>';
            }).join('');
          };
          return rows(FIN_INCOME, f.income) +
            '<div class="kv tot"><span class="k">إجمالي الدخل</span><span class="v">'+fmt(finIncome(f))+' ج.م</span></div>' +
            rows(FIN_EXPENSE, f.expenses) +
            '<div class="kv tot"><span class="k">إجمالي المصاريف</span><span class="v">'+fmt(finExpense(f))+' ج.م</span></div>' +
            '<div class="kv tot"><span class="k">الفارق (الدخل − المصاريف)</span><span class="v" style="color:'+(finDiff(f)>=0?'#1f7a32':'#b3261e')+'">'+fmt(finDiff(f))+' ج.م</span></div>' +
            '<div class="kv"><span class="k">الرصيد الموجود حاليًا</span><span class="v">'+fmt(f.balance)+' ج.م</span></div>' +
            '<div class="kv"><span class="k">الميزانية السنوية المعتمدة</span><span class="v">'+fmt(f.budget)+' ج.م</span></div>' +
            rows(FIN_DUES, f.dues) +
            '<div class="kv tot"><span class="k">إجمالي المستحقات</span><span class="v">'+fmt(finDues(f))+' ج.م</span></div>' +
            (String(f.year||'').trim() ? '<div class="kv"><span class="k">السنة المالية</span><span class="v">'+esc(f.year)+'</span></div>' : '');
        })() +
        '<div class="ch-sec">الاحتياجات والمشاريع</div>' +
        (!n.needsList || !n.needsList.length
          ? '<div class="empty">مفيش احتياجات مسجلة.</div>'
          : n.needsList.map(function(x){ return needRow(n, x, true); }).join('')) +
        '<div class="ch-sec">ملاحظات</div>' +
        '<div class="kv"><span class="k">ملاحظة</span><span class="v">'+esc(n.note || '—')+'</span></div>' +
        '<div class="kv"><span class="k">آخر تحديث</span><span class="v">'+arDate(n.updatedAt)+'</span></div>' +
        '</div>';
    }
    html += '</div></div>';
  } else {
    var hasSvcR = SVC_SHOW.some(function(k){ return (n.services[k[0]]||'').trim(); });
    if(hasSvcR){
      html += '<div class="sec"><div class="sec-head"><h2>الخدمات</h2></div><div class="card">' +
        SVC_SHOW.map(function(k){ var v=(n.services[k[0]]||'').trim(); if(!v) return '';
          return '<div class="svc"><div class="sk">'+k[1]+'</div><div class="sv">'+esc(v)+'</div></div>'; }).join('') +
        '</div></div>';
    }
  }

  if(n.type === 'region'){
    html += '<div class="sec"><div class="sec-head"><h2>الاحتياجات والمشاريع</h2></div><div class="card">';
    if(!n.needsList || !n.needsList.length) html += '<div class="empty">مفيش احتياجات مسجلة.</div>';
    else n.needsList.forEach(function(x){ html += needRow(n, x, true); });
    html += '</div></div>';
  }

  var ck = childKindsOf(n);
  if(ck.length){
    var secTitle = n.type === 'region' ? 'المراكز'
      : (n.type === 'center' ? 'القرى والأحياء' : 'المربعات والقرى');
    html += '<div class="sec"><div class="sec-head"><h2>'+secTitle+'</h2><span class="count">'+ch.length+'</span></div>';
    if(!ch.length) html += '<div class="card"><div class="empty">مفيش حاجة مضافة جوّاها لسه.</div></div>';
    else html += treeOf(ch);
    html += '<div class="row" style="margin-top:8px">' +
      ck.map(function(o){
        var lbl = o.type === 'center' ? 'مركز' : o.kind;
        return '<button class="btn primary addchild" data-act="add" data-type="'+o.type+'" data-kind="'+esc(o.kind||'')+'" data-parent="'+n.id+'">'+ico('plus',17)+' أضف '+esc(lbl)+'</button>';
      }).join('') +
      '<button class="btn" data-act="quick-add" data-type="'+(n.type === 'region' ? 'center' : 'village')+'" data-parent="'+n.id+'">قايمة أسماء</button></div></div>';
  }
  html += '';
  return html;
}

/* ---------- البحث والفلاتر ---------- */
function vSearch(){
  var f = window.F;
  var regions = S.nodes.filter(function(n){ return n.type === 'region'; });
  var res = allPlaces().filter(function(n){
    if(f.type !== 'all' && n.type !== f.type) return false;
    if(f.region && (regionOf(n)||{}).id !== f.region) return false;
    var q = f.q.trim();
    if(q){
      var hay = [n.name, n.priest, n.phone, n.note].join(' ');
      if(hay.indexOf(q) === -1) return false;
    }
    var fam = Number(n.stats.families)||0, ind = Number(n.stats.individuals)||0;
    if(f.famMin !== '' && fam < Number(f.famMin)) return false;
    if(f.famMax !== '' && fam > Number(f.famMax)) return false;
    if(f.indMin !== '' && ind < Number(f.indMin)) return false;
    if(f.indMax !== '' && ind > Number(f.indMax)) return false;
    if(f.noPriest && (n.priest||'').trim()) return false;
    if(f.stale && daysSince(n.updatedAt) < STALE_DAYS) return false;
    if(f.unapproved && n.approvedAt) return false;
    return true;
  });

  var html = '<div class="card">' +
    '<div class="searchline">' +
      '<label class="f"><span>بحث بالاسم أو الراعي أو التليفون</span>' +
      '<input type="search" id="q" value="'+esc(f.q)+'" placeholder="اكتب كلمة... أو دوس الميكروفون"></label>' +
      '<button type="button" id="micBtn" title="بحث بالصوت">'+ico('chat',22)+'</button>' +
    '</div>' +
    '<div class="grid2">' +
      '<label class="f"><span>النوع</span><select id="fType">' +
        '<option value="all"'+(f.type==='all'?' selected':'')+'>الكل</option>' +
        '<option value="center"'+(f.type==='center'?' selected':'')+'>مراكز</option>' +
        '<option value="village"'+(f.type==='village'?' selected':'')+'>قرى</option></select></label>' +
      '<label class="f"><span>المنطقة</span><select id="fRegion"><option value="">كل المناطق</option>' +
        regions.map(function(r){ return '<option value="'+r.id+'"'+(f.region===r.id?' selected':'')+'>'+esc(r.name)+'</option>'; }).join('') +
      '</select></label>' +
    '</div>' +
    '<div class="grid2">' +
      '<label class="f"><span>أسر من</span><input type="number" id="famMin" value="'+esc(f.famMin)+'" placeholder="—"></label>' +
      '<label class="f"><span>أسر لحد</span><input type="number" id="famMax" value="'+esc(f.famMax)+'" placeholder="—"></label>' +
    '</div>' +
    '<div class="grid2">' +
      '<label class="f"><span>أفراد من</span><input type="number" id="indMin" value="'+esc(f.indMin)+'" placeholder="—"></label>' +
      '<label class="f"><span>أفراد لحد</span><input type="number" id="indMax" value="'+esc(f.indMax)+'" placeholder="—"></label>' +
    '</div>' +
    '<label class="f chk"><input type="checkbox" id="noPriest"'+(f.noPriest?' checked':'')+'><span>اللي من غير راعي بس</span></label>' +
    '<label class="f chk"><input type="checkbox" id="stale"'+(f.stale?' checked':'')+'><span>بياناتهم قديمة (٦ شهور)</span></label>' +
    '<label class="f chk"><input type="checkbox" id="unapproved"'+(f.unapproved?' checked':'')+'><span>اللي لسه ما اعتمدش</span></label>' +
    '<div class="row"><button class="btn sm" data-act="reset-filters">مسح الفلاتر</button></div>' +
  '</div>';

  html += '<div class="sec"><div class="sec-head"><h2>النتيجة</h2><span class="count">'+res.length+'</span></div>';
  if(!res.length) html += '<div class="card"><div class="empty">مفيش نتايج بالفلاتر دي.</div></div>';
  res.forEach(function(n){ html += nodeCard(n); });
  html += '</div>';
  return html;
}

/* ---------- رسوم دائرية ---------- */
function donutSvg(frac, color, size, label, sub){
  size = size || 96;
  var sw = Math.max(8, Math.round(size*0.11));
  var r = (size - sw)/2 - 2;
  var c = 2*Math.PI*r;
  var f = Math.max(0, Math.min(1, Number(frac)||0));
  var dash = c*f;
  var cx = size/2, cy = size/2;
  return '<svg class="donut" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" role="img">' +
    '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#e7eef5" stroke-width="'+sw+'"/>' +
    '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+color+'" stroke-width="'+sw+'" stroke-linecap="round" ' +
      'stroke-dasharray="'+dash.toFixed(1)+' '+(c-dash).toFixed(1)+'" transform="rotate(-90 '+cx+' '+cy+')"/>' +
    '<text x="'+cx+'" y="'+(sub?cy-2:cy)+'" text-anchor="middle" dominant-baseline="central" font-size="'+(size*0.24)+'" font-weight="700" fill="#0f2b46">'+label+'</text>' +
    (sub ? '<text x="'+cx+'" y="'+(cy+size*0.19)+'" text-anchor="middle" dominant-baseline="central" font-size="'+(size*0.13)+'" fill="#7b8fa3">'+sub+'</text>' : '') +
  '</svg>';
}
function growthCircle(g){
  if(g === null || g === undefined) return '<span class="gcirc flat">—</span>';
  var up = g >= 0;
  return '<span class="gcirc '+(up?'up':'down')+'">'+(up?'+':'')+g+'%</span>';
}
function vCompare(){
  var t = eparchyTotals();
  var regions = S.nodes.filter(function(n){ return n.type === 'region'; });
  var rows = regions.map(function(r){
    var rt = totals(r.id);
    return { n:r, t:rt, col:regionHex(r), share: t.individuals ? rt.individuals/t.individuals : 0 };
  }).sort(function(a,b){ return b.t.individuals - a.t.individuals; });

  var html = '<section class="hero"><h1>مقارنة المناطق</h1><div class="sub">نصيب كل منطقة من إجمالي المطرانية — '+arDate(Date.now())+'</div>' + pills(t) + '</section>';

  html += '<div class="sec"><div class="sec-head"><h2>نصيب كل منطقة من الأفراد</h2><span class="count">'+rows.length+'</span></div>';
  if(!rows.length){
    html += '<div class="card"><div class="empty">أضف منطقة أولًا لعرض المقارنة.</div></div>';
  } else {
    html += '<div class="card">';
    rows.forEach(function(x){
      html += '<div class="cmprow">' +
        '<div class="cmpdonut">' + donutSvg(x.share, x.col, 84, Math.round(x.share*100)+'%') + '</div>' +
        '<div class="cmpinfo">' +
          '<div class="cmpname"><span class="tdot" style="background:'+x.col+'"></span>'+esc(x.n.name)+'</div>' +
          '<div class="cmpnums"><b>'+fmt(x.t.individuals)+'</b> فرد • <b>'+fmt(x.t.families)+'</b> أسرة • '+unitsLine(x.t)+'</div>' +
        '</div>' +
      '</div>';
    });
    html += '</div>';
  }
  html += '</div>';

  html += '<div class="sec"><div class="sec-head"><h2>الأسر — دايرة لكل منطقة</h2></div><div class="card cmpdonuts">';
  var famTotal = rows.reduce(function(a,x){ return a + x.t.families; }, 0);
  rows.forEach(function(x){
    var share = famTotal ? x.t.families/famTotal : 0;
    html += '<div class="cmpcell"><div class="cmpcell-n">'+esc(x.n.name)+'</div>' + donutSvg(share, x.col, 74, fmt(x.t.families), 'أسرة') + '</div>';
  });
  if(!rows.length) html += '<div class="empty">مفيش بيانات.</div>';
  html += '</div></div>';

  var warns = allWarnings();
  html += '<div class="sec"><div class="sec-head"><h2>أرقام محتاجة مراجعة</h2><span class="count">'+warns.length+'</span></div>';
  if(!warns.length) html += '<div class="card"><div class="empty">مفيش أرقام غير متوافقة. كل الأرقام سليمة.</div></div>';
  else {
    html += '<div class="card">';
    warns.forEach(function(w){
      html += '<a class="kv warnrow" href="#/n/'+w.n.id+'"><span class="k">'+esc(w.n.name)+'</span><span class="v">'+w.list.length+' ملاحظة</span></a>';
    });
    html += '</div>';
  }
  html += '</div>';
  return html;
}

/* ---------- الإحصائيات ---------- */
/* ---------- متوسط الحضور ---------- */
function attBlockHtml(n){
  var overall = attOverall(n), svcs = [], seenSvc = {};
  (n.svcList||[]).forEach(function(x){
    if(!x || !x.name) return;
    var id = String(x.id||x.name);
    if(seenSvc[id]) return;
    seenSvc[id] = 1; svcs.push({ id:id, name:x.name });
  });
  attSvcList(n).forEach(function(x){ if(!seenSvc[x.id]){ seenSvc[x.id] = 1; svcs.push(x); } });
  var html = '<div class="muted" style="margin-bottom:8px;font-size:12.5px">المتوسط على آخر '+ATT_WINDOW+' اجتماعات لكل خدمة. الرقم العام = متوسط متوسطات الخدمات اللي ليها تسجيل.</div>';
  if(!svcs.length){
    html += '<div class="empty">لسه مفيش تسجيل حضور.</div>';
  } else {
    html += '<div class="tscroll"><table class="minitbl"><tr><th>الخدمة</th><th>متوسط الحضور</th><th>اجتماعات محسوبة</th></tr>' +
      svcs.map(function(x){
        var avg = attSvcAvg(n, x.id);
        return '<tr><td class="name">'+esc(x.name)+'</td><td>'+(avg===null?'<span class="muted" style="font-weight:400">لسه مفيش تسجيل</span>':'<b>'+fmt(avg)+'</b>')+'</td><td class="muted">'+(avg===null?'—':fmt(attSvcMeetings(n, x.id)))+'</td></tr>';
      }).join('') + '</table></div>' +
      (overall===null ? '<div class="empty">لسه مفيش تسجيل حضور — أول ما تسجّل رقم هيتحسب المتوسط هنا.</div>'
                      : '<div class="kv tot"><span class="k">متوسط الحضور العام</span><span class="v">'+fmt(overall)+' حاضر</span></div>');
  }
  var a = n.att || {};
  if(attHas(a)){
    html += '<div class="muted svcnote">المسجّل بإيدك: قداس الأحد '+(attNum(a.sun)===null?'—':fmt(attNum(a.sun)))+' • الأعياد '+(attNum(a.feast)===null?'—':fmt(attNum(a.feast)))+(String(a.period||'').trim()?(' • '+esc(attLabel(a.period)||a.period)):'')+'</div>';
  }
  var recent = attLogOf(n).slice(0,6);
  if(recent.length){
    html += '<div class="muted" style="font-size:12.5px;margin-top:10px">آخر التسجيلات</div>' +
      recent.map(function(e){
        return '<div class="logrow"><span class="lt">'+esc(e.date)+'</span><span class="lb">'+esc(e.svcName||'')+'</span><span class="ld">'+fmt(e.count)+' حاضر</span>' +
          '<button class="mini danger xclose" type="button" data-act="att-del" data-node="'+esc(String(n.id))+'" data-id="'+esc(String(e.id))+'" aria-label="حذف">✕</button></div>';
      }).join('');
  }
  html += '<div class="row" style="margin-top:10px"><button class="btn primary sm" type="button" data-act="att-add" data-node="'+esc(String(n.id))+'">＋ سجّل حضور</button></div>';
  return html;
}
function attStatsHtml(){
  var places = allPlaces().map(function(n){ return { n:n, avg:attOverall(n), meets:attOverallMeetings(n) }; })
    .filter(function(x){ return x.avg !== null; })
    .sort(function(a,b){ return b.avg - a.avg; });
  if(!places.length) return '<div class="empty">لسه مفيش تسجيل حضور في أي رعية.</div>';
  var ep = Math.round(places.reduce(function(s,x){ return s + x.avg; }, 0) / places.length);
  return '<div class="kv tot"><span class="k">متوسط الحضور في المطرانية</span><span class="v">'+fmt(ep)+' حاضر</span></div>' +
    '<div class="muted" style="font-size:12.5px;margin:6px 0 10px">على آخر '+ATT_WINDOW+' اجتماعات لكل خدمة، ومتوسط الرعايا اللي ليها تسجيل.</div>' +
    places.map(function(x){
      return '<a class="kv" href="#/n/'+x.n.id+'"><span class="k">'+esc(x.n.name)+'</span><span class="v">'+fmt(x.avg)+' حاضر • '+fmt(x.meets)+' تسجيل</span></a>';
    }).join('');
}
function vStats(){
  var t = eparchyTotals();
  var regions = S.nodes.filter(function(n){ return n.type === 'region'; });
  var maxInd = 1, maxFam = 1;
  var rows = regions.map(function(r){ var rt = totals(r.id); maxInd = Math.max(maxInd, rt.individuals); maxFam = Math.max(maxFam, rt.families); return {n:r, t:rt}; });

  var html = '<section class="hero"><h1>إحصائيات المطرانية</h1><div class="sub">'+arDate(Date.now())+'</div>'+pills(t)+'</section>';
  html += '<div class="sec"><div class="sec-head"><h2>كل الأرقام</h2></div>'+statsGrid(t)+'</div>';

  html += '<div class="sec"><div class="sec-head"><h2>متوسط الحضور</h2></div><div class="card">' + attStatsHtml() + '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الأفراد في كل منطقة</h2></div><div class="card">';
  if(!rows.length) html += '<div class="empty">أضف منطقة أولًا.</div>';
  else {
    var totInd = rows.reduce(function(s,x){ return s + x.t.individuals; }, 0) || 1;
    html += '<div class="cmpdonuts">' + rows.slice().sort(function(a,b){ return b.t.individuals - a.t.individuals; }).map(function(x){
      var share = x.t.individuals / totInd;
      return '<div class="cmpcell"><div class="cmpcell-n">'+esc(x.n.name)+'</div>' +
        donutSvg(share, regionHex(x.n), 82, Math.round(share*100)+'%', fmt(x.t.individuals)+' فرد') + '</div>';
    }).join('') + '</div>';
  }
  html += '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الأسر في كل منطقة</h2></div><div class="card">';
  if(rows.length){
    var totFam = rows.reduce(function(s,x){ return s + x.t.families; }, 0) || 1;
    html += '<div class="cmpdonuts">' + rows.map(function(x){
      var sh = x.t.families / totFam;
      return '<div class="cmpcell"><div class="cmpcell-n">'+esc(x.n.name)+'</div>' +
        donutSvg(sh, regionHex(x.n), 82, Math.round(sh*100)+'%', fmt(x.t.families)+' أسرة') + '</div>';
    }).join('') + '</div>';
  } else {
    html += '<div class="empty">مفيش أسر مسجلة لسه.</div>';
  }
  html += '</div></div>';

  var places = allPlaces().map(function(n){ return {n:n, t:totals(n.id)}; })
    .sort(function(a,b){ return b.t.individuals - a.t.individuals; }).slice(0,10);
  html += '<div class="sec"><div class="sec-head"><h2>أكبر ١٠ أماكن</h2></div><div class="card">';
  if(!places.length) html += '<div class="empty">لسه مفيش مراكز ولا قرى.</div>';
  places.forEach(function(x){
    html += '<a class="kv" href="#/n/'+x.n.id+'"><span class="k">'+esc(x.n.name)+'</span><span class="v">'+fmt(x.t.individuals)+' فرد • '+fmt(x.t.families)+' أسرة</span></a>';
  });
  html += '</div></div>';
  return html;
}

/* ---------- الموقع الجغرافي ---------- */
function vMap(){
  var pts = allPlaces().filter(function(n){
    return n.lat !== null && n.lat !== undefined && n.lat !== '' && n.lng !== null && n.lng !== undefined && n.lng !== '';
  });
  var missing = allPlaces().filter(function(n){ return pts.indexOf(n) === -1; });
  var html = '';
  if(!pts.length){
    html += '<div class="card"><div class="empty">لسه مفيش أماكن عليها موقع.<br>افتح أي مركز أو قرية ← تعديل ← والصق رابط المكان من جوجل مابس، وهتلاقيه هنا في الموقع الجغرافي.</div></div>';
  } else {
    var lats = pts.map(function(n){ return Number(n.lat); }), lngs = pts.map(function(n){ return Number(n.lng); });
    var minLat = Math.min.apply(null,lats), maxLat = Math.max.apply(null,lats);
    var minLng = Math.min.apply(null,lngs), maxLng = Math.max.apply(null,lngs);
    if(maxLat - minLat < 0.01){ minLat -= 0.01; maxLat += 0.01; }
    if(maxLng - minLng < 0.01){ minLng -= 0.01; maxLng += 0.01; }
    var W = 340, H = 400, PAD = 34;
    function px(lng){ return PAD + (Number(lng)-minLng)/(maxLng-minLng)*(W-2*PAD); }
    function py(lat){ return PAD + (maxLat-Number(lat))/(maxLat-minLat)*(H-2*PAD); }
    var svg = '<svg viewBox="0 0 '+W+' '+H+'" class="mapsvg">' +
      '<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf2f7"/><stop offset="1" stop-color="#dbe9f1"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="url(#mg)" rx="14"/>';
    pts.forEach(function(n){
      var parent = n.parentId ? byId(n.parentId) : null;
      if(parent && parent.lat !== null && parent.lat !== undefined && parent.lat !== '' && parent.lng !== null && parent.lng !== undefined && parent.lng !== ''){
        svg += '<line x1="'+px(n.lng)+'" y1="'+py(n.lat)+'" x2="'+px(parent.lng)+'" y2="'+py(parent.lat)+'" stroke="#b9cddb" stroke-width="1.4" stroke-dasharray="4 3"/>';
      }
    });
    pts.forEach(function(n){
      var c = n.type === 'center' ? '#0e7c86' : '#c98f10';
      var r = n.type === 'center' ? 7 : 5.5;
      var nm = n.name.length > 10 ? n.name.slice(0,9)+'…' : n.name;
      var lx = Math.min(W-62, Math.max(62, px(n.lng)));
      var ly = Math.max(16, py(n.lat)-r-6);
      svg += '<a href="#/n/'+n.id+'"><circle cx="'+px(n.lng)+'" cy="'+py(n.lat)+'" r="'+r+'" fill="'+c+'" stroke="#fff" stroke-width="2"/>' +
        '<text x="'+lx+'" y="'+ly+'" text-anchor="middle" font-size="11" fill="#15232f">'+esc(nm)+'</text></a>';
    });
    svg += '</svg>';
    html += '<div class="card mapcard">'+svg+'<div class="mapleg"><span><i style="background:#0e7c86"></i>مركز</span><span><i style="background:#c98f10"></i>قرية</span></div>' +
      '<div class="muted" style="text-align:center">دوس على أي علامة تفتح بيانات المكان.</div>' +
      '<div class="muted" style="text-align:center;margin-top:4px">ده الموقع الجغرافي تقريبي للمواقع المسجّلة.</div></div>';
  }
  if(missing.length){
    html += '<div class="sec"><div class="sec-head"><h2>من غير موقع</h2><span class="count">'+missing.length+'</span></div><div class="card">';
    missing.forEach(function(n){
      html += '<div class="kv"><span class="k">'+esc(n.name)+'</span>' +
        '<span class="v"><button class="mini" data-act="set-loc" data-id="'+n.id+'">حدد الموقع</button></span></div>';
    });
    html += '</div></div>';
  }
  html += '';
  return html;
}

/* ---------- التنبيهات ---------- */
function vAlerts(){
  var stale = staleNodes(), unap = unapprovedNodes();
  var warns = allWarnings();
  var html = '<div class="sec"><div class="sec-head"><h2>تنبيهات الأرقام</h2><span class="count">'+warns.length+'</span></div>';
  if(!warns.length) html += '<div class="card"><div class="empty">مفيش أرقام غير متوافقة. كل الأرقام سليمة.</div></div>';
  else warns.forEach(function(x){
    html += '<div class="card warncard"><div class="wc-head"><a href="#/n/'+x.n.id+'" class="wc-name">'+esc(x.n.name)+'</a>' +
      '<span class="muted">'+esc(nWord(x.n))+'</span></div>' +
      '<ul class="wc-list">'+x.list.map(function(t){ return '<li>'+esc(t)+'</li>'; }).join('')+'</ul></div>';
  });
  html += '</div>';
  html += '<div class="sec"><div class="sec-head"><h2>كنائس عدّى عليها سنة من غير تحديث</h2><span class="count">'+stale.length+'</span></div>';
  if(!stale.length) html += '<div class="card"><div class="empty">كل البيانات محدّثة. تمام.</div></div>';
  else html += stale.map(function(n){ return nodeCard(n); }).join('');
  html += '</div>';
  html += '<div class="sec"><div class="sec-head"><h2>محتاجة اعتماد</h2><span class="count">'+unap.length+'</span></div>';
  if(!unap.length) html += '<div class="card"><div class="empty">كله معتمد.</div></div>';
  else html += unap.map(function(n){ return nodeCard(n); }).join('');
  html += '</div>';
  return html;
}

/* ---------- الاحتياجات ---------- */
function vNeeds(){
  var list = openNeeds();
  var byType = {};
  list.forEach(function(x){ (byType[x.item.type] = byType[x.item.type] || []).push(x); });
  var html = '<div class="sec"><div class="sec-head"><h2>احتياجات مفتوحة</h2><span class="count">'+list.length+'</span></div>';
  if(!list.length) html += '<div class="card"><div class="empty">مفيش احتياجات مفتوحة.</div></div>';
  NEED_TYPES.forEach(function(tt){
    var arr = byType[tt[0]] || [];
    if(!arr.length) return;
    html += '<div class="sec-head" style="margin-top:14px"><h2>'+tt[1]+'</h2><span class="count">'+arr.length+'</span></div>';
    arr.forEach(function(x){
      html += '<div class="card needcard"><div class="nd-main"><a href="#/n/'+x.node.id+'" class="nd-text">'+esc(x.item.text)+'</a>' +
        '<span class="muted">'+esc(x.node.name)+'</span></div>' +
        '<button class="mini" data-act="need-toggle" data-id="'+x.node.id+'" data-nid="'+x.item.id+'">تم</button></div>';
    });
  });
  html += '</div>';
  return html;
}

/* المزيد للقرية/المركز: سجل التعديلات جوّاه */
function nodeMoreSheet(id){
  var n = byId(id);
  if(!n){ alert('الصفحة دي مش موجودة.'); return; }
  var all = (S.log||[]).filter(function(e){ return e.nodeId === n.id; }).slice(0, 50);
  var html = '<div class="grab"></div><div class="sheet-head"><h3>المزيد — '+esc(n.name)+'</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0"><b>آخر التعديلات ('+all.length+')</b>' +
    (all.length ? all.map(function(e){
      return '<div class="logrow"><span class="lt">'+arDateTime(e.ts)+'</span><span class="lb">'+esc(e.by)+'</span><span class="ld">'+esc(e.detail)+'</span></div>';
    }).join('') : '<div class="empty">مفيش تعديلات مسجلة على '+esc(n.name)+'.</div>') +
    '</div>';
  openSheet(html);
}

/* ---------- سجل التعديلات ---------- */
function vLog(){
  var html = '<div class="sec"><div class="sec-head"><h2>آخر التعديلات</h2><span class="count">'+S.log.length+'</span></div><div class="card">';
  if(!S.log.length) html += '<div class="empty">مفيش تعديلات مسجلة لسه.</div>';
  else S.log.slice(0,100).forEach(function(e){
    var n = e.nodeId ? byId(e.nodeId) : null;
    html += '<div class="logrow"><span class="lt">'+arDateTime(e.ts)+'</span><span class="lb">'+esc(e.by)+'</span>' +
      '<span class="ld">'+esc(e.detail)+(n ? ' — <a href="#/n/'+n.id+'">'+esc(n.name)+'</a>' : '')+'</span></div>';
  });
  html += '</div></div>';
  return html;
}

function driveStateText(){
  var g=window.KARM_DRIVE, linked=g&&g.bound(), ready=g&&g.isLinked();
  var pend=typeof backupPending==='function' && backupPending();
  if(pend) return 'اتحفظ على الجهاز. '+ (navigator.onLine===false?'الرفع مستني رجوع النت.':ready?'مستني الرفع للدرايف.':'اربط حساب جوجل من «المزيد» عشان يتم الرفع.');
  var last=typeof persistedStamp==='function' && persistedStamp('drive-last-ok');
  if(last) return 'اترفع للدرايف · '+arDateTime(last);
  return linked ? (ready?'حساب جوجل مربوط.':'أعد ربط نفس حساب جوجل من «المزيد».') : 'مش مربوط. اضغط «اربط حساب جوجل» من «المزيد».';
}
/* ---------- التقرير الرسمي ---------- */
function reportNo(){
  var y = new Date().getFullYear();
  return 'KR-' + y + '-' + String((S.reportNo||0)+1).padStart(4,'0');
}
/* ---------- نطاق التقرير ---------- */
function reportScope(){
  var t = S.reportScopeType || 'eparchy';
  if(t === 'eparchy' || t === 'priest') return null;
  return byId(S.reportScopeId) || null;
}
function scopeLabel(scope){
  if((S.reportScopeType||'') === 'priest') return 'الراعي ' + (S.reportScopePriest || '');
  if(!scope) return (S.eparchy || 'المطرانية');
  var p = scope.parentId ? byId(scope.parentId) : null;
  var tn = ({region:'منطقة', center:'مركز', village:'قرية'})[scope.type] || '';
  var out = tn + ' ' + scope.name;
  if(p) out += ' — ' + ({region:'', center:'منطقة ', village:'مركز '})[scope.type] + p.name;
  return out;
}
function reportUnits(scope){
  var out = [];
  function addUnit(n, regionName, centerName, hayName){
    out.push({ n:n, region:regionName||'', center:centerName||'', hay:hayName||'' });
  }
  /* الوحدة الرعوية: القرية والمربع والحي — والحي بيروح لوحده وبيعرض اللي جوّاه كمان */
  function addVillage(v, regionName, centerName, hayName){
    if(v.type !== 'village') return;
    var k = kindOf(v);
    if(k === 'مربع'){ addUnit(v, regionName, centerName, hayName); return; }
    /* الحي اللي جوّه وحدات مابيتحسبش لوحده — بنعرض اللي جوّاه بس، عشان مفيش صف بأصفار ومفيش جمع مكرر */
    if(k === 'حي' && isContainer(v)){
      kids(v.id).forEach(function(ch){ addVillage(ch, regionName, centerName, v.name); });
      return;
    }
    addUnit(v, regionName, centerName, hayName);
    if(k === 'حي'){ kids(v.id).forEach(function(ch){ addVillage(ch, regionName, centerName, v.name); }); }
  }
  function addCenter(c, regionName){
    addUnit(c, regionName, c.name);
    kids(c.id).forEach(function(v){ addVillage(v, regionName, c.name, ''); });
  }
  if((S.reportScopeType||'') === 'priest'){
    var pr = (S.reportScopePriest||'').trim();
    S.nodes.forEach(function(n){
      if((n.priest||'').trim() !== pr || !pr) return;
      if(n.type === 'village'){
        var pc = n.parentId ? byId(n.parentId) : null;
        if(pc && isHay(pc)){
          var pcRegion = (byId(pc.parentId)||{}).name || '';
          addVillage(n, pcRegion, pc.name, pc.name);
        } else {
          addUnit(n, pc ? ((byId(pc.parentId)||{}).name || '') : '', pc ? pc.name : '');
        }
      } else {
        addCenter(n, n.parentId ? ((byId(n.parentId)||{}).name || '') : '');
      }
    });
  } else if(!scope){
    S.nodes.filter(function(x){ return x.type === 'region'; }).forEach(function(r){
      kids(r.id).forEach(function(c){ addCenter(c, r.name); });
    });
  } else if(scope.type === 'region'){
    kids(scope.id).forEach(function(c){ addCenter(c, scope.name); });
  } else if(scope.type === 'center'){
    addCenter(scope, (byId(scope.parentId)||{}).name || '');
  } else {
    var c2 = scope.parentId ? byId(scope.parentId) : null;
    if(c2 && isHay(c2)){
      var r3 = (byId(c2.parentId)||{}).name || '';
      addVillage(scope, r3, c2.name, c2.name);
    } else {
      addVillage(scope, c2 ? ((byId(c2.parentId)||{}).name || '') : '', c2 ? c2.name : '', '');
    }
  }
  return out;
}
function unitPlace(u){
  var s = [];
  if(u.region) s.push(u.region);
  if(u.center) s.push(u.center);
  if(u.hay && u.hay !== u.n.name) s.push(u.hay.indexOf('حي') === 0 ? u.hay : 'حي ' + u.hay);
  if(u.n.type === 'village'){
    var k = kindOf(u.n);
    if(k === 'حي') s.push(u.n.name.indexOf('حي') === 0 ? u.n.name : 'حي ' + u.n.name);
    else if(k === 'مربع') s.push(u.n.name.indexOf('مربع') === 0 ? u.n.name : 'مربع ' + u.n.name);
    else s.push(u.n.name);
  }
  return s.join(' / ');
}
function unitSums(n){
  var s = { families:0, individuals:0, men:0, women:0, children:0, youth:0, deacons:0, servants:0, served:0 };
  ['families','individuals','men','women','children','youth','deacons'].forEach(function(k){ s[k] = Number((n.stats||{})[k])||0; });
  (n.svcList||[]).forEach(function(x){ s.servants += Number(x.servants)||0; s.served += Number(x.served)||0; });
  return s;
}
function unitsSums(units){
  var t = { families:0, individuals:0, men:0, women:0, children:0, youth:0, deacons:0, servants:0, served:0 };
  units.forEach(function(u){
    var s = unitSums(u.n);
    Object.keys(t).forEach(function(k){ t[k] += s[k]; });
  });
  return t;
}
function coordTxt(n){
  if(!n || n.lat == null || n.lng == null) return '';
  var la = Number(n.lat), ln = Number(n.lng);
  if(!isFinite(la) || !isFinite(ln) || (la === 0 && ln === 0)) return '';
  return la.toFixed(5) + ', ' + ln.toFixed(5);
}
var REP_COLS = '<th>أسرة</th><th>أفراد</th><th>رجال</th><th>نساء</th><th>أطفال</th><th>شباب</th><th>شمامسة</th><th>خدام</th><th>مخدومين</th>';
function numCells(s){
  return '<td>'+fmt(s.families)+'</td><td>'+fmt(s.individuals)+'</td><td>'+fmt(s.men)+'</td><td>'+fmt(s.women)+'</td>' +
         '<td>'+fmt(s.children)+'</td><td>'+fmt(s.youth)+'</td><td>'+fmt(s.deacons)+'</td><td>'+fmt(s.servants)+'</td><td>'+fmt(s.served)+'</td>';
}
function numSummary(units){
  var served=0, svcN=0, lead=0, cmN=0, inc=0, exp=0, bal=0, bud=0;
  units.forEach(function(u){
    var n = u.n || {};
    (n.svcList||[]).forEach(function(x){ if(x && x.name){ svcN++; served += Number(x.served)||0; if(String(x.leader||'').trim()) lead++; } });
    cmN += (n.committee||[]).filter(function(x){ return x && String(x).trim(); }).length;
    if(n.fin){ inc += finIncome(n.fin); exp += finExpense(n.fin); bal += Number(n.fin.balance)||0; bud += Number(n.fin.budget)||0; }
  });
  return '<div class="svchead">ملخص الخدمات واللجنة والميزانية</div>' +
    '<div class="tscroll"><table><tr><th>البند</th><th>العدد</th></tr>' +
    '<tr><td class="name">عدد الخدمات</td><td>'+fmt(svcN)+'</td></tr>' +
    '<tr><td class="name">خدمات ليه مسؤول</td><td>'+fmt(lead)+'</td></tr>' +
    '<tr><td class="name">إجمالي المخدومين في الخدمات</td><td>'+fmt(served)+'</td></tr>' +
    '<tr><td class="name">أعضاء اللجان</td><td>'+fmt(cmN)+'</td></tr>' +
    '<tr><td class="name">إجمالي الدخل</td><td>'+fmt(inc)+'</td></tr>' +
    '<tr><td class="name">إجمالي المصاريف</td><td>'+fmt(exp)+'</td></tr>' +
    '<tr><td class="name">الرصيد</td><td>'+fmt(bal)+'</td></tr>' +
    '<tr><td class="name">الميزانية</td><td>'+fmt(bud)+'</td></tr></table></div>' +
    (svcN && !lead ? '<div class="rep-na">في خدمات من غير مسؤول مسجل</div>' : '');
}
function unitBlock(u){
  var n = u.n, h = '';
  var co = coordTxt(n);
  var s = unitSums(n);
  h += '<div class="rep-unit">';
  h += '<div class="rep-unit-h">'+esc(churchPlaceLabel(n))+'</div>';
  h += '<div class="rep-id">' +
      '<div><b>الكنيسة:</b> '+esc(n.church?churchPlaceLabel(n):'—')+'</div>' +
      '<div><b>الراعي:</b> '+esc(n.priest || '—')+'</div>' +
      '<div><b>المنطقة / المركز / القرية أو الحي:</b> '+esc(unitPlace(u) || '—')+'</div>' +
      '<div><b>التليفون:</b> <span dir="ltr">'+esc(n.phone || '—')+'</span></div>' +
      '<div><b>الإيميل:</b> <span dir="ltr">'+esc(n.email || '—')+'</span></div>' +
      '<div><b>العنوان:</b> '+esc(n.address || '—')+'</div>' +
      ((n.helpPriest||'').trim() ? '<div><b>مساعدة الراعي في رعايا أخرى:</b> '+esc(n.helpPriest)+'</div>' : '') +
      ((n.assistPriest||'').trim() ? '<div><b>راعي مساعد:</b> '+esc(n.assistPriest)+'</div>' : '') +
      (co ? '<div><b>الإحداثيات:</b> <span dir="ltr">'+esc(co)+'</span></div>' : '') +
    '</div>';
  if(n.logoImg || n.sealImg){
    h += '<div class="church-imgs rep-imgs">' +
      (photoSrc(n.logoImg) ? '<img src="'+photoSrc(n.logoImg)+'" class="ch-img" alt="لوجو الكنيسة">' : '') +
      (photoSrc(n.sealImg) ? '<img src="'+photoSrc(n.sealImg)+'" class="ch-img seal" alt="ختم الكنيسة">' : '') + '</div>';
  }
  h += '<div class="tscroll"><table><tr><th>الأعداد</th>'+REP_COLS+'</tr><tr class="reg"><td class="name">إجمالي '+esc(n.name||'')+'</td>'+numCells(s)+'</tr></table></div>';

  var sv = (n.svcList||[]).filter(function(x){ return x && x.name; });
  h += '<div class="svchead">الخدمات والمسؤولون</div>';
  if(sv.length){
    h += '<div class="tscroll"><table><tr><th>الخدمة</th><th>المسؤول</th><th>عدد الخدام</th><th>عدد المخدومين</th></tr>' +
      sv.map(function(x){ return '<tr><td class="name">'+esc(x.name)+'</td><td>'+esc(x.leader||'—')+'</td><td>'+fmt(x.servants)+'</td><td>'+fmt(x.served)+'</td></tr>'; }).join('') +
      '</table></div>';
  } else h += '<div class="rep-na">غير مسجل</div>';
  var sc = (n.sched||[]).slice().sort(function(a,b){ return DAYS.indexOf(DAYS[Number(a.day)||0]) - DAYS.indexOf(DAYS[Number(b.day)||0]); });
  h += '<div class="svchead">المواعيد</div>';
  if(sc.length){
    h +=
      '<div class="tscroll"><table><tr><th>اليوم</th><th>الخدمة</th><th>المعاد</th></tr>' +
      sc.map(function(x){ return '<tr><td class="name">'+esc(DAYS[Number(x.day)||0]||'')+'</td><td>'+esc(x.name||'')+'</td><td>'+timeAr(x.time)+'</td></tr>'; }).join('') +
      '</table></div>';
  } else h += '<div class="rep-na">غير مسجل</div>';
  h += '<div class="svchead">الحسابات (بالجنيه المصري)</div>';
  if(hasFin(n.fin)){
    var f = n.fin;
    h +=
      '<div class="tscroll"><table><tr><th>إجمالي الدخل</th><th>إجمالي المصاريف</th><th>الفارق</th><th>الرصيد</th><th>الميزانية</th><th>المستحقات</th><th>السنة</th></tr>' +
      '<tr><td>'+fmt(finIncome(f))+'</td><td>'+fmt(finExpense(f))+'</td><td>'+fmt(finDiff(f))+'</td><td>'+fmt(f.balance)+'</td><td>'+fmt(f.budget)+'</td><td>'+fmt(finDues(f))+'</td><td>'+esc(f.year||'—')+'</td></tr></table></div>';
  } else h += '<div class="rep-na">غير مسجل</div>';
  var nd = (n.needsList||[]).filter(function(x){ return x && (x.text||'').trim(); });
  h += '<div class="svchead">المشاريع والاحتياجات</div>';
  if(nd.length){
    var NT = { restore:'ترميم', build:'بناء', equip:'تجهيز', other:'أخرى' }, NS = { open:'مفتوح', done:'تم' };
    h +=
      '<div class="tscroll"><table><tr><th>الاحتياج</th><th>النوع</th><th>الحالة</th></tr>' +
      nd.map(function(x){ return '<tr><td class="name">'+esc(x.text)+'</td><td>'+esc(NT[x.type]||x.type||'—')+'</td><td>'+esc(NS[x.status]||x.status||'—')+'</td></tr>'; }).join('') +
      '</table></div>';
  } else h += '<div class="rep-na">غير مسجل</div>';
  var cm = (n.committee||[]).filter(function(x){ return x && String(x).trim(); });
  h += '<div class="svchead">لجنة الكنيسة</div>';
  if(cm.length){
    h += '<div class="tscroll"><table><tr><th>العضو</th><th>الدور</th></tr>' +
      cm.map(function(x){
        var t = String(x), dash = t.lastIndexOf(' — ');
        var nm = dash > 0 ? t.slice(0,dash) : t, rl = dash > 0 ? t.slice(dash+3) : '';
        return '<tr><td class="name">'+esc(nm)+'</td><td>'+esc(rl||'—')+'</td></tr>';
      }).join('') + '</table></div>';
  } else h += '<div class="rep-na">غير مسجل</div>';
  h += '<div class="svchead">الحضور</div>';
  if(attHas(n.att)){
    var a = n.att;
    h += '<div class="tscroll"><table><tr><th>متوسط حضور قداس الأحد</th><th>متوسط حضور الأعياد</th><th>الشهر / السنة</th></tr>' +
      '<tr><td>'+(attNum(a.sun)===null?'—':fmt(attNum(a.sun)))+'</td><td>'+(attNum(a.feast)===null?'—':fmt(attNum(a.feast)))+'</td><td>'+esc(attLabel(a.period) || a.period || '—')+'</td></tr></table></div>';
  } else h += '<div class="rep-na">غير مسجل</div>';
  var rl = religList(n);
  h += '<div class="svchead">الرهبنات المساعدة</div>';
  if(rl.length){
    h += '<div class="tscroll"><table><tr><th>الرهبنة</th><th>الاسم</th><th>الخدمة</th></tr>' +
      rl.map(function(x){ return '<tr><td class="name">'+esc(x.o||'—')+'</td><td>'+esc(x.n||'—')+'</td><td>'+esc(x.r||'—')+'</td></tr>'; }).join('') +
      '</table></div>';
  } else h += '<div class="rep-na">غير مسجل</div>';
  if((n.note||'').trim()){
    h += '<div class="rep-note"><b>ملاحظات:</b> '+esc(n.note)+'</div>';
  } else h += '<div class="rep-note"><b>ملاحظات:</b> غير مسجل</div>';
  h += '</div>';
  return h;
}
function annualReport(units,census){
  var fields=census?ANNUAL_CENSUS:ANNUAL_FIELDS;
  var current=annualYear(), years=[current];
  var places=units.filter(function(u,i){return units.findIndex(function(x){return x.n.id===u.n.id;})===i;});
  places.forEach(function(u){Object.keys(u.n.annual||{}).filter(annualValidYear).forEach(function(y){if(years.indexOf(y)<0) years.push(y);});});
  var html='<section id="'+(census?'annualCensusReport':'annualReport')+'"><h3 class="rep-region">'+(census?'التعداد: بيانات سنوية إضافية':'الأسرار')+'</h3><p class="repnote">الشرطة (—) تعني إن العدد مش مسجل. الصفر يعني إنه اتسجّل صفر. الإجماليات الجزئية بتجمع البيانات المسجّلة فقط.</p>';
  function cell(v){return v===null?'—':fmt(v);}
  function table(year,title,values){
    return '<table class="annual-table"><caption>'+esc(title)+' · سنة '+esc(year)+'</caption><thead><tr><th scope="col">البند</th><th scope="col">العدد</th></tr></thead><tbody>'+fields.map(function(f){return '<tr><th scope="row">'+esc(f[1])+'</th><td>'+values(f[0])+'</td></tr>';}).join('')+'</tbody></table>';
  }
  years.sort().reverse().forEach(function(year){
    var recorded=places.filter(function(u){var row=(u.n.annual||{})[year]||{};return fields.some(function(f){return annualValidNum(row[f[0]]);});});
    if(places.length>1 || !recorded.length){
      html+=table(year,places.length>1?'إجمالي نطاق التقرير':(places[0]?unitPlace(places[0])||places[0].n.name:'نطاق التقرير'),function(key){
        var vals=recorded.map(function(u){return annualValue(u.n.annual[year],key);}).filter(function(v){return v!==null;});
        if(!vals.length) return '—';
        return fmt(vals.reduce(function(a,v){return a+v;},0))+(vals.length<places.length?' <small>(جزئي)</small>':'');
      });
    }
    recorded.forEach(function(u){html+=table(year,unitPlace(u)||u.n.name,function(key){return cell(annualValue(u.n.annual[year],key));});});
  });
  return html+'</section>';
}
function vReport(){
  var scope = reportScope();
  var units = reportUnits(scope);
  var mode = (S.reportMode === 'numbers') ? 'numbers' : 'full';
  var tpl = Number(S.reportTemplate) || 1;
  var sums = unitsSums(units);
  var lbl = scopeLabel(scope);
  var scopeType = S.reportScopeType || 'eparchy';

  var html = '<div class="noprint card" style="margin-bottom:12px">' +
    '<div class="muted" style="margin-bottom:6px"><b>١) نطاق التقرير</b></div>' +
    '<div class="row">' +
      [['eparchy','المطرانية بالكامل'],['region','منطقة'],['center','مركز'],['village','قرية / حي'],['priest','الراعي']].map(function(o){
        return '<button class="btn sm'+(scopeType===o[0]?' primary':'')+'" data-act="set-scope-type" data-n="'+o[0]+'">'+o[1]+'</button>';
      }).join('') +
    '</div>';
  if(scopeType === 'priest'){
    var prs = priestNames();
    html += '<div class="row" style="margin-top:8px">' + (prs.length
      ? '<select id="repPriestSel" class="rep-scope-sel">' + prs.map(function(pm){
          return '<option value="'+esc(pm)+'"'+((S.reportScopePriest===pm)?' selected':'')+'>'+esc(pm)+'</option>';
        }).join('') + '</select>'
      : '<span class="muted">مفيش أسماء رعاة مسجلة لسه.</span>') + '</div>';
  } else if(scopeType !== 'eparchy'){
    var opts = S.nodes.filter(function(n){ return n.type === scopeType; });
    if(opts.length){
      html += '<div class="row" style="margin-top:8px"><select id="repScopeSel" class="rep-scope-sel">' +
        opts.map(function(n){
          var p = n.parentId ? byId(n.parentId) : null;
          var kk = (n.type === 'village' && kindOf(n) !== 'قرية') ? (kindOf(n) + ' ') : '';
          return '<option value="'+n.id+'"'+((S.reportScopeId===n.id)?' selected':'')+'>'+esc(kk+n.name)+(p?' — '+esc(p.name):'')+'</option>';
        }).join('') + '</select></div>';
    } else {
      html += '<div class="muted" style="margin-top:8px">مفيش '+({region:'مناطق',center:'مراكز',village:'قرى'}[scopeType]||'')+' مسجلة لسه.</div>';
    }
  }
  html += '<div class="muted" style="margin:12px 0 6px"><b>٢) نوع التقرير</b></div>' +
    '<div class="row">' +
      [['numbers','تقرير عددي'],['full','تقرير مفصل']].map(function(o){
        return '<button class="btn sm'+(mode===o[0]?' primary':'')+'" data-act="set-report-mode" data-n="'+o[0]+'">'+o[1]+'</button>';
      }).join('') +
    '</div>' +
    '<div class="muted" style="margin:12px 0 6px"><b>٣) شكل التقرير</b></div>' +
    '<div class="row">' +
      [1,2,3].map(function(i){
        return '<button class="btn sm'+(tpl===i?' primary':'')+'" data-act="set-tpl" data-n="'+i+'">'+
          ({1:'رسمي كلاسيكي',2:'حديث',3:'مختصر'}[i])+'</button>';
      }).join('') +
    '</div>' +
    '<div class="row" style="margin-top:12px"><button class="btn primary sm" data-act="print">'+ico('print',18)+' طباعة / PDF</button>' +
      '<button class="btn sm" data-act="excel">'+ico('xls',18)+' Excel</button>' +
      '<button class="btn sm" data-act="copy-table">نسخ الجدول</button>' +
      '<button class="btn sm" data-act="share-report">ابعت التقرير (PDF)</button></div>' +
    '<div class="muted" style="margin-top:8px">الأسرار والبيانات السنوية موجودة في النوعين. العددي = جدول أرقام مختصر. المفصل يشمل: الأعداد والخدمات والمواعيد والحسابات والاحتياجات واللجان وبيانات الكنيسة والراعي والملاحظات.</div></div>';

  html += '<div class="printsheet tpl'+tpl+'">';
  var scLogo = photoSrc((scope && scope.logoImg) ? scope.logoImg : ((S.admin && S.admin.reportLogo) ? S.admin.reportLogo : ''));
  var scSeal = photoSrc((scope && scope.sealImg) ? scope.sealImg : '');
  var extra = (S.reportHeader||'').trim();
  html += '<div class="letterhead">' +
      (scLogo ? '<img class="rep-logo" src="'+scLogo+'" alt="لوجو">' : '') +
      '<div class="lh-l"><div class="lh-name">'+esc(S.eparchy)+'</div>' +
        '<div class="lh-sub">'+esc(extra || ('إعداد الرعايا — ' + lbl))+'</div></div>' +
      '<div class="lh-r"><div>رقم التقرير: <b id="repNo" dir="ltr" style="white-space:nowrap">'+reportNo()+'</b></div><div>التاريخ: '+arDate(Date.now())+'</div>' +
        (scSeal ? '<img class="rep-seal" src="'+scSeal+'" alt="ختم">' : '') + '</div>' +
    '</div>';
  html += adminBlock();
  html += '<h2>تقرير إعداد الرعايا — '+esc(lbl)+'</h2>' +
    '<div class="repnote">'+(mode === 'numbers' ? 'تقرير عددي مختصر لنطاق: ' : 'تقرير مفصل لنطاق: ')+'<b>'+esc(lbl)+'</b> — الشمامسة وخدام ومخدومين الخدمات أعداد <b>داخل</b> الرعيّة، مش زيادة على الأفراد.</div>';

  if(!units.length){
    html += '<div class="empty">مفيش بيانات مسجلة في النطاق ده لسه.</div>';
  } else if(mode === 'numbers'){
    html += '<div class="tscroll"><table><tr><th>'+esc(lbl)+'</th>'+REP_COLS+'</tr>';
    var lastRegion = null, acc = null;
    units.forEach(function(u){
      if(scope && (scope.type === 'region' || scope.type === 'center' || scope.type === 'village')){
        html += '<tr><td class="name">'+esc(unitPlace(u) || u.n.name)+'</td>'+numCells(unitSums(u.n))+'</tr>';
      } else {
        if(u.region !== lastRegion){
          if(lastRegion !== null && acc) html += '<tr class="reg"><td class="name">إجمالي '+esc(lastRegion)+'</td>'+numCells(acc)+'</tr>';
          lastRegion = u.region;
          acc = { families:0, individuals:0, men:0, women:0, children:0, youth:0, deacons:0, servants:0, served:0 };
        }
        var us = unitSums(u.n);
        Object.keys(acc).forEach(function(k){ acc[k] += us[k]; });
        html += '<tr><td class="name">'+esc(unitPlace(u) || u.n.name)+'</td>'+numCells(us)+'</tr>';
      }
    });
    if(!scope && acc) html += '<tr class="reg"><td class="name">إجمالي '+esc(lastRegion)+'</td>'+numCells(acc)+'</tr>';
    html += '<tr class="reg"><td class="name">الإجمالي</td>'+numCells(sums)+'</tr></table></div>';
    html += numSummary(units);
  } else {
    var lastR = null;
    units.forEach(function(u){
      if(!scope && u.region !== lastR){ lastR = u.region; html += '<h3 class="rep-region">منطقة '+esc(u.region)+'</h3>'; }
      html += unitBlock(u);
    });
    html += '<div class="svchead">إجمالي '+esc(lbl)+'</div>' +
      '<div class="tscroll"><table><tr><th>الإجمالي</th>'+REP_COLS+'</tr><tr class="reg"><td class="name">'+esc(lbl)+'</td>'+numCells(sums)+'</tr></table></div>';
  }
  html += annualReport(units,true)+annualReport(units,false);
  html += '<div class="repfoot">* الشمامسة وخدام ومخدومين الخدمات كلها أعداد داخل الرعيّة، مش زيادة على الأفراد.</div>';
  html += '<div class="signrow"><div class="sign">توقيع المسؤول</div><div class="sign">ختم المطرانية</div></div>';
  html += '<div class="repsign"><div class="repsign-line"></div><div class="repsign-name">'+esc((S.admin && S.admin.signName) || 'الأب شربل سمير')+'</div></div>';
  html += '</div>';
  return html;
}

/* ---------- قايمة نسخ الدرايف ---------- */
function driveListHtml(){
  if(DRIVE_LIST === 'loading') return '<div class="muted" style="margin-top:8px">بنجيب القايمة…</div>';
  if(DRIVE_LIST === 'error') return '<div class="muted" style="margin-top:8px">مش قادر أجيب القايمة. اتأكد من الربط والنت.</div>';
  if(!DRIVE_LIST) return '';
  if(!DRIVE_LIST.length) return '<div class="muted" style="margin-top:8px">مفيش نسخ على الدرايف لسه.</div>';
  return '<div class="tscroll" style="margin-top:8px"><table><tr><th>آخر تعديل</th><th>السجلات</th><th></th></tr>' +
    DRIVE_LIST.map(function(f){
      var when = f.updatedAt ? arDateTime(f.updatedAt) : arDateTime(Date.parse(f.created));
      return '<tr><td class="name">'+esc(when)+'</td><td>'+f.nodes+'</td>' +
        '<td><button class="btn sm" data-act="drive-restore" data-fid="'+esc(f.id)+'">استرجع</button></td></tr>';
    }).join('') + '</table></div>';
}

/* ---------- النسخ والرجوع ---------- */
function vBackup(){
  var html = '<div class="card">' +
    '<div class="kv"><span class="k">آخر نسخة احتياطية</span><span class="v">'+(S.lastBackup? arDate(S.lastBackup) : 'لسه مفيش')+'</span></div>' +
    '<div class="kv"><span class="k">عدد السجلات</span><span class="v">'+S.nodes.length+'</span></div>' +
    '<div class="kv"><span class="k">حالة التفعيل</span><span class="v">'+esc(typeof licStatusText==='function'?licStatusText():'—')+'</span></div>' +
    '<div class="muted" style="margin-top:10px">النسخة بتيجي ملف صغير على موبايلك. احتفظ بيه في الدرايف أو ابعته لنفسك على واتساب.</div>' +
    '<div class="row" style="margin-top:12px"><button class="btn primary" data-act="share-backup">'+ico('save',18)+' احفظ نسخة في الدرايف</button></div>' +
    '<div class="drivecard-in" style="margin-top:12px"><div class="drivecard-h"><b>النسخ الاحتياطي على الدرايف</b>' +
      '<span class="chip '+((typeof driveBound==='function'&&driveBound()) ? 'ok' : 'wait')+'">'+((typeof driveBound==='function'&&driveBound()) ? 'مربوط' : 'مش مربوط')+'</span></div>' +
      '<div class="muted" data-drive-state style="margin:4px 0 8px">'+driveStateText()+'</div>' +
      '<div class="row"><button class="btn sm'+(S.driveLinked?'':' primary')+'" data-act="drive-link">'+ico('cloud',15)+' '+((window.KARM_DRIVE&&KARM_DRIVE.bound()) ? 'أعد ربط حساب جوجل' : 'اربط حساب جوجل')+'</button></div></div>' +
    '<div class="drivecard-in" style="margin-top:12px"><div class="drivecard-h"><b>استرجاع من الدرايف</b></div>' +
      '<div class="muted" style="margin:4px 0 8px">بيعرض نسخك اللي على الدرايف بتواريخها، وتختار اللي ترجعها. مفيش استرجاع بيحصل لوحده.</div>' +
      '<div class="row"><button class="btn sm" data-act="drive-list">اعرض النسخ</button></div>' +
      driveListHtml() + '</div>' +
    '<div class="row" style="margin-top:8px"><button class="btn" data-act="export">'+ico('download',18)+' نزّل نسخة</button>' +
    '<button class="btn" data-act="import">'+ico('upload',18)+' استرجع من ملف</button></div>' +
    '<div class="row" style="margin-top:8px"><button class="btn" data-act="enc-save">'+ico('save',18)+' احفظ نسخة مشفّرة بكلمة سر</button></div>' +
    '<div class="muted" style="margin-top:6px">النسخة المشفرة ملهاش فايدة من غير كلمة السر. لو نسيتها، مفيش استرجاع. النسخ القديمة غير المشفرة بتترجع عادي زي الأول.</div>' +
    '<div class="hint">«احفظ في الدرايف» بيفتح مشاركة الموبايل: اختار درايف أو واتساب أو أي مكان. تابع حالة الحفظ على الجهاز والرفع من «المزيد».</div>' +
    '<input type="file" id="importFile" accept="application/json,.json" hidden>' +
    '<div class="row" style="margin-top:8px"><button class="btn" data-act="import-csv">'+ico('upload',18)+' استيراد من Excel / CSV</button></div>' +
    '<div class="muted" style="margin-top:6px">من Excel: File ← Save as ← CSV UTF-8. لازم يكون فيه أعمدة: المنطقة، المركز، القرية (أو الحي)، الكنيسة، الراعي، الأعداد.</div>' +
    '<input type="file" id="csvFile" accept=".csv,.xlsx,.xlsm,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>' +
  '</div>';

  html += '<div class="sec"><div class="sec-head"><h2>رجوع لنسخة قديمة</h2><span class="count">'+S.snapshots.length+'</span></div><div class="card">' +
    '<div class="muted" style="margin-bottom:8px">التطبيق بيحفظ نسخة لوحده كل يوم. تقدر ترجع لأي واحدة منها.</div>';
  if(!S.snapshots.length) html += '<div class="empty">مفيش نسخ محفوظة لسه.</div>';
  S.snapshots.forEach(function(s,i){
    html += '<div class="kv"><span class="k">'+arDateTime(s.ts)+' <span class="chip">'+esc(s.label)+'</span></span>' +
      '<span class="v"><button class="mini" data-act="restore" data-idx="'+i+'">رجوع</button></span></div>';
  });
  html += '</div></div>';
  html += '<div class="card"><b>ملاحظة</b><div class="muted" style="margin-top:6px">البيانات محفوظة على الجهاز اللي بتفتح منه بس. لو فتحت من موبايل تاني، هتلاقي نسخة فاضية لحد ما تسترجع الملف.</div></div>';
  html += '';
  return html;
}

/* ---------- بيانات المسؤول ---------- */
function vAdmin(){
  var a = S.admin || {};
  return '<div class="card">' +
    '<div class="muted" style="margin-bottom:10px">البيانات دي بتظهر في أول كل تقرير: مين مسؤول الإعداد ورقمه.</div>' +
    '<div style="text-align:center;margin-bottom:12px">' +
      (a.photo ? '<img src="'+a.photo+'" class="avatar" alt="صورة المسؤول">' : '<div class="avatar ph">'+ico('user',34)+'</div>') +
      '<div><button class="btn sm" data-act="pick-photo">'+ico('upload',16)+' صورة من الجهاز</button>' +
      (a.photo ? ' <button class="btn sm danger" data-act="clear-photo">امسح الصورة</button>' : '') + '</div>' +
      '<input type="file" id="photoFile" accept="image/*" hidden>' +
    '</div>' +
    '<div class="hint">لوجو المطرانية (يظهر في أول الصفحة الرئيسية)</div>' +
    '<div style="text-align:center;margin:8px 0 12px">' +
      (a.logo ? '<img src="'+a.logo+'" class="ep-logo-sm" alt="لوجو المطرانية">' : '<div class="muted">مفيش لوجو مرفوع</div>') +
      '<div style="margin-top:6px"><button class="btn sm" data-act="pick-logo">'+ico('upload',16)+' ارفع لوجو</button>' +
      (a.logo ? ' <button class="btn sm danger" data-act="clear-logo">امسح اللوجو</button>' : '') + '</div>' +
      '<input type="file" id="logoFile" accept="image/*" hidden>' +
    '</div>' +
    '<div class="hint">لوجو التقرير (منفصل عن لوجو الصفحة)</div>' +
    '<div style="text-align:center;margin:8px 0 12px">' +
      (a.reportLogo ? '<img src="'+a.reportLogo+'" class="ep-logo-sm" alt="لوجو التقرير">' : '<div class="muted">مفيش لوجو للتقرير</div>') +
      '<div style="margin-top:6px"><button class="btn sm" data-act="pick-report-logo">'+ico('upload',16)+' ارفع لوجو التقرير</button>' +
      (a.reportLogo ? ' <button class="btn sm danger" data-act="clear-report-logo">امسحه</button>' : '') + '</div>' +
      '<input type="file" id="reportLogoFile" accept="image/*" hidden>' +
    '</div>' +
    '<form id="adminForm">' +
      '<label class="f"><span>الاسم</span><input type="text" name="name" value="'+esc(a.name)+'" placeholder="الأب شربل سمير"></label>' +
      '<label class="f"><span>الصفة</span><input type="text" name="title" value="'+esc(a.title||'مسؤول إعداد الرعايا')+'"></label>' +
      '<label class="f"><span>رقم التليفون</span><input type="tel" name="phone" dir="ltr" value="'+esc(a.phone)+'" placeholder="01xxxxxxxxx"></label>' +
      '<label class="f"><span>نص التوقيع</span><input type="text" name="signName" value="'+esc(a.signName || 'الأب شربل سمير')+'" placeholder="الأب شربل سمير"></label>' +
      '<button class="btn primary block" type="submit">حفظ</button>' +
    '</form></div>' +
    '<div class="card"><div class="kv"><span class="k">إصدار الموقع</span><span class="v" id="verLine">'+(typeof APP_VERSION!=='undefined'?APP_VERSION:'—')+((typeof apkVer==='function'&&apkVer())?' · التطبيق '+apkVer():'')+'</span></div></div>' +
    '<div class="card"><div class="kv"><span class="k">الوضع الليلي</span><span class="v"><button class="mini" data-act="theme">'+(document.documentElement.getAttribute('data-theme')==='dark'?'شغّل النهاري':'شغّل الليلي')+'</button></span></div>' +
    '<div class="kv"><span class="k">اسم المطرانية</span><span class="v"><button class="mini" data-act="rename-eparchy">تغيير</button></span></div>' +
    '<div class="kv"><span class="k">شكل التقرير</span><span class="v">'+({1:'رسمي كلاسيكي',2:'حديث',3:'مختصر'}[(Number(S.reportTemplate)||1)])+'</span></div>' +
    '<div class="row" style="margin:6px 0 10px">' +
      [1,2,3].map(function(i){
        return '<button class="btn sm'+((Number(S.reportTemplate)||1)===i?' primary':'')+'" data-act="set-tpl" data-n="'+i+'">'+
          ({1:'رسمي كلاسيكي',2:'حديث',3:'مختصر'}[i])+'</button>';
      }).join('') +
    '</div></div>' +
    '<div class="footer-credit">Fr.charbel · إصدار الموقع '+(typeof APP_VERSION!=='undefined'?APP_VERSION:'')+'</div>';
}
function adminBlock(){
  var a = S.admin || {};
  if(!a.name && !a.phone && !a.photo) return '';
  return '<div class="adminblock">' +
    (a.photo ? '<img src="'+a.photo+'" class="ava" alt="">' : '<div class="ava ph">'+ico('user',22)+'</div>') +
    '<div class="ai"><b>'+esc(a.name || '—')+'</b>' +
      '<div class="at">'+esc(a.title || '')+'</div>' +
      (a.phone ? '<div class="ap" dir="ltr">'+esc(a.phone)+'</div>' : '') +
    '</div></div>';
}

/* ---------- الدليل ---------- */
function vGuide(){
  return '<div class="card"><h2 style="margin:0 0 8px;font-size:18px">إيه هو التطبيق ده؟</h2>' +
    '<p style="margin:0 0 10px">ده دفتر إعداد الرعايا بتاع المطرانية، شغال على موبايلك ومن غير نت.</p>' +
    '<p style="margin:0">الشكل شجرة: <b>المطرانية</b> ← تحتها <b>مناطق</b> ← تحتها <b>مراكز</b> ← تحتها <b>قرى</b>. وكل واحدة ليها صفحة فيها كل حاجة عنها.</p></div>' +
  '<div class="card"><b>١. تبدأ إزاي</b><div class="muted" style="margin-top:6px">لو لسه فيه بيانات للتجربة، اضغط «امسح بيانات التجربة» من الرئيسية. وبعدها اضغط «أضف منطقة» وسمّيها. جوه المنطقة هتلاقي «أضف مركز»، وجوه المركز «أضف قرية».</div></div>' +
  '<div class="card"><b>٢. صفحة كل مكان</b><div class="muted" style="margin-top:6px">في كل مركز وقرية: الراعي ورقمه (مع اتصال وواتساب)، الأعداد، الخدمات، الاحتياجات والمشاريع، وملاحظة بتاريخ آخر تحديث. كل ده من زرار «تعديل».</div></div>' +
  '<div class="card"><b>٣. الإجماليات</b><div class="muted" style="margin-top:6px">المركز بيجمع القرى اللي تحته، والمنطقة بتجمع كل مراكزها وقُراها، والمطرانية بتجمع الكل. المقارنات بتظهر لما تكون السنوات محفوظة في الأرشيف.</div></div>' +
  '<div class="card"><b>٤. الاعتماد</b><div class="muted" style="margin-top:6px">أي مركز أو قرية بيظهر «لسه ما اعتمدش» لحد ما تضغط «اعتماد» من صفحته. وانت تقدر تعدّل أي رقم في أي وقت من غير ما حد يبعتلك حاجة.</div></div>' +
  '<div class="card"><b>٥. البحث والصوت</b><div class="muted" style="margin-top:6px">من تاب «بحث»: اكتب اسم، أو دوس الميكروفون وقل الاسم. وفيه فلاتر: أسر أقل من كذا، من غير راعي، بياناتهم قديمة، لسه ما اعتمدوش.</div></div>' +
  '<div class="card"><b>٦. الموقع الجغرافي</b><div class="muted" style="margin-top:6px">ده الموقع الجغرافي: كل مكان عليه موقع بيظهر نقطة عليه. عشان تحدد موقع: افتح المكان ← تعديل ← والصق رابط المكان من جوجل مابس في خانة «الموقع».</div></div>' +
  '<div class="card"><b>٧. التقرير والإكسل</b><div class="muted" style="margin-top:6px">من تاب «تقارير»: تقرير رسمي بترويسة المطرانية واسمك ورقمه وتاريخه، وزرار «طباعة / PDF» وزرار «Excel». ملف الإكسل بيتفتح على الكمبيوتر والموبايل.</div></div>' +
  '<div class="card"><b>٨. النسخ والرجوع</b><div class="muted" style="margin-top:6px">التطبيق بيحفظ نسخة لوحده كل يوم، وتقدر ترجع لأي نسخة قديمة. وكمان «نزّل نسخة» بملف تحتفظ بيه بره الموبايل.</div></div>' +
  '<div class="card"><b>٩. الوضع الليلي</b><div class="muted" style="margin-top:6px">من «بيانات المسؤول» أو من الزرار في الرئيسية.</div></div>' +
  '<div class="card"><b>١٠. تثبيت التطبيق</b><div class="muted" style="margin-top:6px">افتح اللينك في كروم نفسه (مش من جوه واتساب)، وبعدين القائمة (⋮) ← «تثبيت التطبيق / Install app». كده بيدخل قايمة التطبيقات وبيشتغل من غير نت. لو ظهر «إضافة إلى الشاشة الرئيسية» بس، يبقى ده اختصار مش تثبيت.</div></div>' +
  '';
}

/* ---------- صفحة «المزيد» ---------- */
function vMore(){
  var html = '';
  var chs = S.nodes.filter(function(n){
    return n.type !== 'region' && (((n.church||'').trim()) || ((n.priest||'').trim()));
  });
  html += '<div class="sec"><div class="sec-head"><h2>بيانات الكنيسة</h2><span class="count">'+chs.length+'</span></div>';
  if(!chs.length){
    html += '<div class="card"><div class="empty">لسه مفيش بيانات كنائس. افتح القرية من «المناطق» في الرئيسية واكتب بيانات الكنيسة.</div></div>';
  } else {
    html += '<div class="card">' + chs.map(function(n){
      return '<a class="kv more-row" href="#/n/'+n.id+'">' +
        '<span class="k">'+esc(churchPlaceLabel(n))+'</span>' +
        '<span class="v">'+esc((n.priest||'').trim() || nWord(n))+' ›</span></a>';
    }).join('') + '</div>';
  }
  html += '</div>';

  html += '<div class="sec"><div class="sec-head"><h2>الأسرار</h2></div><div class="card">' +
    '<a class="kv more-row" href="#/sacr"><span class="k">زواجات ومعموديات ووفيات</span><span class="v">' +
    (sacrOf().marriages.length + sacrOf().baptisms.length) + ' سجل ›</span></a></div></div>';

  var uc = (typeof undoCount === 'function') ? undoCount() : 0;
  html += '<div class="sec"><div class="sec-head"><h2>تراجع</h2></div><div class="card">' +
    '<div class="muted" style="margin-bottom:8px">' + (uc > 0
      ? ('آخر حركة: <b>'+esc(undoLabel())+'</b> — تقدر ترجعها، ووراها '+(uc-1)+' حركة كمان.')
      : 'مفيش حركة ممكن ترجعها دلوقتي.') + '</div>' +
    '<div class="row"><button class="btn sm'+(uc?' primary':'')+'" data-act="undo"'+(uc?'':' disabled')+'>↶ تراجع عن آخر حركة</button></div>' +
    '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>المزامنة والنسخ الاحتياطي</h2></div>' +
    '<div class="card"><div class="drivecard-h"><b>النسخ الاحتياطي على الدرايف</b>' +
      '<span class="chip '+((typeof driveBound==='function'&&driveBound()) ? 'ok' : 'wait')+'">'+((typeof driveBound==='function'&&driveBound()) ? 'مربوط' : 'مش مربوط')+'</span></div>' +
      '<div class="muted" data-drive-state style="margin:4px 0 8px">'+driveStateText()+'</div>' +
      '<div class="row">' +
        '<button class="btn sm'+(S.driveLinked?'':' primary')+'" data-act="drive-link">'+ico('cloud',15)+' '+((window.KARM_DRIVE&&KARM_DRIVE.bound()) ? 'أعد ربط حساب جوجل' : 'اربط حساب جوجل')+'</button>' +
        '<button class="btn sm" data-act="share-backup">'+ico('save',15)+' نسخة على الموبايل</button>' +
      '</div></div>' +
    '<div class="grid2 btns" style="margin-top:8px">' +
      '<a class="btn" href="#/backup">'+ico('save')+' النسخ والرجوع</a>' +
      '<a class="btn" href="#/backup">'+ico('upload')+' استيراد Excel / CSV</a>' +
      '<button class="btn" data-act="download-template">'+ico('download')+' نزّل التمبلت</button>' +
    '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>ردود الكهنة</h2></div><div class="grid2 btns">' +
    '<a class="btn" href="#/fam-inbox">'+ico('download')+' استيراد أسرة'+((S.families&&S.families.length)?(' ('+S.families.length+')'):'')+'</a>' +
    '<a class="btn" href="#/inbox">'+ico('download')+' وارد من الكهنة'+(S.inbox&&S.inbox.length?(' ('+S.inbox.length+')'):'')+'</a>' +
    '<a class="btn" href="#/links">'+ico('upload')+' لينكات القرى</a>' +
    '<a class="btn" href="#/fam-links">'+ico('upload')+' لينكات تسجيل الأسر</a>' +
  '</div></div>';

  var bc = (window.KarmBox && KarmBox.has()) ? KarmBox.conf() : null;
  html += '<div class="sec"><div class="sec-head"><h2>ربط استمارات الرعية</h2><span class="count">'+(bc?'مربوط':'لسه')+'</span></div>' +
    '<div class="card" id="boxSetup">' +
    (bc ? '<div class="muted">الربط محفوظ على الجهاز ده. مش محتاج تلصق لينك الربط تاني.</div>' +
      '<div class="row" style="margin-top:8px"><a class="btn sm" href="https://docs.google.com/spreadsheets/d/'+esc(bc.sheet)+'/edit" target="_blank" rel="noopener">افتح الشيت</a><button class="btn sm" data-act="box-pull">حدّث الاستمارات دلوقتي</button><button class="btn sm danger" data-act="box-unlink">افصل الربط من الجهاز</button></div>' :
      '<div class="muted">الصق لينك الربط مرة واحدة على الجهاز ده. بعدها استمارات الأسر توصل من غير كود واتساب.</div>' +
      '<label class="f"><span>لينك الربط</span><input id="boxLink" dir="ltr" autocomplete="off" spellcheck="false" placeholder="https://.../app.html#/setup/..."></label>' +
      '<button class="btn primary block" style="margin-top:8px" data-act="box-link">ربط</button>') +
    '<div id="boxLinkMsg" class="loc-msg" style="margin-top:8px;display:none"></div>' +
    (bc ? '' :
    '<details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700;color:var(--muted);padding:6px 0">إعداد يدوي</summary>' +
    '<label class="f"><span>رقم الشيت</span><input id="boxSheet" dir="ltr" value="'+esc(bc?bc.sheet:'')+'" placeholder="من لينك الشيت"></label>' +
    '<div class="hint">من لينك الشيت: الرقم اللي بين /d/ و /edit.</div>' +
    '<label class="f"><span>المفتاح السري</span><input id="boxKey" dir="ltr" type="text" autocomplete="off" spellcheck="false" placeholder="من تبويب «الإعداد» في الشيت"></label>' +
    '<div class="hint">موجود في تبويب «الإعداد» جوه الشيت (خانة MAILBOX_ADMIN_KEY).</div>' +
    '<label class="f"><span>لينك السكربت</span><input id="boxUrl" dir="ltr" value="'+esc(bc?bc.url:'')+'" placeholder="https://script.google.com/macros/s/.../exec"></label>' +
    '<div class="hint">لينك النشر بتاع Apps Script (Web app) اللي بينتهي بـ/exec.</div>' +
    '<button class="btn primary block" style="margin-top:10px" data-act="box-save">اختبر واحفظ</button>' +
    '<div id="boxMsg" class="loc-msg" style="margin-top:8px">'+((window.KarmBox && KarmBox.has())?'الإعداد تم ✓ — اضغط «حدّث» لو عايز تتأكد إن الاتصال شغال.':'لسه ما اتربطتش.')+'</div>' +
    '</details>')+'</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>إعدادات</h2></div><div class="grid2 btns">' +
    '<a class="btn" href="#/admin">'+ico('user')+' بيانات المسؤول</a>' +
    '<a class="btn" href="#/archive">'+ico('save')+' أرشيف السنين</a>' +
    '<a class="btn" href="#/log">'+ico('clock')+' سجل التعديلات</a>' +
    '<a class="btn" href="#/compare">'+ico('chart')+' مقارنة المناطق</a>' +
    '<a class="btn" href="#/guide">'+ico('book')+' الدليل</a>' +
    '<button class="btn" data-act="theme">☾ الوضع الليلي</button>' +
  '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>تصفير</h2></div><div class="card">' +
    '<div class="muted" style="margin-bottom:8px">يرجّع البرنامج للصفر ويمسح كل البيانات (بنسخة احتياطية قبلها). محمي بكلمة سر.</div>' +
    '<div class="row"><button class="btn sm danger" data-act="reset-sheet">تصفير البرنامج</button></div></div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>عن التطبيق</h2></div><div class="card">' +
    '<div class="kv"><span class="k">إصدار الموقع</span><span class="v">'+(typeof APP_VERSION!=='undefined'?APP_VERSION:'')+'</span></div>' +
    '<div class="kv"><span class="k">إصدار التطبيق</span><span class="v">'+((typeof apkVer==='function'&&apkVer())?(apkVer()+' ✓'):'— (مفتوح في المتصفح)')+'</span></div>' +
    '<div class="kv"><span class="k">حالة التفعيل</span><span class="v">'+esc(typeof licStatusText==='function'?licStatusText():'—')+'</span></div>' +
    '<div class="row" style="margin-top:8px"><a class="btn sm" href="#/activate">تفعيل التطبيق / إدخال كود</a></div>' +
    '<div class="kv"><span class="k">عدد السجلات</span><span class="v">'+S.nodes.length+'</span></div>' +
  '</div><div class="home-credit"><div>تم الإعداد بواسطة الأب شربل سمير</div><div style="font-size:12px;opacity:.85;margin-top:2px">كاهن قبطي كاثوليكي</div></div></div>';
  return html;
}

/* ---------- أرشيف السنين ---------- */
function vArchive(){
  var ar = (S.archive || []).slice().sort(function(a,b){ return a.year < b.year ? 1 : -1; });
  var html = '<div class="sec"><div class="sec-head"><h2>أرشيف السنين</h2><span class="count">'+ar.length+'</span></div>' +
    '<div class="card"><div class="muted">لما تفتح التطبيق بعد بداية سنة جديدة، بيحفظ تلقائيًا نسخة من آخر أعداد السنة المقفولة. الأرقام الأساسية مش بتتمسح.</div></div>';
  if(!ar.length){
    html += '<div class="card"><div class="empty">لسه مفيش سنين مؤرشفة. أول سنة تظهر هنا لما السنة تتغير.</div></div></div>';
    return html;
  }
  html += '<div class="card">' + ar.map(function(a){
    return '<div class="kv"><span class="k">'+esc(a.year)+' <span class="chip">'+a.nodes.length+' مكان</span></span>' +
      '<span class="v">'+fmt(a.totals.individuals)+' فرد · '+fmt(a.totals.families)+' أسرة ' +
      '<button class="mini danger" data-act="archive-del" data-year="'+esc(a.year)+'">حذف</button></span></div>';
  }).join('') + '</div></div>';

  if(ar.length<2) return html+'<div class="card"><div class="muted">المقارنة تظهر لما يبقى فيه سنتين مؤرشفين.</div></div>';
  var years = ar.map(function(a){ return a.year; });
  var yA = (S.archiveCmpA && years.indexOf(S.archiveCmpA) >= 0) ? S.archiveCmpA : years[0];
  var yB = (S.archiveCmpB && years.indexOf(S.archiveCmpB) >= 0) ? S.archiveCmpB : (years[1] || years[0]);
  var A = ar.filter(function(x){ return x.year === yA; })[0];
  var B = ar.filter(function(x){ return x.year === yB; })[0];
  var KEYS = [['families','أسر'],['individuals','أفراد'],['men','رجال'],['women','نساء'],['children','أطفال'],['youth','شباب'],['deacons','شمامسة']];

  html += '<div class="sec"><div class="sec-head"><h2>مقارنة السنين</h2></div><div class="card">' +
    '<div class="row" style="margin-bottom:10px">' +
      '<select id="cmpA" class="rep-scope-sel">' + years.map(function(y){ return '<option value="'+y+'"'+(y===yA?' selected':'')+'>'+y+'</option>'; }).join('') + '</select>' +
      '<select id="cmpB" class="rep-scope-sel">' + years.map(function(y){ return '<option value="'+y+'"'+(y===yB?' selected':'')+'>'+y+'</option>'; }).join('') + '</select>' +
    '</div>' +
    '<div class="tscroll"><table><tr><th>البند</th><th>'+esc(yA)+'</th><th>'+esc(yB)+'</th><th>الفرق</th></tr>' +
    KEYS.map(function(k){
      var a = Number(A.totals[k[0]])||0, b = Number(B.totals[k[0]])||0, d = b - a;
      var cls = d > 0 ? 'up' : (d < 0 ? 'down' : 'flat');
      var dtxt = d === 0 ? '—' : ((d > 0 ? '+' : '') + fmt(d));
      return '<tr><td class="name">'+k[1]+'</td><td>'+fmt(a)+'</td><td>'+fmt(b)+'</td><td class="'+cls+'">'+dtxt+'</td></tr>';
    }).join('') +
    '</table></div>' +
    '<div class="muted" style="margin-top:8px">الفرق = '+esc(yB)+' ناقص '+esc(yA)+'.</div></div></div>';

  // per-place comparison for the biggest movers
  var byId = {};
  (A.nodes||[]).forEach(function(n){ byId[n.id] = n; });
  var rows = [];
  (B.nodes||[]).forEach(function(nb){
    var na = byId[nb.id];
    if(!na || nb.type === 'region') return;
    var d = (Number(nb.stats.individuals)||0) - (Number(na.stats.individuals)||0);
    if(d !== 0) rows.push({ name: nb.name, church: nb.church, a: Number(na.stats.individuals)||0, b: Number(nb.stats.individuals)||0, d: d });
  });
  rows.sort(function(x,y){ return Math.abs(y.d) - Math.abs(x.d); });
  if(rows.length){
    html += '<div class="sec"><div class="sec-head"><h2>أكبر الفروق في الأفراد</h2></div><div class="card"><div class="tscroll"><table>' +
      '<tr><th>المكان</th><th>'+esc(yA)+'</th><th>'+esc(yB)+'</th><th>الفرق</th></tr>' +
      rows.slice(0,15).map(function(r){
        var cls = r.d > 0 ? 'up' : 'down';
        return '<tr><td class="name">'+esc(churchPlaceLabel(r))+'</td><td>'+fmt(r.a)+'</td><td>'+fmt(r.b)+'</td><td class="'+cls+'">'+((r.d>0?'+':'')+fmt(r.d))+'</td></tr>';
      }).join('') + '</table></div></div></div>';
  }
  return html;
}

/* ---------- كتلة التواصل للتفعيل (واتساب أبونا) ---------- */
function licWaUrl(){
  var code = '';
  try{ code = (typeof licRequestCode === 'function') ? licRequestCode() : ''; }catch(e){ code = ''; }
  var msg = 'عايز أفعّل برنامج The Lord\'s Vineyard' + (code ? (' — كود الطلب: ' + code) : '');
  return 'https://wa.me/201556252525?text=' + encodeURIComponent(msg);
}
function licContactBlock(){
  return '<div class="card" style="margin-top:10px">' +
    '<div style="font-weight:800;margin-bottom:4px">للتفعيل راسل أبونا شربل على واتساب</div>' +
    '<div class="muted" style="margin-bottom:8px">الرقم: <b dir="ltr" style="display:inline-block">01556252525</b> — الرسالة بتوصل بكود الطلب بتاعك جاهز.</div>' +
    '<a class="btn primary block" href="'+licWaUrl()+'" target="_blank" rel="noopener">افتح واتساب وابعت كود الطلب</a>' +
  '</div>';
}
/* ---------- شاشة التفعيل (بتتفتح من جوّه التطبيق) ---------- */
function vActivate(){
  var code = '';
  try{ code = (typeof licRequestCode === 'function') ? licRequestCode() : ''; }catch(e){ code = ''; }
  var st = '—';
  try{ st = (typeof licStatusText === 'function') ? licStatusText() : '—'; }catch(e){ st = '—'; }
  return '<div class="card"><div class="kv"><span class="k">حالة التفعيل</span><span class="v" id="licState">'+esc(st)+'</span></div>' +
    ((typeof licIsOwner==='function' && licIsOwner())
      ? '<div class="loc-msg ok" style="margin:8px 0 10px">النسخة دي مسجّلة كجهاز صاحب البرنامج — بتفتح من غير كود، والكود اللي تحت للاستخدام على الأجهزة التانية.</div>'
      : '<div class="muted" style="margin:8px 0 10px">ابعت «كود الطلب» اللي تحت لصاحب البرنامج، وهيوصلك كود تفعيل تحطه في الخانة وتدوس «فعّل الكود».</div>') +
    (code
      ? ('<div class="muted"><b>كود الطلب</b></div>' +
         '<div class="code" dir="ltr" style="margin:6px 0 10px">'+esc(code)+'</div>' +
         '<div class="row"><button class="btn sm" data-act="copy-req">انسخ كود الطلب</button></div>')
      : '<div class="muted" style="margin:6px 0 10px">كود الطلب بيظهر لما التفعيل يبقى متظبط على النسخة دي. لو محتاجه، اطلبه من صاحب البرنامج.</div>') +
    '<label class="f" style="margin-top:12px"><span>كود التفعيل</span><input id="licCode" dir="ltr" placeholder="ACT-... أو OWN-..."></label>' +
    '<div id="licMsg" class="loc-msg" style="display:none"></div>' +
    '<button class="btn primary block" data-act="lic-activate">فعّل الكود</button></div>' +
    licContactBlock();
}

/* ---------- شاشة التفعيل ---------- */
function vLock(){
  var code = (typeof licRequestCode === 'function') ? licRequestCode() : '';
  var d = (typeof licTrialDaysLeft === 'function') ? licTrialDaysLeft() : 0;
  return '<section class="hero"><h1>'+esc(typeof APP_NAME!=='undefined'?APP_NAME:'كرم الرب')+'</h1>' +
      '<div class="sub">'+esc(typeof appSub==='function'?appSub():'')+'</div></section>' +
    '<div class="card" style="margin-top:12px">' +
      '<b>التطبيق محتاج تفعيل</b>' +
      '<div class="muted" style="margin:6px 0 10px">' +
        (d > 0 ? ('فاضل '+d+' يوم في التجربة.') : 'خلصت مدة التجربة.') +
        ' للتفعيل راسل أبونا شربل على واتساب (01556252525)، وهيوصلك كود تحطه هنا.</div>' +
      '<div class="muted"><b>كود الطلب</b></div>' +
      '<div class="code" dir="ltr" style="margin:6px 0 10px">'+esc(code)+'</div>' +
      '<div class="row"><button class="btn sm" data-act="copy-req">انسخ كود الطلب</button></div>' +
      '<label class="f" style="margin-top:12px"><span>كود التفعيل</span><input id="licCode" dir="ltr" placeholder="ACT-... أو OWN-..."></label>' +
      '<button class="btn primary block" data-act="lic-activate">فعّل</button>' +
    '</div>' + licContactBlock() +
    '<div style="text-align:center;margin-top:14px"><button class="mini" data-act="own-open">أنا صاحب البرنامج</button></div>';
}

/* ---------- تعبئة الرعية (لينك الكاهن) ---------- */
function fillSchedDay(di, items){
  return '<div class="schday" data-day="'+di+'"><div class="schday-h"><b>'+DAYS[di]+'</b>' +
    '<button type="button" class="mini" data-act="fill-sch-add" data-day="'+di+'">＋ موعد</button></div>' +
    '<div class="schrows">' + (items||[]).map(function(x){
      return '<div class="frow"><label class="svf"><span>الساعة</span><input class="f-tm" type="time" value="'+esc(x.time||'18:00')+'"></label>' +
        '<input class="f-nm" value="'+esc(x.name||'')+'" placeholder="اسم الموعد">' +
        '<button type="button" class="xclose mini danger" data-act="fill-sch-del">✕</button></div>';
    }).join('') + '</div></div>';
}
function vFill(b64){
  var o = (typeof fillReadPayload === 'function') ? fillReadPayload(b64) : null;
  if(!o) return '<div class="card"><div class="empty">اللينك مش مظبوط. اطلب لينك جديد من أبونا.</div></div>';
  if(fillExpired(o)){
    return '<section class="hero"><h1>'+esc(o.name||'')+'</h1><div class="sub">تعبئة الرعية</div></section>' +
      '<div class="card" style="margin-top:12px"><b>اللينك ده خلص</b>' +
      '<div class="muted" style="margin-top:6px">مدة اللينك انتهت. اطلب من أبونا لينك جديد وهو يبعتهولك على واتساب.</div></div>';
  }
  var d = fillLoadDraft(o.v);
  var st = d.st || {}, sv = d.sv || {};
  var sl = d.sl || [], sc = d.sc || [], nd = d.nd || [];
  var fn = d.fn || {}, cm = d.cm || [], mon = religList({ relig: d.relig, monasteries: d.monasteries });
  var html = '<section class="hero"><h1>'+esc(o.name||'')+'</h1>' +
    '<div class="sub">استمارة كنيسة' + (o.center ? ' — ' + esc(o.center) : '') + '</div>' +
    (o.ex ? '<div class="sub" style="font-size:12px;opacity:.85">اللينك شغال لحد '+arDate(o.ex)+'</div>' : '') + '</section>';


  html += '<div class="sec"><div class="sec-head"><h2>بيانات الكنيسة</h2></div><div class="card">' +
    '<label class="f"><span>اسم الكنيسة</span><input id="fChurch" value="'+esc(d.ch||'')+'"></label>' +
    '<label class="f"><span>اسم الراعي</span><input id="fPriest" value="'+esc(d.pr||'')+'"></label>' +
    '<label class="f"><span>راعي مساعد</span><input id="fAssist" value="'+esc(d.ap||'')+'" placeholder="اختياري"></label>' +
    '<label class="f"><span>مساعدة الراعي في رعايا أخرى</span><input id="fHelp" value="'+esc(d.hp||'')+'"></label>' +
    '<label class="f"><span>تليفون الراعي</span><input id="fPhone" dir="ltr" value="'+esc(d.ph||'')+'"></label>' +
    '<label class="f"><span>إيميل الراعي</span><input id="fEmail" dir="ltr" value="'+esc(d.em||'')+'"></label>' +
    '<label class="f"><span>عنوان الكنيسة</span><input id="fAddress" value="'+esc(d.ad||'')+'"></label>' +
    '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الحضور</h2><span class="count">اختياري</span></div><div class="card">' +
    '<div class="muted" style="margin-bottom:8px">متوسط عدد اللي بيحضروا القداس. لو الرقم مش معروف سيبه فاضي.</div>' +
    '<div class="grid2">' +
      '<label class="f"><span>متوسط حضور قداس الأحد</span><input type="number" min="0" inputmode="numeric" id="fAttSun" value="'+(attNum((d.att||{}).sun)===null?'':attNum((d.att||{}).sun))+'"></label>' +
      '<label class="f"><span>متوسط حضور الأعياد</span><input type="number" min="0" inputmode="numeric" id="fAttFeast" value="'+(attNum((d.att||{}).feast)===null?'':attNum((d.att||{}).feast))+'"></label>' +
    '</div>' +
    '<label class="f"><span>الشهر / السنة</span>'+attMonthSelect('fAttPeriod','',String((d.att||{}).period||''))+'</label>' +
    '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الأعداد</h2></div><div class="card"><div class="grid2">' +
    STAT_KEYS.filter(function(k){ return k[0] !== 'deacons'; }).map(function(k){
      return '<label class="f"><span>'+k[1]+'</span><input type="number" min="0" inputmode="numeric" id="f_'+k[0]+'" value="'+(Number(st[k[0]])||'')+'"></label>';
    }).join('') + '</div>' +
    '<div class="muted" style="margin-top:6px">الشباب جزء من الأفراد مش زيادة عليهم. ولازم رجال + نساء + أطفال = إجمالي الأفراد.</div>' +
    '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الخدمات</h2></div><div class="card">' +
    SVC_SHOW.map(function(k){
      return '<label class="f"><span>'+k[1]+'</span><textarea id="sv_'+k[0]+'" rows="3" placeholder="سطر لكل حاجة">'+esc(sv[k[0]]||'')+'</textarea></label>';
    }).join('') +
    '<div class="hint">خدمات الرعية بأعداد (داخل الرعيّة، مش زيادة على الأفراد)</div>' +
    '<div id="fillSvc">' + sl.map(function(x){
      return '<div class="frow" data-id="'+esc(x.id||'')+'"><input class="f-nm" value="'+esc(x.name||'')+'" placeholder="اسم الخدمة">' +
        '<div class="ne-row"><label class="svf"><span>المسؤول</span><input class="f-ld" value="'+esc(x.leader||'')+'"></label>' +
        '<label class="svf"><span>خدام</span><input class="f-sv" type="number" min="0" value="'+(Number(x.servants)||'')+'"></label>' +
        '<label class="svf"><span>مخدومين</span><input class="f-sd" type="number" min="0" value="'+(Number(x.served)||'')+'"></label></div>' +
        '<button type="button" class="xclose mini danger" data-act="fill-svc-del">✕</button></div>';
    }).join('') + '</div>' +
    '<button type="button" class="btn sm" data-act="fill-svc-add">＋ ضيف خدمة</button></div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>المواعيد والأيام</h2></div><div class="card">' +
    '<div class="muted" style="margin-bottom:8px">الجدول من الأحد للسبت. دوس «＋ موعد» جنب اليوم اللي فيه موعد.</div>' +
    '<div id="fillSched">' + DAYS.map(function(dn, di){
      return fillSchedDay(di, sc.filter(function(x){ return Number(x.day) === di; }));
    }).join('') + '</div></div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>لجنة الكنيسة</h2></div><div class="card">' +
    [0,1,2,3,4,5].map(function(i){
      return '<label class="f"><span>عضو '+(i+1)+'</span><input class="f-cm" data-i="'+i+'" value="'+esc((cm[i]||''))+'"></label>';
    }).join('') + '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الرهبنات المساعدة</h2><span class="count">اختياري</span></div><div class="card">' +
    '<div class="muted" style="margin-bottom:8px">الرهبنات اللي بتخدم في الرعية — زي الراهبات المصريات أو الرهبان الفرنسيسكان.</div>' +
    '<div id="fillMon">' + mon.map(function(m){
      return '<div class="frow religrow"><input class="f-ro" value="'+esc(m.o||'')+'" placeholder="اسم الرهبنة">' +
        '<input class="f-rn" value="'+esc(m.n||'')+'" placeholder="اسم الراهب أو الراهبة">' +
        '<input class="f-rr" value="'+esc(m.r||'')+'" placeholder="الخدمة أو الدور (اختياري)">' +
        '<button class="btn sm ghost" data-act="fill-delmon" type="button">حذف</button></div>';
    }).join('') + '</div>' +
    '<button class="btn sm" data-act="fill-addmon" type="button">+ ضيف رهبنة</button>' +
    '<div class="muted" style="margin-top:6px">لو أكتر من راهب أو راهبة في نفس الرهبنة، ضيف كل واحد في صف لوحده.</div></div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>أسماء المكرسين</h2><span class="count">اختياري</span></div><div class="card">' +
    '<label class="f"><span>سطر لكل اسم</span><textarea id="fConsecrated" rows="4">'+esc((d.consecrated||[]).join('\n'))+'</textarea></label>' +
    '</div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الحسابات</h2><span class="count">اختياري</span></div><div class="card">' +
    '<div class="hint">بالجنيه — سيبها فاضية لو مش عارف</div><div class="grid2">' +
    FIN_INCOME.map(function(k){ return '<label class="f"><span>دخل: '+k[1]+'</span><input type="number" inputmode="numeric" dir="ltr" id="fi_'+k[0]+'" value="'+(Number((fn.income||{})[k[0]])||'')+'"></label>'; }).join('') +
    '</div><div class="grid2">' +
    FIN_EXPENSE.map(function(k){ return '<label class="f"><span>مصروف: '+k[1]+'</span><input type="number" inputmode="numeric" dir="ltr" id="fe_'+k[0]+'" value="'+(Number((fn.expenses||{})[k[0]])||'')+'"></label>'; }).join('') +
    '</div><div class="grid2">' +
    '<label class="f"><span>الرصيد الموجود</span><input type="number" inputmode="numeric" dir="ltr" id="fin_balance" value="'+(Number(fn.balance)||'')+'"></label>' +
    '<label class="f"><span>الميزانية السنوية</span><input type="number" inputmode="numeric" dir="ltr" id="fin_budget" value="'+(Number(fn.budget)||'')+'"></label>' +
    '</div><div class="grid2">' +
    FIN_DUES.map(function(k){ return '<label class="f"><span>مستحق: '+k[1]+'</span><input type="number" inputmode="numeric" dir="ltr" id="fd_'+k[0]+'" value="'+(Number((fn.dues||{})[k[0]])||'')+'"></label>'; }).join('') +
    '<label class="f"><span>السنة المالية</span><input type="text" id="fin_year" value="'+esc(fn.year||'')+'" placeholder="2026"></label>' +
    '</div></div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>الاحتياجات والمشاريع</h2></div><div class="card">' +
    '<div id="fillNeeds">' + nd.map(function(x){
      return '<div class="frow"><input class="f-nt" value="'+esc(x.text||'')+'" placeholder="احتياج أو مشروع">' +
        '<select class="f-ty">' + NEED_TYPES.map(function(t){ return '<option value="'+t[0]+'"'+(x.type===t[0]?' selected':'')+'>'+t[1]+'</option>'; }).join('') + '</select>' +
        '<button type="button" class="xclose mini danger" data-act="fill-ne-del">✕</button></div>';
    }).join('') + '</div>' +
    '<button type="button" class="btn sm" data-act="fill-ne-add">＋ ضيف حاجة</button>' +
    '<label class="f" style="margin-top:10px"><span>ملاحظات</span><textarea id="fNote">'+esc(d.nt||'')+'</textarea></label></div></div>';

  html += '<div class="sec"><div class="sec-head"><h2>موقع الكنيسة</h2><span class="count">اختياري</span></div><div class="card">' +
    '<div class="muted">لو وقفت جوه الكنيسة أو جنبها، دوس الزرار وهناخد موقعك. لو مش عايز، كمّل عادي.</div>' +
    '<button class="btn block" type="button" data-act="fill-geo" style="margin-top:8px">حدد موقع الكنيسة</button>' +
    '<div id="fillGeoState" class="loc-msg" style="margin-top:8px">من غير موقع لحد ما تدوس الزرار.</div></div></div>';

  html += '<div class="sec"><div id="fillMsg" class="card" style="display:none"></div>' +
    '<div id="fillResult" class="card" style="display:none"></div>' +
    '<div class="card" id="fillBtns">' +
    '<button class="btn primary block" data-act="fill-submit" data-tk="'+esc(b64)+'">إرسال لأبونا</button>' +
    '<button class="btn block" style="margin-top:8px" data-act="fill-save" data-tk="'+esc(b64)+'">احفظ على جهازي</button>' +
    '<div class="muted" style="margin-top:8px">لما تضغط «إرسال» بيطلعلك نص جاهز: انسخه وابعته لأبونا على واتساب، وهو يعتمده.</div>' +
    '</div><div class="card" style="margin-top:8px">' +
    '<button class="btn block" data-act="fill-pdf" data-tk="'+esc(b64)+'">حفظ PDF</button>' +
    '<div class="muted" style="margin-top:8px">لحفظ التقرير كملف، اختر «حفظ بتنسيق PDF» من شاشة الطباعة.</div>' +
    '</div></div>';
  return html;
}

/* ---------- لينكات القرى ---------- */
function vLinks(){
  var ls = (S.links||[]).slice().sort(function(a,b){ return (b.at||0) - (a.at||0); });
  var now = Date.now();
  var html = '<div class="sec"><div class="sec-head"><h2>لينكات القرى</h2><span class="count">'+ls.length+'</span></div>' +
    '<div class="card"><div class="muted" style="margin-bottom:8px">كل قرية ليها لينك تعبئة صالح '+(typeof FILL_DAYS_DEFAULT!=='undefined'?FILL_DAYS_DEFAULT:10)+' يوم. من هنا تعرف مين اتبعتله، واللينك شغال ولا خلص، ووصل منه رد ولا لسه.</div>' +
    '<div class="row"><button class="btn primary sm" data-act="fill-links-all">اعمل لينكات كل القرى</button>' +
    '<div class="muted" id="linksState" style="margin-top:8px">'+(S.linksAt?('آخر تحديث '+arDate(S.linksAt)):'')+'</div></div>';
  if(!ls.length){ html += '<div class="card"><div class="empty">لسه مفيش لينكات. افتح صفحة قرية واضغط «لينك تعبئة»، أو اضغط «اعمل لينكات كل القرى».</div></div></div>'; return html; }
  html += '<div class="card"><div class="tscroll"><table><tr><th>القرية</th><th>اللينك</th><th>اتبعت</th><th>رد</th><th>الحالة</th><th></th></tr>' +
    ls.map(function(l){
      var exp = Number(l.exp||0);
      var expired = exp && now > exp;
      var linkState = expired ? '<span class="chip hot">خلص</span>' : '<span class="chip ok">شغال</span>';
      var sent = l.sentAt ? arDate(l.sentAt) : '<span class="muted">لأ</span>';
      var rep = l.replied ? ('<span class="chip ok">'+arDate(l.replied)+'</span>') : '<span class="muted">لسه</span>';
      var stt = l.st ? ('<span class="chip">'+esc(l.st)+'</span>') : '<span class="muted">—</span>';
      var n = byId(l.id);
      var link = n ? fillLink(n, Math.max(1, Math.round((exp - now)/86400000))) : '';
      return '<tr><td class="name">'+esc(l.name||'')+'</td><td>'+linkState+'</td><td>'+sent+'</td><td>'+rep+'</td><td>'+stt+'</td>' +
        '<td class="row"><button class="btn sm" data-act="link-copy" data-link="'+esc(link)+'">انسخ</button>' +
        '<button class="btn sm" data-act="link-new" data-id="'+esc(l.id)+'">جديد</button></td></tr>';
    }).join('') + '</table></div></div></div>';
  return html;
}

/* ---------- وارد من الكهنة ---------- */
function vFam(b64){
  var o = famNode(b64);
  if(!o) return '<div class="card"><div class="empty">اللينك مش مظبوط. اطلب لينك جديد من أبوك الكاهن.</div></div>';
  var nm = o.name || 'استمارة أسرة';
  var direct = !!(o.cap && o.mb);
  var html = '<section class="hero"><h1>'+esc(nm)+'</h1><div class="sub">استمارة بيانات الأسرة' + (o.church ? ' — ' + esc(o.church) : '') + '</div></section>';
  html += '<div class="card" style="margin-top:12px"><div class="muted">'+(direct?'املا بيانات الأسرة واضغط «ابعث الاستمارة». هتوصل للرعية من غير كود.':'املا اللي تقدر عليه واضغط «اعمل الكود». الكود هتبعته لأبوك الكاهن وهو يضيفه عندنا.')+'</div>' +
    '<label class="f"><span>اسم رب الأسرة *</span><input id="famHead" type="text"></label>' +
    '<label class="f"><span>وظيفة الأب (اختياري)</span><input id="famFatherJob" type="text" list="famJobF" placeholder="مثال: مدرّس"></label>' +
    '<label class="f"><span>اسم الأم</span><input id="famMother" type="text"></label>' +
    '<label class="f"><span>وظيفة الأم (اختياري)</span><input id="famMotherJob" type="text" list="famJobM" placeholder="مثال: ربة منزل"></label>' +
    '<label class="f"><span>الأسرة من أصل كاثوليكي؟</span><select id="famCatholic"><option value="">مش محدد</option><option value="yes">أيوه</option><option value="no">لا</option></select></label>' +
    '<label class="f"><span>مين في الأسرة بيخدم في الكنيسة؟ (اختياري)</span><textarea id="famServes" rows="2" placeholder="اسم — الخدمة، وسطر لكل واحد"></textarea></label>' +
    '<label class="f"><span>احتياجات خاصة أو مرض مزمن (اختياري)</span><input id="famSpecial" type="text" placeholder="لو مفيش سيبها فاضية"></label>' +
    '<div class="muted" style="font-size:12px">الاحتياجات الخاصة بتظهر لصاحب الرعية بس — مش في أي تقرير ولا تصدير.</div>' +
    '<label class="f"><span>عدد أفراد البيت</span><input id="famMembers" type="number" inputmode="numeric" dir="ltr" min="0"></label>' +
    '<div class="fsec">الأطفال (الاسم، السن، الصف الدراسي، تليفون الطفل) — كل طفل في سطر</div><div id="famChildren">' + famChildRow() + '</div>' +
    '<button class="btn sm" type="button" data-act="fam-add-child">＋ ضيف طفل</button>' +
    '<div class="fsec">أرقام التليفونات</div><div id="famPhones">' + famPhoneRow() + '</div>' +
    '<button class="btn sm" type="button" data-act="fam-add-phone">＋ ضيف رقم</button>' +
    '<label class="f"><span>العنوان</span><input id="famAddress" type="text"></label>' +
    '<label class="f"><span>ملاحظات</span><textarea id="famNotes" rows="3"></textarea></label>' +
    '<div id="famBtnSend" class="row" style="margin-top:12px"><button class="btn primary block" type="button" data-act="fam-submit" data-b="'+esc(b64)+'">'+(direct?'ابعث الاستمارة':'اعمل الكود')+'</button></div>' +
    '<div id="famAgain" style="display:none;margin-top:10px"><button class="btn block" type="button" data-act="fam-again">＋ استمارة أسرة تانية</button></div>' +
    '<div id="famMsg" class="loc-msg" style="display:none;margin-top:10px"></div>' +
    '<div id="famResult" style="display:none;margin-top:10px"></div></div>';
  return html;
}
function vFamLinks(){
  var boxOn = !!(window.KarmBox && KarmBox.has());
  var fams = S.families || [];
  var nodes = S.nodes.filter(function(n){ return n.type === 'village' || n.type === 'center'; });
  var html = '<div class="sec"><div class="sec-head"><h2>لينكات تسجيل الأسر</h2><span class="count">'+nodes.length+'</span></div>' +
    '<div class="card"><div class="muted">لينك تسجيل الأسرة بيفتح استمارة أسرة: اسم رب الأسرة، الأم، الأطفال والتليفونات. الاستمارة بتوصلك في «استيراد أسرة». ده مش لينك كنيسة.</div>' +
    (boxOn ? '' : '<div class="banner warn" style="margin-top:8px">لسه محتاج تربط استمارات الرعية — مرة واحدة بس. لحد ما تربطها، الاستمارة هتوصل كود على واتساب، والكاهن يلزقه في «استيراد أسرة».<div class="row" style="margin-top:8px"><button class="btn sm" data-act="goto-box" style="white-space:nowrap">اضبطها دلوقتي</button></div></div>') +
    '<div class="row" style="margin-top:8px"><a class="btn sm" href="#/fam-inbox">استيراد أسرة</a>' +
    '<a class="btn sm" href="#/links">لينكات القرى (للكهنة)</a></div>' +
    '</div>';
  if(!nodes.length){
    return html + '<div class="card"><div class="empty">مفيش قرى لسه. ضيف منطقة ومركز وقرية الأول.</div></div></div>';
  }
  html += '<div class="card"><div class="tscroll"><table><tr><th>القرية</th><th>أسر مسجلة</th><th>لينك</th></tr>' +
    nodes.map(function(n){
      var cnt = fams.filter(function(f){ return f.nodeId === n.id; }).length;
      return '<tr><td class="name">'+esc(n.name)+'</td><td>'+fmt(cnt)+'</td>' +
        '<td><button class="btn sm" data-act="fam-link" data-id="'+esc(n.id)+'">لينك تسجيل أسرة</button></td></tr>';
    }).join('') + '</table></div></div></div>';
  return html;
}
function vFamInbox(){
  var html = '<div class="card"><b>الصق كود الأسرة</b>' +
    '<div class="muted" style="margin:6px 0 8px">الكود يبدأ بـKAMF-. بعد اللزق اضغط «معاينة» وتشوف البيانات والقرية قبل الإضافة.</div>' +
    '<textarea id="famCodeIn" rows="4" dir="ltr" style="width:100%;font-size:12px"></textarea>' +
    '<div class="row" style="margin-top:8px"><button class="btn primary" data-act="fam-preview">معاينة</button>' +
    '<a class="btn" href="#/fam-links">لينكات تسجيل الأسر</a></div></div>' +
    '<div id="famPrev"></div>';
  html += '<div class="card"><b>استيراد أسر من ملف Excel / CSV</b>' +
    '<div class="muted" style="margin:6px 0 8px">الأعمدة: القرية، رب الأسرة، الأم، عدد أفراد البيت، الأطفال (بينهم فاصلة)، التليفونات (بينهم فاصلة)، العنوان، ملاحظات. هتشوف معاينة قبل أي حفظ، والأسر الموجودة مش هتتلمس.</div>' +
    '<div class="row"><button class="btn sm" data-act="famimp-tpl">نزّل القالب</button>' +
    '<button class="btn sm primary" data-act="famimp-pick">اختار ملف</button></div>' +
    '<input type="file" id="famImpFile" accept=".csv,.xlsx,.xlsm,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>' +
    '<div id="famImpBox">'+(typeof famImpHtml==='function'?famImpHtml():'')+'</div></div>';
  html += '<div class="row" style="margin-top:10px"><button class="btn" data-act="box-pull">حدّث الاستمارات</button></div>';
  var seenA = {};
  var arrived = (S.boxItems||[]).filter(function(x){
    if(x.kind !== 'family') return false;
    if((S.boxDropped||[]).indexOf(String(x.request||'')) >= 0) return false;
    var kA = String(x.fp||'') || ('r:'+String(x.request||''));
    if(seenA[kA]) return false;
    seenA[kA] = 1; return true;
  });
  var F = S.famF || (S.famF = { grade:'', q:'' });
  var gradeMap = {};
  arrived.forEach(function(x){
    famKidsList((x.data||{}).children).forEach(function(c){
      var g = String(c.g||'').trim();
      if(g) gradeMap[g] = (gradeMap[g]||0) + 1;
    });
  });
  var grades = Object.keys(gradeMap).sort(function(a,b){ return gradeMap[b]-gradeMap[a] || a.localeCompare(b,'ar'); });
  var shown = arrived.filter(function(x){
    var d0 = x.data || {};
    if(F.q && !famMatch({ head:d0.head, mother:d0.mother, address:d0.address, notes:d0.notes, phones:d0.phones }, F.q)) return false;
    if(F.grade){
      var has = famKidsList(d0.children).some(function(c){ return String(c.g||'').trim() === F.grade; });
      if(!has) return false;
    }
    return true;
  });
  var filterOn = !!(F.grade || F.q);
  html += '<div class="sec" id="famArrived"><div class="sec-head"><h2>استمارات وصلت من اللينك</h2><span class="count">'+
    (filterOn ? (shown.length + ' من ' + arrived.length) : arrived.length)+'</span></div>';

  /* الفلتر ظاهر دايمًا فوق القائمة، وبيفضل ثابت وهو بينزل فيها */
  html += '<div class="card" id="famFilterCard" style="position:sticky;top:0;z-index:20;padding:8px 10px;margin:0 0 10px;border-radius:14px">' +
    '<div class="row" style="gap:6px;align-items:center">' +
      '<input id="famFq" type="search" placeholder="أسرة: اسم رب الأسرة أو التليفون" value="'+esc(F.q||'')+'" style="flex:1;font-size:13.5px;padding:8px 10px">' +
      '<button class="btn sm" data-act="fam-fq">دوّر</button>' +
      (filterOn ? '<button class="xclose btn sm danger" data-act="fam-fclear" title="مسح الفلتر">✕</button>' : '') +
    '</div>' +
    '<div style="display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:8px;padding-bottom:2px">' +
      '<button class="btn sm'+((F.grade) ? '' : ' primary')+'" data-act="fam-grade" data-g="">كل الصفوف ('+arrived.length+')</button>' +
      grades.map(function(g){
        return '<button class="btn sm'+((F.grade === g) ? ' primary' : '')+'" data-act="fam-grade" data-g="'+esc(g)+'">'+esc(g)+' ('+gradeMap[g]+')</button>';
      }).join('') +
    '</div>' +
    '</div>';

  html += (shown.length ? shown.map(function(x){
      var d0 = x.data || {}; var n0 = byId(x.village);
      var kidLine = famKidsList(d0.children).length ? '<div class="muted" style="font-size:12.5px;line-height:1.8">الأطفال:<br>'+famKidsHtml(d0)+'</div>' : '';
      return '<div class="card"><div class="kv"><span class="k">'+esc(d0.head||'بدون اسم')+'</span><span class="v" dir="ltr">'+esc(((d0.phones||[])[0])||'')+'</span></div>' +
        '<div class="muted" style="font-size:12.5px">'+esc(n0?n0.name:'—')+' · '+arDate(Number(x.at)||Date.now())+'</div>' +
        kidLine +
        '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="fam-open" data-req="'+esc(String(x.request||''))+'">فتح الاستمارة</button></div></div>';
    }).join('') : '<div class="empty">'+(arrived.length ? 'مفيش استمارة مطابقة للفلتر ده.' : 'مفيش استمارات واصلة لسه. لما حد يبعت الاستمارة من اللينك هتظهر هنا.')+'</div>') + '</div>';

  var fams = (S.families||[]).slice().reverse().slice(0,20);
  if(fams.length){
    html += '<div class="sec"><div class="sec-head"><h2>آخر الأسر المضافة</h2><span class="count">'+(S.families||[]).length+'</span></div><div class="card">' +
      fams.map(function(f){ var n = byId(f.nodeId); return '<div class="kv"><span class="k">'+esc(f.head)+'</span><span class="v">'+esc(n ? n.name : '—')+'</span></div>'; }).join('') + '</div></div>';
  }
  return html;
}
/* ---------- الأسرار: معموديات وزواجات ---------- */
function sacrTag(linked){
  return linked ? '<span class="svctag auto">من الاستمارات</span>' : '<span class="svctag man">مش من الاستمارات</span>';
}
function sacrKindAr(k){ return k === 'm' ? 'زواج' : (k === 'b' ? 'معمودية' : 'وفاة'); }
function sacrRow(kind, id, title, date, meta, extra){
  return '<div class="sacrrow">' +
    '<div class="kv"><span class="k">'+title+'</span><span class="v" dir="ltr">'+esc(date||'—')+'</span></div>' +
    (meta ? '<div class="muted" style="font-size:12px">'+meta+'</div>' : '') +
    (extra || '') +
    '<button class="mini danger xclose" type="button" data-act="sacr-del" data-kind="'+kind+'" data-id="'+esc(id)+'" aria-label="حذف">✕</button></div>';
}
function sacrMarrRow(m){
  var n = m.nodeId ? byId(m.nodeId) : null;
  var meta = [n?n.name:'', m.church||'', m.priest||''].filter(Boolean).map(esc).join(' · ');
  return sacrRow('m', m.id, esc(m.hName||'—')+' + '+esc(m.wName||'—'), m.date,
    meta + ' ' + sacrTag(m.hFid && m.wFid),
    (m.witnesses?'<div class="muted" style="font-size:12px">الشهود: '+esc(m.witnesses)+'</div>':'') +
    (m.notes?'<div class="muted" style="font-size:12px">'+esc(m.notes)+'</div>':''));
}
function sacrBaptRow(b){
  var n = b.nodeId ? byId(b.nodeId) : null;
  var meta = [b.fName?('الأب: '+b.fName):'', b.mName?('الأم: '+b.mName):'', n?n.name:''].filter(Boolean).map(esc).join(' · ');
  return sacrRow('b', b.id, esc(b.cName||'—'), b.date,
    meta + ' ' + sacrTag(b.fFid),
    (b.birth?'<div class="muted" style="font-size:12px">الميلاد: '+esc(b.birth)+'</div>':'') +
    (b.notes?'<div class="muted" style="font-size:12px">'+esc(b.notes)+'</div>':''));
}
function sacrDeathRow(d){
  var n = d.nodeId ? byId(d.nodeId) : null;
  var roleAr = d.role === 'head' ? 'رب أسرة' : (d.role === 'mother' ? 'أم' : (d.role === 'child' ? 'طفل' : ''));
  var meta = [roleAr, n?n.name:''].filter(Boolean).map(esc).join(' · ');
  return sacrRow('d', d.id, esc(d.name||'—'), d.date,
    meta + ' ' + sacrTag(d.fid),
    (d.notes?'<div class="muted" style="font-size:12px">'+esc(d.notes)+'</div>':''));
}
function vSacr(){
  var F = S.sacrF || (S.sacrF = { year:'', parish:'' });
  var years = sacrYears();
  if(!F.year || years.indexOf(String(F.year)) < 0) F.year = years[0] || annualYear();
  var year = String(F.year);
  var parish = String(F.parish||'');
  var pNode = parish ? byId(parish) : null;
  var tot = sacrTotals(year);
  var cnt = parish
    ? { m:sacrFiltered('m',year,parish).length, b:sacrFiltered('b',year,parish).length, d:sacrFiltered('d',year,parish).length }
    : { m:tot.m, b:tot.b, d:tot.d };
  var html = '<section class="hero"><h1>الأسرار</h1><div class="sub">زواجات ومعموديات ووفيات — لكل رعية ولسنة</div></section>';
  html += '<div class="card noprint"><div class="f"><span>السنة</span><div class="row" style="gap:6px;flex-wrap:wrap">' +
    years.map(function(y){ return '<button class="btn sm'+(String(y)===year?' primary':'')+'" data-act="sacr-year" data-y="'+esc(y)+'">'+esc(y)+'</button>'; }).join('') +
    '</div></div>' +
    '<label class="f"><span>الرعية</span><select id="sacrParishPage" data-sacr-parish="1">' +
      '<option value=""'+(parish?'':' selected')+'>كل الرعايا — إجمالي بس</option>' +
      sacrParishes().map(function(n){ return '<option value="'+esc(n.id)+'"'+(parish===n.id?' selected':'')+'>'+esc(n.name)+'</option>'; }).join('') +
    '</select></label>' +
    '<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">' +
      '<button class="btn primary sm" data-act="sacr-add-marr">＋ زواج</button>' +
      '<button class="btn primary sm" data-act="sacr-add-bapt">＋ معمودية</button>' +
      '<button class="btn primary sm" data-act="sacr-add-death">＋ وفاة</button>' +
    '</div>' +
    '<div class="row" style="gap:8px;margin-top:8px"><button class="btn sm" data-act="sacr-print">طباعة / حفظ PDF</button></div>' +
    '</div>';
  html += '<div class="sec"><div class="sec-head"><h2>سنة '+esc(year)+'</h2>' +
    '<span class="count">'+esc(pNode ? pNode.name : 'كل الرعايا')+'</span></div><div class="card">' +
    '<div class="pstats">' +
      '<div class="pstat"><b>'+fmt(cnt.m)+'</b><span>زواجات</span></div>' +
      '<div class="pstat"><b>'+fmt(cnt.b)+'</b><span>معموديات</span></div>' +
      '<div class="pstat"><b>'+fmt(cnt.d)+'</b><span>وفيات</span></div>' +
    '</div>';
  if(!parish){
    var keys = Object.keys(tot.byNode);
    if(keys.length){
      html += '<div class="tscroll" style="margin-top:12px"><table><tr><th>الرعية</th><th>زواجات</th><th>معموديات</th><th>وفيات</th></tr>' +
        keys.map(function(k){
          var e = tot.byNode[k], n = k ? byId(k) : null;
          return '<tr><td class="name">'+esc(n ? n.name : 'بدون رعية')+'</td><td>'+fmt(e.m)+'</td><td>'+fmt(e.b)+'</td><td>'+fmt(e.d)+'</td></tr>';
        }).join('') +
        '<tr><td class="name"><b>الإجمالي</b></td><td><b>'+fmt(tot.m)+'</b></td><td><b>'+fmt(tot.b)+'</b></td><td><b>'+fmt(tot.d)+'</b></td></tr>' +
        '</table></div>' +
        '<div class="muted" style="font-size:12.5px;margin-top:8px">ده إجمالي كل الرعايا. اختار رعية من فوق عشان تشوف الأسماء بالتفصيل.</div>';
    } else {
      html += '<div class="empty">مفيش سجلات في السنة دي.</div>';
    }
  }
  html += '</div></div>';
  if(parish){
    var groups = [['m','الزواجات',sacrMarrRow],['b','المعموديات',sacrBaptRow],['d','وفيات الرعية',sacrDeathRow]];
    groups.forEach(function(t){
      var recs = sacrFiltered(t[0], year, parish);
      html += '<div class="sec"><div class="sec-head"><h2>'+t[1]+'</h2><span class="count">'+recs.length+'</span></div><div class="card">' +
        (recs.length ? recs.map(t[2]).join('') : '<div class="empty">مفيش سجلات في السنة دي.</div>') + '</div></div>';
    });
  }
  return html;
}
/* ---------- إحصائيات الأسر أسفل الصفحة (ظاهرة دايمًا) ---------- */
function peopleStatsHtml(shown, total, filterOn, nodeName){
  var fams = shown.length, people = 0, unknown = 0, adults = 0, kids = 0;
  var onList = {}, offList = {};
  shown.forEach(function(e){
    var f = (e && e.f) || {};
    people += famMembersAlive(f);
    famAliveKids(f).forEach(function(k){
      kids++;
      var g = String(k.g||'').trim();
      if(!g){ unknown++; return; }
      var st = svcStageFromGrade(g);
      if(st === 'adult'){ adults++; return; }
      if(!st){ unknown++; return; }
      if(GRADE_LIST.indexOf(g) >= 0) onList[g] = (onList[g]||0)+1;
      else offList[g] = (offList[g]||0)+1;
    });
  });
  var rows = GRADE_LIST.filter(function(g){ return onList[g]; }).map(function(g){
    return '<div class="grow"><span class="gname">'+esc(g)+'</span><span class="gnum">'+fmt(onList[g])+'</span></div>';
  }).join('');
  var extra = Object.keys(offList).map(function(g){
    return '<div class="grow"><span class="gname">'+esc(g)+'</span><span class="gnum">'+fmt(offList[g])+'</span></div>';
  }).join('');
  var label = filterOn
    ? 'الأرقام دي لنتيجة الفلتر ('+fams+' من '+total+' أسرة)'
    : 'الأرقام دي لكل أسر الرعية تحت «'+nodeName+'»';
  return '<div class="sec"><div class="sec-head"><h2>إحصائيات الأسر</h2><span class="count">'+fams+'</span></div>' +
    '<div class="card">' +
    '<div class="muted" style="font-size:12.5px;margin-bottom:8px">'+esc(label)+'</div>' +
    '<div class="pstats">' +
      '<div class="pstat"><b>'+fmt(fams)+'</b><span>عدد الأسر</span></div>' +
      '<div class="pstat"><b>'+fmt(people)+'</b><span>عدد الأفراد</span></div>' +
      '<div class="pstat"><b>'+fmt(kids)+'</b><span>عدد الأطفال</span></div>' +
    '</div>' +
    (rows || extra
      ? '<div class="glist">' + rows + extra + '</div>'
      : '<div class="muted" style="font-size:12.5px;margin-top:6px">لسه مفيش صفوف دراسية مسجّلة.</div>') +
    (unknown ? '<div class="grow tot"><span class="gname">صف مش محدد أو فاضي</span><span class="gnum">'+fmt(unknown)+'</span></div>' : '') +
    (adults ? '<div class="grow tot"><span class="gname">كلية / خريج (كبار)</span><span class="gnum">'+fmt(adults)+'</span></div>' : '') +
    '</div></div>';
}
function vPeople(id){
  var n = byId(id);
  if(!n) return '<div class="card"><div class="empty">الصفحة دي مش موجودة.</div></div>';
  var q = String(S.peopleQ||'').trim();
  var F = S.peopleF || (S.peopleF = { grade:'' });
  var entries = (typeof peopleAllFamilies === 'function') ? peopleAllFamilies(id) : [];
  if(typeof famCapPrefetch === 'function') famCapPrefetch(id);   /* نجهز اللينك في الخلفية */
  var gradeMap = {};
  entries.forEach(function(e){
    famKidsList((e.f||{}).children).forEach(function(c){
      var g = String(c.g||'').trim();
      if(g) gradeMap[g] = (gradeMap[g]||0) + 1;
    });
  });
  var grades = Object.keys(gradeMap).sort(function(a,b){ return gradeMap[b]-gradeMap[a] || a.localeCompare(b,'ar'); });
  var shown = entries.filter(function(e){
    if(q && !famMatch(e.f, q)) return false;
    var cath = (S.peopleF && S.peopleF.cath) || '';
    if(cath && String(((e.f||{}).catholic)||'') !== cath) return false;
    if(F.grade && !famKidsList((e.f||{}).children).some(function(c){ return String(c.g||'').trim() === F.grade; })) return false;
    return true;
  });
  var filterOn = !!(F.grade || q || (S.peopleF && S.peopleF.cath));
  var html = '<section class="hero"><h1>الرعية</h1><div class="sub">'+esc(churchPlaceLabel(n))+'</div></section>' +
    '<div class="card"><div class="muted">استمارات الأسر اللي وصلت للقرية. أعداد الدفاتر الرسمية مش بتتغير.</div>' +
    '<div class="kv"><span class="k">عدد الأسر في '+esc(n.name)+'</span><span class="v">'+(filterOn ? (shown.length + ' من ' + entries.length) : entries.length)+'</span></div>' +
    '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="fam-link" data-id="'+esc(n.id)+'">'+ico('upload',16)+' لينك تسجيل أسرة</button>' +
    '<button class="btn sm" data-act="fam-export" data-id="'+esc(n.id)+'">'+ico('xls',16)+' Excel</button></div></div>';

  /* الفلتر ظاهر دايمًا فوق قائمة الأسر */
  html += '<div class="card" id="peopleFilterCard" style="position:sticky;top:0;z-index:20;padding:8px 10px;margin-top:10px;border-radius:14px">' +
    '<div class="row" style="gap:6px;align-items:center">' +
      '<input id="peopleQ" type="search" placeholder="أسرة: اسم رب الأسرة أو التليفون" value="'+esc(q)+'" style="flex:1;font-size:13.5px;padding:8px 10px">' +
      '<button class="btn sm" data-act="people-search">ابحث</button>' +
      '<button class="btn sm'+((S.peopleF&&S.peopleF.cath)?' primary':'')+'" data-act="people-cath" title="فلتر أصل كاثوليكي">'+esc((S.peopleF&&S.peopleF.cath)==='yes'?'كاثوليكي':((S.peopleF&&S.peopleF.cath)==='no'?'مش كاثوليكي':'الكل'))+'</button>' +
      (filterOn ? '<button class="xclose btn sm danger" data-act="people-fclear" title="مسح الفلتر">✕</button>' : '') +
    '</div>' +
    (grades.length ? '<div style="display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:8px;padding-bottom:2px">' +
      '<button class="btn sm'+(F.grade ? '' : ' primary')+'" data-act="people-grade" data-g="">كل الصفوف</button>' +
      grades.map(function(g){
        return '<button class="btn sm'+(F.grade === g ? ' primary' : '')+'" data-act="people-grade" data-g="'+esc(g)+'">'+esc(g)+' ('+gradeMap[g]+')</button>';
      }).join('') + '</div>'
      : '<div class="muted" style="margin-top:8px;font-size:12.5px">لسه مفيش صفوف دراسية مسجّلة لأطفال الأسر هنا.</div>') +
    '</div>';

  if(!entries.length) html += '<div class="empty">مفيش أسر مسجلة لسه. ابعت لينك الاستمارة للأسر، ولما يبعتوا الكود اضغط «استيراد أسرة».</div>';
  else if(!shown.length) html += '<div class="empty">مفيش أسرة مطابقة للفلتر ده.</div>';
  else html += '<div class="sec"><div class="sec-head"><h2>الأسر</h2><span class="count">'+shown.length+'</span></div>' + shown.map(function(e){
    var f = e.f || {};
    var dd = famDeadOf(f);
    var deadK = famDeadKidsList(f);
    var kids = famAliveKids(f);
    var kidsHtml = '';
    if(kids.length){
      var ordered = kids.slice();
      if(F.grade){
        ordered.sort(function(a,b){
          var am = (String(a.g||'').trim() === F.grade) ? 0 : 1;
          var bm = (String(b.g||'').trim() === F.grade) ? 0 : 1;
          return am - bm;
        });
      }
      kidsHtml = 'الأطفال:<br>' + ordered.map(function(c){
        var parts = famKidParts(c);
        var line = esc(c.n || '—') + (parts.length ? ' — ' + esc(parts.join(' · ')) : '');
        if(F.grade && String(c.g||'').trim() === F.grade) line = '<b>'+line+'</b>';
        return line;
      }).join('<br>') + '<br>';
    }
    if(deadK.length) kidsHtml += 'متوفى: ' + deadK.map(function(c){ return esc(c.n||'—'); }).join(' · ') + '<br>';
    return '<div class="card"><div class="kv"><span class="k">'+(dd.head?'<span class="sacrdead">متوفي</span> ':'')+esc(f.head||'—')+'</span><span class="v" dir="ltr">'+esc((f.phones||[])[0]||'')+'</span></div>' +
      '<div class="muted" style="font-size:12.5px;line-height:1.9">' +
      (f.mother?'الأم: '+(dd.mother?'<span class="sacrdead">متوفاة</span> ':'')+esc(f.mother)+'<br>':'') +
      (f.fatherJob?'وظيفة الأب: '+esc(f.fatherJob)+'<br>':'') +
      (f.motherJob?'وظيفة الأم: '+esc(f.motherJob)+'<br>':'') +
      ('أصل كاثوليكي: '+esc(famCathLabel(f.catholic))+'<br>') +
      ((Array.isArray(f.serves)&&f.serves.length)?'بيخدم في الكنيسة: '+esc(famServesText(f.serves))+'<br>':'') +
      (f.members?'عدد أفراد البيت: '+esc(f.members)+'<br>':'') +
      kidsHtml +
      ((f.phones||[]).length?'التليفونات: <span dir="ltr">'+esc((f.phones||[]).join(' — '))+'</span><br>':'') +
      (f.address?'العنوان: '+esc(f.address)+'<br>':'') +
      (f.notes?'ملاحظات: '+esc(f.notes):'') + '</div>' +
      (e.fromBox && f.req ? '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="fam-open" data-req="'+esc(f.req)+'">فتح الاستمارة</button></div>' : '') +
      ((!e.fromBox && f.id) ? '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="fam-open-reg" data-fid="'+esc(f.id)+'">فتح الاستمارة</button></div>' : '') +
      '</div>';
  }).join('') + '</div>';
  html += peopleStatsHtml(shown, entries.length, filterOn, n.name);
  return html;
}
function vInbox(){
  var items = S.inbox || [];
  var html = '<div class="sec"><div class="sec-head"><h2>وارد من الكهنة</h2><span class="count">'+items.length+'</span></div>' +
    '<div class="card"><div class="muted" style="margin-bottom:8px">الصق الرسالة اللي وصلك من الكاهن على واتساب، راجعها، وبعدين اعتمدها. الاعتماد هو اللي بيغيّر أرقام القرية.</div>' +
    '<label class="f"><span>الرسالة</span><textarea id="inboxCode" rows="4" dir="ltr" placeholder="KARM-..."></textarea></label>' +
    '<button class="btn primary block" data-act="inbox-read">اقرأ الرسالة</button>' +
    '<div class="muted" id="inboxState" style="margin-top:8px">'+(S.inboxAt?('آخر تحديث '+arDate(S.inboxAt)):'')+'</div></div></div>';
  if(!items.length){
    html += '<div class="card"><div class="empty">مفيش ردود مستنية.</div></div>';
    return html;
  }
  html += items.map(function(it){
    var dd = it.nums || {}, st = dd.st || {};
    var n = byId(it.vid);
    var old = (n && n.stats) ? n.stats : {};
    var rows = [['أسر','families'],['أفراد','individuals'],['رجال','men'],['نساء','women'],['أطفال','children'],['شباب','youth'],['شمامسة','deacons']];
    var extra = '';
    if(dd.who) extra += '<div class="muted">الكاهن: <b>'+esc(dd.who)+'</b></div>';
    if(dd.att && (attHas(dd.att) || String(dd.att.period||'').trim())){
      extra += '<div class="muted">الحضور: الأحد <b>'+(attNum(dd.att.sun)===null?'—':fmt(attNum(dd.att.sun)))+'</b> — الأعياد <b>'+(attNum(dd.att.feast)===null?'—':fmt(attNum(dd.att.feast)))+'</b>'+(String(dd.att.period||'').trim()?(' — '+esc(attLabel(dd.att.period)||dd.att.period)):'')+'</div>';
    }
    var rlPrev = religList({ relig: dd.relig, monasteries: dd.monasteries });
    if(rlPrev.length) extra += '<div class="muted">رهبنات مساعدة: <b>'+esc(rlPrev.map(function(x){ return x.o + (x.n?(' — '+x.n):'') + (x.r?(' ('+x.r+')'):''); }).join('، '))+'</b></div>';
    if(dd.consecrated && dd.consecrated.length) extra += '<div class="muted">المكرسين: <b>'+esc(dd.consecrated.join('، '))+'</b></div>';
    if(dd.ch && n && dd.ch !== n.church) extra += '<div class="muted">الكنيسة: '+esc(n.church?churchPlaceLabel(n):'—')+' ← <b>'+esc(churchPlaceLabel(n,dd.ch))+'</b></div>';
    if(dd.pr && n && dd.pr !== n.priest) extra += '<div class="muted">الراعي: '+esc(n.priest||'—')+' ← <b>'+esc(dd.pr)+'</b></div>';
    if(dd.ap) extra += '<div class="muted">راعي مساعد: <b>'+esc(dd.ap)+'</b></div>';
    if(dd.hp) extra += '<div class="muted">مساعدة الراعي في رعايا أخرى: <b>'+esc(dd.hp)+'</b></div>';
    var cmN = (dd.cm||[]).filter(function(x){ return x && String(x).trim(); });
    if(cmN.length) extra += '<div class="muted">لجنة الكنيسة: <b>'+esc(cmN.join(' — '))+'</b></div>';
    if(dd.sv && dd.sv.social) extra += '<div class="muted">الخدمات الاجتماعية: '+esc(String(dd.sv.social).slice(0,120))+'</div>';
    if((dd.sl||[]).length) extra += '<div class="muted">خدمات بأعداد: <b>'+dd.sl.length+'</b> ('+esc((dd.sl||[]).map(function(x){return x.name;}).slice(0,4).join('، '))+')</div>';
    if((dd.sc||[]).length) extra += '<div class="muted">المواعيد: <b>'+dd.sc.length+'</b> موعد في '+((dd.sc||[]).map(function(x){return DAYS[Number(x.day)||0];}).filter(function(v,i,a){return a.indexOf(v)===i;}).join('، '))+'</div>';
    if((dd.nd||[]).length) extra += '<div class="muted">الاحتياجات: <b>'+dd.nd.length+'</b> ('+esc((dd.nd||[]).map(function(x){return x.text;}).slice(0,3).join('، '))+')</div>';
    if(dd.fn){
      var fi = 0, fe = 0, fd2 = 0;
      Object.keys(dd.fn.income||{}).forEach(function(k){ fi += Number(dd.fn.income[k])||0; });
      Object.keys(dd.fn.expenses||{}).forEach(function(k){ fe += Number(dd.fn.expenses[k])||0; });
      Object.keys(dd.fn.dues||{}).forEach(function(k){ fd2 += Number(dd.fn.dues[k])||0; });
      if(fi+fe+fd2+(Number(dd.fn.balance)||0)+(Number(dd.fn.budget)||0) > 0){
        extra += '<div class="muted">الحسابات: دخل '+fmt(fi)+' — مصروف '+fmt(fe)+' — مستحق '+fmt(fd2)+' — رصيد '+fmt(Number(dd.fn.balance)||0)+(dd.fn.year?(' — سنة '+esc(dd.fn.year)):'')+'</div>';
      }
    }
    if(dd.nt) extra += '<div class="muted">ملاحظة: '+esc(dd.nt)+'</div>';
    return '<div class="sec"><div class="sec-head"><h2>'+esc(it.nm||(n&&n.name)||'')+'</h2><span class="count">'+arDate(it.at)+'</span></div>' +
      '<div class="card">' + extra + '<div class="tscroll" style="margin-top:8px"><table><tr><th>البند</th><th>عندك</th><th>وصلك</th><th>الفرق</th></tr>' +
      rows.map(function(r){
        var a = Number(old[r[1]])||0, b = Number(st[r[1]])||0, diff = b - a;
        return '<tr><td class="name">'+r[0]+'</td><td>'+fmt(a)+'</td><td>'+fmt(b)+'</td><td class="'+(diff>0?'up':(diff<0?'down':'flat'))+'">'+(diff===0?'—':((diff>0?'+':'')+fmt(diff)))+'</td></tr>';
      }).join('') + '</table></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn primary sm" data-act="inbox-apply" data-row="'+esc(it.row)+'">اعتمد</button>' +
      '<button class="btn danger sm" data-act="inbox-reject" data-row="'+esc(it.row)+'">ارفض</button></div></div></div>';
  }).join('');
  return html;
}

function fillPrintHtml(place,d){
  function table(head,rows){
    return '<table><thead><tr>'+head.map(function(x){return '<th scope="col">'+esc(x)+'</th>';}).join('')+'</tr></thead><tbody>'+rows.map(function(row){return '<tr>'+row.map(function(x){return '<td>'+esc(x)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table>';
  }
  function section(name,head,rows){ return rows.length ? '<section><h2>'+esc(name)+'</h2>'+table(head,rows)+'</section>' : ''; }
  function count(stats,k){
    if(k==='individuals') return ['men','women','children','youth'].reduce(function(a,x){return a+(Number(stats[x])||0);},0);
    return Number(stats[k])||0;
  }
  function present(rows){return rows.filter(function(x){return String(x[1]||'').trim();});}
  var st=d.st||{}, f=d.fn||{};
  var info=present([['الكنيسة',d.ch],['الراعي',d.pr],['راعي مساعد',d.ap],['مساعدة الراعي في رعايا أخرى',d.hp],['الهاتف',d.ph],['البريد الإلكتروني',d.em],['العنوان',d.ad]]);
  var finance=FIN_INCOME.map(function(k){return ['دخل: '+k[1],Number((f.income||{})[k[0]])||0];}).concat(FIN_EXPENSE.map(function(k){return ['مصروف: '+k[1],Number((f.expenses||{})[k[0]])||0];}),FIN_DUES.map(function(k){return ['مستحق: '+k[1],Number((f.dues||{})[k[0]])||0];}),[['الرصيد',f.balance||0],['الميزانية',f.budget||0]]).filter(function(x){return x[1]!==0;});
  if(f.year) finance.unshift(['السنة المالية',f.year]);
  return '<article id="fillPrint" lang="ar" dir="rtl"><header><div>كرم الرب</div><h1>استمارة بيانات الرعية</h1><p><strong>'+esc(place.name||'')+'</strong>'+ (place.center?' · '+esc(place.center):'')+'</p><p>الكاهن: '+esc(d.who)+' · التاريخ: '+esc(arDate(Date.now()))+'</p></header>'+
    section('بيانات الكنيسة',['البند','البيانات'],info)+
    section('أعداد الرعية',['البند','السنة الحالية'],STAT_KEYS.map(function(k){return [k[1],fmt(count(st,k[0]))];}))+
    section('الخدمات والمسؤولون',['الخدمة','المسؤول','الخدام','المخدومون'],(d.sl||[]).map(function(x){return [x.name,x.leader||'',fmt(x.servants),fmt(x.served)];}))+
    section('تفاصيل الخدمات',['البند','البيانات'],present(SVC_SHOW.map(function(k){return [k[1],(d.sv||{})[k[0]]];})))+
    section('المواعيد',['اليوم','الخدمة','الوقت'],(d.sc||[]).map(function(x){return [DAYS[x.day]||'',x.name,x.time];}))+
    section('الخدام واللجان',['البند','الاسم'],[['عضو لجنة الكنيسة',d.cm],['مكرس',d.consecrated]].reduce(function(a,x){return a.concat((x[1]||[]).filter(Boolean).map(function(n){return [x[0],n];}));},[]))+
    section('الرهبنات المساعدة',['الرهبنة','الاسم','الخدمة'],religList({ relig: d.relig, monasteries: d.monasteries }).map(function(x){return [x.o,x.n,x.r];}))+
    ((attHas(d.att) || (d.att && String(d.att.period||'').trim())) ? section('الحضور',['البند','البيانات'],[['متوسط حضور قداس الأحد',(attNum(d.att.sun)===null?'—':fmt(attNum(d.att.sun)))],['متوسط حضور الأعياد',(attNum(d.att.feast)===null?'—':fmt(attNum(d.att.feast)))],['الشهر / السنة',attLabel(d.att.period)||d.att.period||'—']]) : '')+
    section('الحسابات بالجنيه المصري',['البند','القيمة'],finance)+
    section('الاحتياجات والمشاريع',['الاحتياج','النوع'],(d.nd||[]).map(function(x){var t=NEED_TYPES.find(function(k){return k[0]===x.type;});return [x.text,t?t[1]:''];}))+
    (d.nt?'<section><h2>ملاحظات</h2><p>'+esc(d.nt)+'</p></section>':'')+'</article>';
}

function annualYearEditor(year,values,opened,fields){
  return '<details class="annual-year" data-annual-year="'+esc(year)+'"'+(opened?' open':'')+'><summary>سنة '+esc(year)+'</summary><div class="grid2">'+fields.map(function(k){
    return '<label class="f"><span>'+k[1]+'</span><input type="number" min="0" max="999999999" step="1" inputmode="numeric" name="an_'+year+'_'+k[0]+'" value="'+(annualValidNum(values[k[0]])?values[k[0]]:'')+'"></label>';
  }).join('')+'</div></details>';
}
function annualEditor(n,census){
  var y=annualYear(), rows=annualFixed(n.annual), fields=census?ANNUAL_CENSUS:ANNUAL_FIELDS;
  return '<div class="fsec">'+(census?'التعداد: بيانات سنوية إضافية':'الأسرار')+'</div><div class="hint">سيب الخانة فاضية لو العدد مش معروف. اكتب ٠ لو العدد صفر فعلًا.'+(census?'':' إجمالي الزيجات بيتحسب لو سجلت النوعين وسبت خانة الإجمالي فاضية.')+'</div>'+annualYearEditor(y,rows[y]||{},true,fields);
}
function readAnnualForm(form,fd,place){
  var out=annualFixed(place&&place.annual);
  var groups=[['mar','marCC','marCO']];
  var years=Array.from(new Set(Array.from(form.querySelectorAll('[data-annual-year]'),function(el){return el.dataset.annualYear;})));
  years.forEach(function(y){
    var row={};
    if(!annualValidYear(y)) return;
    ANNUAL_ALL.forEach(function(k){
      var value=fd.get('an_'+y+'_'+k[0]);
      if(value!==null&&value!==''&&annualValidNum(Number(value))) row[k[0]]=Number(value);
    });
    groups.forEach(function(g){
      if(!annualValidNum(row[g[0]])) return;
      var kids=g.slice(1).filter(function(k){return annualValidNum(row[k]);});
      var subtotal=kids.reduce(function(a,k){return a+row[k];},0);
      if(subtotal>row[g[0]]||(kids.length===g.length-1&&subtotal!==row[g[0]])) throw new Error('إجمالي '+'الزيجات'+' لسنة '+y+' مش مطابق للتفاصيل. راجع الأعداد قبل الحفظ.');
    });
    if(Object.keys(row).length) out[y]=row; else delete out[y];
  });
  return out;
}
