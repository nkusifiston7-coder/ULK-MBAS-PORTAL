/* ULK MBA Portal: learning games panel (left side, pairs with the calculator on the right).
   Add this line before </body> on any page:  <script src="ulk-games.js"></script> */
(function(){
  if(document.getElementById('rwg'))return;
  try{if(window.top!==window&&window.top.document.getElementById('rwg'))return}catch(e){}

  var GAMES=[
    {n:'Project Management',c:'#1e8a4c',g:[
      {n:'SimulTrain',u:'https://www.sdstudio.ch/simultrain'},
      {n:'Kanban Pizza Game',u:'https://www.agile42.com/en/kanban-pizza-game',t:'Free materials'},
      {n:'Scrum Lego Game',u:'https://www.scrumcasestudies.com/scrum-lego-game/'},
      {n:'The Phoenix Project Game',u:'https://vorstella.com/phoenix-project-simulation/'},
      {n:'MIT Platform Wars',u:'https://mitsloan.mit.edu/teaching-resources-online/planning-ecosystem-platform-competition'}
    ]},
    {n:'Finance',c:'#f2b705',g:[
      {n:'Cashflow (Rich Dad)',u:'https://www.richdad.com/products/cashflow-classic',t:'Free online version'},
      {n:'Investopedia Stock Simulator',u:'https://www.investopedia.com/simulator/'},
      {n:'Wall Street Survivor',u:'https://www.wallstreetsurvivor.com/'},
      {n:'Monopoly',u:'https://store.playmaverick.com/monopoly',t:'Or in app stores'},
      {n:'Beat the Market',u:'https://www.goldsimulations.com/'}
    ]},
    {n:'Human Resource Management',c:'#2a78c8',g:[
      {n:'Belbin Team Roles card game',u:'https://www.belbin.com/'},
      {n:'HR simulations by Capsim',u:'https://www.capsim.com/'},
      {n:'The Great Game of HR / HRSG training games',u:'https://www.hrtraininggames.com/',t:'Search by name'},
      {n:'Forio HR Simulations',u:'https://forio.com/simulate/'}
    ]},
    {n:'Marketing',c:'#d4562f',g:[
      {n:'Markstrat',u:'https://markstrat.com/'},
      {n:'The Marketing Game (Mason & Perreault)',u:'https://www.mheducation.com/',t:'Via the publisher'},
      {n:'Simbound',u:'https://www.simbound.com/'},
      {n:'Mad Games Tycoon',u:'https://store.steampowered.com/app/346200/Mad_Games_Tycoon/'},
      {n:'HBR Marketing Simulations',u:'https://hbswk.hbs.edu/Pages/browse.aspx?HBID=KM'}
    ]},
    {n:'Procurement & Supply Chain Management',c:'#e5d3ad',g:[
      {n:'The Beer Game (MIT)',u:'https://beergame.opexanalytics.com/',t:'Free'},
      {n:'Littlefield Technologies',u:'https://responsive.net/little.html'},
      {n:'The Fresh Connection',u:'https://www.thefreshconnection.com/'},
      {n:'Transport Fever 2',u:'https://store.steampowered.com/app/1066780/Transport_Fever_2/'},
      {n:'Anno 1800',u:'https://store.steampowered.com/app/916440/Anno_1800/'}
    ]},
    {n:'Accounting',c:'#8bc34a',g:[
      {n:'Cashflow for Kids',u:'https://www.richdad.com/products/cashflow-kids'},
      {n:'BizCafe',u:'https://www.interpretive.com/products/bizcafe'},
      {n:'Airline simulation (Capsim)',u:'https://www.capsim.com/'},
      {n:'Monopoly (with journal entries)',u:'https://monopoly.hasbro.com/',t:'Use the standard game'},
      {n:'The Accounting Game',u:'https://www.educationaldiscoverysystems.com/',t:'Book and resources'}
    ]}
  ];

  var CSS=`
.rwg{--ink:#16110e;--clay:#b5381f;--cream:#f6ead2;--sand:#e5d3ad;--gold:#f2b705;
--pat:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Crect width='28' height='28' fill='%23b5381f'/%3E%3Cpath d='M14 1 27 14 14 27 1 14Z' fill='%23111'/%3E%3Cpath d='M14 6 22 14 14 22 6 14Z' fill='%23f6ead2'/%3E%3Cpath d='M14 10 18 14 14 18 10 14Z' fill='%23b5381f'/%3E%3C/svg%3E");
font-family:"Outfit",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--cream);line-height:1.25}
.rwg *{box-sizing:border-box}
.rwg-panel{position:fixed;left:18px;top:50%;transform:translateY(-50%);width:min(370px,calc(100vw - 24px));max-height:calc(100vh - 20px);display:flex;flex-direction:column;z-index:2147482990;background:var(--ink);border:2px solid var(--clay);border-radius:20px;overflow:hidden;box-shadow:0 28px 60px -20px rgba(0,0,0,.7),0 0 0 4px rgba(246,234,210,.08);transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .25s,visibility .35s;outline:none}
.rwg[data-open="false"] .rwg-panel{transform:translate(calc(-100% - 40px),-50%);opacity:0;visibility:hidden;pointer-events:none}
.rwg-band{flex:none;height:28px;background:var(--pat) center/28px 28px repeat-x}
.rwg-head{flex:none;display:flex;align-items:center;justify-content:space-between;padding:12px 14px 6px}
.rwg-head b{display:block;font-size:16px;font-weight:700;letter-spacing:.02em}
.rwg-head small{color:var(--gold);font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.rwg-x{all:unset;cursor:pointer;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:rgba(246,234,210,.1);font-size:20px;line-height:1;color:var(--cream)}
.rwg-list{flex:1;overflow-y:auto;padding:6px 12px 12px;display:grid;gap:8px;align-content:start;scrollbar-width:thin;scrollbar-color:#5a3a2c transparent}
.rwg details{background:#241a15;border-radius:12px;border-left:4px solid var(--c);overflow:hidden}
.rwg summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px 12px 12px 10px;font-weight:600;font-size:14.5px}
.rwg summary::-webkit-details-marker{display:none}
.rwg summary .n{flex:none;width:24px;height:24px;border-radius:50%;background:var(--c);color:#16110e;display:grid;place-items:center;font-size:12px;font-weight:700}
.rwg summary .t{flex:1}
.rwg summary .k{flex:none;font-size:11px;color:var(--sand);opacity:.8}
.rwg summary .a{flex:none;width:9px;height:9px;border-right:2px solid var(--sand);border-bottom:2px solid var(--sand);transform:rotate(45deg);transition:transform .2s;margin:0 4px 3px 2px}
.rwg details[open] summary .a{transform:rotate(-135deg);margin-bottom:-3px}
.rwg ul{list-style:none;margin:0;padding:0 8px 8px}
.rwg li a{display:block;padding:9px 10px;border-radius:9px;text-decoration:none;color:var(--cream);border-top:1px solid rgba(246,234,210,.08)}
.rwg li:first-child a{border-top:0}
.rwg li a b{display:block;font-size:14px;font-weight:600}
.rwg li a small{display:block;font-size:11.5px;color:var(--sand);opacity:.75;margin-top:2px}
.rwg li a small i{font-style:normal;color:var(--gold);opacity:1}
@media (hover:hover){.rwg li a:hover{background:rgba(242,183,5,.12)}.rwg li a:hover b{color:var(--gold)}}
.rwg summary:focus-visible,.rwg li a:focus-visible,.rwg-x:focus-visible,.rwg-tab:focus-visible{outline:3px solid var(--gold);outline-offset:-2px}
.rwg-tab{all:unset;cursor:pointer;position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:2147482990;padding:18px 11px;border-radius:0 16px 16px 0;background:linear-gradient(180deg,#f7c52b,#c98f00);color:#2a1b00;writing-mode:vertical-rl;font-size:13px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;box-shadow:6px 8px 24px -8px rgba(0,0,0,.6);transition:padding .2s}
.rwg-tab:hover{padding-left:15px}
.rwg[data-open="true"] .rwg-tab{display:none}
@media (prefers-reduced-motion:reduce){.rwg-panel,.rwg-tab,.rwg summary .a{transition:none}}
@media print{.rwg{display:none}}
`;

  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}

  function start(){
    var lk=document.createElement('link');lk.rel='stylesheet';
    lk.href='https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&display=swap';
    document.head.appendChild(lk);
    var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

    var root=el('div','rwg');root.id='rwg';root.setAttribute('data-open','false');

    var tab=el('button','rwg-tab','\u25C6 Learning games \u25C6');
    tab.type='button';tab.setAttribute('aria-label','Open learning games');
    tab.setAttribute('aria-expanded','false');tab.setAttribute('aria-controls','rwgPanel');

    var panel=el('section','rwg-panel');panel.id='rwgPanel';panel.tabIndex=-1;
    panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Learning games by specialisation');

    var band1=el('div','rwg-band');band1.setAttribute('aria-hidden','true');
    var head=el('header','rwg-head');
    var hd=el('div');hd.appendChild(el('b',null,'Learning Games'));hd.appendChild(el('small',null,'Practise your course modules'));
    var x=el('button','rwg-x','\u00D7');x.type='button';x.setAttribute('aria-label','Close learning games');
    head.appendChild(hd);head.appendChild(x);

    var list=el('div','rwg-list');
    var all=[];
    GAMES.forEach(function(cat,ci){
      var d=el('details');d.style.setProperty('--c',cat.c);
      if(ci===0)d.open=true;
      var s=el('summary');
      s.appendChild(el('span','n',String(ci+1)));
      s.appendChild(el('span','t',cat.n));
      s.appendChild(el('span','k',cat.g.length+' games'));
      s.appendChild(el('span','a'));
      d.appendChild(s);
      var ul=el('ul');
      cat.g.forEach(function(g){
        var li=el('li');var a=el('a');a.href=g.u;a.target='_blank';a.rel='noopener noreferrer';
        a.appendChild(el('b',null,g.n));
        var sm=el('small');
        var host=g.u.replace(/^https?:\/\/(www\.)?/,'').split('/')[0];
        sm.appendChild(document.createTextNode(host));
        if(g.t){sm.appendChild(document.createTextNode(' \u00B7 '));sm.appendChild(el('i',null,g.t))}
        a.appendChild(sm);li.appendChild(a);ul.appendChild(li);
      });
      d.appendChild(ul);
      d.addEventListener('toggle',function(){
        if(d.open)all.forEach(function(o){if(o!==d)o.open=false});
      });
      all.push(d);list.appendChild(d);
    });

    var band2=el('div','rwg-band');band2.setAttribute('aria-hidden','true');
    panel.appendChild(band1);panel.appendChild(head);panel.appendChild(list);panel.appendChild(band2);
    root.appendChild(tab);root.appendChild(panel);document.body.appendChild(root);

    function setOpen(o,focus){
      root.setAttribute('data-open',o?'true':'false');
      tab.setAttribute('aria-expanded',o?'true':'false');
      if(o&&focus)setTimeout(function(){panel.focus({preventScroll:true})},60);
      if(!o&&panel.contains(document.activeElement))tab.focus();
    }
    tab.addEventListener('click',function(){setOpen(true,true)});
    x.addEventListener('click',function(){setOpen(false)});
    panel.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false)});
    root.rwgOpen=setOpen;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
