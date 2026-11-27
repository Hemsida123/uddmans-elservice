(() => {
  const body=document.body, toggle=document.querySelector('.menu-toggle'), menu=document.querySelector('#mobile-menu');
  function closeMenu(){toggle?.setAttribute('aria-expanded','false');if(menu)menu.hidden=true;body.classList.remove('menu-open')}
  toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));menu.hidden=!open;body.classList.toggle('menu-open',open)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu?.hidden){closeMenu();toggle?.focus()}});
  document.addEventListener('click',e=>{if(!menu?.hidden&&!e.target.closest('.header'))closeMenu()});
  matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
  const hero=document.querySelector('.hero');
  if(hero&&'IntersectionObserver'in window){body.classList.add('hero-visible');new IntersectionObserver(([entry])=>body.classList.toggle('hero-visible',entry.isIntersecting),{threshold:0.12}).observe(hero)}
  document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===button);x.setAttribute('aria-pressed',String(x===button))});let count=0;document.querySelectorAll('.project-card[data-category]').forEach(card=>{card.hidden=filter!=='Alla'&&card.dataset.category!==filter;if(!card.hidden)count++});document.querySelector('#filter-status').textContent=count+' bilder visas'}));
  const modal=document.querySelector('.lightbox');let lastTrigger;
  if(modal&&typeof modal.showModal==='function'){
    document.querySelectorAll('[data-lightbox]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();lastTrigger=link;const image=modal.querySelector('img');image.src=link.href;image.alt=link.dataset.caption;modal.querySelector('p').textContent=link.dataset.caption;modal.showModal();body.classList.add('modal-open')}));
    modal.querySelector('.lightbox-close').addEventListener('click',()=>modal.close());
    modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
    modal.addEventListener('close',()=>{body.classList.remove('modal-open');lastTrigger?.focus()});
  }
  const form=document.querySelector('#enquiry-form');
  if(form){const choice=new URLSearchParams(location.search).get('arbete');if([...form.elements.service.options].some(o=>o.value===choice))form.elements.service.value=choice;
    form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const service=String(data.get('service')||'Förfrågan');const message=['Hej Uddmans Elservice!','',String(data.get('message')||''),'','Typ av arbete: '+service,'Namn: '+String(data.get('name')||''),'Telefon: '+String(data.get('phone')||''),'E-post: '+String(data.get('email')||'')].join('\n');const url='mailto:info@uddmanselservice.se?subject='+encodeURIComponent('Förfrågan – '+service)+'&body='+encodeURIComponent(message);location.href=url;document.querySelector('#form-status').textContent='Ett mejlutkast öppnas i din mejlapp. Kontrollera det och tryck på Skicka där. Om inget öppnas kan du mejla info@uddmanselservice.se direkt.';});
  }
})();
