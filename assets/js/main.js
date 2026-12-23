// Progressive enhancement only: highlight current section in nav.
(function(){var links=document.querySelectorAll('header nav a[href^="#"]');
if(!('IntersectionObserver' in window))return;
var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.removeAttribute('aria-current')});var a=map[e.target.id];if(a)a.setAttribute('aria-current','true')}})},{rootMargin:'-40% 0px -55%'}).observe(document.body);
document.querySelectorAll('section[id]').forEach(function(s){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&map[e.target.id]){links.forEach(function(a){a.removeAttribute('aria-current')});map[e.target.id].setAttribute('aria-current','true')}})},{rootMargin:'-40% 0px -55%'}).observe(s)});})();

// Dec 23, 2026: Contact form (Formspree). Until the real form ID replaces the
// placeholder in index.html, show a friendly email fallback instead of failing.
(function(){
  var form=document.getElementById('contact-form');
  if(!form)return;
  var status=document.getElementById('contact-status');
  var button=form.querySelector('.contact-submit');
  var fallback='Our message form is not switched on yet — please try again a little later. 🐼';
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    if(form.action.indexOf('REPLACE_WITH_FORMSPREE_FORM_ID')!==-1){
      status.className='contact-status error';
      status.innerHTML=fallback;
      return;
    }
    button.disabled=true;
    status.className='contact-status';
    status.textContent='Sending…';
    fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}})
      .then(function(r){
        if(!r.ok)throw new Error('send failed');
        form.reset();
        status.className='contact-status success';
        status.textContent='Thank you — your message is on its way 🐼 If you left an email, we will reply there.';
      })
      .catch(function(){
        status.className='contact-status error';
        status.innerHTML='Sorry, that did not go through. Please try again in a moment.';
      })
      .finally(function(){button.disabled=false;});
  });
})();
