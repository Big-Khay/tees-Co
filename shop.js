'use strict';
const catalogue=[{"n": "SMT Roundneck", "category": "Roundneck", "desc": "Soft, breathable cotton for everyday wear. Confirm your size and preferred colour.", "official": "official-roundneck.avif", "actual": {"Wine": "official-roundneck.avif", "Red": "official-roundneck-red.avif", "Green": "official-roundneck-green.avif", "Blue": "official-roundneck-blue.avif"}, "extra": ["Wine", "Blue"], "atlas": ["colour-tees.jpg", 0, 2], "url": "https://teesandco.com.ng/products/smt-roundneck/4182788?location=268016", "price": 5500}, {"n": "Custom Made Roundneck", "category": "Custom Made", "desc": "An everyday roundneck for branded apparel and group orders. Share your artwork, sizes and quantity.", "official": "official-custom-roundneck.avif", "actual": {"Black": "official-custom-roundneck.avif"}, "atlas": ["colour-tees.jpg", 0, 2], "url": "https://teesandco.com.ng/", "price": 30000}, {"n": "Hoodie", "category": "Layers", "desc": "A comfortable hooded layer for everyday wear and custom orders. Confirm fabric and fit.", "official": "official-hoodie.avif", "actual": {"Black": "official-hoodie.avif"}, "atlas": ["colour-layers.jpg", 0, 4], "url": "https://teesandco.com.ng/", "price": 30000}, {"n": "Joggers", "category": "Layers", "desc": "Easy everyday bottoms. Check waist measurements, cut and fabric before ordering.", "official": "official-joggers.avif", "actual": {}, "atlas": ["colour-layers.jpg", 1, 4], "url": "https://teesandco.com.ng/", "price": 30000}, {"n": "Sweatshirt", "category": "Layers", "desc": "A simple pullover for layering or branded orders. Confirm size and fabric.", "official": "official-sweatshirt.avif", "actual": {}, "atlas": ["colour-layers.jpg", 2, 4], "url": "https://teesandco.com.ng/", "price": 30000}, {"n": "Face Cap", "category": "Caps", "desc": "A casual cap for everyday wear or branding. Check fit, fastening and colours.", "official": "official-face-cap.avif", "actual": {"White": "official-face-cap.avif"}, "atlas": ["colour-layers.jpg", 3, 4], "url": "https://teesandco.com.ng/", "price": 3000}];
const colors=[{name:'Black',hex:'#232825'},{name:'White',hex:'#f4f3ed'},{name:'Red',hex:'#a72d34'},{name:'Green',hex:'#258d36'}];
const extraColors={Wine:'#5d292c',Blue:'#2586cd'};
const asset=name=>(window.__assets&&window.__assets[name])||'assets/'+name;
const grid=document.querySelector('#products'),filters=document.querySelector('#filters'),search=document.querySelector('#search'),result=document.querySelector('#resultCount'),empty=document.querySelector('#noResults');
const categories=['All','Roundneck','Custom Made','Layers','Caps'];
const params=new URLSearchParams(window.__previewSearch||location.search);
const aliases={Tees:'Roundneck',Accessories:'Caps',Bundles:'Roundneck'};
const requested=aliases[params.get('category')]||params.get('category')||'All';
let category=categories.includes(requested)?requested:'All';const selected=new Map();search.value=(params.get('q')||'').slice(0,100);
function photo(item,chosen){
 const actual=chosen?item.actual[chosen]:item.official;
 if(actual){const img=document.createElement('img');img.className='official-product-photo';img.src=asset(actual);img.alt=item.n+(chosen?' in '+chosen:' — catalogue photograph');img.loading='lazy';return img;}
 const [file,row,rows]=item.atlas,column=colors.findIndex(c=>c.name===chosen);
 const node=document.createElement('div');node.className='photo-variant';node.role='img';node.setAttribute('aria-label','Illustrative '+chosen+' '+item.n+' photograph');node.dataset.colour=chosen;
 node.style.backgroundImage='url("'+asset(file)+'")';node.style.backgroundSize='400% '+(rows*100)+'%';node.style.backgroundPosition=(column*100/3)+'% '+(row*100/(rows-1))+'%';return node;
}
function makeCard(item){
 const article=document.createElement('article');article.className='product';
 const media=document.createElement('div');media.className='product-img';article.append(media);
 const copy=document.createElement('div');copy.className='product-copy';
 copy.innerHTML='<span class="product-category">'+item.category+'</span><h3>'+item.n+'</h3><div class="product-price" aria-label="Listed price">'+new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0,minimumFractionDigits:0}).format(item.price)+'</div><p>'+item.desc+'</p>';
 const label=document.createElement('p');label.className='swatch-description';label.setAttribute('aria-live','polite');
 const swatches=document.createElement('div');swatches.className='swatches';swatches.setAttribute('role','group');swatches.setAttribute('aria-label','Colour previews for '+item.n);
 const reset=document.createElement('button');reset.type='button';reset.className='photo-reset';reset.textContent='Original';reset.title='Show original catalogue photo';
 const buy=document.createElement('a');buy.className='btn';buy.textContent='Order Now ↗';buy.href=item.url;buy.target='_blank';buy.rel='noopener noreferrer';
 const action=document.createElement('a');action.className='text-link enquiry-small';action.textContent='Prepare enquiry →';
 function update(){
  const chosen=selected.get(item.n);media.replaceChildren(photo(item,chosen));
  label.textContent=chosen?chosen+' selected':'Choose a colour to preview';
  for(const b of swatches.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.colour===chosen));
  reset.setAttribute('aria-pressed',String(!chosen));
  const p=new URLSearchParams({product:item.n,type:item.category==='Custom Made'?'custom':'ready'});if(chosen)p.set('colour',chosen);action.href='order.html?'+p.toString();
 }
 for(const c of [...colors,...(item.extra||[]).map(name=>({name,hex:extraColors[name]}))]){const b=document.createElement('button');b.type='button';b.className='swatch';b.style.backgroundColor=c.hex;b.dataset.colour=c.name;b.setAttribute('aria-label',c.name+' colour preview');b.title=c.name;b.addEventListener('click',()=>{selected.set(item.n,c.name);update();});swatches.append(b);}
 reset.addEventListener('click',()=>{selected.delete(item.n);update();});
 copy.append(swatches,label,reset,buy,action);article.append(copy);update();return article;
}
function render(){const q=search.value.trim().toLowerCase(),items=catalogue.filter(p=>(category==='All'||category===p.category)&&[p.n,p.category,p.desc].join(' ').toLowerCase().includes(q));
 grid.replaceChildren(...items.map(makeCard));result.textContent=items.length+' '+(items.length===1?'product':'products');empty.hidden=items.length!==0;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));}
for(const c of categories){const b=document.createElement('button');b.type='button';b.className='filter';b.dataset.category=c;b.textContent=c==='All'?'All products':c;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{category=c;render()});filters.append(b);}
search.addEventListener('input',render);document.querySelector('#resetFilters').addEventListener('click',()=>{category='All';search.value='';render();search.focus();});render();
