const $=s=>document.querySelector(s),app=$('#app'),laag=$('#laag'),KEY='dlh-spel-2',MIN=60000,rid=()=>Math.random().toString(36).slice(2);
let TEL=localStorage.getItem('dlh-tel');if(!TEL)localStorage.setItem('dlh-tel',TEL=rid());
const SAL=$('#sal').innerHTML,FL=['10','J','Q','K','A'];
let S=null,aan=false,geluid=true,ac,mel='',blok=0,timer;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const bewaar=()=>{localStorage.setItem(KEY,JSON.stringify(S));meld()};
// Er is een spel tegelijk. 'beurt' is het moment van starten of overnemen: de hoogste beurt wint, de andere telefoon stopt met zenden.
let ander=null,gereed=false;const meld=()=>{if(S&&gereed&&!S.weg)NET.stuur('stand',{...S,t:Date.now()},true)};
const loopt=m=>m&&!m.leeg&&!m.klaar&&!m.op&&m.eind>Date.now(),beurt=()=>Math.max(Date.now(),(ander?.beurt||0)+1,(S?.beurt||0)+1);
function hoor(m){
  if(!m.beurt||(ander&&m.beurt<ander.beurt)||(ander&&m.beurt===ander.beurt&&m.t<ander.t))return;
  if(S&&m.spel===S.spel&&m.tel===TEL)return;
  if(S&&m.beurt<=S.beurt){meld();return}
  const was=loopt(ander)&&ander.hand;ander=m;
  if(!S){if(was!==(loopt(m)&&m.hand))start();return}
  if(m.leeg){localStorage.removeItem(KEY);S=null;laag.innerHTML='';mel='';start();return}
  S.weg=true;localStorage.setItem(KEY,JSON.stringify(S));laag.innerHTML='';teken()}
function neemOver(){const m=ander;S={...m,tel:TEL,beurt:beurt()};delete S.t;delete S.weg;bewaar();wakker();goedG();teken();loop()}
const rest=()=>S.eind-Date.now();
function toon(f,d,w='triangle',v=.12,na=0){if(!geluid||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+na;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const goedG=()=>[523,659,784,1047].forEach((f,i)=>toon(f,.35,'triangle',.14,i*.09)),foutG=()=>{toon(150,.35,'sawtooth',.1);toon(110,.4,'sawtooth',.1,.12)},hintG=()=>{toon(880,.3);toon(660,.5,'triangle',.12,.15)};
async function wakker(){try{await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S){wakker();teken();meld()}});
document.addEventListener('pointerdown',()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()});
const kaart=(k,open,nieuw)=>open?`<div class="kaart ${nieuw?'nieuw':''}">${k}<i>♥</i></div>`:`<div class="kaart dicht">?</div>`;
const lampen='<div class="lampen"></div>';

// Eerst luisteren wat er al loopt, dan pas zelf zenden.
function verbind(){NET.start(['dealer','stand'],(m,k)=>k==='stand'?hoor(m):opdracht(m),a=>{const eerst=a&&!aan;aan=a;const e=$('#net');if(e)e.outerHTML=net();if(eerst)setTimeout(klaarVoorStart,1500)});setTimeout(klaarVoorStart,5000)}
function klaarVoorStart(){const eerst=!gereed;gereed=true;meld();if(eerst&&!S)start()}
const net=()=>`<span id="net"><span class="stip ${aan?'aan':''}"></span>${aan?'Dealer kan hints sturen':'Geen verbinding, spel loopt door'}</span>`;
function opdracht(m){
  if(!S||S.weg||!m.id||m.spel!==S.spel)return;if(S.ids.includes(m.id)){meld();return}
  S.ids=[...S.ids,m.id].slice(-80);
  if(m.soort==='hint'){S.eind-=2*MIN;S.straf=(S.straf||0)+2;(S.hints[m.hand]=S.hints[m.hand]||[]).push({n:m.n,tekst:m.tekst});bewaar();hintG();navigator.vibrate?.([200,80,200]);if(m.hand===S.hand)melding('Hint van de dealer',m.tekst,'Kost 2 minuten')}
  if(m.soort==='bericht'){bewaar();hintG();melding('De dealer zegt',m.tekst)}
  if(m.soort==='tijd'){S.eind=Math.max(S.eind,Date.now())+m.min*MIN;S.op=false;bewaar();melding('Extra tijd',`Big Sal is in een goede bui. Jullie krijgen ${m.min} minuten extra.`)}
  if(m.soort==='sla'&&m.hand===S.hand&&!S.klaar){S.over=[...(S.over||[]),m.hand];gewonnen();return}
  teken()}
