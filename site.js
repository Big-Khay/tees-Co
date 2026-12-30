'use strict';
(function(){
 const menu=document.querySelector('.mobile-toggle'),nav=document.querySelector('.navlinks');
 if(menu&&nav)menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';});
 const dialog=document.querySelector('#portfolioNotice');
 if(dialog){let accepted=false;try{accepted=sessionStorage.getItem('teesPortfolioAcceptedV11')==='1';}catch(e){}
 if(!accepted&&typeof dialog.showModal==='function')dialog.showModal();
 document.querySelector('#enterConcept').addEventListener('click',()=>{try{sessionStorage.setItem('teesPortfolioAcceptedV11','1');}catch(e){}dialog.close();});
 dialog.addEventListener('cancel',e=>e.preventDefault());}
})();

// This runs on every page because every page loads site.js.
(function(){
 if(document.querySelector('.wa-widget'))return;
 const official='https://wa.me/2349110458717';
 const icon='<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3.5a12.4 12.4 0 0 0-10.6 18.7L3.8 28.1l6-1.6A12.4 12.4 0 1 0 16 3.5Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M11.3 9.3c-.6-.2-1.1 0-1.4.6-.8 1.3-.5 3.2.5 5.1 1.6 2.9 4.2 5.4 7.7 6.6 1.9.7 3.4.2 4.1-1.1.4-.7.4-1.2 0-1.5l-2.8-1.4c-.4-.2-.7-.1-1 .2l-1 1.2c-1.9-.7-4-2.5-5-4.4l.9-1.2c.2-.3.3-.6.1-1l-1.3-2.8a1 1 0 0 0-.8-.3Z" fill="currentColor"/></svg>';
 const widget=document.createElement('div');
 widget.className='wa-widget';
 widget.innerHTML='<section class="wa-panel" id="waPanel" aria-labelledby="waTitle" hidden><div class="wa-header"><span class="wa-header-icon">'+icon+'</span><div class="wa-header-text"><strong id="waTitle">Tees &amp; Co.</strong><span>Official WhatsApp contact</span></div><button type="button" class="wa-close" aria-label="Close WhatsApp panel">×</button></div><div class="wa-inner"><form class="wa-compose" action="'+official+'" method="get" target="_blank" rel="noopener noreferrer"><label for="waMessage">Your message</label><div class="wa-starters" aria-label="Optional message starters"><button type="button" class="wa-starter" data-starter="ready">Ready-made order</button><button type="button" class="wa-starter" data-starter="custom">Custom / bulk order</button></div><textarea id="waMessage" rows="4" name="text" placeholder="Type your message…" maxlength="1200" required></textarea><button class="btn wa-send" type="submit" disabled>Send via WhatsApp <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none"><path d="m3 11 17-8-7 18-3-7-7-3Zm7 3L20 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form><p class="wa-foot">Your message opens in the official WhatsApp conversation for you to send. No messages are saved on this portfolio.</p></div></section><button type="button" class="wa-launch" aria-label="Open WhatsApp chat panel" aria-controls="waPanel" aria-expanded="false">'+icon+'<span class="wa-label">Chat on WhatsApp</span></button>';
 // The preview app replaces its contents on navigation; keep the widget inside it when present.
 const mount=document.querySelector('#app')||document.body;
 mount.append(widget);
 const launcher=widget.querySelector('.wa-launch'),panel=widget.querySelector('.wa-panel'),close=widget.querySelector('.wa-close'),form=widget.querySelector('.wa-compose'),message=widget.querySelector('#waMessage'),send=widget.querySelector('.wa-send');
 function setOpen(open,focus){panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));launcher.setAttribute('aria-label',open?'Close WhatsApp chat panel':'Open WhatsApp chat panel');if(focus)(open?message:launcher).focus();}
 const starters={ready:'Hello, Tees & Co. Nigeria. I am interested in ordering ready-made apparel. Please let me know what is available, the price and delivery details.',custom:'Hello, Tees & Co. Nigeria. I am interested in a custom or bulk apparel order. Please let me know the details you need for a quote.'};
 const syncSend=()=>{send.disabled=message.value.trim().length===0;};
 message.addEventListener('input',syncSend);
 widget.querySelectorAll('.wa-starter').forEach(button=>button.addEventListener('click',()=>{message.value=starters[button.dataset.starter];syncSend();message.focus();}));
 form.addEventListener('submit',event=>{if(!message.value.trim()){event.preventDefault();message.focus();}else{message.value=message.value.trim();}});
 launcher.addEventListener('click',()=>setOpen(panel.hidden,true));
 close.addEventListener('click',()=>setOpen(false,true));
 widget.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){event.stopPropagation();setOpen(false,true);}});
})();
