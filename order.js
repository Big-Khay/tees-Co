'use strict';
const direct='https://wa.me/2349110458717';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
for(const key of ['product','colour','quantity'])if(params.has(key))$(key).value=params.get(key).slice(0,100);
if(params.get('type')==='custom')$('orderType').value='custom';
const fields=['product','quantity','colour','size','location','needBy','artwork','notes'];
function update(){
 const custom=$('orderType').value==='custom';
 $('artworkField').hidden=!custom;
 const lines=['Hello Tees & Co. Nigeria, I would like to enquire about '+(custom?'a custom / bulk order.':'ready-made apparel.')];
 const names={product:'Garment',quantity:'Quantity',colour:'Colour(s)',size:'Size breakdown',location:'Delivery city / state',needBy:'Required date',artwork:'Artwork / branding notes',notes:'Additional questions'};
 for(const key of fields){if(key==='artwork'&&!custom)continue;const value=$(key).value.trim();if(value)lines.push(names[key]+': '+value);}
 lines.push(custom?'Please confirm the available garments, fabric and sizing, minimum quantities, printing options, approval process, quote, production timeline and delivery.':'Please confirm stock, exact fabric and size details, total price and delivery arrangements.');
 const msg=lines.join('\n');
 $('messagePreview').textContent=msg;
 $('whatsappLink').href=direct+'?text='+encodeURIComponent(msg);
 return msg;
}
$('enquiryForm').addEventListener('input',update);
$('enquiryForm').addEventListener('change',update);
$('enquiryForm').addEventListener('submit',event=>{event.preventDefault();update();$('messagePreview').scrollIntoView({block:'nearest',behavior:'smooth'});});
$('copyMessage').addEventListener('click',async()=>{const msg=update();try{await navigator.clipboard.writeText(msg);$('copyStatus').textContent='Message copied. Paste it into the official conversation.';}catch(e){const range=document.createRange();range.selectNodeContents($('messagePreview'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);$('copyStatus').textContent='Message selected. Copy it using your device’s copy command.';}});
update();
