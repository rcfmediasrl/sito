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

// Modulo con esito esplicito: niente conferme fittizie né invii silenziosi.
// Senza JavaScript il form mantiene il POST HTML nativo verso FormSubmit.
const contactForm = $('#contact-form');
if (contactForm) {
  const status = $('#form-status');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const buttonMarkup = submitButton.innerHTML;
  const showStatus = (message, kind) => {
    status.textContent = message;
    status.hidden = false;
    status.classList.remove('ok', 'error', 'pending');
    status.classList.add(kind);
  };
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    // Honeypot: un bot non deve vedere un falso messaggio di successo.
    if ((contactForm.querySelector('[name="_honey"]')?.value || '').trim()) {
      showStatus('Invio non riuscito. Riprova o contattaci tramite email.', 'error');
      return;
    }
    if (submitButton.disabled) return;
    submitButton.disabled = true;
    submitButton.textContent = 'Invio in corso…';
    showStatus('Sto trasmettendo la richiesta al servizio di recapito…', 'pending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/amm.generalsolutions@gmail.com', {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      const raw = await response.text();
      let result;
      try { result = JSON.parse(raw); } catch { result = null; }
      const success = response.ok && (result?.success === true || result?.success === 'true');
      if (success) {
        showStatus('Richiesta acquisita dal servizio di invio. Controlla la casella email di General Solutions per verificare la ricezione. Ti risponderemo il prima possibile.', 'ok');
        contactForm.reset();
      } else {
        const details = String(result?.message || result?.error || '').toLowerCase();
        if (/activat|confirm|verif|email address|not activated/.test(details)) {
          showStatus('Modulo in attesa di attivazione: apri amm.generalsolutions@gmail.com e conferma l’email inviata da FormSubmit. Poi ripeti l’invio. La richiesta non risulta consegnata.', 'error');
        } else {
          showStatus('Il servizio non ha confermato l’invio (codice ' + response.status + '). La richiesta potrebbe non essere arrivata. Riprova più tardi oppure scrivici a amm.generalsolutions@gmail.com.', 'error');
        }
      }
    } catch (error) {
      showStatus(error?.name === 'AbortError'
        ? 'Tempo di attesa superato: invio non confermato. Verifica la ricezione prima di riprovare, oppure scrivici a amm.generalsolutions@gmail.com.'
        : 'Connessione al servizio di invio non riuscita. Non possiamo confermare la consegna; prova con un’altra rete oppure scrivici a amm.generalsolutions@gmail.com.', 'error');
    } finally {
      clearTimeout(timer);
      submitButton.disabled = false;
      submitButton.innerHTML = buttonMarkup;
    }
  });
}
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