function melding(kop,tekst,sub=''){laag.innerHTML=`<div><h2 class="neon" style="--k:var(--groen);font-size:34px">${esc(kop)}</h2><p style="font-size:22px">${esc(tekst)}</p>${sub?`<p class="bungee" style="color:var(--goud)">${esc(sub)}</p>`:''}<button class="knop">Begrepen</button></div>`;laag.querySelector('button').onclick=()=>{laag.innerHTML='';teken()}}

function start(){
  app.className='midden';app.innerHTML=`${lampen}<div>${SAL}<div class="balk bungee" style="text-align:center;padding:10px;color:var(--goud)">Big Sal</div></div>
  <div style="text-align:center"><p class="schrift">Casino Middernacht</p><h1 style="font:400 clamp(40px,12vw,54px)/1.05 Abril;color:#ffe45c;text-shadow:0 0 18px #ffb80088">De Laatste Hand</h1></div>
  ${loopt(ander)?`<p style="text-align:center">Er loopt al een spel. Jullie zijn bij hand ${esc(ander.hand)} van 10. Speel op één telefoon tegelijk.</p><button class="knop" id="neem">Speel hier verder</button><p style="text-align:center;font-size:16px;color:#d9c7ee">Liever een nieuw spel? Laat de dealer het oude spel wissen.</p>`
  :`<p style="text-align:center">Tien handen. Zestig minuten. Eén telefoon. Liggen de enveloppen klaar?</p><button class="knop" id="go" ${gereed?'':'disabled'}>${gereed?'Start de klok':'Even schudden...'}</button>`}`;
  if($('#neem'))$('#neem').onclick=neemOver;
  if($('#go'))$('#go').onclick=()=>{S={spel:rid(),tel:TEL,beurt:beurt(),start:Date.now(),eind:Date.now()+60*MIN,hand:1,hints:{},ids:[],straf:0};bewaar();wakker();goedG();teken();loop()}}
function elders(){app.className='midden';app.innerHTML=`${lampen}<div style="text-align:center;display:grid;gap:18px">${SAL}<h1 class="bungee" style="font-size:26px">Het spel loopt op een andere telefoon</h1><p>Willen jullie toch hier verder?</p><button class="knop" id="neem">Speel hier verder</button></div>`;$('#neem').onclick=()=>{if(loopt(ander))neemOver();else{localStorage.removeItem(KEY);S=null;start()}}}

function teken(){
  if(!S)return start();if(S.weg)return elders();if(S.klaar)return kluis();if(S.op||rest()<=0)return teLaat();
  const H=HANDEN[S.hand-1],h=S.hints[S.hand]||[],vol=$('#code')?.value||'',focus=document.activeElement?.id==='code',bezit=S.kaarten||[];
  app.className='';app.innerHTML=`${lampen}<div class="kop"><div class="klok" id="klok" role="timer">${mmss(rest())}</div><div class="tafel">Hand<b>${S.hand}/10</b></div></div>
  <div class="flush" aria-label="Royal Flush">${FL.map(k=>kaart(k,bezit.includes(k))).join('')}</div>
  <section class="hand balk"><div class="stap">Hand ${H.n} van 10</div><h2>${esc(H.titel)}</h2><span class="env">Open envelop ${H.n}</span><p>${esc(H.kort)}</p>
  <form id="f"><input class="veld" id="code" aria-label="Code" placeholder="${H.tekst?'Woord':'Code'}" ${H.tekst?'autocapitalize="characters"':'inputmode="numeric"'} autocomplete="off" autocorrect="off" spellcheck="false" maxlength="12"><button class="knop">Speel deze hand</button></form><p class="mel" id="mel" role="status">${esc(mel)}</p></section>
  ${h.length?`<div class="hintdoos">${h.map(x=>`<b>Hint ${x.n}</b><p>${esc(x.tekst)}</p>`).join('')}</div>`:''}
  <p style="text-align:center;font-size:16px;color:#d9c7ee">Vast? Vraag de dealer om een hint. Kost 2 minuten.</p>
  <div class="voet">${net()}<button class="link" id="gel">${geluid?'Geluid uit':'Geluid aan'}</button></div>`;
  const c=$('#code');c.value=vol;if(focus)c.focus();$('#gel').onclick=()=>{geluid=!geluid;teken()};$('#f').onsubmit=e=>{e.preventDefault();probeer(c.value)}}
