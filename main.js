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
  if(p[0] === 'setup' && p[1]) return { name:'setup', d:p[1] };
  if(p[0] === 'fam' && p[1]) return { name:'fam', d:p[1] };
  if(p[0] === 'fam-inbox') return { name:'famInbox' };
  if(p[0] === 'fam-links') return { name:'famLinks' };
  if(p[0] === 'sacr') return { name:'sacr' };
  if(p[0] === 'people' && p[1]) return { name:'people', id:p[1] };
  return { name:'home' };
}
var TITLES = { home:APP_NAME, search:'بحث وفلاتر', stats:'إحصائيات', compare:'مقارنة المناطق', map:'الموقع الجغرافي', report:'تقرير رسمي',
  backup:'النسخ والرجوع', guide:'الدليل', admin:'بيانات المسؤول', log:'سجل التعديلات', alerts:'تنبيهات', needs:'احتياجات', more:'المزيد', activate:'تفعيل التطبيق', archive:'أرشيف السنين', fill:'تعبئة الرعية', links:'لينكات القرى', inbox:'وارد من الكهنة', fam:'استمارة أسرة', famInbox:'استيراد أسرة', famLinks:'لينكات تسجيل الأسر', people:'الرعية', sacr:'الأسرار' };

var VERSE = 'أنا الكرمة وأنتم الأغصان';
var VERSE_REF = 'يو ١٥:٥';
/* الآية كمسارات SVG من خط Amiri Bold: الحروف مجسّمات، مش نص بخط —
   فمش بتعتمد على أي ملف خط على الجهاز ولا على دعم woff2 في الويبفيو. */
var VERSE_SVG = '<svg class="verse-svg" xmlns="http://www.w3.org/2000/svg" viewBox="64.0 -1014.4 7715.1 1657.8" role="img" aria-label="أنا الكرمة وأنتم الأغصان" focusable="false" preserveAspectRatio="xMidYMid meet"><title>أنا الكرمة وأنتم الأغصان</title><path fill="currentColor" d="M456 -458Q531 -306 509 -120Q506 -97 498.5 -75Q491 -53 477 -33Q413 64 273 79Q176 89 119 35Q63 -19 64 -107Q66 -199 122 -281Q134 -298 142 -290Q152 -280 142 -264Q88 -169 124 -109Q159 -51 266 -52Q399 -54 474 -133Q470 -220 390 -354Q378 -374 384 -385L421 -469Q435 -501 456 -458ZM247 -614Q253 -622 264 -619Q284 -612 302.5 -601Q321 -590 337 -576Q345 -568 340 -558L292 -482Q285 -472 274 -480Q264 -488 202 -525Q191 -532 198 -542Z M651 -725Q671 -760 676 -718Q697 -532 700 -378Q703 -222 706 -189Q710 -111 801 -105Q832 -103 836 -75Q837 -70 836.5 -60.5Q836 -51 834 -38Q830 -14 823 1Q817 15 801 15Q660 15 651 -121Q649 -152 647 -205Q645 -258 643 -332Q641 -400 632.5 -472Q624 -544 609 -621Q604 -647 614 -662Z M1033 6Q1023 33 1018 57Q1012 85 992 82Q968 78 982 29Q987 10 990 1Q993 -8 993 -9Q967 -17 944.5 -33Q922 -49 903 -72Q848 15 802 15Q779 15 770 -12Q752 -70 784 -100Q789 -105 801 -105Q859 -105 911 -166Q919 -176 928 -174Q938 -172 950 -159Q987 -116 1056 -109Q1085 -151 1119.5 -190Q1154 -229 1194 -263Q1274 -333 1334 -346Q1380 -355 1423 -325Q1466 -295 1477 -249Q1462 -177 1430 -125Q1451 -118 1475 -113Q1499 -108 1524 -105Q1545 -104 1550 -59Q1554 -13 1544 2Q1536 14 1525 15Q1446 24 1326 -36Q1203 37 1033 6ZM1397 -192Q1320 -245 1228 -191Q1137 -137 1107 -103Q1172 -106 1259 -130Q1345 -154 1397 -192Z M1946 -248 1926 -167Q1923 -155 1901 -145Q1891 -141 1854 -126Q1817 -111 1755 -86L1523 15Q1488 15 1478 -34Q1468 -83 1517 -104Q1537 -112 1551.5 -118.5Q1566 -125 1576 -129Q1523 -173 1538 -238Q1569 -372 1682 -425Q1710 -438 1749 -420Q1787 -402 1828 -360Q1849 -338 1843 -325Q1838 -313 1793 -325Q1747 -338 1684 -323Q1618 -308 1598 -264Q1592 -253 1626 -222Q1711 -149 1870 -250Q1881 -257 1890.5 -263Q1900 -269 1907 -273Q1961 -307 1946 -248ZM1647 -600Q1653 -608 1664 -605Q1684 -598 1702.5 -587Q1721 -576 1737 -562Q1745 -554 1740 -544L1692 -468Q1685 -458 1674 -466Q1664 -474 1602 -511Q1591 -518 1598 -528Z M2277 -65Q2414 -53 2468 -62Q2432 -223 2194 -506L2180 -481Q2164 -453 2133 -486L2064 -560Q2045 -581 2049 -611L2062 -698Q2072 -764 2149 -681Q2265 -556 2369 -399Q2441 -290 2479 -201Q2517 -112 2522 -43Q2525 25 2481 37Q2433 49 2380.5 51Q2328 53 2272 44Q2251 39 2246 27Q2230 -22 2249 -50Q2261 -66 2277 -65ZM2185 -795Q2132 -785 2109 -777Q2086 -769 2026 -743Q2008 -735 1998 -750Q1984 -773 2028 -803Q1999 -821 1994 -844Q1986 -888 2030 -948Q2074 -1009 2125 -1004Q2162 -1001 2159 -965Q2158 -947 2153.5 -934.5Q2149 -922 2144 -914Q2132 -897 2129 -895Q2115 -885 2104 -900Q2093 -916 2078 -917Q2062 -918 2054 -909Q2047 -900 2054 -893Q2085 -864 2147 -862Q2158 -862 2177 -866Q2188 -868 2195 -869.5Q2202 -871 2207 -871Q2217 -871 2224 -861Q2229 -852 2226 -843Q2205 -800 2185 -795Z M2407 -43Q2373 -11 2335 -9Q2298 -8 2298 -34Q2298 -45 2340 -70Q2545 -188 2508 -630Q2506 -652 2508 -666.5Q2510 -681 2514 -688L2542 -732Q2547 -742 2555 -740Q2566 -738 2570 -726Q2580 -696 2588.5 -677Q2597 -658 2603 -650Q2619 -631 2598 -607L2575 -583Q2577 -527 2570 -462.5Q2563 -398 2549 -326Q2514 -147 2407 -43Z M2741 -692Q2761 -735 2767 -672L2791 -428Q2821 -100 2777 -15Q2767 3 2758 0Q2748 -3 2749 -48Q2750 -86 2741 -173.5Q2732 -261 2714 -396L2693 -562Q2690 -583 2699 -603Z M3325 25Q3303 15 3312 -12Q3333 -71 3340 -79Q3344 -84 3347 -86.5Q3350 -89 3351 -90Q3366 -103 3410 -89Q3501 -59 3571 -7Q3596 12 3585 45Q3578 67 3573.5 80Q3569 93 3568 96Q3556 124 3533 123Q3484 117 3438 118.5Q3392 120 3349 131Q3294 145 3279 161Q3280 168 3285.5 207Q3291 246 3303 317Q3315 387 3321.5 428.5Q3328 470 3329 483Q3331 517 3327 552.5Q3323 588 3314 625Q3308 646 3292 643Q3277 640 3280 594Q3283 549 3235 309Q3220 228 3239 160Q3258 93 3280 66Q3301 41 3325 25Z M3589 -203Q3630 -203 3682 -133Q3701 -108 3714 -105Q3761 -96 3761 -60Q3761 -33 3748 -10Q3734 15 3712 15Q3654 15 3610 -57Q3583 -101 3514 -92Q3445 -83 3394 -44Q3368 -24 3353 -41Q3330 -65 3342 -81Q3355 -99 3392 -123Q3519 -204 3589 -203ZM3580 -475Q3586 -483 3597 -480Q3617 -473 3636 -462Q3655 -451 3671 -437Q3679 -429 3674 -419L3626 -343Q3618 -332 3608 -341Q3604 -345 3590.5 -353.5Q3577 -362 3555 -375L3522 -321Q3515 -311 3504 -319Q3499 -323 3480.5 -334Q3462 -345 3431 -364Q3420 -370 3428 -381L3476 -453Q3482 -461 3493 -458Q3523 -448 3549 -429Z M3762 -213 3791 -275Q3806 -308 3817 -288Q3866 -205 3840 -94Q3815 15 3711 15Q3691 15 3682 -19Q3678 -36 3676 -49.5Q3674 -63 3674 -73Q3674 -93 3695 -102Q3703 -105 3711 -105Q3767 -104 3795 -128Q3789 -155 3772 -173Q3753 -194 3762 -213ZM3774 -502Q3780 -510 3791 -507Q3811 -500 3829.5 -489Q3848 -478 3864 -464Q3872 -456 3867 -446L3819 -370Q3812 -360 3801 -368Q3791 -376 3729 -413Q3718 -420 3725 -430Z M4012 -692Q4032 -735 4038 -672L4062 -428Q4092 -100 4048 -15Q4038 3 4029 0Q4019 -3 4020 -48Q4021 -86 4012 -173.5Q4003 -261 3985 -396L3964 -562Q3961 -583 3970 -603ZM4094 -805Q4041 -795 4018 -787Q3995 -779 3935 -753Q3917 -745 3907 -760Q3893 -783 3937 -813Q3908 -831 3903 -854Q3895 -898 3939 -958Q3983 -1019 4034 -1014Q4071 -1011 4068 -975Q4067 -957 4062.5 -944.5Q4058 -932 4053 -924Q4041 -907 4038 -905Q4024 -895 4013 -910Q4002 -926 3987 -927Q3971 -928 3963 -919Q3956 -910 3963 -903Q3994 -874 4056 -872Q4067 -872 4086 -876Q4097 -878 4104 -879.5Q4111 -881 4116 -881Q4126 -881 4133 -871Q4138 -862 4135 -853Q4114 -810 4094 -805Z M4300 -204Q4339 -311 4386 -310Q4421 -309 4449 -264Q4475 -221 4480 -165Q4485 -110 4462 -18Q4440 73 4375 151Q4310 229 4266 233Q4230 238 4160 223Q4126 216 4099.5 208.5Q4073 201 4056 194Q4045 189 4048 177Q4051 164 4067 167Q4127 176 4210 157Q4251 148 4330 79Q4370 44 4394.5 16.5Q4419 -11 4426 -33Q4425 -38 4422.5 -45.5Q4420 -53 4417 -62Q4375 -8 4316 -35Q4249 -65 4300 -204ZM4395 -157Q4366 -204 4333 -161Q4358 -133 4395 -157Z M5086 -464Q5109 -494 5114 -437L5143 -197Q5154 -104 5206 -105Q5230 -105 5239 -83Q5248 -59 5237 -22Q5226 15 5206 15Q5144 15 5118 -17Q5093 -48 5082 -126Q5044 -69 5029 -62Q5015 -55 4978 -58Q4930 -61 4896 -83Q4874 -97 4877 -126Q4880 -155 4899 -190Q4909 -208 4917 -221Q4925 -234 4931 -241Q4979 -292 5052 -333Q5044 -412 5056 -427ZM5061 -261Q4985 -237 4957 -197Q4953 -191 4960 -187Q5010 -166 5072 -183Q5070 -199 5067 -218.5Q5064 -238 5061 -261ZM4996 -622Q5002 -630 5013 -627Q5033 -620 5052 -609Q5071 -598 5087 -584Q5095 -576 5090 -566L5042 -490Q5034 -479 5024 -488Q5020 -492 5006.5 -500.5Q4993 -509 4971 -522L4938 -468Q4931 -458 4920 -466Q4915 -470 4896.5 -481Q4878 -492 4847 -511Q4836 -517 4844 -528L4892 -600Q4898 -608 4909 -605Q4939 -595 4965 -576Z M5439 -333Q5513 -331 5541 -149Q5544 -132 5535 -121L5486 -57Q5473 -41 5451 -45Q5370 -65 5318 -117Q5276 14 5206 15Q5186 15 5177 -14Q5168 -43 5168 -67Q5168 -91 5189 -101Q5193 -103 5197.5 -104Q5202 -105 5206 -105Q5260 -108 5296 -161Q5301 -169 5316.5 -194.5Q5332 -220 5356 -263Q5395 -333 5439 -333ZM5367 -220Q5402 -186 5457 -174Q5458 -217 5428 -231Q5398 -245 5367 -220Z M5837 -146Q5843 -146 5874 -130Q5905 -114 5887 3Q5878 56 5857 107Q5836 156 5805.5 194Q5775 232 5737 258Q5693 289 5666 286Q5604 276 5514 214Q5500 203 5503 193Q5506 181 5523 184Q5554 189 5580 190.5Q5606 192 5628 188Q5672 180 5737 136Q5804 91 5827 38Q5829 23 5810 -2Q5791 -27 5795 -42L5817 -133Q5820 -146 5837 -146Z M6378 -779 6355 -715Q6349 -699 6331 -695Q6127 -645 5998.5 -605.5Q5870 -566 5817 -537Q5859 -504 5925 -438.5Q5991 -373 6081 -274Q6136 -214 6165 -182.5Q6194 -151 6197 -148Q6229 -116 6260 -105Q6304 -89 6286 -14Q6279 13 6257 15Q6202 15 6112 -99Q6081 -138 6055 -167Q6029 -196 6008 -215Q6031 15 5875 15Q5854 15 5843 -21Q5816 -111 5847 -129Q5858 -136 5872 -131Q5925 -114 5965 -138Q5959 -195 5897 -282Q5866 -326 5825.5 -368.5Q5785 -411 5737 -453Q5732 -509 5737 -530Q5747 -566 5772 -601Q5789 -627 5817.5 -646Q5846 -665 5884 -680Q6006 -726 6122 -758.5Q6238 -791 6347 -809Q6391 -817 6378 -779Z M6255 15Q6235 13 6229 -11L6216 -55Q6207 -94 6241 -103Q6245 -104 6259.5 -104.5Q6274 -105 6299 -103Q6350 -100 6400 -103Q6448 -106 6458 -104Q6483 -98 6483 -69Q6483 -65 6482.5 -62Q6482 -59 6481 -55L6468 -11Q6460 13 6442 15Q6348 21 6255 15Z M6526 -573Q6566 -278 6556 -168Q6540 -2 6441 15Q6416 19 6413 -16Q6412 -27 6411.5 -40.5Q6411 -54 6412 -70Q6414 -102 6441 -105Q6497 -111 6512 -139Q6511 -151 6497.5 -260.5Q6484 -370 6456 -577Q6453 -596 6450.5 -608.5Q6448 -621 6446 -628Q6436 -652 6447 -674L6472 -724Q6486 -753 6501 -711Q6509 -691 6519.5 -674Q6530 -657 6546 -644Q6567 -627 6550 -605Z M6715 -692Q6735 -735 6741 -672L6765 -428Q6795 -100 6751 -15Q6741 3 6732 0Q6722 -3 6723 -48Q6724 -86 6715 -173.5Q6706 -261 6688 -396L6667 -562Q6664 -583 6673 -603Z M7204 -725Q7224 -760 7229 -718Q7250 -532 7253 -378Q7256 -222 7259 -189Q7263 -111 7354 -105Q7385 -103 7389 -75Q7390 -70 7389.5 -60.5Q7389 -51 7387 -38Q7383 -14 7376 1Q7370 15 7354 15Q7213 15 7204 -121Q7202 -152 7200 -205Q7198 -258 7196 -332Q7194 -400 7185.5 -472Q7177 -544 7162 -621Q7157 -647 7167 -662Z M7405 -213 7434 -275Q7449 -308 7460 -288Q7509 -205 7483 -94Q7458 15 7354 15Q7334 15 7325 -19Q7321 -36 7319 -49.5Q7317 -63 7317 -73Q7317 -93 7338 -102Q7346 -105 7354 -105Q7410 -104 7438 -128Q7432 -155 7415 -173Q7396 -194 7405 -213ZM7417 -502Q7423 -510 7434 -507Q7454 -500 7472.5 -489Q7491 -478 7507 -464Q7515 -456 7510 -446L7462 -370Q7455 -360 7444 -368Q7434 -376 7372 -413Q7361 -420 7368 -430Z M7655 -692Q7675 -735 7681 -672L7705 -428Q7735 -100 7691 -15Q7681 3 7672 0Q7662 -3 7663 -48Q7664 -86 7655 -173.5Q7646 -261 7628 -396L7607 -562Q7604 -583 7613 -603ZM7737 -805Q7684 -795 7661 -787Q7638 -779 7578 -753Q7560 -745 7550 -760Q7536 -783 7580 -813Q7551 -831 7546 -854Q7538 -898 7582 -958Q7626 -1019 7677 -1014Q7714 -1011 7711 -975Q7710 -957 7705.5 -944.5Q7701 -932 7696 -924Q7684 -907 7681 -905Q7667 -895 7656 -910Q7645 -926 7630 -927Q7614 -928 7606 -919Q7599 -910 7606 -903Q7637 -874 7699 -872Q7710 -872 7729 -876Q7740 -878 7747 -879.5Q7754 -881 7759 -881Q7769 -881 7776 -871Q7781 -862 7778 -853Q7757 -810 7737 -805Z"/></svg>';
function tbVerse(){
  return '<span class="tb-verse">'+VERSE_SVG+'<span class="ref">'+VERSE_REF+'</span></span>';
}
// شريط باسم التطبيق: الاسم والآية جنب بعض على سطر واحد
function tbBrand(){
  return '<div class="ttl"><span class="app-name">'+APP_NAME+'</span>'+tbVerse()+'</div>';
}
// شريط بعنوان شاشة: العنوان فوق والآية تحته بنفس التنسيق
function tbTitle(title){
  return '<div class="ttl stack"><span class="scr-name">'+title+'</span>'+tbVerse()+'</div>';
}
function tbHead(title){
  return (!title || title === APP_NAME) ? tbBrand() : tbTitle(title);
}

