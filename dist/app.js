const scenes = [
 {id:'after',time:'20:47',name:'After',warmth:.16,cameraScale:1.04,cameraX:1.5,afterPhoto:1,beforePhoto:0,plateOpacity:0,plateScale:.82,bowlOpacity:0,glassOpacity:0,spoonOpacity:0,linenOpacity:0,recipeOpacity:0,annotations:.18},
 {id:'last-bite',time:'20:31',name:'Last bite',warmth:.24,cameraScale:1.035,cameraX:1,afterPhoto:.86,beforePhoto:.18,plateOpacity:.12,plateScale:.88,bowlOpacity:.04,glassOpacity:.08,spoonOpacity:.06,linenOpacity:.03,recipeOpacity:0,annotations:.28},
 {id:'seconds',time:'20:09',name:'Seconds',warmth:.38,cameraScale:1.025,cameraX:.5,afterPhoto:.62,beforePhoto:.5,plateOpacity:.36,plateScale:.94,bowlOpacity:.2,glassOpacity:.22,spoonOpacity:.2,linenOpacity:.08,recipeOpacity:0,annotations:.52},
 {id:'served',time:'19:43',name:'Served',warmth:.58,cameraScale:1.018,cameraX:0,afterPhoto:.16,beforePhoto:.96,plateOpacity:.62,plateScale:.98,bowlOpacity:.56,glassOpacity:.56,spoonOpacity:.52,linenOpacity:.26,recipeOpacity:.06,annotations:.36},
 {id:'recipe',time:'19:21',name:'Recipe',warmth:.5,cameraScale:1.03,cameraX:1.5,afterPhoto:.06,beforePhoto:1,plateOpacity:.38,plateScale:.96,bowlOpacity:.44,glassOpacity:.4,spoonOpacity:.34,linenOpacity:.24,recipeOpacity:.92,annotations:.7},
 {id:'before',time:'18:58',name:'Before',warmth:.13,cameraScale:1.015,cameraX:0,afterPhoto:0,beforePhoto:1,plateOpacity:0,plateScale:.82,bowlOpacity:0,glassOpacity:.12,spoonOpacity:0,linenOpacity:0,recipeOpacity:0,annotations:.12},
 {id:'complete',time:'19:14',name:'Full table',warmth:1,cameraScale:1,cameraX:0,afterPhoto:0,beforePhoto:1,plateOpacity:1,plateScale:1,bowlOpacity:.82,glassOpacity:.9,spoonOpacity:.86,linenOpacity:.42,recipeOpacity:.26,annotations:1}
];

const memories = {
 'center-dish':{eyebrow:'RECIPE / 1998—',title:'Stew, written down badly on purpose.',body:'Tomatoes — enough. Pepper — you know. Onions — plenty. Stock. Thyme. Do not rush this part. Someone once asked how much salt. The answer beneath it is still the same: taste it.',image:'./assets/recipe-card.webp',alt:'An aged handwritten family recipe card stained with red sauce.'},
 'plate-03':{eyebrow:'PLATE 03 / SECOND HELPING',title:'Not hungry, apparently.',body:'He arrived saying he had already eaten. Twenty minutes later, the serving spoon was back in his hand for the third time. Nobody mentioned it. That was the joke.',image:'./assets/plate-second-helping.webp',alt:'A partly eaten plate of rice, chicken and fried plantain.'},
 'chair-06':{eyebrow:'CHAIR 06 / 19:37',title:'Late enough to be noticed.',body:'This chair always scraped the floor after everyone else had settled. The apology was different each week. The timing was not.',image:'./assets/table-after.webp',alt:'The family dinner table after the meal, with chairs pulled away.'},
 glass:{eyebrow:'GLASS 02 / TABLE RITUAL',title:'A toast nobody officially calls a toast.',body:'Before the first proper bite, somebody raises a glass and says something too ordinary to remember. Everybody answers anyway. The words change. The pause does not.',image:'./assets/water-glass.webp',alt:'A clear drinking glass half filled with water in warm evening light.'},
 spoon:{eyebrow:'UTENSIL / ROLE 01',title:'The person who serves everyone first.',body:'Every table has one. Their own plate gets cold while they make sure everybody else has enough. They insist this is normal. It probably is.',image:'./assets/serving-spoon.webp',alt:'A worn serving spoon with traces of tomato sauce.'},
 cloth:{eyebrow:'LINEN / OLDER THAN THIS DINNER',title:'Some marks survive the meal that made them.',body:'The linen has been washed enough times to become soft and a little uneven. At some point the stains stopped being damage and became part of the table.',image:'./assets/linen-napkin.webp',alt:'A warm beige folded linen napkin with a stitched edge.'}
};

