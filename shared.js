/* shared.js — Next Career Steps */
(function(){
  document.addEventListener('DOMContentLoaded', function(){

    /* ── Mobile nav ── */
    var burger = document.getElementById('burger');
    var mobileMenu = document.getElementById('mobileMenu');
    if(burger && mobileMenu){
      burger.addEventListener('click', function(){
        burger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
      });
      mobileMenu.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){
          burger.classList.remove('open');
          mobileMenu.classList.remove('open');
          document.body.style.overflow = '';
        });
      });
    }

    /* ── Active nav link ── */
    var page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a, .mobile-menu a').forEach(function(a){
      if(a.getAttribute('href') === page) a.classList.add('active');
    });

    /* ── Scroll reveal ── */
    if('IntersectionObserver' in window){
      var obs = new IntersectionObserver(function(entries){
        entries.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('visible'); });
      }, {threshold:0.07});
      document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); });
    } else {
      document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('visible'); });
    }
  });

  /* ── FAQ toggle ── */
  window.toggleFaq = function(btn){
    btn.parentElement.classList.toggle('open');
  };

  /* ── WhatsApp form ── */
  window.sendWhatsApp = function(e){
    e.preventDefault();
    var name    = (document.getElementById('wa-name')||{}).value || '';
    var phone   = (document.getElementById('wa-phone')||{}).value || '';
    var service = (document.getElementById('wa-service')||{}).value || '';
    var msg     = (document.getElementById('wa-message')||{}).value || '';
    var text = 'Hello! I would like to book a free consultation.%0A%0A'
      + '*Name:* ' + encodeURIComponent(name) + '%0A'
      + '*Phone:* ' + encodeURIComponent(phone)
      + (service ? '%0A*Interested In:* ' + encodeURIComponent(service) : '')
      + '%0A*Message:* ' + encodeURIComponent(msg);
    window.open('https://wa.me/919689908757?text=' + text, '_blank');
  };
})();