function topbar(r){
  var title = TITLES[r.name] || APP_NAME;
  var html = '';
  if(r.name !== 'home') html += '<button class="tb-btn" data-act="back">'+ico('back',20)+'</button>';
  html += tbHead(title);
  html += '<button class="tb-btn" data-act="lang" title="اللغة">'+(LANG === 'ar' ? 'ع' : LANG.toUpperCase())+'</button>';
  if(r.name === 'node') html += '<button class="tb-btn" data-act="edit" data-id="'+r.id+'">'+ico('pencil',18)+'</button>';
  else html += '<button class="tb-btn" data-act="theme">'+(document.documentElement.getAttribute('data-theme')==='dark'?'☀':'☾')+'</button>';
  return html;
}

function render(){
  var r = route();
  var app = document.getElementById('app');
  if(r.name === 'fam'){
    // لو اللينك بتاع استمارة كنيسة اتفتح في مسار الأسرة، ودّيه للاستمارة الصح
    var famChk = null;
    try{ famChk = JSON.parse(dec64(String(r.d||''))); }catch(e){ famChk = null; }
    if(famChk && famChk.tp && famChk.tp !== 'fam'){ location.replace('#/fill/' + r.d); return; }
    app.innerHTML = vFam(r.d);
    var tbF = document.getElementById('topbar');
    if(tbF) tbF.innerHTML = tbTitle('استمارة أسرة');
    document.title = 'استمارة أسرة';
    var ufF = document.getElementById('undoFab'); if(ufF) ufF.hidden = true;
    var tbF2 = document.getElementById('tabbar'); if(tbF2) tbF2.style.display = 'none';
    return;
  }
  if(r.name === 'fill'){
    // لو اللينك بتاع استمارة أسرة اتفتح في مسار الكنيسة، ودّيه للاستمارة الصح
    var filChk = null;
    try{ filChk = JSON.parse(dec64(String(r.d||''))); }catch(e){ filChk = null; }
    if(filChk && filChk.tp === 'fam'){ location.replace('#/fam/' + r.d); return; }
    app.innerHTML = vFill(r.d);
    var tb0 = document.getElementById('topbar');
    if(tb0) tb0.innerHTML = tbTitle('تعبئة رعية');
    document.title = 'تعبئة رعية';
    var nf = document.getElementById('undoFab'); if(nf) nf.hidden = true;
    var nb = document.getElementById('tabbar'); if(nb) nb.style.display = 'none';
    return;
  }
  if(r.name === 'setup'){
    /* لو نفس اللينك بيتنفذ خلاص والشاشة موجودة، منعملش render تاني (كان بيصفّر خطوات الشاشة) */
    var smEl = document.getElementById('setupMsg');
    if(smEl && smEl.getAttribute('data-run') === r.d) return;
    app.innerHTML = vSetup();
    var tbS = document.getElementById('topbar'); if(tbS) tbS.innerHTML = tbBrand();
    document.title = APP_NAME + ' — ربط استمارات الرعية';
    var nbS = document.getElementById('tabbar'); if(nbS) nbS.style.display = 'none';
    var ufS = document.getElementById('undoFab'); if(ufS) ufS.hidden = true;
    window.scrollTo(0,0);
    setTimeout(function(){ try{ setupRun(r.d); }catch(e){} }, 0);
    return;
  }
  var tbReset = document.getElementById('tabbar'); if(tbReset) tbReset.style.display = '';
  if(typeof licLocked === 'function' && licLocked() && typeof vLock === 'function'){
    try{
      var lockHtml = vLock();
      if(lockHtml && lockHtml.length > 50){
        app.innerHTML = lockHtml;
        document.getElementById('topbar').innerHTML = tbBrand();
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
  else if(r.name === 'sacr') app.innerHTML = vSacr();
  else if(r.name === 'famLinks') app.innerHTML = vFamLinks();
  else if(r.name === 'people') app.innerHTML = vPeople(r.id);
  else app.innerHTML = vHome();
  document.getElementById('topbar').innerHTML = topbar(r);
  if(typeof famFilterFix === 'function') setTimeout(famFilterFix, 0);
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

/* ---------- تعديل «عدد المخدومين» بيدك أو رجوعه للتلقائي ---------- */
/* ---------- تسجيل حضور خدمة (رقم واحد لكل خدمة في كل اجتماع) ---------- */
function attToday(){ var d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function attAddSheet(nodeId){
  var n = byId(nodeId); if(!n) return;
  var opts = [{ id:'mass', name:'قداس الأحد' }].concat((n.svcList||[]).filter(function(x){ return x && x.name; })
    .map(function(x){ return { id:String(x.id||x.name), name:x.name }; }));
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>سجّل حضور</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    '<div class="muted" style="margin-bottom:8px">'+esc(n.name)+' — رقم واحد لكل خدمة في كل اجتماع.</div>' +
    '<label class="f"><span>الخدمة</span><select id="attSvc">'+opts.map(function(o){ return '<option value="'+esc(o.id)+'">'+esc(o.name)+'</option>'; }).join('')+'</select></label>' +
    '<label class="f"><span>التاريخ</span><input id="attDate" type="date" value="'+attToday()+'"></label>' +
    '<label class="f"><span>عدد الحاضرين</span><input id="attCount" type="number" inputmode="numeric" min="0" dir="ltr" placeholder="0"></label>' +
    '<button class="btn primary block" style="margin-top:10px" type="button" data-act="att-save" data-node="'+esc(String(n.id))+'">حفظ</button>' +
    '</div>');
}
function attSave(nodeId){
  var n = byId(nodeId); if(!n) return;
  var sel = document.getElementById('attSvc'), dEl = document.getElementById('attDate'), cEl = document.getElementById('attCount');
  var svcId = sel ? String(sel.value||'') : '';
  var svcName = (sel && sel.options[sel.selectedIndex]) ? String(sel.options[sel.selectedIndex].text||'') : '';
  var date = String((dEl && dEl.value) || '').slice(0,10);
  var raw = String((cEl && cEl.value) || '').replace(/[^0-9]/g,'');
  if(!svcId || !date){ alert('اختار الخدمة والتاريخ.'); return; }
  if(raw === ''){ alert('اكتب عدد الحاضرين.'); return; }
  n.attLog = attLogFixed((n.attLog||[]).concat([{ id:uid(), svcId:svcId, svcName:svcName, date:date, count:Number(raw)||0, at:Date.now() }]));
  logAdd(n.id, 'حضور', 'سجّل حضور «'+svcName+'» يوم '+date+': '+Number(raw));
  saveData(); closeSheet(); render();
}
function attDel(nodeId, id){
  var n = byId(nodeId); if(!n) return;
  var e = attLogOf(n).filter(function(x){ return String(x.id) === String(id); })[0];
  if(!e) return;
  uiConfirm('تحذف تسجيل حضور «'+(e.svcName||'')+'» يوم '+e.date+'؟').then(function(ok){
    if(!ok) return;
    n.attLog = attLogOf(n).filter(function(x){ return String(x.id) !== String(id); });
    logAdd(n.id, 'حضور', 'حذف تسجيل حضور «'+(e.svcName||'')+'» يوم '+e.date);
    saveData(); render();
  });
}
/* ---------- الأسرار: زواج / معمودية / وفاة مع بحث في الاستمارات ---------- */
function sacrVal(id){ var e = document.getElementById(id); return e ? String(e.value||'').trim() : ''; }
function sacrFamNode(fid){
  var f = fid ? famRegItem(fid) : null;
  return f ? String(f.nodeId||'') : '';
}
function sacrParishField(){
  var cur = String((S.sacrF && S.sacrF.parish) || '');
  return '<label class="f"><span>الرعية</span><select id="sacrParishSheet">' +
    '<option value="">بدون رعية</option>' +
    sacrParishes().map(function(n){ return '<option value="'+esc(n.id)+'"'+(cur===n.id?' selected':'')+'>'+esc(n.name)+'</option>'; }).join('') +
  '</select></label>';
}
function sacrLookup(key, label, val, fid){
  return '<label class="f"><span>'+label+'</span>' +
    '<input id="sk_'+key+'" type="text" autocomplete="off" spellcheck="false" data-sacr-lookup="'+key+'" value="'+esc(val||'')+'" placeholder="اكتب الاسم…">' +
    '<input type="hidden" id="sf_'+key+'" value="'+esc(fid||'')+'"></label>' +
    '<div class="sacrres" id="sr_'+key+'"></div>';
}
function sacrFillLookup(key, name, fid, note){
  var t = document.getElementById('sk_'+key), f = document.getElementById('sf_'+key), r = document.getElementById('sr_'+key);
  if(t) t.value = name || '';
  if(f) f.value = fid || '';
  if(r) r.innerHTML = fid ? '<span class="sacrlink">مرتبط: '+esc(note||'')+'</span>' : '';
}
function sacrSearchRender(key){
  var t = document.getElementById('sk_'+key), r = document.getElementById('sr_'+key);
  if(!t || !r) return;
  var q = String(t.value||'').trim();
  if(q.length < 2){ r.innerHTML = ''; return; }
  var hits = famPeopleSearch(q, 8);
  if(!hits.length){
    r.innerHTML = '<div class="muted" style="font-size:12px;margin-top:4px">مفيش حد بالاسم ده في الاستمارات — تقدر تكتبه بإيدك.</div>';
    return;
  }
  r.innerHTML = hits.map(function(h){
    var kindAr = h.kind === 'head' ? 'رب أسرة' : (h.kind === 'mother' ? 'أم' : 'طفل');
    var ctx = [kindAr, h.head ? ('أسرة '+h.head) : '', h.village, h.phone].filter(Boolean).join(' · ');
    return '<button type="button" data-act="sacr-pick" data-key="'+key+'" data-kind="'+esc(h.kind)+'" data-fid="'+esc(h.fid)+'" data-name="'+esc(h.name)+'" data-note="'+esc(ctx)+'"><b>'+esc(h.name)+'</b><span>'+esc(ctx)+'</span></button>';
  }).join('');
}
function sacrAddMarr(){
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>زواج جديد</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    '<div class="muted" style="font-size:12.5px;margin-bottom:6px">اكتب الاسم وهو بيدوّر في استمارات الأسر. لو مش موجود اكتبه بإيدك.</div>' +
    sacrLookup('h','اسم العريس','','') +
    sacrLookup('w','اسم العروسة','','') +
    '<label class="f"><span>تاريخ الزواج</span><input id="smDate" type="date" value="'+attToday()+'"></label>' +
    '<label class="f"><span>الكنيسة</span><input id="smChurch" type="text" placeholder="اختياري"></label>' +
    '<label class="f"><span>الكاهن</span><input id="smPriest" type="text" value="'+esc((S.admin&&S.admin.signName)||'')+'"></label>' +
    '<label class="f"><span>الشهود</span><input id="smWit" type="text" placeholder="اختياري"></label>' +
    '<label class="f"><span>ملاحظات</span><input id="smNotes" type="text" placeholder="اختياري"></label>' +
    sacrParishField() +
    '<button class="btn primary block" style="margin-top:10px" type="button" data-act="sacr-save-marr">حفظ الزواج</button>' +
    '</div>');
}
function sacrAddBapt(){
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>معمودية جديدة</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    '<div class="muted" style="font-size:12.5px;margin-bottom:6px">اكتب اسم الطفل واسم الأب — التطبيق يدوّر عليهم في الاستمارات.</div>' +
    sacrLookup('c','اسم الطفل','','') +
    sacrLookup('f','اسم الأب','','') +
    '<div id="sbPrev"></div>' +
    '<label class="f"><span>اسم الأم</span><input id="sbMother" type="text" placeholder="اختياري"></label>' +
    '<label class="f"><span>تاريخ المعمودية</span><input id="sbDate" type="date" value="'+attToday()+'"></label>' +
    '<label class="f"><span>تاريخ الميلاد</span><input id="sbBirth" type="date"></label>' +
    '<label class="f"><span>الكنيسة</span><input id="sbChurch" type="text" placeholder="اختياري"></label>' +
    '<label class="f"><span>الكاهن</span><input id="sbPriest" type="text" value="'+esc((S.admin&&S.admin.signName)||'')+'"></label>' +
    '<label class="f"><span>ملاحظات</span><input id="sbNotes" type="text" placeholder="اختياري"></label>' +
    sacrParishField() +
    '<button class="btn primary block" style="margin-top:10px" type="button" data-act="sacr-save-bapt">حفظ المعمودية</button>' +
    '</div>');
}
function sacrBaptPreview(){
  var box = document.getElementById('sbPrev');
  if(!box) return;
  var fid = sacrVal('sf_f'), cname = sacrVal('sk_c');
  var f = fid ? famRegItem(fid) : null;
  if(!f){ box.innerHTML = ''; return; }
  var n = byId(f.nodeId);
  var head = '<b>الأسرة:</b> ' + esc(f.head||'—') + (n ? ' · ' + esc(n.name) : '');
  if(!cname){
    box.innerHTML = '<div class="sacrprev">' + head + '<br>اكتب اسم الطفل عشان تشوف إيه اللي هيتضاف.</div>';
    return;
  }
  var dup = famKidsList(f.children).some(function(k){ return svcNorm(k.n) === svcNorm(cname); });
  if(dup){
    box.innerHTML = '<div class="sacrprev">' + head + '<br>الطفل «' + esc(cname) + '» موجود بالفعل في الأسرة دي — مش هيتضاف تاني.</div>';
    return;
  }
  box.innerHTML = '<div class="sacrprev">' + head +
    '<br>هيتضاف طفل باسم <b>' + esc(cname) + '</b> في أسرة <b>' + esc(f.head||'—') + '</b>' + (n ? ' — ' + esc(n.name) : '') + '.' +
    '<br><label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="sbAddKid" checked> ضيفه لأطفال الأسرة</label>' +
    '<div class="muted" style="font-size:12px;margin-top:4px">بيتضاف بالاسم بس — الصف والتليفون فاضيين، وتكملهم من ملف الأسرة وقت ما تحب.</div></div>';
}
function sacrAddDeath(){
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>وفاة</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    '<div class="muted" style="font-size:12.5px;margin-bottom:6px">اكتب اسم المتوفي — التطبيق بيدوّر عليه في الاستمارات، وقبل الحفظ بتشوف إيه اللي هيتغير في الأسرة.</div>' +
    sacrLookup('d','اسم المتوفي','','') +
    '<input type="hidden" id="sdRole" value="">' +
    '<div id="sdPrev"></div>' +
    '<label class="f"><span>تاريخ الوفاة</span><input id="sdDate" type="date" value="'+attToday()+'"></label>' +
    '<label class="f"><span>ملاحظات</span><input id="sdNotes" type="text" placeholder="اختياري"></label>' +
    sacrParishField() +
    '<button class="btn primary block" style="margin-top:10px" type="button" data-act="sacr-save-death">تأكيد تسجيل الوفاة</button>' +
    '<div class="muted" style="font-size:12px;margin-top:6px">الأسرة مش هتتحذف. المتوفي بيخرج من الأعداد الحية وبيفضل ظاهر في ملف الأسرة وفي «وفيات الرعية».</div>' +
    '</div>');
}
function sacrDeathPreview(name, fid, role){
  var box = document.getElementById('sdPrev');
  if(!box) return;
  var f = fid ? famRegItem(fid) : null;
  if(!f){
    box.innerHTML = '<div class="banner warn" style="margin-top:8px">مفيش أسرة مرتبطة بالاسم ده — السجل هيتحفظ في «وفيات الرعية» بس، وأعداد الأسر مش هتتغير.</div>';
    return;
  }
  var n = byId(f.nodeId);
  var dead = famDeadCount(f);
  var members = Number(f.members) || 0;
  var kids = famKidsList(f.children).length;
  var lines = [];
  lines.push('<b>الأسرة:</b> ' + esc(f.head||'—') + (n ? ' · ' + esc(n.name) : ''));
  if(role === 'head') lines.push('رب الأسرة هيتسجل <b>متوفي</b>.');
  else if(role === 'mother') lines.push('الأم هتتسجل <b>متوفية</b>.');
  else if(role === 'child') lines.push('الطفل هيتسجل <b>متوفي</b>.');
  else lines.push('الاسم هيتسجل <b>متوفي</b>.');
  if(members) lines.push('أفراد البيت في الأعداد: ' + fmt(members) + ' → <b>' + fmt(Math.max(0, members - dead - 1)) + '</b>');
  if(kids && role === 'child') lines.push('أطفال الأسرة في الأعداد: ' + fmt(kids) + ' → <b>' + fmt(Math.max(0, kids - 1)) + '</b>');
  lines.push('الأسرة نفسها <b>مش هتتحذف</b> وهتفضل مفتوحة، والمتوفي هيفضل مكتوب فيها.');
  box.innerHTML = '<div class="sacrprev">' + lines.join('<br>') + '</div>';
}
function sacrSaveMarr(){
  var h = sacrVal('sk_h'), w = sacrVal('sk_w');
  if(!h || !w){ alert('اكتب اسم العريس واسم العروسة.'); return; }
  var hf = sacrVal('sf_h'), wf = sacrVal('sf_w');
  var nodeId = sacrVal('sacrParishSheet') || sacrFamNode(hf) || sacrFamNode(wf) || '';
  var sc = sacrOf();
  sc.marriages.unshift({ id:uid(), at:Date.now(), hName:h, hFid:hf, hFromForm:!!hf, wName:w, wFid:wf, wFromForm:!!wf,
    date:sacrVal('smDate'), church:sacrVal('smChurch'), priest:sacrVal('smPriest'),
    witnesses:sacrVal('smWit'), notes:sacrVal('smNotes'), nodeId:nodeId });
  sc.marriages = sacrFixed(sc).marriages;
  logAdd(nodeId, 'أسرار', 'سجّل زواج ' + h + ' + ' + w);
  try{ svcAutoSync(); }catch(e){}
  saveData(); closeSheet(); render();
}
function sacrSaveBapt(){
  var c = sacrVal('sk_c'), f = sacrVal('sk_f');
  if(!c || !f){ alert('اكتب اسم الطفل واسم الأب.'); return; }
  var ff = sacrVal('sf_f');
  var nodeId = sacrVal('sacrParishSheet') || sacrFamNode(ff) || '';
  var fam = ff ? famRegItem(ff) : null;
  var cb = document.getElementById('sbAddKid');
  var wantKid = cb ? !!cb.checked : false;
  var dup = fam ? famKidsList(fam.children).some(function(k){ return svcNorm(k.n) === svcNorm(c); }) : false;
  var rec = { id:uid(), at:Date.now(), cName:c, cFid:sacrVal('sf_c'),
    fName:f, fFid:ff, fFromForm:!!ff, mName:sacrVal('sbMother'),
    date:sacrVal('sbDate'), birth:sacrVal('sbBirth'), church:sacrVal('sbChurch'),
    priest:sacrVal('sbPriest'), notes:sacrVal('sbNotes'), nodeId:nodeId, kidAdded:null };
  var addedMsg = '';
  if(fam && wantKid && !dup){
    fam.children = famKidsList(fam.children);
    fam.children.push({ n:c, a:'', g:'', p:'' });
    fam.up = Date.now();
    rec.kidAdded = { fid:String(fam.id), name:c };
    addedMsg = ' واتضاف لأطفال أسرة ' + (fam.head||'');
  }
  var sc = sacrOf();
  sc.baptisms.unshift(rec);
  sc.baptisms = sacrFixed(sc).baptisms;
  logAdd(nodeId, 'أسرار', 'سجّل معمودية ' + c + ' (أب: ' + f + ')' + (rec.kidAdded ? ' + ضاف الطفل للأسرة' : ''));
  try{ svcAutoSync(); }catch(e){}
  saveData(); closeSheet(); render();
  if(addedMsg) alert('اتسجلت المعمودية' + addedMsg + '.');
}
function sacrSaveDeath(){
  var name = sacrVal('sk_d'), fid = sacrVal('sf_d'), role = sacrVal('sdRole') || 'other';
  if(!name){ alert('اكتب اسم المتوفي.'); return; }
  var date = sacrVal('sdDate') || attToday();
  var f = fid ? famRegItem(fid) : null;
  var nodeId = sacrVal('sacrParishSheet') || (f ? String(f.nodeId||'') : '');
  var sc = sacrOf();
  sc.deaths.unshift({ id:uid(), at:Date.now(), name:name, role:role, fid:fid||'', fromForm:!!fid,
    date:date, notes:sacrVal('sdNotes'), nodeId:nodeId });
  sc.deaths = sacrFixed(sc).deaths;
  if(f){ famMarkDead(f, role, name, date); f.up = Date.now(); }
  logAdd(nodeId, 'أسرار', 'سجّل وفاة ' + name + (f ? ' — أسرة ' + (f.head||'') : ''));
  try{ svcAutoSync(); }catch(e){}
  saveData(); closeSheet(); render();
  alert('اتسجلت وفاة «' + name + '»' + (f ? ' — والأسرة فضلت موجودة.' : ' في وفيات الرعية.'));
}
function sacrDel(kind, id){
  var sc = sacrOf();
  function drop(list){ return list.filter(function(x){ return String(x.id) !== String(id); }); }
  if(kind === 'm'){
    sc.marriages = drop(sc.marriages);
    logAdd('', 'أسرار', 'حذف سجل زواج');
    saveData(); render(); return;
  }
  if(kind === 'b'){
    var rb = (sc.baptisms||[]).filter(function(x){ return String(x.id) === String(id); })[0];
    var kf = (rb && rb.kidAdded && rb.kidAdded.fid) ? famRegItem(rb.kidAdded.fid) : null;
    if(kf && rb.kidAdded.name){
      uiConfirm('تحذف سجل المعمودية؟ الطفل «' + rb.kidAdded.name + '» اللي اتضاف لأطفال أسرة ' + (kf.head||'') + ' هيتشال من أطفال الأسرة كمان.').then(function(ok){
        if(!ok) return;
        kf.children = famKidsList(kf.children).filter(function(k){ return svcNorm(k.n) !== svcNorm(rb.kidAdded.name); });
        kf.up = Date.now();
        sc.baptisms = drop(sc.baptisms);
        logAdd(kf.nodeId, 'أسرار', 'حذف سجل معمودية ' + rb.kidAdded.name + ' وشال الطفل من الأسرة');
        saveData(); render();
      });
      return;
    }
    sc.baptisms = drop(sc.baptisms);
    logAdd('', 'أسرار', 'حذف سجل معمودية');
    saveData(); render(); return;
  }
  var rec = (sc.deaths||[]).filter(function(x){ return String(x.id) === String(id); })[0];
  uiConfirm('تحذف سجل الوفاة؟ ' + (rec && rec.fid ? 'المتوفي هيرجع للأعداد الحية في أسرته.' : 'الاسم هيتشال من وفيات الرعية.')).then(function(ok){
    if(!ok) return;
    if(rec && rec.fid){
      var f = famRegItem(rec.fid);
      if(f){ famUnmarkDead(f, rec.role, rec.name); f.up = Date.now(); }
    }
    sc.deaths = drop(sc.deaths);
    logAdd(rec ? rec.nodeId : '', 'أسرار', 'حذف سجل وفاة' + (rec ? ' — ' + rec.name : ''));
    saveData(); render();
  });
}
function svcNumSheet(nodeId, sid){
  var n = byId(nodeId); if(!n) return;
  var x = (n.svcList||[]).filter(function(r){ return r && String(r.id||'') === String(sid); })[0];
  if(!x){ alert('الخدمة دي مش موجودة.'); return; }
  var info = svcAutoInfo(n.id), b = svcBucketForName(x.name);
  var autoVal = b ? (Number(info[b])||0) : null;
  var manual = x.servedSrc === 'manual';
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>عدد المخدومين</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    '<div class="muted" style="margin-bottom:8px">'+esc(x.name)+' — '+esc(n.name)+'</div>' +
    (autoVal !== null
      ? '<div class="kv"><span class="k">التلقائي من أسر الرعية</span><span class="v">'+fmt(autoVal)+'</span></div>'
      : '<div class="muted">الخدمة دي مالهاش مصدر تلقائي — الرقم بيتكتب بإيدك.</div>') +
    '<label class="f" style="margin-top:10px"><span>العدد اللي انت عايزه</span><input id="svcNumVal" type="number" inputmode="numeric" min="0" dir="ltr" value="'+(manual ? (Number(x.served)||0) : '')+'" placeholder="'+(autoVal !== null ? String(autoVal) : '0')+'"></label>' +
    '<button class="btn primary block" style="margin-top:10px" type="button" data-act="svc-num-save" data-node="'+esc(String(n.id))+'" data-sid="'+esc(String(x.id||''))+'">حفظ كرقم يدوي</button>' +
    (manual ? '<button class="btn block" style="margin-top:8px" type="button" data-act="svc-num-auto" data-node="'+esc(String(n.id))+'" data-sid="'+esc(String(x.id||''))+'">رجّع للتلقائي</button>' : '') +
    '</div>');
}
function svcNumSave(nodeId, sid){
  var n = byId(nodeId); if(!n) return;
  var x = (n.svcList||[]).filter(function(r){ return r && String(r.id||'') === String(sid); })[0];
  if(!x){ alert('الخدمة دي مش موجودة.'); return; }
  var el = document.getElementById('svcNumVal');
  var raw = String((el && el.value) || '').replace(/[^0-9]/g,'');
  if(raw === ''){ alert('اكتب العدد.'); return; }
  x.served = Number(raw) || 0; x.servedSrc = 'manual';
  logAdd(n.id, 'خدمة', 'كتب عدد المخدومين في «'+x.name+'» يدوي: '+x.served);
  saveData(); closeSheet(); render();
}
function svcNumAuto(nodeId, sid){
  var n = byId(nodeId); if(!n) return;
  var x = (n.svcList||[]).filter(function(r){ return r && String(r.id||'') === String(sid); })[0];
  if(!x){ alert('الخدمة دي مش موجودة.'); return; }
  x.servedSrc = 'auto';
  logAdd(n.id, 'خدمة', 'رجّع عدد المخدومين في «'+x.name+'» للتلقائي');
  svcAutoSync(); saveData(); closeSheet(); render();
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
function religRowEdit(x){
  x = x || {};
  return '<div class="neededit religedit">' +
    '<input type="text" class="rl-order" value="'+esc(x.o||'')+'" placeholder="اسم الرهبنة">' +
    '<input type="text" class="rl-name" value="'+esc(x.n||'')+'" placeholder="اسم الراهب أو الراهبة">' +
    '<input type="text" class="rl-role" value="'+esc(x.r||'')+'" placeholder="الخدمة أو الدور (اختياري)">' +
    '<button type="button" class="mini danger" data-act="relig-del">حذف</button>' +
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
/* خانة «تحت أي …» — بتتبني من نوع الوحدة (قرية/حي/مربع) عشان ماينفعش ننقل حاجة غلط */
function parentFieldHtml(type, kind, curParentId){
  var opts = parentCandidates(type, kind);
  /* لو الأب الحالي مش في اللستة بنضمه عشان التعديل ما يغيّرش الأب من غير ما حد يطلب */
  var curPar = curParentId ? byId(curParentId) : null;
  if(curPar && !opts.some(function(o){ return o.id === curPar.id; })) opts = [curPar].concat(opts);
  if(!opts.length){
    return '<div class="banner warn">'+(type === 'center'
      ? 'مفيش مناطق لسه — أضف منطقة الأول عشان المركز يتضاف جوّاها.'
      : 'مفيش مراكز لسه — أضف مركز الأول عشان الوحدة تتضاف جوّاه.')+'</div>';
  }
  var selId = curParentId || opts[0].id;
  var lblP = type === 'center' ? 'تحت أي منطقة'
    : (kind === 'مربع' ? 'تحت أي حي' : (kind === 'حي' ? 'تحت أي مركز' : 'تحت أي مركز أو حي'));
  return '<label class="f"><span>'+lblP+'</span><select name="parentId" required>' +
    opts.map(function(o){
      var nm = (o.type === 'center' ? 'مركز ' : (isHay(o) ? 'حي ' : '')) + o.name;
      return '<option value="'+o.id+'"'+(selId === o.id ? ' selected' : '')+'>'+esc(nm)+'</option>';
    }).join('') +
    '</select></label>';
}

function nodeForm(n, type, parentId, kind){
  var isNew = !n;
  type = type || (n && n.type);
  if(isNew) n = { id:'', type:type, name:'', priest:'', phone:'', kind:(kind||'قرية'), stats:blankStats(), statsPrev:blankStats(),
    services:blankServices(), needsList:[], sched:[], note:'', lat:null, lng:null, approvedAt:null, updatedAt:Date.now() };
  var t = TYPES[type];
  var parentSel = '';
  if(type !== 'region'){
    var curKind = (type === 'village') ? (kind || kindOf(n) || 'قرية') : '';
    parentSel = '<span id="parentFieldWrap">' + parentFieldHtml(type, curKind, (parentId || n.parentId || '')) + '</span>';
  }
  var html = '<div class="grab"></div><div class="sheet-head"><h3>'+(isNew?'أضف '+t.label:'تعديل: '+esc(n.name))+'</h3>' +
    '<button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<form id="nodeForm" data-id="'+n.id+'" data-type="'+type+'">' +
    '<label class="f"><span>الاسم</span><input type="text" name="name" required value="'+esc(n.name)+'" placeholder="مركز صدفا"></label>' +
    (type === 'village'
      ? '<label class="f"><span>النوع</span><select name="kind">' +
          VKINDS.map(function(k){
            return '<option value="'+k+'"'+((kindOf(n)===k)?' selected':'')+'>'+k+'</option>';
          }).join('') +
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
      '<div class="hint">الحضور (اختياري)</div>' +
      '<div class="grid2">' +
        '<label class="f"><span>متوسط حضور قداس الأحد</span><input type="number" min="0" inputmode="numeric" name="att_sun" value="'+(attNum((n.att||{}).sun)===null?'':attNum((n.att||{}).sun))+'"></label>' +
        '<label class="f"><span>متوسط حضور الأعياد</span><input type="number" min="0" inputmode="numeric" name="att_feast" value="'+(attNum((n.att||{}).feast)===null?'':attNum((n.att||{}).feast))+'"></label>' +
      '</div>' +
      '<label class="f"><span>الشهر / السنة</span>'+attMonthSelect('','att_period',String((n.att||{}).period||''))+'</label>' +
      '<div class="hint">أعضاء لجنة الكنيسة (الاسم والدور — مثال: م. فادي / أمين الصندوق)</div>' +
      '<div class="grid2">' +
        [0,1,2,3,4,5].map(function(i){
          var cv = String((n.committee||[])[i]||''), cn = cv, cr = '';
          var dash = cv.lastIndexOf(' — ');
          if(dash > 0){ cn = cv.slice(0,dash); cr = cv.slice(dash+3); }
          return '<label class="f"><span>عضو '+(i+1)+'</span>' +
            '<input type="text" name="cm_'+i+'" placeholder="الاسم" value="'+esc(cn)+'">' +
            '<input type="text" name="cmr_'+i+'" placeholder="الدور (اختياري)" value="'+esc(cr)+'" style="margin-top:4px"></label>';
        }).join('') +
      '</div>' +
      '<div class="hint">الرهبنات المساعدة</div>' +
      '<div id="religRows">' + religList(n).map(religRowEdit).join('') + '</div>' +
      '<button type="button" class="btn sm" data-act="relig-add">'+ico('plus',15)+' ضيف رهبنة</button>' +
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
            return '<div class="gal-item"><img src="'+photoSrc(g)+'" alt="صورة"><button type="button" class="xclose mini danger" data-act="del-gallery" data-id="'+n.id+'" data-idx="'+i+'">✕</button></div>';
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
  bindParentByKind();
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
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>موعد جديد — '+dn+'</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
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

/* لو الكاهن غيّر النوع من قرية لحي/مربع، خانة الأب تتغيّر معاه فورًا */
function bindParentByKind(){
  var f = document.getElementById('nodeForm');
  if(!f) return;
  var ksel = f.querySelector('[name=kind]');
  var wrap = f.querySelector('#parentFieldWrap');
  if(!ksel || !wrap) return;
  ksel.addEventListener('change', function(){
    var old = f.querySelector('[name=parentId]');
    var keep = old ? old.value : '';
    wrap.innerHTML = parentFieldHtml('village', ksel.value, keep);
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

function resolveParent(type, parentId, kind){
  if(type === 'region') return null;
  var p = parentId ? byId(parentId) : null;
  if(type === 'center'){
    if(p && p.type === 'region') return p;
    var regs = S.nodes.filter(function(x){ return x.type === 'region'; });
    return regs.length ? regs[0] : null;
  }
  if(type === 'village'){
    var k = kind || 'قرية';
    if(k === 'مربع'){                       /* المربع جوّه حي بس */
      if(p && isHay(p)) return p;
      var hays = S.nodes.filter(function(x){ return isHay(x); });
      return hays.length ? hays[0] : null;
    }
    if(k === 'حي'){                          /* الحي جوّه مركز بس */
      if(p && p.type === 'center') return p;
      var cs1 = S.nodes.filter(function(x){ return x.type === 'center'; });
      return cs1.length ? cs1[0] : null;
    }
    /* قرية: جوّه مركز أو جوّه حي */
    if(p && (p.type === 'center' || isHay(p))) return p;
    var cs = S.nodes.filter(function(x){ return x.type === 'center'; });
    return cs.length ? cs[0] : null;
  }
  return null;
}
/* الأنواع المسموح تضيفها تحت عقدة معيّنة */
/* الأب المسموح لكل نوع — ودي اللي بتغذّي خانة «تحت أي …» في فورم التعديل */
function parentCandidates(type, kind){
  if(type === 'center') return S.nodes.filter(function(x){ return x.type === 'region'; });
  if(type === 'village'){
    if(kind === 'حي') return S.nodes.filter(function(x){ return x.type === 'center'; });
    return S.nodes.filter(function(x){ return x.type === 'center' || isHay(x); });
  }
  return [];
}
function parentValid(par, type, kind){
  if(!par) return false;
  if(type === 'center') return par.type === 'region';
  if(type === 'village'){
    if(kind === 'حي') return par.type === 'center';
    if(kind === 'مربع') return isHay(par);
    return par.type === 'center' || isHay(par);
  }
  return false;
}
function typeLabel(type, kind){
  if(type === 'village') return (VKINDS.indexOf(kind) >= 0) ? kind : 'قرية';
  return (TYPES[type] || {}).label || '';
}
function childKindsOf(n){
  if(!n) return [];
  if(n.type === 'region') return [{ type:'center' }];
  if(n.type === 'center') return [{ type:'village', kind:'قرية' }, { type:'village', kind:'حي' }];
  if(isHay(n)) return [{ type:'village', kind:'مربع' }, { type:'village', kind:'قرية' }];
  return [];
}

function kindSheet(parentId){
  var parent = byId(parentId);
  var opts = childKindsOf(parent);
  var html = '<div class="grab"></div><div class="sheet-head"><h3>أضف تحت '+esc(parent?parent.name:'')+'</h3>' +
    '<button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="muted" style="margin:4px 0 10px">اختار النوع الأول، وبعدها هيفتح فورم الاسم على طول.</div>' +
    '<div class="row">' +
      opts.map(function(o){
        var lbl = o.type === 'center' ? 'مركز' : o.kind;
        return '<button class="btn primary" data-act="add" data-type="'+o.type+'" data-kind="'+esc(o.kind||'')+'" data-parent="'+parentId+'">أضف '+esc(lbl)+'</button>';
      }).join('') +
    '</div>';
  openSheet(html);
}
function addNameSheet(type, parentId, kind){
  var t = TYPES[type];
  var parent = resolveParent(type, parentId, kind);
  var where = type === 'region'
    ? 'هتتضاف كمنطقة جديدة في المطرانية.'
    : (parent ? 'هتتضاف تحت: <b>'+esc(parent.name)+'</b>' : '');
  if(type !== 'region' && !parent){
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>أضف '+t.label+'</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
      '<div class="empty">'+(type === 'center' ? 'لازم تضيف منطقة الأول، وبعدها تضيف المركز جوّاها.' : 'لازم تضيف مركز الأول، وبعدها تضيف القرية جوّه.')+'</div>');
    return;
  }
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>أضف '+t.label+'</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    (where ? '<div class="muted" style="margin-bottom:8px">'+where+'</div>' : '') +
    '<form id="addNameForm" data-type="'+type+'" data-parent="'+(parent ? parent.id : '')+'">' +
    (type === 'village'
      ? '<label class="f"><span>النوع</span><select name="kind">'+
          (parent && isHay(parent) ? '<option value="مربع"'+(kind==='مربع'?' selected':'')+'>مربع</option><option value="قرية"'+(kind==='قرية'?' selected':'')+'>قرية</option>'
                                  : '<option value="قرية"'+(kind==='قرية'?' selected':'')+'>قرية</option><option value="حي"'+(kind==='حي'?' selected':'')+'>حي</option>')+
        '</select></label>'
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
  var wantKind = (type === 'village') ? String(fd.get('kind') || 'قرية') : '';
  if(type === 'village' && VKINDS.indexOf(wantKind) < 0) wantKind = 'قرية';
  var parent = resolveParent(type, parentId, wantKind);
  if(type !== 'region' && !parent){
    alert(type === 'center' ? 'لازم يكون فيه منطقة الأول.'
      : (wantKind === 'مربع' ? 'لازم يكون فيه حي الأول، وبعدها تضيف المربع جوّاه.'
                             : (wantKind === 'حي' ? 'لازم يكون فيه مركز الأول، وبعدها تضيف الحي جوّاه.' : 'لازم يكون فيه مركز الأول.')));
    return;
  }
  if(wantKind === 'مربع' && !isHay(parent)){ alert('المربع بيتضاف جوّه حي بس.'); return; }
  var n = { id:uid(), type:type, parentId: parent ? parent.id : null, name:name,
    kind: (type === 'village' ? wantKind : undefined),
    church:'', priest:'', phone:'', email:'', committee:blankCommittee(),
    stats:blankStats(), statsPrev:blankStats(), services:blankServices(),
    needsList:[], svcList:blankSvcList(), attLog:[], note:'', lat:null, lng:null, approvedAt:null,
    updatedAt:Date.now(), demo:false };
  S.nodes.push(n);
  logAdd(n.id, 'إضافة', 'أضاف '+typeLabel(type, n.kind)+': '+name + (parent ? ' تحت '+parent.name : ''));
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
  var needCenter = (t === 'village' || t === 'villageHay' || t === 'k:قرية' || t === 'k:حي');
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
var QUICK_PARENT = null;
function quickAddSheet(type, parentId){
  var p = parentId ? byId(parentId) : null;
  QUICK_PARENT = p || null;
  var t = (type === 'village') ? 'k:قرية' : (type || 'region');
  var opts;
  if(p){
    opts = childKindsOf(p).map(function(o){
      return [o.type === 'center' ? 'center' : ('k:' + o.kind), o.type === 'center' ? 'مركز' : o.kind];
    });
  } else {
    opts = [['region','منطقة'],['center','مركز'],['k:قرية','قرية'],['k:حي','حي']];
  }
  var prefRegion = '', prefCenter = '';
  if(p && p.type === 'region') prefRegion = p.id;
  if(p && p.type === 'center'){ prefCenter = p.id; prefRegion = p.parentId || ''; }
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>أضف بالاسم</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    (p ? '<div class="muted" style="margin-bottom:8px">هتتضاف تحت: <b>'+esc(p.name)+'</b></div>' : '') +
    '<label class="f"><span>النوع</span><select id="qtype">' +
      opts.map(function(o){
        return '<option value="'+o[0]+'"'+(o[0]===t?' selected':'')+'>'+o[1]+'</option>';
      }).join('') +
    '</select></label>' +
    '<label class="f" id="qregionWrap"><span>تبع منطقة إيه</span><select id="qregion"></select></label>' +
    '<label class="f" id="qcenterWrap"><span>تبع مركز إيه</span><select id="qcenter"></select></label>' +
    '<label class="f"><span>الأسماء</span><textarea id="qnames" rows="7" placeholder="اسم أول\nاسم تاني\nاسم تالت"></textarea></label>' +
    '<div class="muted" style="margin-bottom:8px">اسم في كل سطر، أو بينهم فاصلة. الاسم المكرر بيتجاهل ويتقالك.</div>' +
    '<button class="btn primary block" data-act="do-quick-add">أضفهم</button>');
  if(p){
    var rw = document.getElementById('qregionWrap'), cw = document.getElementById('qcenterWrap');
    if(rw) rw.style.display = 'none';
    if(cw) cw.style.display = 'none';
    return;
  }
  fillQuickSelects(prefRegion, prefCenter);
  var q = document.getElementById('qtype');
  if(q) q.addEventListener('change', function(){ fillQuickSelects(null, null); });
  var r = document.getElementById('qregion');
  if(r) r.addEventListener('change', function(){ fillQuickSelects(r.value, null); });
}
function moveSheet(n){
  var kk = kindOf(n);
  var opts = parentCandidates(n.type, kk).filter(function(x){ return x.id !== n.id; });
  var html = '<div class="grab"></div><div class="sheet-head"><h3>نقل: '+esc(n.name)+'</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<label class="f"><span>'+(n.type==='center'?'تحت أي منطقة':(kk==='حي'?'تحت أي مركز':(kk==='مربع'?'تحت أي حي':'تحت أي مركز أو حي')))+'</span><select id="moveTo">' +
    opts.map(function(o){
      var nm = (o.type === 'center' ? 'مركز ' : (isHay(o) ? 'حي ' : '')) + o.name;
      return '<option value="'+o.id+'"'+(n.parentId===o.id?' selected':'')+'>'+esc(nm)+'</option>';
    }).join('') +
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
  var undoTxt = (isNew ? 'إضافة ' : 'تعديل ') + typeLabel(type, type === 'village' ? String(fd.get('kind')||'') : '') + ': ' + ((fd.get('name')||'').trim() || 'بدون اسم');
  pushUndo(undoTxt);
  var n = id ? byId(id) : null;
  /* لو الحفظ اترفض بعد ما الوحدة اتضافت، بنشيلها تاني عشان ما تفضلش معلّقة في الشجرة */
  function bail(msg){
    if(isNew && n && n.id) S.nodes = S.nodes.filter(function(x){ return x.id !== n.id; });
    else if(before) S = before;
    if(undoBefore) UNDO_STACK = undoBefore.slice();
    alert(msg);
  }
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
    n.committee = [0,1,2,3,4,5].map(function(i){
      var nm = String(fd.get('cm_'+i)||'').trim(), rl = String(fd.get('cmr_'+i)||'').trim();
      if(!nm) return '';
      return rl ? (nm + ' — ' + rl) : nm;
    });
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
    var rlRows = document.querySelectorAll('#religRows .religedit');
    var rlList = [];
    for(var ri=0;ri<rlRows.length;ri++){
      var ro = (rlRows[ri].querySelector('.rl-order').value||'').trim();
      var rn = (rlRows[ri].querySelector('.rl-name').value||'').trim();
      var rrole = (rlRows[ri].querySelector('.rl-role').value||'').trim();
      if(ro || rn) rlList.push({ o:ro, n:rn, r:rrole });
    }
    n.relig = rlList;
    n.monasteries = [];
    var asun = String(fd.get('att_sun')||'').trim(), afea = String(fd.get('att_feast')||'').trim();
    n.att = { sun: asun === '' ? null : (Number(arNum(asun)) || 0), feast: afea === '' ? null : (Number(arNum(afea)) || 0),
      period: String(fd.get('att_period')||'').trim() };
    var svRows = document.querySelectorAll('#svcRows .svcedit');
    var prevSvc = {};
    (n.svcList||[]).forEach(function(x){ if(x) prevSvc[String(x.id||'')] = x; });
    var svList = [];
    for(var j=0;j<svRows.length;j++){
      var nm = (svRows[j].querySelector('.sv-name').value||'').trim();
      if(!nm) continue;
      var sid = svRows[j].getAttribute('data-sid') || uid();
      var prev = prevSvc[String(sid)] || null;
      var servedTyped = Number(svRows[j].querySelector('.sv-served').value)||0;
      var src = prev && prev.servedSrc === 'manual' ? 'manual'
              : (prev && prev.servedSrc === 'auto' && servedTyped === Number(prev.served)) ? 'auto'
              : (servedTyped > 0 ? 'manual' : (prev && prev.servedSrc === 'auto' ? 'auto' : ''));
      svList.push({ id: sid, name: nm,
        leader: (svRows[j].querySelector('.sv-leader').value||'').trim(),
        servants: Number(svRows[j].querySelector('.sv-servants').value)||0,
        served: servedTyped,
        servedSrc: src,
        youth: Number((svRows[j].querySelector('.sv-youth')||{value:0}).value)||0,
        fixed: svRows[j].getAttribute('data-fixed') === '1' });
    }
    n.svcList = svList;
    try{ svcAutoSync(); }catch(e){}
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
  var kkNow = (type === 'village') ? ((VKINDS.indexOf(String(fd.get('kind')||'')) >= 0) ? String(fd.get('kind')) : 'قرية') : '';
  if(type === 'village') n.kind = kkNow;
  var pid = fd.get('parentId');
  if(type === 'region'){
    n.parentId = null;
  } else {
    var par = pid ? byId(pid) : null;
    if(!par){
      bail(type === 'center' ? 'لازم يكون فيه منطقة الأول عشان المركز يتضاف جوّاها.' : 'لازم يكون فيه مركز أو حي الأول عشان الوحدة تتضاف جوّاه.');
      return;
    }
    if(!parentValid(par, type, kkNow)){
      bail(type === 'village' && kkNow === 'مربع'
        ? 'المربع بيتحط جوّه حي. اختار «حي» من خانة «تحت أي مركز أو حي».'
        : (type === 'village' && kkNow === 'حي'
            ? 'الحي بيتحط جوّه مركز. اختار «مركز» من خانة «تحت أي مركز أو حي».'
            : 'الأب المختار مش مناسب للنوع ده.'));
      return;
    }
    n.parentId = par.id;
  }
  n.updatedAt = Date.now();
  n.demo = false;
  logAdd(n.id, isNew?'إضافة':'تعديل', isNew ? ('أضاف '+typeLabel(type, n.kind)+': '+n.name + (n.parentId && byId(n.parentId) ? ' تحت '+byId(n.parentId).name : '')) : ('عدّل '+n.name + (oldInd !== n.stats.individuals ? ' — الأفراد '+fmt(oldInd)+' ← '+fmt(n.stats.individuals) : '')));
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
try{ window.addEventListener('afterprint', function(){ busyHide(); document.body.classList.remove('fill-print-mode'); try{ karmUnpaginate(); }catch(e){} }); }catch(e){}
/* ---------- v148: تقسيم التقرير لصفحات A4 + ترقيم ---------- */
/* مش بنعتمد على @page/counter(page) لأن كروم مش بيدعمها في الطباعة من المتصفح.
   بنقسّم التقرير في الـDOM لصفحات بمقاس A4 ثابت، وكل صفحة ليها فوتر «صفحة س من ص». */
function ppMm(n){
  var d = document.createElement('div');
  d.style.cssText = 'position:absolute;top:0;left:-9999px;width:1px;height:'+n+'mm';
  document.body.appendChild(d);
  var h = d.getBoundingClientRect().height;
  if(d.parentNode) d.parentNode.removeChild(d);
  return h || 0;
}
function karmUnpaginate(){
  var w = document.getElementById('printPages'); if(w && w.parentNode) w.parentNode.removeChild(w);
  var b = document.getElementById('ppBuild'); if(b && b.parentNode) b.parentNode.removeChild(b);
  document.body.classList.remove('paged-print','pp-native');
}
function karmPaginate(native){
  karmUnpaginate();
  var src = document.querySelector('#app .printsheet');
  if(!src) return 0;
  var tpl = (String(src.className).match(/tpl\d/) || ['tpl1'])[0];
  var pageW = Math.floor(ppMm(210)), pageH = Math.floor(ppMm(297));
  var padX = Math.round(ppMm(12)), padT = Math.round(ppMm(12)), padB = Math.round(ppMm(16));
  var availH = pageH - padT - padB;
  var build = document.createElement('div'); build.id = 'ppBuild'; build.className = 'pp-build';
  document.body.appendChild(build);
  var pages = [], cur = null, tall = 0;

  function newPage(){
    var pg = document.createElement('div'); pg.className = 'pp-page';
    pg.style.width = (pageW-1)+'px'; pg.style.height = (pageH-1)+'px';
    pg.style.padding = padT+'px '+padX+'px '+padB+'px';
    var bd = document.createElement('div'); bd.className = 'pp-body';
    var sh = document.createElement('div'); sh.className = 'printsheet '+tpl+' pp-sheet';
    bd.appendChild(sh); pg.appendChild(bd); build.appendChild(pg);
    cur = sh; pages.push(pg);
    return sh;
  }
  function over(){ return cur.offsetHeight > availH + 0.5; }
  function copyImgs(o, c){
    if(!o.querySelectorAll) return;
    var oi = o.querySelectorAll('img'), ci = c.querySelectorAll('img');
    for(var i=0;i<oi.length && i<ci.length;i++){
      if(oi[i].naturalWidth && oi[i].naturalHeight){
        ci[i].setAttribute('width', oi[i].naturalWidth);
        ci[i].setAttribute('height', oi[i].naturalHeight);
      }
    }
  }
  function stripIds(el){
    if(!el.querySelectorAll) return;
    [].slice.call(el.querySelectorAll('[id]')).forEach(function(x){ x.removeAttribute('id'); });
  }
  function addBlock(node){
    var c = node.cloneNode(true);
    stripIds(c); copyImgs(node, c);
    cur.appendChild(c);
    if(over()){ cur.removeChild(c); return false; }
    return true;
  }
  function addOversize(node){   /* بلوك واحد أطول من الصفحة: الصفحة بتطول شوية بدل ما نقص المحتوى */
    newPage();
    var c = node.cloneNode(true); stripIds(c); copyImgs(node, c); cur.appendChild(c);
    if(over()){
      var pg = pages[pages.length-1];
      pg.style.height = 'auto'; pg.style.minHeight = (pageH-1)+'px'; pg.style.overflow = 'visible';
      tall++;
    }
  }
  function addTable(node){
    if(addBlock(node)) return;
    var tbl = (node.tagName === 'TABLE') ? node : node.querySelector('table');
    if(!tbl){ addOversize(node); return; }
    var rows = [].slice.call(tbl.rows);
    var headRows = rows.filter(function(r){ return !!r.querySelector('th'); });
    var bodyRows = rows.filter(function(r){ return !r.querySelector('th'); });
    if(!bodyRows.length){ addOversize(node); return; }
    var boxProto = (node.tagName === 'TABLE') ? document.createElement('div') : node.cloneNode(false);
    function startTable(){
      var box = boxProto.cloneNode(false);
      var t = tbl.cloneNode(false);
      [].slice.call(tbl.childNodes).forEach(function(ch){
        if(ch.nodeType === 1 && (ch.tagName === 'CAPTION' || ch.tagName === 'COLGROUP')) t.appendChild(ch.cloneNode(true));
      });
      if(headRows.length){
        var th = document.createElement('thead');
        headRows.forEach(function(r){ th.appendChild(r.cloneNode(true)); });
        t.appendChild(th);
      }
      var tb = document.createElement('tbody'); t.appendChild(tb); box.appendChild(t); cur.appendChild(box);
      return tb;
    }
    newPage();
    var tb = startTable();
    bodyRows.forEach(function(r){
      var rc = r.cloneNode(true); stripIds(rc); tb.appendChild(rc);
      if(over()){
        tb.removeChild(rc);
        if(!tb.rows.length){ tb.appendChild(rc); return; }  /* سطر أعرض من الصفحة: بنسيبه */
        newPage(); tb = startTable(); tb.appendChild(rc);
      }
    });
  }

  newPage();
  var kids2 = [];
  [].slice.call(src.childNodes).forEach(function(n){
    if(n.nodeType === 1 && n.classList && n.classList.contains('noprint')) return;
    /* أقسام التقرير السنوي بتتفك لعناصرها عشان تتقسم على صفحات */
    if(n.nodeType === 1 && (n.tagName === 'SECTION') && n.children.length){
      [].slice.call(n.childNodes).forEach(function(ch){ kids2.push(ch); });
      return;
    }
    kids2.push(n);
  });
  kids2.forEach(function(node){
    var isTable = (node.nodeType === 1) && ((node.tagName === 'TABLE') ||
      (node.classList && node.classList.contains('tscroll') && node.querySelector('table')));
    if(isTable){ addTable(node); return; }
    if(!addBlock(node)) addOversize(node);
  });

  var total = pages.length;
  pages.forEach(function(pg, idx){
    var f = document.createElement('div'); f.className = 'pp-foot';
    f.innerHTML = '<span class="pp-foot-l">'+esc(S.eparchy || '')+'</span>'+
      '<span class="pp-foot-n">صفحة '+(idx+1)+' من '+total+'</span>';
    pg.appendChild(f);
  });
  var wrap = document.createElement('div'); wrap.id = 'printPages'; wrap.className = 'pp-wrap';
  pages.forEach(function(pg){ wrap.appendChild(pg); });
  document.body.appendChild(wrap);
  if(build.parentNode) build.parentNode.removeChild(build);
  document.body.classList.add('paged-print');
  if(native) document.body.classList.add('pp-native');
  window.KARM_PP = { pages: total, tall: tall, availH: Math.round(availH), pageW: pageW, pageH: pageH };
  return total;
}

/* الطباعة: في المتصفح window.print، وفي الـAPK بنستخدم الطباعة الأصلية */
function karmPrint(){
  var native = false;
  try{ native = !!(window.KarmNative && typeof KarmNative.print === 'function'); }catch(e){}
  var paged = 0;
  try{ paged = karmPaginate(native); }catch(e){ paged = 0; }
  if(native){
    var okN = false;
    try{ KarmNative.print(); okN = true; }catch(e){ okN = false; }
    busyHide();
    if(!okN){ try{ karmUnpaginate(); }catch(e){} try{ window.print(); }catch(e){} return; }
    if(paged) setTimeout(karmUnpaginate, 60000);
    return;
  }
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
    svcList:blankSvcList(), attLog:[], needsList:[], sched:[], fin:blankFin(), note:'', lat:null, lng:null,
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
    var added = 0, updated = 0, blocksUnplaced = 0;
    for(var r=1;r<lines.length;r++){
      var c = csvSplit(lines[r]);
      var regName = (c[iReg]||'').trim();
      var cenName = (c[iCen]||'').trim();
      if(!regName || !cenName) continue;
      var vilName = iVil >= 0 ? (c[iVil]||'').trim() : '';
      var reg = findOrMake('region', regName, null);
      var cen = findOrMake('center', cenName, reg.id);
      var kkRow = (iKind >= 0) ? (c[iKind]||'').trim() : '';
      var isBlock = (kkRow === 'مربع');
      /* المربع بيتحط تحت حي: لو المركز فيه حي واحد بس نستخدمه، وإلا يتحط تحت المركز ونقول للأب */
      var targetParent = cen.id;
      if(isBlock){
        var haysHere = kids(cen.id).filter(function(x){ return isHay(x); });
        if(haysHere.length === 1) targetParent = haysHere[0].id;
        else blocksUnplaced++;
      }
      var target = vilName ? findOrMake('village', vilName, targetParent) : cen;
      if(target.type === 'village' && !target.kind) target.kind = 'قرية';
      if(iKind >= 0 && target.type === 'village'){
        var kk = kkRow;
        if(kk === 'حي' || kk === 'حى') target.kind = 'حي';
        else if(kk === 'قرية' || kk === 'قريه') target.kind = 'قرية';
        else if(kk === 'مربع') target.kind = 'مربع';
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
    alert('تم الاستيراد.\nصفوف فيها أرقام: ' + added + '\nصفوف اتقرأت: ' + (lines.length-1) +
      (blocksUnplaced ? ('\n\n⚠ فيه ' + blocksUnplaced + ' صف «مربع» اتحط تحت المركز مباشرة لأن المركز فيه أكتر من حي أو مفيش حي — انقلهم تحت الحي الصح من صفحتهم.') : '') +
      '\nراجع الأرقام في الشجرة قبل ما تعتمدها.');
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
/* ---------- النسخة المشفرة (WebCrypto: PBKDF2 + AES-GCM) ---------- */
function b64u8(u8){ var s=''; for(var i=0;i<u8.length;i++) s+=String.fromCharCode(u8[i]); return btoa(s); }
function u8b64(s){ var raw=atob(String(s||'')), o=new Uint8Array(raw.length); for(var i=0;i<raw.length;i++) o[i]=raw.charCodeAt(i); return o; }
function encDeriveKey(pass, salt, iter){
  return crypto.subtle.importKey('raw', new TextEncoder().encode(String(pass)), 'PBKDF2', false, ['deriveKey'])
    .then(function(k){
      return crypto.subtle.deriveKey({ name:'PBKDF2', salt:salt, iterations:iter, hash:'SHA-256' }, k,
        { name:'AES-GCM', length:256 }, false, ['encrypt','decrypt']);
    });
}
function encBackupSave(){
  if(typeof crypto === 'undefined' || !crypto.subtle){ alert('المتصفح ده مش بيدعم التشفير. جرّب Chrome حديث.'); return; }
  uiPrompt({ text:'كلمة سر النسخة المشفرة', hint:'اكتبها مرتين. لو ضاعت، النسخة دي مش هتترجع تاني — مفيش استرجاع ولا تلميح.', password:true, confirm:true, ok:'اشفّر واحفظ', ltr:true })
  .then(function(pass){
    if(!pass) return;
    var salt = new Uint8Array(16), iv = new Uint8Array(12), iter = 200000;
    crypto.getRandomValues(salt); crypto.getRandomValues(iv);
    var plain = JSON.stringify(withPhotos(S), null, 2);
    return encDeriveKey(pass, salt, iter).then(function(key){
      return crypto.subtle.encrypt({ name:'AES-GCM', iv:iv }, key, new TextEncoder().encode(plain));
    }).then(function(buf){
      var env = { karm:1, enc:'AES-GCM', iter:iter, salt:b64u8(salt), iv:b64u8(iv), data:b64u8(new Uint8Array(buf)) };
      download('karm-elrab-' + stamp() + '-enc.json', JSON.stringify(env), 'application/json');
      S.lastBackup = Date.now(); saveData(); render();
      alert('النسخة المشفرة نزلت على جهازك.\nمحتاجة كلمة السر دي عند الاسترجاع — من غيرها الملف عديم الفايدة.');
    });
  }).catch(function(){ alert('مش قادر أشفر النسخة. جرّب تاني.'); });
}
function encDecryptEnvelope(env, pass){
  if(!env || !env.data || !env.salt || !env.iv) return Promise.reject(new Error('الملف المشفر ناقص'));
  var iter = Number(env.iter) || 200000;
  return encDeriveKey(pass, u8b64(env.salt), iter).then(function(key){
    return crypto.subtle.decrypt({ name:'AES-GCM', iv:u8b64(env.iv) }, key, u8b64(env.data));
  }).then(function(buf){ return new TextDecoder().decode(buf); });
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
      (function walk(par, prefix){
        kids(par.id).forEach(function(v){
          var place = v.name;
          var kv = kindOf(v);
          if(kv === 'حي' && place.indexOf('حي') !== 0) place = 'حي ' + place;
          if(kv === 'مربع' && place.indexOf('مربع') !== 0) place = 'مربع ' + place;
          if(prefix) place = prefix + ' / ' + place;
          /* الحي اللي جواه مربعات/قرى: بنطبع إجماليه مش أرقامه هو، عشان ما يبقاش في عد مزدوج */
          var vs = isContainer(v) ? totals(v.id) : v.stats;
        rows.push([r.name, c.name, place, v.church||'', v.priest, v.phone, v.email||'', (v.committee||[]).filter(function(x){return x&&x.trim();}).join(' — '), vs.families, vs.individuals, vs.men, vs.women, vs.children, vs.youth, vs.deacons, arDate(v.updatedAt), v.approvedAt?arDate(v.approvedAt):'']);
          if(kids(v.id).length) walk(v, place);
        });
      })(c, '');
    });
  });
  rows.push([]);
  rows.push(['خدمات الرعية (أعداد داخل الرعيّة، مش زيادة على الأفراد)']);
  rows.push(['المنطقة','المركز','القرية / الحي','الخدمة','المسؤول','عدد الخدام','عدد المخدومين']);
  S.nodes.filter(function(n){ return n.type==='region'; }).forEach(function(r){
    kids(r.id).forEach(function(c){
      (c.svcList||[]).forEach(function(x){ if(x.name) rows.push([r.name, c.name, '', x.name, x.leader||'', x.servants||0, x.served||0]); });
      (function walkSvc(par, prefix){
        kids(par.id).forEach(function(v){
          var place = v.name;
          var kv = kindOf(v);
          if(kv === 'حي' && place.indexOf('حي') !== 0) place = 'حي ' + place;
          if(kv === 'مربع' && place.indexOf('مربع') !== 0) place = 'مربع ' + place;
          if(prefix) place = prefix + ' / ' + place;
          (v.svcList||[]).forEach(function(x){ if(x.name) rows.push([r.name, c.name, place, x.name, x.leader||'', x.servants||0, x.served||0]); });
          if(kids(v.id).length) walkSvc(v, place);
        });
      })(c, '');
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
      if(d && d.enc){
        var pass = await uiPrompt({ text:'الملف ده مشفر. اكتب كلمة السر اللي حطتها وقت الحفظ.', password:true, ok:'افتح', ltr:true });
        if(!pass) return;
        var plain = null;
        try{ plain = await encDecryptEnvelope(d, pass); }
        catch(e){ alert('كلمة السر غلط، أو الملف اتغيّر. جرّب تاني.'); return; }
        d = JSON.parse(plain);
      }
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
document.addEventListener('input', function(ev){
  var t = ev.target;
  var key = t && t.getAttribute ? t.getAttribute('data-sacr-lookup') : '';
  if(!key) return;
  var hid = document.getElementById('sf_' + key);
  if(hid) hid.value = '';
  if(key === 'd'){
    var rEl = document.getElementById('sdRole'); if(rEl) rEl.value = '';
    var pv = document.getElementById('sdPrev'); if(pv) pv.innerHTML = '';
  }
  if(key === 'c' || key === 'f') sacrBaptPreview();
  sacrSearchRender(key);
});
document.addEventListener('change', function(ev){
  var t = ev.target;
  if(t && t.hasAttribute && t.hasAttribute('data-sacr-parish')){
    S.sacrF = S.sacrF || {};
    S.sacrF.parish = String(t.value||'');
    saveData(); render();
  }
});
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
    if(qSelType.indexOf('k:') === 0){ qType = 'village'; qKindSel = qSelType.slice(2); }
    var regEl = document.getElementById('qregion');
    var cenEl = document.getElementById('qcenter');
    var qPid = null;
    if(typeof QUICK_PARENT !== 'undefined' && QUICK_PARENT && byId(QUICK_PARENT.id)){
      qPid = QUICK_PARENT.id;
    } else if(qType === 'center'){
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
    logAdd(qPid||'', 'إضافة سريعة', 'أضاف '+added+' '+typeLabel(qType, qKind)+' بالاسم' + (dup ? ' (اتجاهل '+dup+' مكرر)' : ''));
    if(!saveWorkspace()) return; closeSheet(); render();
    alert('اتضافوا: ' + added + (dup ? '\nاتجاهل: ' + dup + ' اسم مكرر كان موجود قبل كده.' : ''));
    return;
  }
  if(act === 'edit'){ var n = byId(id); if(n) nodeForm(n); return; }
  if(act === 'move'){ var m = byId(id); if(m) moveSheet(m); return; }
  if(act === 'do-move'){
    var nn = byId(id); var to = document.getElementById('moveTo');
    if(nn && to && to.value){
      var tgt = byId(to.value);
      if(!parentValid(tgt, nn.type, kindOf(nn))){
        alert(nn.type === 'village' && kindOf(nn) === 'مربع'
          ? 'المربع بيتحط جوّه حي بس.'
          : (nn.type === 'village' && kindOf(nn) === 'حي'
              ? 'الحي بيتحط جوّه مركز بس.'
              : 'المكان اللي اخترته مش مناسب للنوع ده.'));
        return;
      }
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
    if(sbox){ var t2 = document.createElement('div'); t2.innerHTML = svcRowEdit({ id:uid(), name:'', leader:'', servants:0, served:0, servedSrc:'', youth:0, fixed:false }); sbox.appendChild(t2.firstChild); }
    return;
  }
  if(act === 'svc-del'){
    var srow = el.closest('.svcedit'); if(srow) srow.remove(); return;
  }
  if(act === 'relig-add'){
    var rbox = document.getElementById('religRows');
    if(rbox){ var rt = document.createElement('div'); rt.innerHTML = religRowEdit({ o:'', n:'', r:'' }); rbox.appendChild(rt.firstChild); }
    return;
  }
  if(act === 'relig-del'){
    var rrow = el.closest('.religedit'); if(rrow) rrow.remove(); return;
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
  if(act === 'sacr-add-marr'){ sacrAddMarr(); return; }
  if(act === 'sacr-add-bapt'){ sacrAddBapt(); return; }
  if(act === 'sacr-add-death'){ sacrAddDeath(); return; }
  if(act === 'sacr-pick'){
    var sKey = el.getAttribute('data-key'), sName = el.getAttribute('data-name'),
        sFid = el.getAttribute('data-fid'), sNote = el.getAttribute('data-note'), sKind = el.getAttribute('data-kind');
    sacrFillLookup(sKey, sName, sFid, sNote);
    var sFam = sFid ? famRegItem(sFid) : null;
    if(sFam){ var sSel = document.getElementById('sacrParishSheet'); if(sSel) sSel.value = String(sFam.nodeId||''); }
    if(sKey === 'd'){
      var rEl = document.getElementById('sdRole'); if(rEl) rEl.value = sKind || 'other';
      sacrDeathPreview(sName, sFid, sKind);
    }
    if(sKey === 'f') sacrBaptPreview();
    return;
  }
  if(act === 'sacr-save-marr'){ sacrSaveMarr(); return; }
  if(act === 'sacr-save-bapt'){ sacrSaveBapt(); return; }
  if(act === 'sacr-save-death'){ sacrSaveDeath(); return; }
  if(act === 'sacr-del'){ sacrDel(el.getAttribute('data-kind'), el.getAttribute('data-id')); return; }
  if(act === 'sacr-year'){ S.sacrF = S.sacrF || {}; S.sacrF.year = el.getAttribute('data-y') || ''; saveData(); render(); return; }
  if(act === 'sacr-print'){ try{ window.print(); }catch(e){} return; }
  if(act === 'att-add'){ attAddSheet(el.getAttribute('data-node')); return; }
  if(act === 'att-save'){ attSave(el.getAttribute('data-node')); return; }
  if(act === 'att-del'){ attDel(el.getAttribute('data-node'), el.getAttribute('data-id')); return; }
  if(act === 'svc-num'){ svcNumSheet(el.getAttribute('data-node'), el.getAttribute('data-sid')); return; }
  if(act === 'svc-num-save'){ svcNumSave(el.getAttribute('data-node'), el.getAttribute('data-sid')); return; }
  if(act === 'svc-num-auto'){ svcNumAuto(el.getAttribute('data-node'), el.getAttribute('data-sid')); return; }
  if(act === 'ne-del'){
    var row = el.closest('.neededit');
    if(row) row.remove();
    return;
  }
  if(act === 'set-loc'){
    var ln = byId(id); if(!ln) return;
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>موقع: '+esc(ln.name)+'</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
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
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>اسم المطرانية</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
      '<label class="f"><span>الاسم</span><input type="text" id="epName" value="'+esc(S.eparchy)+'"></label>' +
      '<button class="btn primary block" data-act="save-eparchy">حفظ</button>');
    return;
  }
  if(act === 'rename-subtitle'){
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>السطر اللي تحت الاسم</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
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
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>تغيير الاسم</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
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
  if(act === 'enc-save'){ encBackupSave(); return; }
  if(act === 'famimp-pick'){ var fi=document.getElementById('famImpFile'); if(fi) fi.click(); return; }
  if(act === 'famimp-tpl'){ famImpTemplate(); return; }
  if(act === 'famimp-save'){ famImpSave(false); return; }
  if(act === 'famimp-save-dup'){ famImpSave(true); return; }
  if(act === 'famimp-cancel'){ FAMIMP=null; render(); return; }
  if(act === 'excel'){ exportExcel(); return; }
  if(act === 'copy-table'){ copyTable(); return; }
  if(act === 'import'){ document.getElementById('importFile').click(); return; }
  if(act === 'go-more'){ go('#/more'); return; }
  if(act === 'go-activate'){ go('#/activate'); return; }
  if(act === 'copy-req'){ copyText(licRequestCode()); return; }
  if(act === 'own-open'){
    openSheet('<div class="grab"></div><div class="sheet-head"><h3>أنا صاحب البرنامج</h3><button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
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
  if(act === 'link-sheet-copy'){ var lo = document.getElementById('linkOut'); if(lo){ lo.focus(); lo.select(); copyText(lo.value); } return; }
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
      d.className = 'frow religrow';
      d.innerHTML = '<input class="f-ro" placeholder="اسم الرهبنة"><input class="f-rn" placeholder="اسم الراهب أو الراهبة"><input class="f-rr" placeholder="الخدمة أو الدور (اختياري)"><button class="btn sm ghost" data-act="fill-delmon" type="button">حذف</button>';
      box.appendChild(d);
    }
    return;
  }
  if(act === 'fill-delmon'){
    var rw = el.closest ? el.closest('.frow') : null;
    if(rw && rw.parentNode) rw.parentNode.removeChild(rw);
    return;
  }
  if(act === 'node-more'){ nodeMoreSheet(el.getAttribute('data-id')); return; }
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
        '<button type="button" class="xclose mini danger" data-act="fill-svc-del">✕</button>';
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
        '<input class="f-nm" placeholder="اسم الموعد"><button type="button" class="xclose mini danger" data-act="fill-sch-del">✕</button>';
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
        '</select><button type="button" class="xclose mini danger" data-act="fill-ne-del">✕</button>';
      nb.appendChild(r3);
    }
    return;
  }
  if(act === 'fill-ne-del'){ var r4 = el.closest ? el.closest('.frow') : null; if(r4 && r4.parentNode) r4.parentNode.removeChild(r4); return; }
  if(act === 'fam-submit'){ famSubmit(el.getAttribute('data-b')); return; }
  if(act === 'fam-code'){ famSubmit(el.getAttribute('data-b')); return; }
  if(act === 'box-link'){ setupLinkStart(); return; }
  if(act === 'fam-again'){ famAgain(); return; }
  if(act === 'box-save'){ boxSave(); return; }
  if(act === 'box-pull'){ boxPull(true); return; }
  if(act === 'box-unlink'){
    uiConfirm('تفصل الربط من الجهاز ده؟ الاستمارات الموجودة مش هتتمسح، بس الربط بالخدمة تاني ممكن يحتاج المفتاح الأصلي.').then(function(ok){
      if(!ok) return;
      if(!KarmBox.unlink()){ alert('المتصفح ما قدرش يفصل الربط.'); return; }
      render();
    });
    return;
  }
  if(act === 'fam-copy'){ var fc = document.getElementById('famCode'); if(fc){ fc.focus(); fc.select(); copyText(fc.value); } return; }
  if(act === 'fam-add-child'){ var cbox = document.getElementById('famChildren'); if(cbox) cbox.insertAdjacentHTML('beforeend', famChildRow()); return; }
  if(act === 'fam-kid-add'){ var kbox = document.getElementById('foKids'); if(kbox) kbox.insertAdjacentHTML('beforeend', famChildRow()); return; }
  if(act === 'fam-cath'){
    var hv = document.getElementById('foCath'); if(hv) hv.value = el.getAttribute('data-v')||'';
    var sibs = el.parentNode ? el.parentNode.querySelectorAll('[data-act="fam-cath"]') : [];
    Array.prototype.forEach.call(sibs, function(b){ b.className = 'btn sm' + (b === el ? ' primary' : ''); });
    return;
  }
  if(act === 'fam-serve-add'){ var sbox2 = document.getElementById('foServes'); if(sbox2) sbox2.insertAdjacentHTML('beforeend', famServeRow({})); return; }
  if(act === 'people-cath'){
    S.peopleF = S.peopleF || {};
    S.peopleF.cath = S.peopleF.cath === '' || !S.peopleF.cath ? 'yes' : (S.peopleF.cath === 'yes' ? 'no' : '');
    saveData(); render(); return;
  }
  if(act === 'fam-ph-add'){ var pbox = document.getElementById('foPhones'); if(pbox) pbox.insertAdjacentHTML('beforeend', famPhoneRow('')); return; }
  if(act === 'fam-add-phone'){ var pbox = document.getElementById('famPhones'); if(pbox) pbox.insertAdjacentHTML('beforeend', famPhoneRow()); return; }
  if(act === 'fam-del-row'){ var rr = el.closest('.frow'); if(rr) rr.remove(); return; }
  if(act === 'goto-box'){ location.hash = '#/more'; setTimeout(function(){ var b = document.getElementById('boxSetup'); if(b) b.scrollIntoView({ block:'center' }); }, 200); return; }
  if(act === 'fam-link'){ boxLink(el.getAttribute('data-id')); return; }
  if(act === 'fam-preview'){ famPreview(); return; }
  if(act === 'fam-import'){ famImport(); return; }
  if(act === 'fam-open'){ famOpenSheet(el.getAttribute('data-req')); return; }
  if(act === 'fam-save-edits'){ famSaveEdits(el.getAttribute('data-req')); return; }
  if(act === 'fam-open-reg'){ famOpenReg(el.getAttribute('data-fid')); return; }
  if(act === 'fam-save-reg'){ famSaveReg(el.getAttribute('data-fid')); return; }
  if(act === 'fam-register'){ famRegister(el.getAttribute('data-req')); return; }
  if(act === 'fam-drop'){ famDrop(el.getAttribute('data-req')); return; }
  if(act === 'people-search'){ S.peopleQ = String((document.getElementById('peopleQ')||{}).value || '').trim(); render(); famScrollToList(); return; }
  if(act === 'people-grade'){ S.peopleF = S.peopleF || { grade:'' }; S.peopleF.grade = el.getAttribute('data-g') || ''; saveData(); render(); famScrollToList(); return; }
  if(act === 'people-fclear'){ S.peopleQ = ''; S.peopleF = { grade:'' }; saveData(); render(); famScrollToList(); return; }
  if(act === 'fam-grade'){ S.famF = S.famF || { grade:'', q:'' }; S.famF.grade = el.getAttribute('data-g') || ''; saveData(); render(); famScrollToList(); return; }
  if(act === 'fam-fq'){ S.famF = S.famF || { grade:'', q:'' }; S.famF.q = String((document.getElementById('famFq')||{}).value || '').trim(); saveData(); render(); famScrollToList(); return; }
  if(act === 'fam-fclear'){ S.famF = { grade:'', q:'' }; saveData(); render(); famScrollToList(); return; }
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
  if(ev.target && ev.target.id === 'famImpFile' && ev.target.files && ev.target.files[0]){ famImpReadFile(ev.target.files[0]); ev.target.value=''; }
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
try{ svcAutoSync(); }catch(e){}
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

/* شيت بيعرض اللينك اللي اتعمل ونوعه، بدل ما يتنسخ في الخلفية من غير ما تشوفه */
/* شيت اللينك بيفتح فورًا بحالة «بنجهز…» وبعدين يتملي في مكانه */
function showLinkSheetPending(n){
  openSheet('<div class="grab"></div><div class="sheet-head"><h3>لينك تسجيل أسرة</h3>' +
    '<button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0">' +
    '<div class="muted">اللينك ده بيفتح استمارة أسرة: اسم رب الأسرة، الأم، الأطفال، التليفونات.</div>' +
    '<div class="muted" id="linkPending" style="margin-top:6px">بنجهز اللينك…</div>' +
    '<textarea id="linkOut" readonly rows="4" dir="ltr" style="width:100%;font-size:12px;margin-top:8px"></textarea>' +
    '<div class="row" style="margin-top:8px">' +
      '<button class="btn primary sm" id="linkCopy" data-act="link-sheet-copy" disabled>انسخ اللينك</button>' +
      '<a class="btn sm" id="linkOpen" href="#" target="_blank" rel="noopener" style="pointer-events:none;opacity:.5">افتح اللينك</a>' +
      '<button class="btn sm" data-act="close-sheet">اقفل</button>' +
    '</div></div>');
}
function linkSheetFill(link, extra){
  var ta = document.getElementById('linkOut'); if(!ta) return;
  ta.value = link;
  var p = document.getElementById('linkPending');
  if(p){ p.className = 'muted'; p.textContent = extra || 'اللينك جاهز — دوس «انسخ اللينك».'; }
  var cp = document.getElementById('linkCopy'); if(cp) cp.disabled = false;
  var op = document.getElementById('linkOpen'); if(op){ op.href = link; op.style.pointerEvents = ''; op.style.opacity = '1'; }
  try{ ta.focus(); ta.select(); }catch(e){}
}
function linkSheetFail(msg){
  var p = document.getElementById('linkPending');
  if(p){ p.className = 'loc-msg bad'; p.textContent = msg; }
}
function showLinkSheet(kind, link, extra){
  var isFam = (kind === 'fam');
  var title = isFam ? 'لينك تسجيل أسرة' : 'لينك تعبئة الكاهن';
  var desc = isFam
    ? 'اللينك ده بيفتح استمارة أسرة: اسم رب الأسرة، الأم، الأطفال، التليفونات.'
    : 'اللينك ده بيفتح استمارة كنيسة: بيانات الرعية والأعداد والخدمات.';
  var html = '<div class="grab"></div><div class="sheet-head"><h3>'+title+'</h3>' +
    '<button class="xclose" data-act="close-sheet" aria-label="إغلاق">✕</button></div>' +
    '<div class="card" style="margin:0"><div class="muted">'+desc+'</div>' +
    (extra ? '<div class="muted" style="margin-top:4px">'+esc(extra)+'</div>' : '') +
    '<textarea id="linkOut" readonly rows="'+(isFam?4:5)+'" dir="ltr" style="width:100%;font-size:12px;margin-top:8px">'+esc(link)+'</textarea>' +
    '<div class="row" style="margin-top:8px">' +
      '<button class="btn primary sm" data-act="link-sheet-copy">انسخ اللينك</button>' +
      '<a class="btn sm" href="'+esc(String(link||'').split('\n')[0])+'" target="_blank" rel="noopener">افتح اللينك</a>' +
      '<button class="btn sm" data-act="close-sheet">اقفل</button>' +
    '</div></div>';
  openSheet(html);
  var ta = document.getElementById('linkOut');
  if(ta){ try{ ta.focus(); ta.select(); }catch(e){} }
}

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
  rec.sentAt = Date.now();
  saveData();
  render();
  showLinkSheet('church', link, 'لـ«' + n.name + '» — صالح ' + (days||FILL_DAYS_DEFAULT) + ' يوم');
}
function fillAllLinks(){
  var nodes = S.nodes.filter(function(n){ return n.type !== 'region'; });
  if(!nodes.length){ alert('مفيش قرى أو مراكز لسه.'); return; }
  var lines = nodes.map(function(n){ fillRec(n, FILL_DAYS_DEFAULT); return n.name + ': ' + fillLink(n, FILL_DAYS_DEFAULT); });
  saveData();
  render();
  showLinkSheet('church', lines.join('\n'), 'لينكات ' + nodes.length + ' رعية — كل واحد صالح ' + FILL_DAYS_DEFAULT + ' يوم');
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
  var attSun = String(val('fAttSun')||'').trim(), attFeast = String(val('fAttFeast')||'').trim();
  var att = { sun: attSun === '' ? null : Number(arNum(attSun)), feast: attFeast === '' ? null : Number(arNum(attFeast)),
    period: String(val('fAttPeriod')||'').trim() };
  var relig = [];
  document.querySelectorAll('#fillMon .religrow').forEach(function(row){
    var ro = (row.querySelector('.f-ro').value||'').trim();
    var rn = (row.querySelector('.f-rn').value||'').trim();
    var rr = (row.querySelector('.f-rr').value||'').trim();
    if(ro || rn) relig.push({ o:ro, n:rn, r:rr });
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
    relig: relig, att: att, consecrated: cons, cm: cm,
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
    if(k === 'att'){
      if(v && (attNum(v.sun) !== null || attNum(v.feast) !== null || String(v.period||'').trim())) o[k] = v;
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
  if(!data.who) data.who = '';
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
  if(/^KAMF-/i.test(raw)){ alert('ده كود استمارة أسرة، مش كنيسة. استخدم «استيراد أسرة» من «المزيد».'); return; }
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
  if(d.att && typeof d.att === 'object'){
    n.att = { sun: attNum(d.att.sun), feast: attNum(d.att.feast), period: String(d.att.period||'').trim() };
  }
  if(d.relig){
    n.relig = d.relig.map(function(x){ return { o:String((x&&x.o)||'').trim(), n:String((x&&x.n)||'').trim(), r:String((x&&x.r)||'').trim() }; })
      .filter(function(x){ return x.o || x.n; });
    n.monasteries = [];
  } else if(d.monasteries){ n.monasteries = d.monasteries.slice(); }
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