const stage=document.querySelector('#stage');
const camera=document.querySelector('#camera');
const afterPhoto=document.querySelector('.photo-after');
const beforePhoto=document.querySelector('.photo-before');
const plates=[...document.querySelectorAll('.meal-plate')];
const bowl=document.querySelector('.asset-bowl');
const glasses=[...document.querySelectorAll('.asset-glass')];
const spoon=document.querySelector('.asset-spoon');
const linen=document.querySelector('.asset-linen');
const recipe=document.querySelector('.asset-recipe');
const traces=[...document.querySelectorAll('.trace')];
const rail=[...document.querySelectorAll('.time-rail button')];
const sections=[...document.querySelectorAll('.story-section[data-index]')];
const hotspots=[...document.querySelectorAll('.memory-object')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let activeIndex=0;
let previousFocus=null;

function setTransition(el,delay=0,duration=.85){ el.style.transition=`opacity ${duration}s ease ${delay}s, transform ${duration}s cubic-bezier(.22,.8,.2,1) ${delay}s, filter ${duration}s ease ${delay}s`; }
[afterPhoto,beforePhoto,...plates,bowl,...glasses,spoon,linen,recipe,...traces].forEach(el=>setTransition(el));
camera.style.transition='transform .9s cubic-bezier(.22,.8,.2,1)';

function applyScene(index){
 activeIndex=index;
 const s=scenes[index];
 stage.className=`stage scene-${s.id}`;
 stage.style.setProperty('--warmth',s.warmth);
 camera.style.transform=`translate(-50%,-50%) translateX(${s.cameraX}%) scale(${s.cameraScale})`;
 afterPhoto.style.opacity=s.afterPhoto;
 beforePhoto.style.opacity=s.beforePhoto;
 plates.forEach((el,i)=>{ el.style.opacity=s.plateOpacity; el.style.setProperty('--plate-scale',s.plateScale); el.style.transitionDelay=(s.id==='complete'&&!reduced?`${i*.055}s`:'0s'); });
 bowl.style.opacity=s.bowlOpacity; bowl.style.setProperty('--asset-scale',.82+s.bowlOpacity*.18);
 glasses.forEach((el,i)=>{ el.style.opacity=s.glassOpacity; el.style.setProperty('--asset-scale',.86+s.glassOpacity*.14); el.style.transitionDelay=(s.id==='complete'&&!reduced?`${.18+i*.07}s`:'0s'); });
 spoon.style.opacity=s.spoonOpacity; spoon.style.setProperty('--spoon-rot',`${27-s.spoonOpacity*10}deg`);
 linen.style.opacity=s.linenOpacity; linen.style.setProperty('--linen-rot',`${7-s.linenOpacity*9}deg`);
 recipe.style.opacity=s.recipeOpacity; recipe.style.setProperty('--recipe-rot',s.id==='recipe'?'-7deg':'-3deg'); recipe.style.setProperty('--recipe-scale',s.id==='recipe'?1.08:1);
 traces.forEach(el=>el.style.opacity=s.annotations);
 if(s.id==='complete'&&!reduced){
   plates.forEach((el,i)=>{ el.animate([{transform:`rotate(var(--rot)) translateY(22px) scale(.72)`,opacity:0},{transform:`rotate(var(--rot)) translateY(0) scale(1)`,opacity:1}],{duration:1100,delay:i*55,easing:'cubic-bezier(.22,.8,.2,1)',fill:'both'}); });
 }
 rail.forEach((b,i)=>{b.classList.toggle('active',i===index); b.toggleAttribute('aria-current',i===index); if(i===index)b.setAttribute('aria-current','step');});
 hotspots.forEach(h=>h.tabIndex=-1);
 if(s.id==='complete') hotspots.forEach(h=>h.tabIndex=0);
 if(s.id==='seconds') document.querySelector('.hotspot-plate').tabIndex=0;
 if(s.id==='recipe') document.querySelector('.hotspot-bowl').tabIndex=0;
 document.querySelector('#mast-time').textContent=s.time;
 document.querySelector('#rail-label').textContent=`TIME / ${index+1} of ${scenes.length}`;
 document.querySelector('#live').textContent=`Dinner, ${s.time}. ${s.name}.`;
 document.title=`${s.time} — After Supper`;
}

function jumpTo(index){ sections[Math.max(0,Math.min(index,sections.length-1))]?.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'}); }

const observer=new IntersectionObserver(entries=>{
 const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
 if(visible) applyScene(Number(visible.target.dataset.index));
},{threshold:[.42,.58,.72]});
sections.forEach(s=>observer.observe(s));
rail.forEach(b=>b.addEventListener('click',()=>jumpTo(Number(b.dataset.index))));
['#restart','#restart-top','#restart-bottom'].forEach(sel=>document.querySelector(sel)?.addEventListener('click',()=>jumpTo(0)));

const layer=document.querySelector('#memory-layer');
const close=document.querySelector('#memory-close');
function openMemory(id){ const m=memories[id]; if(!m)return; previousFocus=document.activeElement; document.querySelector('#memory-image').src=m.image; document.querySelector('#memory-image').alt=m.alt; document.querySelector('#memory-index').textContent=m.eyebrow.split('/')[0]; document.querySelector('#memory-eyebrow').textContent=m.eyebrow; document.querySelector('#memory-title').textContent=m.title; document.querySelector('#memory-body').textContent=m.body; layer.hidden=false; document.querySelector('#scene-shell').setAttribute('aria-hidden','true'); requestAnimationFrame(()=>close.focus()); }
function closeMemory(){ layer.hidden=true; document.querySelector('#scene-shell').removeAttribute('aria-hidden'); previousFocus?.focus?.(); }
hotspots.forEach(h=>h.addEventListener('click',()=>openMemory(h.dataset.memory)));
close.addEventListener('click',closeMemory);
layer.addEventListener('mousedown',e=>{if(e.target===layer)closeMemory();});

document.addEventListener('keydown',e=>{
 if(!layer.hidden){ if(e.key==='Escape')closeMemory(); if(e.key==='Tab'){const focusables=[...layer.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])')];const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}} return; }
 if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();jumpTo(activeIndex+1)}
 if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();jumpTo(activeIndex-1)}
 if(e.key.toLowerCase()==='r')jumpTo(0);
});
applyScene(0);
