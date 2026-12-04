(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const toggle=$('.menu-toggle'),nav=$('.nav'),header=$('.header');
const setMenu=o=>{nav.classList.toggle('open',o);toggle.setAttribute('aria-expanded',String(o));toggle.setAttribute('aria-label',o?'Chiudi il menu':'Apri il menu');document.body.classList.toggle('menu-open',o)};
toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
$$('a',nav).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>900)setMenu(false)});
$('#year').textContent=new Date().getFullYear();

// header + barra di avanzamento + parallax
const bar=$('.progress'),photo=$('.feature-photo');let tick=false;
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 header.classList.toggle('scrolled',y>30);bar.style.transform=`scaleX(${h>0?y/h:0})`;
 /* La foto approccio usa un elemento img a riempimento, senza parallax di background. */
 tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();


// Slideshow ambientale automatico, senza controlli di selezione manuale.
const slides=$$('.hero-slide'), city=$('#hero-city'), count=$('#hero-slide-number'), fill=$('#hero-indicator-fill');
let currentSlide=0, slideTimer=null;
const slideNames=['ROMA · COLOSSEO','MILANO · DUOMO'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const showSlide=(idx)=>{
 currentSlide=(idx+slides.length)%slides.length;
 slides.forEach((s,i)=>{const a=i===currentSlide;s.classList.toggle('is-active',a);s.setAttribute('aria-hidden',String(!a))});
 if(city)city.textContent=slideNames[currentSlide]||'';
 if(count)count.textContent=String(currentSlide+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
 if(fill){fill.classList.remove('fill-animate');void fill.offsetWidth;if(!reduced&&!document.hidden)fill.classList.add('fill-animate')}
};
const startTimer=()=>{if(slideTimer)clearInterval(slideTimer);slideTimer=null;if(!reduced&&!document.hidden&&slides.length>1)slideTimer=setInterval(()=>showSlide(currentSlide+1),7400)};
addEventListener('visibilitychange',()=>{startTimer();showSlide(currentSlide)});
showSlide(0);startTimer();

// reveal allo scroll
const targets=$$('.section-label,.intro h2,.intro-copy>*,.services-head>*,.service-card,.feature-copy>*,.value,.statement .container>*,.locations-grid>*,.contact-grid>div>*,.contact-details>div');
targets.forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--d',(i%4)*90+'ms')});
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});targets.forEach(t=>io.observe(t))}else targets.forEach(t=>t.classList.add('in'));

// Le frecce e i link CTA selezionano il servizio prima di scorrere al form.
$$('a[data-service]').forEach(link=>link.addEventListener('click',()=>{
 const select=$('#service');
 if(select){
   const service=link.getAttribute('data-service');
   if([...select.options].some(option=>option.value===service || option.textContent.trim()===service)){
     select.value=service;
     select.dispatchEvent(new Event('change',{bubbles:true}));
   }
 }
}));

// Il form utilizza una normale POST verso FormSubmit. Non bloccare l'invio.
// La validazione dei campi obbligatori è gestita dal browser (HTML5).
})();


// WhatsApp: apertura controllata e senza cookie di terze parti.
(() => {
  const trigger = document.getElementById('gs-whatsapp-trigger');
  const panel = document.getElementById('gs-whatsapp-panel');
  const close = document.getElementById('gs-whatsapp-close');
  if (!trigger || !panel || !close) return;
  const setOpen = (open) => {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    trigger.setAttribute('aria-label', open ? 'Chiudi contatto WhatsApp' : 'Apri contatto WhatsApp');
  };
  trigger.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => { setOpen(false); trigger.focus(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {setOpen(false); trigger.focus();}
  });
  document.addEventListener('click', (event) => {
    if (!panel.hidden && !event.target.closest('#gs-whatsapp')) setOpen(false);
  });
})();
