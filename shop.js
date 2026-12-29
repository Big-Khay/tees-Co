'use strict';
const catalogue=[
{n:'Plain roundneck tee',category:'Tees',kind:'tee',image:'roundneck.jpg',desc:'A simple roundneck for everyday wear. Ask for the exact measurements and fabric weight.',fit:'Confirm cut and measurements',fabric:'Cotton per supplied FAQ; verify item & GSM',care:'Gentle handwash; follow label'},
{n:'Plain V-neck tee',category:'Tees',kind:'vneck',desc:'A V-neck option for anyone who prefers an open neckline.',fit:'Confirm neckline, cut and measurements',fabric:'Ask for composition and GSM',care:'Follow garment-specific label'},
{n:'Plain polo shirt',category:'Tees',kind:'polo',desc:'A collared option for casual wear or group apparel.',fit:'Ask for actual chest and length',fabric:'Confirm fabric and weight',care:'Follow garment-specific label'},
{n:'Tee bundle · Set of 2',category:'Bundles',kind:'tee',image:'bundle2.jpg',quantity:2,desc:'Two tees in one order. Request the bundle quote and compare it with two singles.',fit:'Confirm each size in the set',fabric:'Verify item composition and GSM',care:'Confirm care for each garment'},
{n:'Tee bundle · Set of 3',category:'Bundles',kind:'tee',image:'bundle3.jpg',quantity:3,desc:'Three everyday tees. Ask whether colours and sizes can be mixed.',fit:'Confirm size split across all pieces',fabric:'Verify item composition and GSM',care:'Confirm care for each garment'},
{n:'Tee bundle · Set of 5',category:'Bundles',kind:'tee',image:'bundle5.jpg',quantity:5,desc:'Five tees for a rotation or a small group. Compare the actual bundle and individual prices.',fit:'Confirm the size breakdown',fabric:'Verify item composition and GSM',care:'Confirm care for each garment'},
{n:'Hoodie',category:'Layers',kind:'hood',image:'hoodie.jpg',desc:'An everyday hooded layer, available to enquire about as plain or custom apparel.',fit:'Confirm cut and garment measurements',fabric:'Ask about fabric lining and weight',care:'Confirm label and print care'},
{n:'Joggers',category:'Layers',kind:'pants',image:'joggers.jpg',desc:'Casual joggers for daily wear or coordinated team clothing.',fit:'Ask for waist, inseam and cut',fabric:'Confirm fabric and weight',care:'Follow garment-specific label'},
{n:'Sweatshirt',category:'Layers',kind:'sweat',image:'sweatshirt.jpg',desc:'An everyday pullover, suitable to enquire about for coordinated orders.',fit:'Confirm chest and body length',fabric:'Ask for composition and weight',care:'Confirm care and any print method'},
{n:'Face cap',category:'Accessories',kind:'cap',image:'cap.jpg',desc:'A casual cap and potential branding option. Ask about the fastening.',fit:'Confirm size and fastening',fabric:'Ask for cap material',care:'Ask for cap-specific care'},
{n:'Honeycomb face cap',category:'Accessories',kind:'cap',image:'honeycomb.jpg',desc:'A catalogue-style cap option. Confirm its design, fabric and branding options.',fit:'Confirm size and fastening',fabric:'Ask for actual material',care:'Ask for cap-specific care'},
{n:'Tote bag',category:'Accessories',kind:'tote',desc:'A practical merchandise option for events, teams or everyday carrying.',fit:'Confirm dimensions and handle length',fabric:'Ask for fabric and weight',care:'Follow item-specific care'}
];
const colors=[{name:'Black',hex:'#232825'},{name:'White',hex:'#f4f3ed'},{name:'Red',hex:'#a72d34'},{name:'Forest green',hex:'#355c44'}];
const paths={
 tee:'M85 45 L30 67 11 112 62 134 78 105 78 227 182 227 182 105 198 134 249 112 230 67 175 45 Q130 82 85 45Z',
 vneck:'M85 45 L30 67 11 112 62 134 78 105 78 227 182 227 182 105 198 134 249 112 230 67 175 45 L130 92Z',
 polo:'M85 45 L30 67 11 112 62 134 78 105 78 227 182 227 182 105 198 134 249 112 230 67 175 45 L130 73Z',
 hood:'M84 68 Q72 17 130 13 Q188 17 176 68 L220 83 247 188 202 200 184 129 184 231 76 231 76 129 58 200 13 188 40 83Z',
 sweat:'M84 48 L40 67 13 190 54 199 76 120 76 231 184 231 184 120 206 199 247 190 220 67 176 48 Q130 77 84 48Z',
 pants:'M70 24 H190 L216 231 H149 L130 100 111 231 H44Z',
 cap:'M44 147 Q42 55 126 48 Q206 48 216 147 L247 166 Q196 213 98 168 L44 155Z',
 tote:'M57 83 H203 L215 232 H45Z'
};
function drawing(kind,hex){
 const detail=kind==='hood'?'<path d="M84 68 Q130 95 176 68 M95 145 Q130 132 165 145 L167 175 H93Z M121 78V111 M139 78V111" fill="none" stroke="#66736d" stroke-width="2.3"/>':kind==='polo'?'<path d="M85 45 L110 82 130 73 150 82 175 45 M130 74V106" stroke="#69746d" stroke-width="3" fill="none"/>':kind==='tote'?'<path d="M94 83 V53 Q94 22 130 22 Q166 22 166 53 V83" stroke="#626e66" stroke-width="10" fill="none"/>':'';
 return '<svg class="drawing" viewBox="0 0 260 250" role="img" aria-label="Illustrative garment colour preview"><ellipse cx="130" cy="237" rx="82" ry="6" fill="#000" opacity=".07"/><path d="'+paths[kind]+'" fill="'+hex+'" stroke="#6e7c72" stroke-width="2" stroke-linejoin="round"/>'+detail+'</svg>';
}
const grid=document.querySelector('#products'),filters=document.querySelector('#filters'),search=document.querySelector('#search'),result=document.querySelector('#resultCount'),empty=document.querySelector('#noResults'),categories=['All','Tees','Bundles','Layers','Accessories'];
const requested=new URLSearchParams(location.search).get('category')||'All';let category=categories.includes(requested)?requested:'All';
const selected=new Map();
function makeCard(item){
 const article=document.createElement('article');article.className='product';
 const media=document.createElement('div');media.className='product-img';article.append(media);
 const copy=document.createElement('div');copy.className='product-copy';
 copy.innerHTML='<span class="product-category">'+item.category+'</span><h3>'+item.n+'</h3><p>'+item.desc+'</p><dl class="product-spec"><div><dt>Fit / size</dt><dd>'+item.fit+'</dd></div><div><dt>Fabric</dt><dd>'+item.fabric+'</dd></div><div><dt>Care</dt><dd>'+item.care+'</dd></div><div><dt>Price / stock</dt><dd>Confirm with brand</dd></div></dl>';
 const label=document.createElement('p');label.className='swatch-description';label.setAttribute('aria-live','polite');
 const swatches=document.createElement('div');swatches.className='swatches';swatches.setAttribute('aria-label','Illustrative colours for '+item.n);swatches.setAttribute('role','group');
 const action=document.createElement('a');action.className='btn btn-outline';action.textContent='Prepare enquiry →';
 function update(){
   const chosen=selected.get(item.n);const shade=colors.find(c=>c.name===chosen);
   media.innerHTML=shade?drawing(item.kind,shade.hex)+'<span class="photo-badge">COLOUR ILLUSTRATION</span>':item.image?'<img loading="lazy" alt="Illustrative concept photo of '+item.n+'" src="assets/'+item.image+'"><span class="photo-badge">CONCEPT PHOTO</span>':drawing(item.kind,'#b5c3b5')+'<span class="photo-badge">ILLUSTRATION</span>';
   label.textContent=shade?shade.name+' · illustrative only; confirm stock':item.quantity?'Confirm bundle colour mix with the brand.':'Select a colour to preview an illustration.';
   swatches.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.colour===chosen)));
   const params=new URLSearchParams({product:item.n,type:'ready'});if(item.quantity)params.set('quantity',String(item.quantity));if(chosen)params.set('colour',chosen);action.href='order.html?'+params.toString();
 }
 for(const c of colors){const b=document.createElement('button');b.type='button';b.className='swatch';b.style.backgroundColor=c.hex;b.dataset.colour=c.name;b.setAttribute('aria-label',c.name+' colour illustration');b.title=c.name+' (illustrative)';b.addEventListener('click',()=>{selected.set(item.n,c.name);update()});swatches.append(b);}
 copy.append(swatches,label,action);article.append(copy);update();return article;
}
function render(){const q=search.value.trim().toLowerCase();const items=catalogue.filter(p=>(category==='All'||category===p.category)&&[p.n,p.category,p.desc].join(' ').toLowerCase().includes(q));grid.replaceChildren(...items.map(makeCard));result.textContent=items.length+' concept '+(items.length===1?'listing':'listings');empty.hidden=items.length!==0;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));}
for(const c of categories){const b=document.createElement('button');b.type='button';b.className='filter';b.dataset.category=c;b.textContent=c==='All'?'All products':c;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{category=c;render()});filters.append(b);}
search.addEventListener('input',render);document.querySelector('#resetFilters').addEventListener('click',()=>{category='All';search.value='';render();search.focus();});render();
