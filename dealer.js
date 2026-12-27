const $=s=>document.querySelector(s),app=$('#app');let D=null,T=sessionStorage.getItem('dlh-t')||'',st=null,gezien=0,aan=false,wacht=[],zeker='',zt,info='';
async function open(code){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(code)),'PBKDF2',false,['deriveKey']);
  const s=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes(KLUIS.zout),iterations:KLUIS.rondes,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(KLUIS.iv)},s,bytes(KLUIS.data))))}
function login(f=''){app.innerHTML=`<h1 class="neon" style="font-size:38px">DEALER</h1><p>De dealercode staat in je dealerboekje.</p><form id="f"><input class="veld" id="c" aria-label="Dealercode" placeholder="Dealercode" autocomplete="off" autocapitalize="characters"><button class="knop">Naar de tafel</button></form><p class="mel" role="status">${f}</p>`;
  $('#f').onsubmit=async e=>{e.preventDefault();const c=$('#c').value;try{D=await open(c);localStorage.setItem('dlh-d',c);T?koppel():tafel()}catch(x){login('Deze code klopt niet.')}}}
function tafel(){app.innerHTML=`<h1 class="neon" style="font-size:38px">DEALER</h1><p>Welk tafelnummer staat rechtsboven op de telefoon van de spelers?</p><form id="f"><input class="veld" id="t" aria-label="Tafelnummer" inputmode="numeric" maxlength="4" placeholder="Tafelnummer"><button class="knop">Koppel</button></form><button class="link" id="z">Zonder koppeling alleen antwoorden bekijken</button>`;
  $('#f').onsubmit=e=>{e.preventDefault();const v=$('#t').value.trim();if(/^\d{4}$/.test(v)){T=v;sessionStorage.setItem('dlh-t',T);koppel()}};$('#z').onclick=lijst}
function koppel(){st=null;NET.start(T,'stand',m=>{if(st&&m.t<st.t)return;st=m;gezien=Date.now();const v=wacht.length;wacht=wacht.filter(w=>!m.ids.includes(w.id));if(v&&!wacht.length)info='Aangekomen op de telefoon.';teken()},a=>{aan=a;teken()});teken()}
function stuur(o){const m={...o,id:Math.random().toString(36).slice(2)};wacht.push(m);info='Versturen...';NET.stuur(T,'dealer',m);teken()}
setInterval(()=>{wacht.forEach(m=>NET.stuur(T,'dealer',m));if(D&&T&&st)klok()},2500);setInterval(()=>{if(st)klok()},500);
function klok(){const k=$('#k');if(k&&st.eind)k.textContent=st.klaar?mmss(st.over_ms):mmss(st.eind-Date.now());const n=$('#n');if(n)n.textContent=lijn()}
const lijn=()=>!aan?'Geen internetverbinding':Date.now()-gezien<35000?'Telefoon is online':`Telefoon ${Math.round((Date.now()-gezien)/1000)} s niet gezien`;
function teken(){
  if(!D||!T)return;if(document.activeElement?.id==='b'&&$('#b').value)return;
  if(!st||st.leeg){app.innerHTML=`<h1 class="neon" style="font-size:38px">TAFEL ${T}</h1><p>${aan?(st?'Het spel is gewist. Koppel het nieuwe tafelnummer.':'Wachten op de telefoon van de spelers...'):'Verbinding maken...'}</p><button class="knop stil" id="a">Ander tafelnummer</button><button class="link" id="z">Antwoorden bekijken</button>`;$('#a').onclick=ander;$('#z').onclick=lijst;return}
  const H=D[st.hand-1],geh=(st.hints[H.n]||[]).map(x=>x.n);
  app.innerHTML=`<div class="kop"><div class="klok" id="k"></div><div class="tafel">Tafel<b>${T}</b></div></div><p class="klein" id="n"></p>
  ${st.klaar?'<div class="vlak"><h2>De kluis is open</h2><p>Overhandig de jackpot.</p></div>':st.op?'<div class="vlak"><h2>De tijd is om</h2><p>Je kunt nog extra tijd geven.</p></div>':`
  <div class="vlak"><span class="stap">Hand ${H.n} van 10 · ${H.type==='dealer'?'jij keurt':'puzzel'}</span><h2>${esc(H.titel)}</h2><p>${esc(H.uitleg)}</p><div><span class="klein">${H.type==='dealer'?'Goedgekeurd? Geef deze code':'Antwoord'}</span><div class="dcode">${H.code}</div></div>
  ${H.hints.map((t,i)=>`<div class="hk"><p>${esc(t)}</p><button class="knop ${geh.includes(i+1)?'stil':''}" data-h="${i}" ${geh.includes(i+1)||wacht.some(w=>w.hand===H.n&&w.n===i+1)?'disabled':''}>${geh.includes(i+1)?`Hint ${i+1} is verstuurd`:`Stuur hint ${i+1} (−2 min)`}</button></div>`).join('')}</div>`}
  <p class="mel" role="status">${info}</p>
  <form class="vlak" id="bf" style="margin:0"><input class="veld" id="b" style="font:400 18px Outfit;letter-spacing:0;text-transform:none;height:52px" placeholder="Eigen bericht aan de spelers" aria-label="Eigen bericht" maxlength="160"><button class="knop stil">Stuur bericht (gratis)</button></form>
  <div class="rij"><button class="knop stil" data-z="tijd">Geef 5 minuten</button>${st.klaar||st.op?'':'<button class="knop stil" data-z="sla">Sla hand over</button>'}<button class="knop stil" data-z="opnieuw">Wis het spel</button></div>
  <div class="rij"><button class="link" id="a">Ander tafelnummer</button><button class="link" id="z">Alle antwoorden</button></div>`;
  klok();app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>stuur({soort:'hint',hand:H.n,n:+b.dataset.h+1,tekst:H.hints[b.dataset.h]}));
  app.querySelectorAll('[data-z]').forEach(b=>{if(b.dataset.z===zeker)b.textContent='Zeker? Tik nog eens';b.onclick=()=>{const z=b.dataset.z;if(zeker!==z){zeker=z;clearTimeout(zt);zt=setTimeout(()=>{zeker='';teken()},4000);return teken()}zeker='';stuur({soort:z,hand:st.hand,min:5})}});
  $('#bf').onsubmit=e=>{e.preventDefault();const v=$('#b').value.trim();if(v){$('#b').value='';stuur({soort:'bericht',tekst:v})}};$('#a').onclick=ander;$('#z').onclick=lijst}
function ander(){NET.stop();T='';st=null;wacht=[];info='';sessionStorage.removeItem('dlh-t');tafel()}
function lijst(){const t=T;T='';app.innerHTML=`<button class="knop stil" id="t">Terug</button>${D.map(H=>`<div class="vlak"><span class="stap">Hand ${H.n}</span><h2>${esc(H.titel)}</h2><p>${esc(H.uitleg)}</p><div class="dcode">${H.code}</div>${H.hints.map((h,i)=>`<p class="klein">Hint ${i+1}: ${esc(h)}</p>`).join('')}</div>`).join('')}`;scrollTo(0,0);$('#t').onclick=()=>{T=t;T?teken():tafel()}}
(async()=>{const c=localStorage.getItem('dlh-d');if(c)try{D=await open(c);return T?koppel():tafel()}catch(e){}login()})();
