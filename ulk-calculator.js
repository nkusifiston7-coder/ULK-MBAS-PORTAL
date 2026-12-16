/* ULK MBA Portal: scientific calculator (Imigongo-inspired, Rwandan colours).
   Add this line before </body> on any page:  <script src="ulk-calculator.js"></script> */
(function(){
  if(document.getElementById('rwc'))return;
  try{if(window.top!==window&&window.top.document.getElementById('rwc'))return}catch(e){}
  function start(){
    var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&display=swap';document.head.appendChild(l);
    var s=document.createElement('style');
    s.textContent=`.rwc{--ink:#16110e;--clay:#b5381f;--clay2:#85270f;--cream:#f6ead2;--sand:#e5d3ad;--gold:#f2b705;
--pat:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Crect width='28' height='28' fill='%23b5381f'/%3E%3Cpath d='M14 1 27 14 14 27 1 14Z' fill='%23111'/%3E%3Cpath d='M14 6 22 14 14 22 6 14Z' fill='%23f6ead2'/%3E%3Cpath d='M14 10 18 14 14 18 10 14Z' fill='%23b5381f'/%3E%3C/svg%3E");
font-family:"Outfit",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--cream);line-height:1.2}
.rwc *{box-sizing:border-box}
.rwc-panel{position:fixed;right:18px;top:50%;transform:translateY(-50%);width:min(336px,calc(100vw - 24px));max-height:calc(100vh - 20px);overflow-y:auto;z-index:2147483000;background:var(--ink);border:2px solid var(--clay);border-radius:20px;box-shadow:0 28px 60px -20px rgba(0,0,0,.7),0 0 0 4px rgba(246,234,210,.08);transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .25s,visibility .35s;outline:none;scrollbar-width:none}
.rwc[data-open="false"] .rwc-panel{transform:translate(calc(100% + 40px),-50%);opacity:0;visibility:hidden;pointer-events:none}
.rwc-band{height:28px;background:var(--pat) center/28px 28px repeat-x}
.rwc-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px 2px}
.rwc-head b{display:block;font-size:15px;font-weight:700;letter-spacing:.02em}
.rwc-head small{color:var(--gold);font-size:10.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
.rwc-x{all:unset;cursor:pointer;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:rgba(246,234,210,.1);font-size:20px;line-height:1;color:var(--cream)}
.rwc-screen{margin:8px 12px 0;padding:10px 14px 12px;border-radius:14px;background:linear-gradient(180deg,#0e0a08,#1b130f);border:1px solid rgba(242,183,5,.35);box-shadow:inset 0 2px 10px rgba(0,0,0,.6)}
.rwc-top{display:flex;justify-content:space-between;align-items:center;min-height:22px}
.rwc-mode{all:unset;cursor:pointer;font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--gold);border:1px solid rgba(242,183,5,.5);border-radius:999px;padding:3px 9px}
.rwc-hint{font-size:10px;color:rgba(246,234,210,.45);letter-spacing:.08em}
.rwc-expr{min-height:20px;font-size:14px;color:var(--sand);opacity:.85;text-align:right;overflow-x:auto;white-space:nowrap;scrollbar-width:none;margin-top:4px}
.rwc-res{all:unset;display:block;width:100%;cursor:pointer;text-align:right;font-size:34px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--cream);margin-top:2px;overflow:hidden;white-space:nowrap}
.rwc-res.dim{color:rgba(246,234,210,.62)}
.rwc-res.err{color:#ff9577}
.rwc-keys{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:12px}
.rwc-k{all:unset;box-sizing:border-box;cursor:pointer;display:grid;place-items:center;height:clamp(34px,5.2vh,46px);border-radius:11px;font-size:clamp(13px,1.9vh,16px);font-weight:600;user-select:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--sh,#000);transition:transform .06s,box-shadow .06s,filter .15s}
.rwc-k sup{font-size:.62em;line-height:0;margin-left:1px;vertical-align:super}
.rwc-k.num{background:var(--cream);color:var(--ink);--sh:#c3ad7f;font-size:clamp(15px,2.3vh,19px)}
.rwc-k.fn{background:#2b2019;color:var(--gold);--sh:#0b0705}
.rwc-k.fn[aria-pressed="true"]{background:var(--gold);color:var(--ink);--sh:#a67c00}
.rwc-k.op{background:var(--clay);color:#fff;--sh:var(--clay2);font-size:clamp(16px,2.4vh,20px)}
.rwc-k.ac{background:var(--clay2);color:var(--cream);--sh:#4d1608}
.rwc-k.eq{background:var(--gold);color:var(--ink);--sh:#a67c00;font-size:clamp(17px,2.6vh,22px)}
.rwc-k:active{transform:translateY(2px);box-shadow:0 1px 0 var(--sh,#000)}
@media (hover:hover){.rwc-k:hover{filter:brightness(1.1)}}
.rwc-k:focus-visible,.rwc-x:focus-visible,.rwc-mode:focus-visible,.rwc-res:focus-visible,.rwc-fab:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.rwc-fab{all:unset;cursor:pointer;position:fixed;right:0;top:50%;transform:translateY(-50%);width:54px;height:66px;border-radius:18px 0 0 18px;background:var(--clay);border-left:4px solid var(--gold);color:var(--cream);display:grid;place-items:center;z-index:2147483000;box-shadow:-6px 8px 24px -8px rgba(0,0,0,.6);transition:width .2s}
.rwc-fab:hover{width:60px}
.rwc[data-open="true"] .rwc-fab{display:none}
@media (prefers-reduced-motion:reduce){.rwc-panel,.rwc-k,.rwc-fab{transition:none}}
@media print{.rwc{display:none}}`;
    document.head.appendChild(s);
    var d=document.createElement('div');
    d.innerHTML=`<div class="rwc" id="rwc" data-open="false">
  <button class="rwc-fab" id="rwcFab" type="button" aria-label="Open scientific calculator" aria-expanded="false">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><rect x="8" y="5.5" width="8" height="4" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/></svg>
  </button>
  <section class="rwc-panel" id="rwcPanel" role="dialog" aria-label="Scientific calculator" tabindex="-1">
    <div class="rwc-band" aria-hidden="true"></div>
    <header class="rwc-head">
      <div><b>Scientific Calculator</b><small>ULK MBA Portal</small></div>
      <button class="rwc-x" id="rwcClose" type="button" aria-label="Close calculator">&times;</button>
    </header>
    <div class="rwc-screen">
      <div class="rwc-top"><button class="rwc-mode" id="rwcMode" type="button" aria-label="Switch between degrees and radians">DEG</button><span class="rwc-hint">TAP RESULT TO COPY</span></div>
      <div class="rwc-expr" id="rwcExpr">&nbsp;</div>
      <button class="rwc-res" id="rwcRes" type="button" aria-live="polite">0</button>
    </div>
    <div class="rwc-keys" id="rwcKeys"></div>
    <div class="rwc-band" aria-hidden="true"></div>
  </section>
</div>`;
    document.body.appendChild(d.firstElementChild);
(function(){
  var root=document.getElementById('rwc'); if(!root) return;
  var $=function(id){return document.getElementById(id)};
  var panel=$('rwcPanel'),fab=$('rwcFab'),keysEl=$('rwcKeys'),exprEl=$('rwcExpr'),resEl=$('rwcRes'),modeEl=$('rwcMode');
  var S={expr:'',ans:0,deg:true,shift:false,done:false,shown:'0',err:false};

  /* ---------- maths ---------- */
  function need(c){if(!c)throw new Error('math')}
  var D2R=Math.PI/180;
  function rad(x){return S.deg?x*D2R:x}
  function deg(x){return S.deg?x/D2R:x}
  function snap(x){return Math.abs(x)<1e-14?0:x}
  var F={
    sin:function(x){return snap(Math.sin(rad(x)))},
    cos:function(x){return snap(Math.cos(rad(x)))},
    tan:function(x){need(Math.abs(Math.cos(rad(x)))>1e-14);return snap(Math.tan(rad(x)))},
    asin:function(x){need(Math.abs(x)<=1);return deg(Math.asin(x))},
    acos:function(x){need(Math.abs(x)<=1);return deg(Math.acos(x))},
    atan:function(x){return deg(Math.atan(x))},
    ln:function(x){need(x>0);return Math.log(x)},
    log:function(x){need(x>0);return Math.log10(x)},
    sqrt:function(x){need(x>=0);return Math.sqrt(x)},
    cbrt:function(x){return Math.cbrt(x)}
  };
  var FN={'sin':'sin','cos':'cos','tan':'tan','sin⁻¹':'asin','cos⁻¹':'acos','tan⁻¹':'atan','ln':'ln','log':'log','√':'sqrt','∛':'cbrt'};
  var RE=/(\d+\.?\d*|\.\d+|sin⁻¹|cos⁻¹|tan⁻¹|sin|cos|tan|ln|log|Ans|π|e|√|∛|[+\-−×÷*\/^()!%])/y;
  function lex(s){
    var out=[],m,i=0;
    while(i<s.length){
      RE.lastIndex=i;m=RE.exec(s);need(m);i=RE.lastIndex;
      var v=m[1],prev=out[out.length-1],tok;
      if(/^[\d.]/.test(v))tok={t:'n',v:parseFloat(v)};
      else if(v==='π')tok={t:'n',v:Math.PI};
      else if(v==='e')tok={t:'n',v:Math.E};
      else if(v==='Ans')tok={t:'n',v:S.ans};
      else if(FN[v])tok={t:'f',v:FN[v]};
      else if(v==='!'||v==='%')tok={t:'p',v:v};
      else if(v==='('||v===')')tok={t:v};
      else tok={t:'o',v:v==='−'?'-':v==='×'?'*':v==='÷'?'/':v};
      if(prev&&(prev.t==='n'||prev.t===')'||prev.t==='p')&&(tok.t==='n'||tok.t==='f'||tok.t==='('))out.push({t:'o',v:'*'});
      out.push(tok);
    }
    return out;
  }
  function fact(n){need(n>=0&&n<=170&&Math.floor(n)===n);var r=1;for(var k=2;k<=n;k++)r*=k;return r}
  function run(tk){
    var i=0;
    function isO(v){var t=tk[i];return t&&t.t==='o'&&v.indexOf(t.v)>=0}
    function expr(){var v=term();while(isO('+-')){var o=tk[i++].v,r=term();v=o==='+'?v+r:v-r}return v}
    function term(){var v=un();while(isO('*/')){var o=tk[i++].v,r=un();if(o==='/'){need(r!==0);v/=r}else v*=r}return v}
    function un(){if(isO('+-')){var o=tk[i++].v,v=un();return o==='-'?-v:v}return pw()}
    function pw(){var b=post();if(isO('^')){i++;b=Math.pow(b,un())}return b}
    function post(){var v=prim();while(tk[i]&&tk[i].t==='p'){var p=tk[i++].v;v=p==='%'?v/100:fact(v)}return v}
    function prim(){
      var t=tk[i++];need(t);
      if(t.t==='n')return t.v;
      if(t.t==='('){var v=expr();if(tk[i]&&tk[i].t===')')i++;return v}
      if(t.t==='f'){need(tk[i]&&tk[i].t==='(');i++;var a=expr();if(tk[i]&&tk[i].t===')')i++;return F[t.v](a)}
      throw new Error('syntax');
    }
    var r=expr();need(i===tk.length);need(isFinite(r));return r;
  }
  function fmt(v){
    if(v===0)v=0;
    var a=Math.abs(v);
    if(a!==0&&(a>=1e12||a<1e-7))return v.toExponential(8).replace(/\.?0+e/,'e');
    return String(Number(v.toPrecision(12)));
  }

  /* ---------- display ---------- */
  function render(){
    exprEl.textContent=(S.expr||'\u00a0')+(S.done?' =':'');
    exprEl.scrollLeft=exprEl.scrollWidth;
    resEl.textContent=S.err?'Math error':S.shown;
    resEl.className='rwc-res'+(S.err?' err':'')+((!S.done&&S.expr&&!S.err)?' dim':'');
    var n=resEl.textContent.length;
    resEl.style.fontSize=n>16?'20px':n>13?'25px':n>10?'30px':'';
    modeEl.textContent=S.deg?'DEG':'RAD';
  }
  function preview(){
    S.err=false;
    if(!S.expr){S.shown='0';return}
    try{S.shown=fmt(run(lex(S.expr)))}catch(e){}
  }

  /* ---------- input ---------- */
  function kind(t){
    var c=t[0];
    if(/\d/.test(c))return'num';
    if(c==='.')return'dot';
    if(c==='π'||c==='e'||c==='A')return'const';
    if(c==='(')return'open';
    if(c===')')return'close';
    if(c==='!'||c==='%'||(c==='^'&&t.length>1))return'post';
    if('+−×÷^'.indexOf(c)>=0)return'op';
    return'func';
  }
  function ins(t){
    var k=kind(t);
    if(S.done){if(k==='close')return;S.expr=(k==='op'||k==='post')?'Ans':'';S.done=false}
    if(S.expr.length>100)return;
    var last=S.expr.slice(-1);
    if(k==='dot'){var seg=S.expr.split(/[^0-9.]/).pop();if(seg.indexOf('.')>=0)return;if(!seg)t='0.'}
    if(k==='op'){
      if(!S.expr){if(t!=='−')S.expr='Ans'}
      else if('+−×÷^'.indexOf(last)>=0){if(!(t==='−'&&'×÷^'.indexOf(last)>=0))S.expr=S.expr.slice(0,-1)}
    }
    if(k==='post'&&!S.expr)return;
    S.expr+=t;preview();render();
  }
  var DELRE=/(sin⁻¹\(|cos⁻¹\(|tan⁻¹\(|sin\(|cos\(|tan\(|ln\(|log\(|√\(|∛\(|e\^\(|10\^\(|\^\(-1\)|Ans|[\s\S])$/;
  function doDel(){if(S.done){S.done=false;S.expr=''}else S.expr=S.expr.replace(DELRE,'');preview();render()}
  function doAc(){S.expr='';S.done=false;S.shift=false;refreshShift();preview();render()}
  function doEq(){
    if(!S.expr||S.done)return;
    try{var v=run(lex(S.expr));S.ans=v;S.shown=fmt(v);S.err=false;S.done=true}catch(e){S.err=true}
    render();
  }

  /* ---------- keys ---------- */
  function n(d){return{l:d,i:d,c:'num'}}
  var KEYS=[
    {l:'2nd',f:'shift',c:'fn',a:'Second function'},
    {l:'sin',ls:'sin<sup>−1</sup>',i:'sin(',is:'sin⁻¹(',c:'fn',a:'Sine'},
    {l:'cos',ls:'cos<sup>−1</sup>',i:'cos(',is:'cos⁻¹(',c:'fn',a:'Cosine'},
    {l:'tan',ls:'tan<sup>−1</sup>',i:'tan(',is:'tan⁻¹(',c:'fn',a:'Tangent'},
    {l:'AC',f:'ac',c:'ac',a:'All clear'},
    {l:'π',i:'π',c:'fn',a:'Pi'},
    {l:'ln',ls:'e<sup>x</sup>',i:'ln(',is:'e^(',c:'fn',a:'Natural logarithm'},
    {l:'log',ls:'10<sup>x</sup>',i:'log(',is:'10^(',c:'fn',a:'Logarithm base 10'},
    {l:'√',ls:'∛',i:'√(',is:'∛(',c:'fn',a:'Square root'},
    {l:'DEL',f:'del',c:'fn',a:'Delete'},
    {l:'x<sup>2</sup>',ls:'x<sup>3</sup>',i:'^2',is:'^3',c:'fn',a:'Square'},
    {l:'x<sup>y</sup>',i:'^',c:'fn',a:'Power'},
    {l:'(',i:'(',c:'fn',a:'Open bracket'},
    {l:')',i:')',c:'fn',a:'Close bracket'},
    {l:'÷',i:'÷',c:'op',a:'Divide'},
    {l:'n!',i:'!',c:'fn',a:'Factorial'},n('7'),n('8'),n('9'),{l:'×',i:'×',c:'op',a:'Multiply'},
    {l:'1/x',i:'^(-1)',c:'fn',a:'Reciprocal'},n('4'),n('5'),n('6'),{l:'−',i:'−',c:'op',a:'Subtract'},
    {l:'e',i:'e',c:'fn',a:'Euler number'},n('1'),n('2'),n('3'),{l:'+',i:'+',c:'op',a:'Add'},
    {l:'Ans',i:'Ans',c:'fn',a:'Previous answer'},n('0'),{l:'.',i:'.',c:'num',a:'Decimal point'},{l:'%',i:'%',c:'fn',a:'Percent'},{l:'=',f:'eq',c:'eq',a:'Equals'}
  ];
  function refreshShift(){
    KEYS.forEach(function(k){
      if(k.ls)k.el.innerHTML=S.shift?k.ls:k.l;
      if(k.f==='shift')k.el.setAttribute('aria-pressed',S.shift?'true':'false');
    });
  }
  KEYS.forEach(function(k){
    var b=document.createElement('button');
    b.type='button';b.className='rwc-k '+k.c;b.innerHTML=k.l;
    if(k.a)b.setAttribute('aria-label',k.a);
    if(k.f==='shift')b.setAttribute('aria-pressed','false');
    b.addEventListener('click',function(){
      if(k.f==='shift'){S.shift=!S.shift;refreshShift();return}
      if(k.f==='ac')return doAc();
      if(k.f==='del')return doDel();
      if(k.f==='eq')return doEq();
      var t=(S.shift&&k.is)?k.is:k.i;
      if(S.shift){S.shift=false;refreshShift()}
      ins(t);
    });
    keysEl.appendChild(b);k.el=b;
  });

  /* ---------- open / close, degrees, copy, keyboard ---------- */
  function setOpen(o,focus){
    root.setAttribute('data-open',o?'true':'false');
    fab.setAttribute('aria-expanded',o?'true':'false');
    if(o&&focus)setTimeout(function(){panel.focus({preventScroll:true})},60);
    if(!o&&panel.contains(document.activeElement))fab.focus();
  }
  fab.addEventListener('click',function(){setOpen(true,true)});
  $('rwcClose').addEventListener('click',function(){setOpen(false)});
  modeEl.addEventListener('click',function(){
    S.deg=!S.deg;
    if(S.done){S.done=false;doEq()}else{preview();render()}
  });
  resEl.addEventListener('click',function(){
    if(S.err||!navigator.clipboard)return;
    navigator.clipboard.writeText(resEl.textContent).then(function(){
      exprEl.textContent='Copied';setTimeout(render,900);
    },function(){});
  });
  var MAP={'-':'−','*':'×','x':'×','X':'×','/':'÷','p':'π','s':'sin(','c':'cos(','t':'tan(','l':'ln(','r':'√(','e':'e'};
  panel.addEventListener('keydown',function(e){
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    var k=e.key,h=true;
    if(/^[0-9.+^()!%]$/.test(k))ins(k);
    else if(MAP[k])ins(MAP[k]);
    else if(k==='Enter'||k==='=')doEq();
    else if(k==='Backspace')doDel();
    else if(k==='Delete')doAc();
    else if(k==='Escape')setOpen(false);
    else h=false;
    if(h)e.preventDefault();
  });

  render();
  setOpen(window.innerWidth>=1100,false);
})();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
