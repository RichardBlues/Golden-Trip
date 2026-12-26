const $=id=>document.getElementById(id);
// 28/12/2026 às 19h (horário de Brasília). Use #teste no fim do link para ver a festa em 10 s.
const alvo=location.hash==="#teste"?Date.now()+10000:new Date("2026-12-28T19:00:00-03:00").getTime();
let festa=false;
function tick(){
  const r=Math.max(0,Math.ceil((alvo-Date.now())/1000));
  $("d").textContent=Math.floor(r/86400);
  [["h",r/3600%24],["m",r/60%60],["s",r%60]].forEach(([i,v])=>$(i).textContent=String(Math.floor(v)).padStart(2,"0"));
  if(!r&&!festa){festa=true;$("titulo").textContent="HOJE É A GOLDEN TRIP";$("tempo").hidden=$("sub").hidden=true;animar()}
}
const musica=$("musica");
const tocar=()=>{if(musica.paused)musica.play().catch(()=>{})};
tocar();
// Se o navegador bloquear o som automático, o primeiro toque ou tecla inicia a música.
["pointerup","touchend","click","keydown"].forEach(ev=>addEventListener(ev,tocar));
function animar(){
  const c=$("c"),x=c.getContext("2d"),cores=["#ffd23f","#ff4d4d","#3ec5ff","#fff","#7dff6b","#ff77e1"];
  const cor=()=>cores[Math.random()*cores.length|0];
  let p=[],n=0;
  (function quadro(){
    if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}
    x.clearRect(0,0,c.width,c.height);
    if(n%3===0)p.push({x:Math.random()*c.width,y:-10,vx:Math.random()*2-1,vy:2+Math.random()*3,g:0,v:600,c:cor(),conf:1});
    if(n++%35===0){const fx=Math.random()*c.width,fy=c.height*(.08+Math.random()*.4),k=cor();
      for(let i=0;i<60;i++){const a=i/60*6.283,f=2+Math.random()*3;p.push({x:fx,y:fy,vx:Math.cos(a)*f,vy:Math.sin(a)*f,g:.05,v:70,c:k})}}
    p=p.filter(q=>q.v-->0&&q.y<c.height+10);
    for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=q.g;x.fillStyle=q.c;x.globalAlpha=q.conf?1:q.v/70;
      q.conf?x.fillRect(q.x,q.y,8,5+5*Math.sin(q.v/6)):x.fillRect(q.x,q.y,4,4)}
    requestAnimationFrame(quadro);
  })();
}
tick();setInterval(tick,250);
