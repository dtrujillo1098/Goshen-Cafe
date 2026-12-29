// Goshen V2: selección local, navegación y microinteracciones sin dependencias.
(function(){
 const giftGallery=document.querySelector('.gift-gallery'),giftPhoto=document.getElementById('gift-photo');
 const giftViews={
 contenido:{src:'assets/caja-contenido.png',alt:'Caja abierta de Goshen con V60 pour over, café y taza de cerámica'},
 editorial:{src:'assets/regalo-editorial.png',alt:'Composición editorial del regalo Goshen y sus elementos'},
 cerrada:{src:'assets/regalo.jpg',alt:'Caja verde de regalo Goshen cerrada con cinta y moño rojo'}
 };
 const galleryButtons=[...document.querySelectorAll('[data-gift-view]')];
 galleryButtons.forEach(b=>b.addEventListener('click',()=>{
   const selected=b.dataset.giftView,f=giftViews[selected]; if(!f||giftGallery.dataset.view===selected)return;
   galleryButtons.forEach(x=>{x.classList.toggle('is-current',x===b);x.setAttribute('aria-pressed',String(x===b));});
   giftGallery.dataset.view=selected;giftPhoto.src=f.src;giftPhoto.alt=f.alt;
   giftPhoto.classList.remove('gift-photo-swap');void giftPhoto.offsetWidth;giftPhoto.classList.add('gift-photo-swap');
 }));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const targets=[...document.querySelectorAll('.section-intro,.coffee-card,.pack,.gift-img,.split-copy,.cold .wrap>div,.story>div,.method,.contact h2,.contact p,.contact .btn')];
 if(!reduced.matches&&'IntersectionObserver' in window){
   document.body.classList.add('reveal-ready');
   const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}, {threshold:.09,rootMargin:'0px 0px -28px 0px'});
   targets.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',el.matches('.coffee-card,.method')?((i%4)*85)+'ms':'0ms');io.observe(el);});
 }
 const links=[...document.querySelectorAll('.nav .links a')], sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 function updateNav(){const y=window.scrollY+Math.min(200,innerHeight*.28);let id='inicio';for(const s of sections){if(s.getBoundingClientRect().top+window.scrollY<=y)id=s.id;}links.forEach(a=>{if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
 let frame=0;
 const hero=document.querySelector('.hero-v2'),cold=document.querySelector('.cold');
 function render(){
   frame=0;updateNav();
   document.querySelector('.nav')?.classList.toggle('is-scrolled',window.scrollY>24);
   if(reduced.matches)return;
   const h=hero.getBoundingClientRect();if(h.bottom>0){hero.style.setProperty('--hero-shift',Math.min(24,Math.max(0,-h.top)*.06)+'px');}
   const r=cold.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){cold.style.setProperty('--cold-shift',Math.max(-18,Math.min(18,(innerHeight*.5-r.top-r.height*.5)*.055))+'px');}
 }
 addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(render)},{passive:true});
 addEventListener('resize',()=>{if(!frame)frame=requestAnimationFrame(render)},{passive:true});
 render();
 // Movimiento de portada y parallax discreto, sin intervenir clics ni navegación.
 const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
 let pointerFrame=0, pointerX=0, pointerY=0;
 function paintPointer(){
   pointerFrame=0;
   hero.style.setProperty('--mx',(pointerX*15).toFixed(2)+'px');
   hero.style.setProperty('--my',(pointerY*12).toFixed(2)+'px');
   hero.style.setProperty('--tilt',(pointerX*1.5).toFixed(2)+'deg');
   hero.style.setProperty('--glow-x',(50+pointerX*24).toFixed(1)+'%');
   hero.style.setProperty('--glow-y',(48+pointerY*22).toFixed(1)+'%');
 }
 hero.addEventListener('pointermove',e=>{
   if(reduced.matches||!finePointer.matches)return;
   const rect=hero.getBoundingClientRect();
   pointerX=Math.max(-1,Math.min(1,((e.clientX-rect.left)/rect.width-.5)*2));
   pointerY=Math.max(-1,Math.min(1,((e.clientY-rect.top)/rect.height-.5)*2));
   if(!pointerFrame)pointerFrame=requestAnimationFrame(paintPointer);
 },{passive:true});
 hero.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0;if(!pointerFrame)pointerFrame=requestAnimationFrame(paintPointer);},{passive:true});
 if('IntersectionObserver' in window){
   const motionObserver=new IntersectionObserver(([entry])=>hero.classList.toggle('is-offscreen',!entry.isIntersecting),{threshold:0});
   motionObserver.observe(hero);
 }
})();
