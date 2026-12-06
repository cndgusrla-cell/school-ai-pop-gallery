'use strict';
const photos=window.PHOTOS;
const $=s=>document.querySelector(s);
const grid=$('#grid'),viewer=$('#viewer'),stage=$('#stage'),img=$('#full-image'),loading=$('#loading'),error=$('#load-error');
let current=0,scale=1,x=0,y=0,fitW=0,fitH=0,opener=null,token=0,lastTap=0;
const pointers=new Map();let gesture=null;
const size=n=>(n/1024/1024).toFixed(1)+' MB';
photos.forEach((p,i)=>{
 const b=document.createElement('button');b.className='photo-card';b.type='button';b.setAttribute('aria-label',`${p.title} 크게 보기`);
 const pic=document.createElement('img');pic.src=p.thumb;pic.alt=`우리 학교 AI 쇼룸 사진 ${i+1}`;pic.width=p.width;pic.height=p.height;pic.loading=i<10?'eager':'lazy';pic.decoding='async';
 const caption=document.createElement('span');caption.className='card-caption';const title=document.createElement('strong');title.textContent=p.title;const label=document.createElement('span');label.textContent='크게 보기';caption.append(title,label);b.append(pic,caption);b.addEventListener('click',()=>open(i,b));grid.append(b);
 const t=document.createElement('button');t.type='button';t.setAttribute('aria-label',`${p.title} 선택`);const thumb=pic.cloneNode();thumb.loading='lazy';thumb.alt='';t.append(thumb);t.addEventListener('click',()=>show(i));$('#filmstrip').append(t);
});
$('#count').textContent=photos.length;
document.querySelectorAll('[data-density]').forEach(b=>b.addEventListener('click',()=>{grid.classList.toggle('roomy',b.dataset.density==='roomy');document.querySelectorAll('[data-density]').forEach(k=>{k.classList.toggle('active',k===b);k.setAttribute('aria-pressed',String(k===b));});}));
function open(i,b){opener=b;document.body.classList.add('viewing');viewer.showModal();show(i);$('#close').focus();}
function close(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});viewer.close();}
viewer.addEventListener('close',()=>{document.body.classList.remove('viewing');pointers.clear();if(opener)opener.focus({preventScroll:true});});
function show(i){
 current=Math.max(0,Math.min(photos.length-1,i));const p=photos[current],id=++token;
 img.onload=null;img.onerror=null;img.removeAttribute('src');img.style.visibility='hidden';loading.hidden=false;error.hidden=true;reset();
 $('#photo-title').textContent=p.title;$('#photo-info').textContent=`${p.width.toLocaleString()} × ${p.height.toLocaleString()} · ${size(p.bytes)}`;
 $('#download').href=p.src;$('#download').download=p.name;$('#position').textContent=`${current+1} / ${photos.length}`;$('#prev').disabled=current===0;$('#next').disabled=current===photos.length-1;
 img.alt=`우리 학교 AI 쇼룸 사진 ${current+1}`;
 img.onload=()=>{if(id!==token)return;loading.hidden=true;img.style.visibility='visible';fit();};
 img.onerror=()=>{if(id!==token)return;loading.hidden=true;error.hidden=false;};img.src=p.src;
 [...$('#filmstrip').children].forEach((b,j)=>{b.classList.toggle('selected',j===current);b.setAttribute('aria-current',String(j===current));});
 $('#filmstrip').children[current].scrollIntoView({behavior:'instant',inline:'nearest',block:'nearest'});
 $('#announcement').textContent=`${p.title}, ${current+1}/${photos.length}`;
}
function fit(){const p=photos[current],r=stage.getBoundingClientRect(),ratio=Math.min(r.width/p.width,r.height/p.height,1);fitW=p.width*ratio;fitH=p.height*ratio;img.style.width=fitW+'px';img.style.height=fitH+'px';render();}
function render(){const r=stage.getBoundingClientRect(),mx=Math.max(0,(fitW*scale-r.width)/2),my=Math.max(0,(fitH*scale-r.height)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));img.style.transform=`translate(${x}px,${y}px) scale(${scale})`;stage.classList.toggle('zoomed',scale>1.01);$('#reset').textContent=Math.round(scale*100)+'%';$('#zoom-out').disabled=scale<=1;$('#zoom-in').disabled=scale>=12;}
function reset(){scale=1;x=0;y=0;pointers.clear();gesture=null;render();}
function zoom(value,cx=stage.clientWidth/2,cy=stage.clientHeight/2){const next=Math.max(1,Math.min(12,value)),f=next/scale;const px=cx-stage.clientWidth/2,py=cy-stage.clientHeight/2;x=px-(px-x)*f;y=py-(py-y)*f;scale=next;render();}
$('#close').addEventListener('click',close);$('#prev').addEventListener('click',()=>show(current-1));$('#next').addEventListener('click',()=>show(current+1));
$('#zoom-in').addEventListener('click',()=>zoom(scale*1.5));$('#zoom-out').addEventListener('click',()=>zoom(scale/1.5));$('#reset').addEventListener('click',reset);
$('#actual').addEventListener('click',()=>zoom(fitW?photos[current].width/fitW:1));$('#retry').addEventListener('click',()=>show(current));
$('#fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await viewer.requestFullscreen();}catch{$('#announcement').textContent='이 브라우저에서는 전체 화면을 지원하지 않습니다.';}});
if(!viewer.requestFullscreen)$('#fullscreen').hidden=true;
document.addEventListener('fullscreenchange',()=>{$('#fullscreen').textContent=document.fullscreenElement?'화면 돌아가기':'전체 화면';fit();});
new ResizeObserver(()=>{if(viewer.open)fit();}).observe(stage);
stage.addEventListener('wheel',e=>{e.preventDefault();if(img.style.visibility==='hidden')return;const r=stage.getBoundingClientRect();zoom(scale*Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top);},{passive:false});
stage.addEventListener('dblclick',e=>{const r=stage.getBoundingClientRect();if(scale>1.01)reset();else zoom(2.5,e.clientX-r.left,e.clientY-r.top);});
function pinchState(){const a=[...pointers.values()];return{distance:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),cx:(a[0].x+a[1].x)/2,cy:(a[0].y+a[1].y)/2};}
stage.addEventListener('pointerdown',e=>{if(e.target.closest('button')||img.style.visibility==='hidden')return;stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});stage.classList.add('dragging');if(pointers.size===1)gesture={sx:e.clientX,sy:e.clientY,x,y,moved:false,start:Date.now()};else if(pointers.size===2){const p=pinchState();gesture={...p,scale,x,y,pinch:true};}});
stage.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId)||!gesture)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2&&gesture.pinch){const p=pinchState(),r=stage.getBoundingClientRect();const next=Math.max(1,Math.min(12,gesture.scale*p.distance/Math.max(1,gesture.distance)));const f=next/gesture.scale;const ox=gesture.cx-r.left-r.width/2,oy=gesture.cy-r.top-r.height/2;x=ox-(ox-gesture.x)*f+p.cx-gesture.cx;y=oy-(oy-gesture.y)*f+p.cy-gesture.cy;scale=next;render();}else if(pointers.size===1&&!gesture.pinch){const dx=e.clientX-gesture.sx,dy=e.clientY-gesture.sy;if(Math.hypot(dx,dy)>6)gesture.moved=true;x=gesture.x+dx;y=gesture.y+dy;render();}});
function endPointer(e){if(!pointers.has(e.pointerId))return;const g=gesture;pointers.delete(e.pointerId);if(pointers.size===0){stage.classList.remove('dragging');if(e.type==='pointerup'&&g&&!g.pinch&&e.pointerType==='touch'){const dx=e.clientX-g.sx,dy=e.clientY-g.sy;if(!g.moved){const now=Date.now();if(now-lastTap<300){const r=stage.getBoundingClientRect();if(scale>1.01)reset();else zoom(2.5,e.clientX-r.left,e.clientY-r.top);lastTap=0;}else lastTap=now;}else if(scale===1&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.7&&Date.now()-g.start<650){show(current+(dx<0?1:-1));}}gesture=null;}else if(pointers.size===1){const p=[...pointers.values()][0];gesture={sx:p.x,sy:p.y,x,y,moved:true,start:Date.now()};}}
stage.addEventListener('pointerup',endPointer);stage.addEventListener('pointercancel',endPointer);
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(current+1);}if(e.key==='ArrowLeft'){e.preventDefault();show(current-1);}if(e.key==='+'||e.key==='='){e.preventDefault();zoom(scale*1.5);}if(e.key==='-'){e.preventDefault();zoom(scale/1.5);}if(e.key==='0'){e.preventDefault();reset();}});
