/* ULK MBA Portal: department extras.
   - Lecturers table (name, course module, date started)
   - Course materials list with Read (view only) and Download buttons
   Data lives in dept-data.js. Pages need two empty boxes: id="ulk-lecturers" and id="ulk-materials". */
(function(){
  'use strict';
  var CDN='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';

  var CSS=`
.ulkx{font-family:"Segoe UI",system-ui,-apple-system,Arial,sans-serif;color:#0b2545;line-height:1.45}
.ulkx *{box-sizing:border-box}
.ulkx-empty{padding:22px;border:2px dashed #c9d6e8;border-radius:12px;color:#5b6b82;text-align:center;background:#f6f9fd}
.ulkx-tbl{width:100%;border-collapse:separate;border-spacing:0;border:1px solid #d6e0ee;border-radius:12px;overflow:hidden;background:#fff}
.ulkx-tbl th{background:#0b2545;color:#fde9a8;text-align:left;font-size:13px;letter-spacing:.06em;text-transform:uppercase;padding:12px 14px}
.ulkx-tbl td{padding:14px;border-top:1px solid #e3eaf5;font-size:15px;vertical-align:top}
.ulkx-tbl tbody tr:nth-child(even) td{background:#f6f9fd}
.ulkx-tbl .n{width:48px;font-weight:700;color:#c9972e}
.ulkx-tbl .nm{font-weight:700}
.ulkx-tbl .dt{white-space:nowrap}
@media(max-width:640px){
 .ulkx-tbl thead{display:none}
 .ulkx-tbl,.ulkx-tbl tbody,.ulkx-tbl tr,.ulkx-tbl td{display:block;width:100%}
 .ulkx-tbl tr{border-top:1px solid #d6e0ee;padding:6px 0}
 .ulkx-tbl td{border:0!important;padding:5px 14px;background:transparent!important}
 .ulkx-tbl td::before{content:attr(data-l);display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#5b6b82}
 .ulkx-tbl .n{display:none}
}
.ulkx-grp{border:1px solid #d6e0ee;border-radius:14px;overflow:hidden;background:#fff;margin:0 0 16px}
.ulkx-gh{display:flex;align-items:center;gap:10px;padding:14px 16px;background:#0b2545;color:#fde9a8;font-weight:700;font-size:17px}
.ulkx-gh small{margin-left:auto;font-size:12px;font-weight:600;color:#d4af37;letter-spacing:.06em;text-transform:uppercase}
.ulkx-row{display:flex;align-items:center;gap:14px;padding:14px 16px;border-top:1px solid #e3eaf5;flex-wrap:wrap}
.ulkx-grp .ulkx-row:first-of-type{border-top:0}
.ulkx-ic{flex:none;width:40px;height:40px;border-radius:10px;background:#fdecea;color:#c0392b;display:grid;place-items:center;font-weight:800;font-size:11px;letter-spacing:.04em}
.ulkx-tx{flex:1;min-width:180px}
.ulkx-tx b{display:block;font-size:15px}
.ulkx-tx span{font-size:12.5px;color:#5b6b82}
.ulkx-bt{display:flex;gap:8px;flex-wrap:wrap}
.ulkx-btn{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:10px;padding:10px 16px;font:700 14px "Segoe UI",Arial,sans-serif;cursor:pointer;text-decoration:none;min-height:42px}
.ulkx-read{background:#0b2545;color:#fff}
.ulkx-dl{background:linear-gradient(#f6d985,#c9972e);color:#2a1a00}
.ulkx-btn:hover{filter:brightness(1.1)}
.ulkx-btn:focus-visible,.ulkx-b:focus-visible,.ulkx-x:focus-visible,.ulkx-sc:focus-visible{outline:3px solid #d4af37;outline-offset:2px}

.ulkx-rd{position:fixed;inset:0;z-index:2147483600;background:#071a33;display:none;flex-direction:column;font-family:"Segoe UI",Arial,sans-serif}
.ulkx-rd.open{display:flex}
.ulkx-bar{flex:none;display:flex;align-items:center;gap:12px;padding:10px 14px;background:#0b2545;border-bottom:3px solid #d4af37;color:#fde9a8}
.ulkx-ttl{flex:1;min-width:0;font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ulkx-ctl{display:flex;align-items:center;gap:8px;flex:none}
.ulkx-pg{font-size:13px;color:#cbd8ea;min-width:84px;text-align:right}
.ulkx-b{border:0;border-radius:8px;width:34px;height:34px;background:rgba(253,233,168,.15);color:#fde9a8;font-size:20px;line-height:1;cursor:pointer}
.ulkx-x{border:0;border-radius:50%;width:34px;height:34px;background:#e11d48;color:#fff;font-size:20px;line-height:1;cursor:pointer}
.ulkx-sc{flex:1;overflow:auto;padding:14px 10px 40px;outline:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.ulkx-pages{display:flex;flex-direction:column;align-items:center;gap:12px}
.ulkx-pgw{background:#fff;box-shadow:0 8px 24px -10px rgba(0,0,0,.7);border-radius:4px;overflow:hidden;flex:none}
.ulkx-pgw canvas{display:block}
.ulkx-msg{color:#cbd8ea;text-align:center;padding:40px 16px;font-size:15px}
.ulkx-msg a{color:#fde9a8}
@media print{.ulkx-rd{display:none!important}}
`;

  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function addCss(){
    if(document.getElementById('ulkx-css'))return;
    var s=document.createElement('style');s.id='ulkx-css';s.textContent=CSS;document.head.appendChild(s);
  }

  /* ---------------- Lecturers table ---------------- */
  function renderLecturers(host,list){
    addCss();host.innerHTML='';host.classList.add('ulkx');
    if(!list||!list.length){host.appendChild(el('div','ulkx-empty','No lecturers have been added for this department yet.'));return}
    var t=el('table','ulkx-tbl'),th=el('thead'),hr=el('tr');
    ['No.','Lecturer name','Course module','Started lecturing (day/month/year)'].forEach(function(h){hr.appendChild(el('th',null,h))});
    th.appendChild(hr);t.appendChild(th);
    var tb=el('tbody');
    list.forEach(function(r,i){
      var tr=el('tr'),a=el('td','n',String(i+1)),b=el('td','nm',r.name),c=el('td',null,r.course),d=el('td','dt',r.started);
      b.setAttribute('data-l','Lecturer name');c.setAttribute('data-l','Course module');d.setAttribute('data-l','Started lecturing');
      [a,b,c,d].forEach(function(x){tr.appendChild(x)});tb.appendChild(tr);
    });
    t.appendChild(tb);host.appendChild(t);
  }

  /* ---------------- Course materials ---------------- */
  function renderMaterials(host,groups){
    addCss();host.innerHTML='';host.classList.add('ulkx');
    if(!groups||!groups.length){host.appendChild(el('div','ulkx-empty','No course materials have been added for this department yet.'));return}
    groups.forEach(function(g){
      var box=el('div','ulkx-grp'),h=el('div','ulkx-gh');
      h.appendChild(el('span',null,g.title));
      h.appendChild(el('small',null,g.files.length+(g.files.length===1?' document':' documents')));
      box.appendChild(h);
      g.files.forEach(function(f){
        var row=el('div','ulkx-row'),ic=el('div','ulkx-ic','PDF'),tx=el('div','ulkx-tx'),bt=el('div','ulkx-bt');
        tx.appendChild(el('b',null,f.name));if(f.meta)tx.appendChild(el('span',null,f.meta));
        var rd=el('button','ulkx-btn ulkx-read','Read');rd.type='button';
        rd.setAttribute('aria-label','Read '+f.name+' (view only)');
        rd.addEventListener('click',function(){openReader(f.name,f.url,rd)});
        var dl=el('a','ulkx-btn ulkx-dl','Download');dl.href=f.url;dl.setAttribute('download','');
        dl.setAttribute('aria-label','Download '+f.name);
        bt.appendChild(rd);bt.appendChild(dl);
        row.appendChild(ic);row.appendChild(tx);row.appendChild(bt);box.appendChild(row);
      });
      host.appendChild(box);
    });
  }

  /* ---------------- Read-only PDF reader (pages are drawn as pictures: no text layer, no save button) ---------------- */
  var libP=null,R=null;
  function loadLib(){
    if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
    if(libP)return libP;
    libP=new Promise(function(res,rej){
      var s=document.createElement('script');s.src=CDN+'pdf.min.js';
      s.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc=CDN+'pdf.worker.min.js';res(window.pdfjsLib)};
      s.onerror=function(){libP=null;rej(new Error('lib'))};
      document.head.appendChild(s);
    });
    return libP;
  }
  function buildReader(){
    if(R)return R;addCss();
    var o=el('div','ulkx-rd');o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-hidden','true');o.setAttribute('aria-label','Document reader, view only');
    var bar=el('div','ulkx-bar'),ttl=el('div','ulkx-ttl'),ctl=el('div','ulkx-ctl'),pg=el('span','ulkx-pg');pg.setAttribute('aria-live','polite');
    var out=el('button','ulkx-b','\u2212');out.type='button';out.setAttribute('aria-label','Zoom out');
    var inn=el('button','ulkx-b','+');inn.type='button';inn.setAttribute('aria-label','Zoom in');
    var x=el('button','ulkx-x','\u00D7');x.type='button';x.setAttribute('aria-label','Close reader');
    [pg,out,inn,x].forEach(function(c){ctl.appendChild(c)});bar.appendChild(ttl);bar.appendChild(ctl);
    var sc=el('div','ulkx-sc');sc.tabIndex=0;var msg=el('div','ulkx-msg'),pages=el('div','ulkx-pages');sc.appendChild(msg);sc.appendChild(pages);
    o.appendChild(bar);o.appendChild(sc);document.body.appendChild(o);
    R={o:o,ttl:ttl,pg:pg,sc:sc,msg:msg,pages:pages,doc:null,list:[],W:900,ratio:0.5625,opener:null,tick:0,gen:0};
    x.addEventListener('click',closeReader);
    out.addEventListener('click',function(){zoom(0.85)});
    inn.addEventListener('click',function(){zoom(1.18)});
    o.addEventListener('keydown',function(e){
      if(e.key==='Escape'){e.preventDefault();closeReader()}
      else if(e.key==='+'||e.key==='='){zoom(1.18)}
      else if(e.key==='-'){zoom(0.85)}
    });
    o.addEventListener('contextmenu',function(e){e.preventDefault()});
    o.addEventListener('dragstart',function(e){e.preventDefault()});
    sc.addEventListener('scroll',function(){
      if(R.tick)return;
      R.tick=(window.requestAnimationFrame||setTimeout)(function(){R.tick=0;update()},0);
    });
    window.addEventListener('keydown',function(e){
      if(R&&R.o.classList.contains('open')&&(e.ctrlKey||e.metaKey)&&(e.key==='s'||e.key==='p'))e.preventDefault();
    });
    return R;
  }
  function setMsg(html){R.msg.innerHTML=html;R.msg.style.display=html?'':'none'}
  function openReader(title,url,opener){
    var r=buildReader();
    r.gen++;var gen=r.gen;
    r.opener=opener||null;r.ttl.textContent=title;r.pages.innerHTML='';r.list=[];r.pg.textContent='';
    r.o.classList.add('open');r.o.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow='hidden';
    r.sc.focus();
    setMsg('Loading document\u2026');
    loadLib().then(function(lib){return lib.getDocument({url:url}).promise}).then(function(doc){
      if(gen!==r.gen){if(doc.destroy)doc.destroy();return}
      r.doc=doc;
      return doc.getPage(1).then(function(p){
        if(gen!==r.gen)return;
        var vp=p.getViewport({scale:1});r.ratio=vp.height/vp.width;
        r.W=Math.max(300,Math.min(960,(r.sc.clientWidth||960)-24));
        setMsg('');
        for(var n=1;n<=doc.numPages;n++){
          var w=el('div','ulkx-pgw'),c=document.createElement('canvas');w.appendChild(c);
          w.style.width=r.W+'px';w.style.height=Math.round(r.W*r.ratio)+'px';r.pages.appendChild(w);
          r.list.push({n:n,wrap:w,canvas:c,done:false,busy:false});
        }
        update();
      });
    }).catch(function(){
      if(gen!==r.gen)return;
      setMsg('This document could not be opened here.<br><a href="'+url+'" target="_blank" rel="noopener">Open it in a new tab</a>');
    });
  }
  function closeReader(){
    if(!R)return;
    R.gen++;R.o.classList.remove('open');R.o.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow='';
    if(R.doc&&R.doc.destroy){try{R.doc.destroy()}catch(e){}}
    R.doc=null;R.pages.innerHTML='';R.list=[];
    if(R.opener&&R.opener.focus)R.opener.focus();
  }
  function zoom(f){
    if(!R||!R.list.length)return;
    var center=R.sc.scrollTop/(R.sc.scrollHeight||1);
    R.W=Math.max(280,Math.min(2000,Math.round(R.W*f)));
    R.list.forEach(function(p){
      p.done=false;p.canvas.width=0;p.canvas.height=0;
      p.wrap.style.width=R.W+'px';p.wrap.style.height=Math.round(R.W*R.ratio)+'px';
    });
    R.sc.scrollTop=center*R.sc.scrollHeight;
    update();
  }
  function update(){
    if(!R||!R.list.length)return;
    var top=R.sc.getBoundingClientRect(),h=R.sc.clientHeight||window.innerHeight,mid=top.top+h/2,best=1,bd=1e12;
    R.list.forEach(function(p){
      var b=p.wrap.getBoundingClientRect(),rel=b.top-top.top;
      var near=rel<h+900&&rel+b.height>-900,far=rel>h+3500||rel+b.height<-3500;
      if(near&&!p.done&&!p.busy)renderPage(p);
      else if(far&&p.done){p.done=false;p.canvas.width=0;p.canvas.height=0}
      var d=Math.abs(b.top+b.height/2-mid);if(d<bd){bd=d;best=p.n}
    });
    R.pg.textContent='Page '+best+' of '+R.list.length;
  }
  function renderPage(p){
    var gen=R.gen,doc=R.doc;p.busy=true;
    doc.getPage(p.n).then(function(page){
      if(gen!==R.gen)return;
      var v1=page.getViewport({scale:1}),cssW=R.W,dpr=Math.min(window.devicePixelRatio||1,2),vp=page.getViewport({scale:cssW/v1.width*dpr});
      var cnv=p.canvas;cnv.width=Math.floor(vp.width);cnv.height=Math.floor(vp.height);
      cnv.style.width=cssW+'px';cnv.style.height=Math.round(vp.height/dpr)+'px';
      p.wrap.style.width=cssW+'px';p.wrap.style.height=Math.round(vp.height/dpr)+'px';
      return page.render({canvasContext:cnv.getContext('2d'),viewport:vp}).promise.then(function(){if(gen===R.gen)p.done=true});
    }).catch(function(){}).then(function(){p.busy=false});
  }

  /* ---------------- start-up ---------------- */
  function mount(){
    var key=(location.pathname.split('/').pop()||'').replace(/\.html?$/i,'');
    var D=(window.ULK_DEPT_DATA||{})[key]||{};
    var L=document.getElementById('ulk-lecturers'),M=document.getElementById('ulk-materials');
    if(L)renderLecturers(L,D.lecturers);
    if(M)renderMaterials(M,D.materials);
  }
  window.ULKDept={mount:mount,renderLecturers:renderLecturers,renderMaterials:renderMaterials,openReader:openReader,closeReader:closeReader};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