async function hash(n,s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${ZOUT}:${n}:${s}`));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function probeer(v){
  if(S.weg)return;  v=norm(v);if(!v||Date.now()<blok)return;const H=HANDEN[S.hand-1];
  if(await hash(H.n,v)===H.hash){mel='';return gewonnen()}
  S.mis=(S.mis||0)+1;blok=Date.now()+4000;foutG();navigator.vibrate?.(300);mel=['Nee. Big Sal schudt zijn hoofd.','Verkeerde kaart. Kijk nog eens goed.','Het huis wint. Probeer het opnieuw.'][S.mis%3];$('#mel').textContent=mel;const b=$('.hand');b.classList.remove('fout');void b.offsetWidth;b.classList.add('fout');const k=$('#f button');k.disabled=true;setTimeout(()=>{k.disabled=false},4000);meld()}
function gewonnen(){
  const H=HANDEN[S.hand-1];if($('#code'))$('#code').value='';if(H.krijg)S.kaarten=[...(S.kaarten||[]),H.krijg];
  if(H.n===10){S.klaar=Date.now();S.over_ms=rest();bewaar();laag.innerHTML='';kluis();return}
  S.hand++;S.tijden=[...(S.tijden||[]),Date.now()];bewaar();goedG();navigator.vibrate?.([80,60,80]);
  const extra=H.krijg?`<div>${kaart(H.krijg,true,true)}</div><p>Jullie winnen de harten ${({10:'tien',J:'boer',Q:'vrouw',K:'heer'})[H.krijg]}. De echte kaart zit in de volgende envelop. Bewaar hem goed.</p>`:H.tekst?'<p>Zoek de laatste kaart onder de stoelen. Pas daarna gaat de envelop open.</p>':'';
  laag.innerHTML=`<div><h2 class="neon" style="font-size:38px">${H.krijg?'JACKPOT!':'GEWONNEN!'}</h2>${extra}<p class="bungee" style="font-size:24px">Open envelop ${S.hand}</p><button class="knop">Volgende hand</button></div>`;
  laag.querySelector('button').onclick=()=>{laag.innerHTML='';teken();scrollTo(0,0)}}
function teLaat(){if(!S.op){S.op=true;bewaar();foutG()}laag.innerHTML='';app.className='midden';app.innerHTML=`${lampen}<div style="text-align:center;display:grid;gap:18px">${SAL}<div class="klok" style="font-size:60px">00:00</div><h1 class="neon" style="--k:var(--rood);font-size:38px">KLUIS DICHT</h1><p>Jullie kwamen tot hand ${S.hand} van 10. Big Sal houdt de jackpot.</p><p>Of heeft de dealer nog een goede bui?</p></div>`}
function kluis(){
  app.className='midden';const sp=S.klaar-S.start;app.innerHTML=`${lampen}<div style="text-align:center;display:grid;gap:16px"><p class="schrift">Royal Flush!</p>
  <svg class="kluis" viewBox="0 0 300 300" aria-hidden="true"><rect x="20" y="20" width="260" height="260" rx="22" fill="#4a4658"/><rect x="46" y="46" width="208" height="208" rx="12" fill="#1a0d05"/><g fill="#ffc83d" stroke="#8b5200" stroke-width="3">${[0,1,2,3,4,5].map(i=>`<ellipse cx="${80+i%3*70}" cy="${235-Math.floor(i/3)*24}" rx="33" ry="13"/>`).join('')}<ellipse cx="115" cy="187" rx="33" ry="13"/><ellipse cx="185" cy="187" rx="33" ry="13"/><circle cx="150" cy="140" r="36"/></g><text x="150" y="158" text-anchor="middle" font-family="Bungee" font-size="46" fill="#8b5200">$</text>
  <g class="deur"><rect x="46" y="46" width="208" height="208" rx="12" fill="#77728a"/><rect x="60" y="60" width="180" height="180" rx="8" fill="none" stroke="#a9a4bb" stroke-width="4"/><g class="wiel" stroke="#ffc83d" stroke-width="11" fill="none"><circle cx="150" cy="150" r="42"/><path d="M92 150h116M150 92v116"/></g></g></svg>
  <h1 class="neon" style="font-size:clamp(34px,11vw,46px)">DE KLUIS IS OPEN</h1><div class="flush">${FL.map(k=>kaart(k,true)).join('')}</div>
  <div class="balk"><p class="bungee" style="font-size:22px">Nog ${mmss(S.over_ms)} op de klok</p><p>Gespeeld in ${mmss(sp)}. ${S.straf?`Hints: ${S.straf/2}, dat kostte ${S.straf} minuten.`:'Zonder één hint.'}</p></div><p>Roep de dealer. De jackpot is van jullie. Gelukkig nieuwjaar!</p></div>`;
  goedG();vuurwerk()}
let vuurt=false;function vuurwerk(){if(vuurt||matchMedia('(prefers-reduced-motion:reduce)').matches)return;vuurt=true;const c=$('#vuur'),x=c.getContext('2d');c.hidden=false;c.width=innerWidth;c.height=innerHeight;let p=[],n=0;const k=['#ffc83d','#ff3fc0','#35d6ff','#3dff9a','#ff3b5c'];
  const f=()=>{x.clearRect(0,0,c.width,c.height);if(n++%32===0&&n<1500){const a=Math.random()*c.width,b=Math.random()*c.height*.55,q=k[n%5];for(let i=0;i<46;i++){const h=i/46*6.283,v=2+Math.random()*2.500;p.push({a,b,dx:Math.cos(h)*v,dy:Math.sin(h)*v,l:70,q})}}
    p=p.filter(o=>o.l-->0);for(const o of p){o.a+=o.dx;o.b+=o.dy;o.dy+=.04;x.globalAlpha=o.l/70;x.fillStyle=o.q;x.fillRect(o.a,o.b,3,3)}if(n<1600)requestAnimationFrame(f);else c.hidden=true};f()}
let hart=0,laatst=0;function loop(){clearInterval(timer);timer=setInterval(()=>{if(!S||S.klaar||S.weg)return;if(!S.op){const r=rest();if(r<=0){teLaat();return}const k=$('#klok');if(k){k.textContent=mmss(r);k.classList.toggle('laag',r<5*MIN)}const s=Math.ceil(r/1000);if(s!==laatst&&s<=10)toon(700,.12,'square',.08);laatst=s}if(++hart%40===0)meld()},250)}
// Past elk scherm in de zichtbare hoogte: eerst verkleinen tot 74%, pas daarna schuiven.
let pasH=0;function pas(){
  if(document.activeElement?.id==='code'&&innerHeight<pasH)return; // toetsenbord open: niet verspringen
  pasH=innerHeight;app.style.zoom=1;app.style.minHeight='0';let z=1;
  for(let i=0;i<4&&z>.74;i++){const h=app.getBoundingClientRect().height;if(h<=innerHeight+.5)break;z=Math.max(.74,z*Math.max(.9,innerHeight/h)-.004);app.style.zoom=z}
  app.style.minHeight=innerHeight/z+'px'}
new MutationObserver(pas).observe(app,{childList:true});addEventListener('resize',pas);document.fonts.addEventListener('loadingdone',pas);
verbind();if(S){loop();wakker()}teken();
