'use strict';
const catalogue=[
{n:'Plain roundneck tee',category:'Tees',kind:'tee',image:'roundneck.jpg',desc:'A simple roundneck for everyday wear. Ask for the exact measurements and fabric weight.',fit:'Confirm cut and measurements',fabric:'Cotton per supplied FAQ; verify item & GSM',care:'Gentle handwash; follow label'},
{n:'Plain polo shirt',category:'Tees',kind:'polo',desc:'A collared option for casual wear or group apparel.',fit:'Ask for actual chest and length',fabric:'Confirm fabric and weight',care:'Follow garment-specific label'},
{n:'Tee bundle · Set of 2',category:'Bundles',kind:'tee',image:'bundle2.jpg',quantity:2,desc:'Two tees in one order. Request the bundle quote and compare it with two singles.',fit:'Confirm each size in the set',fabric:'Verify item composition and GSM',care:'Confirm care for each garment'},
{n:'Tee bundle · Set of 3',category:'Bundles',kind:'tee',image:'bundle3.jpg',quantity:3,desc:'Three everyday tees. Ask whether colours and sizes can be mixed.',fit:'Confirm size split across all pieces',fabric:'Verify item composition and GSM',care:'Confirm care for each garment'},
{n:'Tee bundle · Set of 5',category:'Bundles',kind:'tee',image:'bundle5.jpg',quantity:5,desc:'Five tees for a rotation or a small group. Compare the actual bundle and individual prices.',fit:'Confirm the size breakdown',fabric:'Verify item composition and GSM',care:'Confirm care for each garment'},
{n:'Hoodie',category:'Layers',kind:'hood',image:'hoodie.jpg',desc:'An everyday hooded layer, available to enquire about as plain or custom apparel.',fit:'Confirm cut and garment measurements',fabric:'Ask about fabric lining and weight',care:'Confirm label and print care'},
{n:'Joggers',category:'Layers',kind:'pants',image:'joggers.jpg',desc:'Casual joggers for daily wear or coordinated team clothing.',fit:'Ask for waist, inseam and cut',fabric:'Confirm fabric and weight',care:'Follow garment-specific label'},
{n:'Sweatshirt',category:'Layers',kind:'sweat',image:'sweatshirt.jpg',desc:'An everyday pullover, suitable to enquire about for coordinated orders.',fit:'Confirm chest and body length',fabric:'Ask for composition and weight',care:'Confirm care and any print method'},
{n:'Face cap',category:'Accessories',kind:'cap',image:'cap.jpg',desc:'A casual cap and potential branding option. Ask about the fastening.',fit:'Confirm size and fastening',fabric:'Ask for cap material',care:'Ask for cap-specific care'},
{n:'Honeycomb face cap',category:'Accessories',kind:'cap',image:'honeycomb.jpg',desc:'A catalogue-style cap option. Confirm its design, fabric and branding options.',fit:'Confirm size and fastening',fabric:'Ask for actual material',care:'Ask for cap-specific care'},
];
const colors=[{name:'Black',hex:'#232825'},{name:'White',hex:'#f4f3ed'},{name:'Red',hex:'#a72d34'},{name:'Forest green',hex:'#355c44'}];
// Three compact photographic contact sheets; each product has a row, each colour a column.
const photoRows={
 'Plain roundneck tee':['colour-tees.jpg',0,2],
 'Plain polo shirt':['colour-tees.jpg',1,2],
 'Tee bundle · Set of 2':['colour-bundles.jpg',0,4],
 'Tee bundle · Set of 3':['colour-bundles.jpg',1,4],
 'Tee bundle · Set of 5':['colour-bundles.jpg',2,4],
 'Hoodie':['colour-layers.jpg',0,4],
 'Joggers':['colour-layers.jpg',1,4],
 'Sweatshirt':['colour-layers.jpg',2,4],
 'Face cap':['colour-layers.jpg',3,4],
 'Honeycomb face cap':['colour-bundles.jpg',3,4]
};
function photographicVariant(item,selectedColour){
 const [filename,row,rows]=photoRows[item.n];
 const column=Math.max(0,colors.findIndex(c=>c.name===selectedColour));
 const picture=document.createElement('div');
 picture.className='photo-variant';
 picture.setAttribute('role','img');
 picture.setAttribute('aria-label','Illustrative photograph of '+item.n+' in '+selectedColour);
 picture.dataset.colour=selectedColour;
 picture.dataset.photo=filename;
 // The single-file preview embeds exactly the same images.
 const asset=(window.__assets && window.__assets[filename]) || 'assets/'+filename;
 picture.style.backgroundImage='url("'+asset+'")';
 picture.style.backgroundSize='400% '+(rows*100)+'%';
 picture.style.backgroundPosition=(column*100/3)+'% '+(row*100/(rows-1))+'%';
 return picture;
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
   const chosen=selected.get(item.n)||'Black';
   const photo=photographicVariant(item,chosen);
   media.replaceChildren(photo);
   label.textContent=chosen+' selected';
   swatches.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.colour===chosen)));
   const params=new URLSearchParams({product:item.n,type:'ready'});if(item.quantity)params.set('quantity',String(item.quantity));if(chosen)params.set('colour',chosen);action.href='order.html?'+params.toString();
 }
 for(const c of colors){const b=document.createElement('button');b.type='button';b.className='swatch';b.style.backgroundColor=c.hex;b.dataset.colour=c.name;b.setAttribute('aria-label',c.name+' colour preview');b.title=c.name+' (illustrative)';b.addEventListener('click',()=>{selected.set(item.n,c.name);update()});swatches.append(b);}
 copy.append(swatches,label,action);article.append(copy);update();return article;
}
function render(){const q=search.value.trim().toLowerCase();const items=catalogue.filter(p=>(category==='All'||category===p.category)&&[p.n,p.category,p.desc].join(' ').toLowerCase().includes(q));grid.replaceChildren(...items.map(makeCard));result.textContent=items.length+' concept '+(items.length===1?'listing':'listings');empty.hidden=items.length!==0;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));}
for(const c of categories){const b=document.createElement('button');b.type='button';b.className='filter';b.dataset.category=c;b.textContent=c==='All'?'All products':c;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{category=c;render()});filters.append(b);}
search.addEventListener('input',render);document.querySelector('#resetFilters').addEventListener('click',()=>{category='All';search.value='';render();search.focus();});render();
