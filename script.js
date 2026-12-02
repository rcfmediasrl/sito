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
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const r=photo.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)photo.style.backgroundPositionY=`calc(47% + ${(r.top/innerHeight)*-40}px)`}
 tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();


// Slideshow Roma / Milano: autoplay, controlli manuali, pausa, rispetto riduzione movimento.
const slides=$$('.hero-slide'),pickers=$$('.slide-picker'),pause=$('.slide-pause');
let currentSlide=0, slideTimer=null, paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const showSlide=(idx)=>{currentSlide=(idx+slides.length)%slides.length;slides.forEach((s,i)=>{const a=i===currentSlide;s.classList.toggle('is-active',a);s.setAttribute('aria-hidden',String(!a))});pickers.forEach((b,i)=>{b.classList.toggle('active',i===currentSlide);if(i===currentSlide)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})};
const stopTimer=()=>{if(slideTimer){clearInterval(slideTimer);slideTimer=null}};
const startTimer=()=>{stopTimer();if(!paused && !document.hidden)slideTimer=setInterval(()=>showSlide(currentSlide+1),6500)};
pickers.forEach(b=>b.addEventListener('click',()=>{showSlide(Number(b.dataset.slide));startTimer()}));
if(pause){pause.addEventListener('click',()=>{paused=!paused;pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Riprendi lo slideshow':'Metti in pausa lo slideshow');startTimer()})}
document.addEventListener('visibilitychange',startTimer);
showSlide(0);startTimer();

// reveal allo scroll
const targets=$$('.section-label,.intro h2,.intro-copy>*,.services-head>*,.service-card,.feature-copy>*,.value,.statement .container>*,.contact-grid>div>*,.contact-details>div');
targets.forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--d',(i%4)*90+'ms')});
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});targets.forEach(t=>io.observe(t))}else targets.forEach(t=>t.classList.add('in'));

// GitHub Pages è statico: il modulo apre un'email, non invia dati a un server.
const form=$('#contact-form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const f=form.elements;
    const subject='Richiesta dal sito - '+f.service.value;
    const body=`Nome: ${f.name.value}\nEmail: ${f.email.value}\nServizio: ${f.service.value}\n\n${f.message.value}`;
    window.location.href='mailto:direzione@infogeneralsolutions.it?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    const status=$('#form-status');
    if(status){status.hidden=false;status.textContent='Si aprirà il programma di posta per inviare la richiesta. L’invio sarà completato solo dopo aver premuto Invia nella tua email.';}
  });
}
})();
