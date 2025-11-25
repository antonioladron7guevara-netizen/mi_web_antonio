// main.js - navegación y validación de formulario
document.addEventListener('DOMContentLoaded', function (){
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if(toggle && nav){
    toggle.addEventListener('click', ()=>{
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMessage');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // validación simple
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(name.length < 2){ msg.textContent = 'Por favor indica un nombre válido.'; return; }
      if(!/^\S+@\S+\.\S+$/.test(email)){ msg.textContent = 'Por favor indica un email válido.'; return; }
      if(message.length < 10){ msg.textContent = 'El mensaje es demasiado corto.'; return; }
      msg.textContent = 'Mensaje preparado. (Demo — en un proyecto real aquí se enviaría por servidor.)';
      form.reset();
    });
  }
});