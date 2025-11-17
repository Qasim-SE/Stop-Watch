let ms=0, s=0, m=0;
let timer;
function update(){
ms++;
if(ms==100){ ms=0; s++; }
if(s==60){ s=0; m++; }
document.getElementById('time').innerText = `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}:${ms.toString().padStart(2,'0')}`;
}
function start(){ if(!timer) timer=setInterval(update,10); }
function stop(){ clearInterval(timer); timer=null; }
function reset(){ clearInterval(timer); timer=null; ms=0;s=0;m=0; document.getElementById('time').innerText='00:00:00'; }