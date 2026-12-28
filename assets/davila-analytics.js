/* Davila website analytics: no form values or document data. */
(function(){
 if(window.davilaAnalyticsInstalled)return;window.davilaAnalyticsInstalled=true;
 window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
 // Consent is opt-in; do not load analytics until visitor enables it.
 function start(){if(window.davilaAnalyticsStarted)return;window.davilaAnalyticsStarted=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-NMNLFQRMNF';document.head.appendChild(s);gtag('js',new Date());gtag('config','G-NMNLFQRMNF',{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:document.referrer?new URL(document.referrer).origin:''});}
 function event(n){
  if(!window.davilaAnalyticsStarted)return;
  var data={page_location:location.origin+location.pathname};
  // Only retain a fixed service label after opt-in. Never persist form data or URLs.
  try{
   var key='davila_quote_source';
   if(n==='quote_request_click'){
    var source=({'/legal-document-translation-services.html':'legal_translation','/legal-interpreting-services.html':'legal_interpreting','/spanish-deposition-interpreters-mcallen-edinburg.html':'depositions','/traduccion-certificada-espanol-ingles.html':'certified_es','/harlingen-translation-interpreting-services.html':'harlingen','/weslaco-translation-interpreting-services.html':'weslaco','/san-juan-translation-interpreting-services.html':'san_juan','/alamo-translation-interpreting-services.html':'alamo','/rio-grande-city-translation-interpreting-services.html':'rio_grande_city','/south-padre-island-translation-interpreting-services.html':'south_padre_island','/cameron-county-translation-interpreting-services.html':'cameron_county','/hidalgo-county-translation-interpreting-services.html':'hidalgo_county','/immigration-language-services.html':'immigration','/personal-injury-language-services.html':'personal_injury','/criminal-defense-language-services.html':'criminal_defense','/insurance-language-services.html':'insurance','/':'home'})[location.pathname]||'other';
    sessionStorage.setItem(key,source);
   }
   if(n==='generate_lead'||n==='quote_request_click'){
    var value=sessionStorage.getItem(key);
    if(/^(legal_translation|legal_interpreting|depositions|certified_es|harlingen|weslaco|san_juan|alamo|rio_grande_city|south_padre_island|cameron_county|hidalgo_county|immigration|personal_injury|criminal_defense|insurance|home|other)$/.test(value))data.quote_source=value;
    if(n==='generate_lead')sessionStorage.removeItem(key);
   }
  }catch(e){}
  gtag('event',n,data);
 }
 function choice(v){try{localStorage.setItem('davila_analytics_consent',v)}catch(e){}if(v==='yes')start();}
 function init(){var saved;try{saved=localStorage.getItem('davila_analytics_consent')}catch(e){} if(saved==='yes'){start();return;}if(saved==='no')return;
 var b=document.createElement('aside');b.setAttribute('aria-label','Analytics preferences');b.style.cssText='position:fixed;bottom:12px;left:12px;right:12px;max-width:520px;z-index:100;background:white;color:#091827;border:1px solid #cbd5e1;border-radius:12px;padding:14px;font:14px Arial;box-shadow:0 4px 16px #0002'; var es=document.documentElement.lang.startsWith('es');b.innerHTML=es?'Usamos análisis opcionales para mejorar el sitio. <button type="button">Aceptar</button> <button type="button">Rechazar</button>':'We use optional analytics to improve this website. <button type="button">Accept</button> <button type="button">Decline</button>';var buttons=b.querySelectorAll('button');buttons[0].onclick=function(){choice('yes');b.remove()};buttons[1].onclick=function(){choice('no');b.remove()};document.body.appendChild(b);}
 document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var href=a.getAttribute('href');if(href.startsWith('tel:'))event('phone_click');else if(href==='#request'||href==='/#request')event('quote_request_click');});
 window.addEventListener('hs-form-event:on-submission:success',function(e){if(e.detail&&e.detail.formId==='96d910c8-9983-4468-bd7b-eecdc3d6e2f7')event('generate_lead');});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();