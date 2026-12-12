/* صندوق استمارات المطرانية: نقل فقط، بدون أي عنوان أو مفتاح ثابت في الكود. */
(function(g){
  'use strict';
  var SKEY = KEY + ':mailbox-v1';
  function conf(){ try{ return JSON.parse(localStorage.getItem(SKEY)||'null'); }catch(e){ return null; } }
  function saveConf(c){ try{ localStorage.setItem(SKEY, JSON.stringify(c)); return true; }catch(e){ return false; } }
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
    endpoint: endpoint,
    has: function(){ return !!conf(); },
    check: function(){ return owner({ action:'pull', check:true }); },
    issue: function(village, kind, days){ return owner({ action:'issue', village:village, kind:kind, days:days }); },
    pull: function(after){ return owner({ action:'pull', after: after||0 }); },
    submit: function(cap, request, data, url){ return post({ action:'submit', cap:cap, request:request, data:data }, 20000, url); }
  };
})(window);
