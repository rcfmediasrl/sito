/* General Solutions - informativa cookie tecnica (GitHub Pages, nessun tracker facoltativo integrato). */
(()=>{'use strict';
 const KEY='gs_cookie_notice_v2';const MAX_AGE=180*24*60*60*1000;
 let last=0;try{last=Number(localStorage.getItem(KEY)||0)}catch(e){}
 const box=document.createElement('div');box.className='consent-overlay';box.hidden=last>0&&Date.now()-last<MAX_AGE;
 box.innerHTML=`<section class="consent-panel" role="dialog" aria-labelledby="consent-title" aria-describedby="consent-desc"><div class="consent-head"><div><div class="consent-kicker">GENERAL SOLUTIONS · PRIVACY</div><h2 id="consent-title">Cookie e privacy</h2></div><button type="button" class="consent-close" data-close aria-label="Chiudi l’informativa sui cookie">×</button></div><p id="consent-desc">Questo sito utilizza solo una memoria locale tecnica per ricordare la chiusura dell’avviso. Non integra cookie pubblicitari, statistiche di terze parti o pixel di profilazione. GitHub Pages può registrare dati tecnici di accesso per la sicurezza del servizio.</p><div class="consent-policy-links"><a href="privacy.html">Privacy Policy</a><a href="cookie.html">Cookie Policy</a></div><div class="consent-actions"><button class="consent-btn primary" data-close type="button">Ho capito</button></div><p class="consent-footnote">Non ti chiediamo un consenso superfluo: non sono attivi tracker facoltativi.</p></section>`;
 document.body.appendChild(box);
 function close(){try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}box.hidden=true;let t=document.querySelector('[data-cookie-settings]');if(t)t.focus()}
 box.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',close));
 document.querySelectorAll('[data-cookie-settings]').forEach(x=>x.addEventListener('click',()=>{box.hidden=false;box.querySelector('[data-close]').focus()}));
 if(!box.hidden) requestAnimationFrame(()=>box.querySelector('[data-close]').focus());
})();
