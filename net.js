// Verbinding telefoon <-> dealer via openbare berichtenservers. Alles gaat over alle servers tegelijk; dubbele berichten worden op id herkend.
const NET=(()=>{
  const URLS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
  const q=new URLSearchParams(location.search).get('broker');
  let cs=[],status=()=>{};
  const topic=(tafel,k)=>`delaatstehand-3112/${tafel}/${k}`;
  return{
    start(tafel,kanaal,cb,st){
      this.stop();status=st||(()=>{});if(!window.mqtt)return;
      cs=(q?[q]:URLS).map(u=>{const c=mqtt.connect(u,{clientId:'dlh'+Math.random().toString(36).slice(2,12),clean:true,keepalive:20,reconnectPeriod:4000,connectTimeout:8000});
        c.on('connect',()=>{c.subscribe(topic(tafel,kanaal),{qos:1});status(true)});
        c.on('close',()=>status(cs.some(x=>x.connected)));c.on('error',()=>{});
        c.on('message',(t,m)=>{if(!m.length)return;try{cb(JSON.parse(m.toString()))}catch(e){console.warn(e)}});return c})},
    stuur(tafel,kanaal,o,bewaar){const m=JSON.stringify(o);let n=0;cs.forEach(c=>{if(c.connected){c.publish(topic(tafel,kanaal),m,{qos:1,retain:!!bewaar});n++}});return n},
    stop(){cs.forEach(c=>c.end(true));cs=[]}
  }})();
const norm=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
