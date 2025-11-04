document.addEventListener('DOMContentLoaded',()=>{
  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('#menu');
  if(burger && menu){
    burger.addEventListener('click', ()=>{
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Booking form validation + toast
  const form = document.querySelector('#bookingForm');
  if(form){
    const fields = ['name','phone','date','time','service'];
    const showError = (el,msg)=>{
      el.parentElement.querySelector('.error').textContent = msg || '';
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };
    fields.forEach(id=>{
      const el = form[id];
      if(!el) return;
      el.addEventListener('input', ()=> showError(el,''));
    });
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      let ok = true;
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const date = form.date.value;
      const time = form.time.value;
      const service = form.service.value;
      if(!name){ showError(form.name,'Please enter your name'); ok=false; }
      if(!phone || !/^[+]?\d[\d\s-]{7,}$/.test(phone)){ showError(form.phone,'Enter a valid phone'); ok=false; }
      if(!date){ showError(form.date,'Choose a date'); ok=false; }
      if(!time){ showError(form.time,'Choose a time'); ok=false; }
      if(!service){ showError(form.service,'Select a service'); ok=false; }
      if(!ok) return;

      const box = document.querySelector('#successBox');
      if(box){
        box.hidden = false;
        requestAnimationFrame(()=> box.classList.add('show'));
        setTimeout(()=>{
          box.classList.remove('show');
          box.hidden = true;
        }, 3500);
      }
      form.reset();
      fields.forEach(id=> showError(form[id],''));
    });
  }

  // Simple service modals
  document.querySelectorAll('.svc').forEach(card=>{
    const id = card.getAttribute('data-modal');
    card.querySelector('button')?.addEventListener('click', ()=>{
      const modal = document.getElementById(id);
      if(!modal) return;
      modal.setAttribute('aria-hidden','false');
      const close = modal.querySelector('.close');
      const hide = ()=> modal.setAttribute('aria-hidden','true');
      close?.addEventListener('click', hide, { once:true });
      modal.addEventListener('click', (e)=>{ if(e.target === modal) hide(); });
      window.addEventListener('keydown', (e)=>{ if(e.key==='Escape') hide(); }, { once:true });
    });
  });
});