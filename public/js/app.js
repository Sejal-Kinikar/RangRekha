const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n));

const fallbackPackages = [
 {
  id: 1,
  name: 'Bridal Mehendi Package',
  price: 3000,
  description: 'A beautiful and detailed mehendi experience for the bride.',
  duration: '3–4 hours',
  includes: 'Full hands bridal design;Feet mehendi;Personalized motifs',
  featured: true
 },
 {
  id: 2,
  name: 'Arabic Mehendi Package',
  price: 1500,
  description: 'Elegant Arabic patterns with a graceful finish.',
  duration: '1–2 hours',
  includes: 'Arabic designs;Front and back hand;Custom pattern'
 },
 {
  id: 3,
  name: 'Engagement Mehendi Package',
  price: 2000,
  description: 'Special mehendi artistry for your engagement celebration.',
  duration: '2–3 hours',
  includes: 'Engagement designs;Personalized motifs;Both hands'
 },
 {
  id: 4,
  name: 'Feet Mehendi Package',
  price: 1000,
  description: 'Traditional and elegant mehendi designs for the feet.',
  duration: '1 hour',
  includes: 'Feet design;Traditional motifs;Customized pattern'
 }
];


const fallbackGallery = [
 {
  id:'f1',
  title:'Bridal Bloom',
  category:'Bridal',
  image_url:'/images/mehendi1.jpg',
  description:'Intricate bridal mehendi design'
 },
 {
  id:'f2',
  title:'Arabic Flow',
  category:'Arabic',
  image_url:'/images/mehendi2.jpg',
  description:'Elegant Arabic mehendi patterns'
 },
 {
  id:'f3',
  title:'Traditional Motifs',
  category:'Traditional',
  image_url:'/images/mehendi3.jpg',
  description:'Beautiful traditional mehendi'
 },
 {
  id:'f4',
  title:'Feet Mehendi',
  category:'Feet',
  image_url:'/images/feet-mehendi.jpg',
  description:'Beautiful bridal feet mehendi design'
},
{
  id:'f5',
  title:'Engagement Mehendi',
  category:'Engagement',
  image_url:'/images/engagement-mehendi.jpg',
  description:'Elegant mehendi for engagement celebrations'
},
{id:'f6', title:'Bridal Mehendi 1', category:'Bridal', image_url:'/images/bridal1.jpg', description:'Beautiful bridal mehendi design'},
{id:'f7', title:'Bridal Mehendi 2', category:'Bridal', image_url:'/images/bridal2.jpg', description:'Elegant bridal mehendi design'},
{id:'f8', title:'Bridal Mehendi 3', category:'Bridal', image_url:'/images/bridal3.jpg', description:'Intricate bridal mehendi design'},
{id:'f9', title:'Bridal Mehendi 4', category:'Bridal', image_url:'/images/bridal4.jpg', description:'Traditional bridal mehendi design'},
{id:'f10', title:'Bridal Mehendi 5', category:'Bridal', image_url:'/images/bridal5.jpg', description:'Special bridal mehendi design'},
{id:'f11', title:'Arabic Mehendi 1', category:'Arabic', image_url:'/images/arabic1.jpg', description:'Elegant Arabic mehendi design'},
{id:'f12', title:'Arabic Mehendi 2', category:'Arabic', image_url:'/images/arabic2.jpg', description:'Beautiful Arabic mehendi pattern'},
{id:'f13', title:'Arabic Mehendi 3', category:'Arabic', image_url:'/images/arabic3.jpg', description:'Stylish Arabic mehendi design'},
{id:'f14', title:'Arabic Mehendi 4', category:'Arabic', image_url:'/images/arabic4.jpg', description:'Graceful Arabic mehendi pattern'}
];
let galleryItems=[];
async function getJSON(url){const r=await fetch(url);if(!r.ok)throw new Error('API unavailable');return r.json();}
function renderGallery(filter='All'){
 const grid=document.getElementById('galleryGrid');
 const list = galleryItems.filter(x =>
    filter === 'All'
        ? !['f6','f7','f8','f9','f10','f11','f12','f13','f14'].includes(x.id)
        : x.category === filter

);
 grid.innerHTML=list.map(x=>`<article class="gallery-card"><img loading="lazy" src="${escapeHTML(x.image_url)}" alt="${escapeHTML(x.title)}"><div class="card-caption"><small>${escapeHTML(x.category)}</small><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.description||'Made with love and care.')}</p></div></article>`).join('')||'<p class="empty">No designs in this category yet.</p>';
}
function renderPackages(items){
 document.getElementById('packageGrid').innerHTML=items.map(p=>`<article class="package-card ${p.featured?'featured':''}">${p.featured?'<span class="tag">POPULAR</span>':''}<p class="eyebrow">RANG REKHA EDIT</p><h3>${escapeHTML(p.name)}</h3><div class="price">${money(p.price)} <small>/ package</small></div><p>${escapeHTML(p.description)}</p><p><b>Duration:</b> ${escapeHTML(p.duration)}</p><ul>${escapeHTML(p.includes).split(';').map(i=>`<li>${i.trim()}</li>`).join('')}</ul><a class="btn btn-outline" href="#booking" data-package="${p.id}">Choose Package ↗</a></article>`).join('');
 const select=document.getElementById('packageSelect');
 select.innerHTML='<option value="">Select a package</option>'+items.map(p=>`<option value="${p.id}">${escapeHTML(p.name)} — ${money(p.price)}</option>`).join('');
 document.querySelectorAll('[data-package]').forEach(a=>a.addEventListener('click',()=>{select.value=a.dataset.package;}));
}
function escapeHTML(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function init(){
 document.getElementById('year').textContent=new Date().getFullYear();
 try{galleryItems=await getJSON('/api/gallery');if(!galleryItems.length)galleryItems=fallbackGallery;}catch{galleryItems=fallbackGallery;}
 renderGallery();
 document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderGallery(btn.dataset.filter);}));
 let packages;try{packages=await getJSON('/api/packages');if(!packages.length)packages=fallbackPackages;}catch{packages=fallbackPackages;}
 renderPackages(packages);
 document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));
 document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
 const dateInput=document.getElementById('eventDate');dateInput.min=new Date().toISOString().slice(0,10);
 document.getElementById('bookingForm').addEventListener('submit',async e=>{
  e.preventDefault();const form=e.currentTarget;const msg=document.getElementById('bookingMessage');const payload=Object.fromEntries(new FormData(form).entries());
  msg.textContent='Submitting your request…';
  try{const r=await fetch('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.error||'Submission failed');msg.textContent=data.message;msg.style.color='#287447';form.reset();dateInput.min=new Date().toISOString().slice(0,10);}
  catch(err){msg.textContent=err.message+' Please ensure the server/database is running.';msg.style.color='#a34750';}
 });
}
init();
