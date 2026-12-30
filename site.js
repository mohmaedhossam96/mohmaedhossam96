const $=s=>document.querySelector(s);
const menu=$('#menu'),nav=$('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
const actor=$('#actor'), docks=[...document.querySelectorAll('.dock')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const poses=['','-6%','','-102%','','-206%'];
let current=0,flight;
function arrive(n){
 if(n===current)return;
 const before=actor.getBoundingClientRect();
 flight?.cancel();
 docks[n].append(actor);
 const img=actor.firstElementChild;
 img.src=n&&poses[n]?'assets/poses.webp':'assets/mohamed.webp';
 img.style.width=poses[n]?'306%':'112%';
 img.style.left=poses[n]||'-6%';
 const after=actor.getBoundingClientRect();
 const x=before.left+before.width/2-after.left-after.width/2;
 const y=before.top+before.height/2-after.top-after.height/2;
 const ratio=before.width/after.width;
 if(!reduce.matches) flight=actor.animate([
 {transform:'translate('+x+'px,'+y+'px) scale('+ratio+')'},
 {transform:'translate('+(x*.45+15)+'px,'+(y*.45)+'px) scale('+Math.min(1,ratio)+') rotate(5deg)',offset:.45},
 {transform:'none'}],{duration:650,easing:'cubic-bezier(.22,.68,.2,1)'});
 current=n;
}
function sync(){
 let n=0;
 docks.forEach((d,i)=>{if(d.getBoundingClientRect().top<innerHeight*.68)n=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)n=docks.length-1;
 arrive(n);
 [...nav.children].forEach((a,i)=>a.classList.toggle('active',i===n));
}
addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);
const jobs=[
 ['EKSON Technology','Mar 2026 – Present','Social content for immersive technology and workforce training.'],
 ['Raif Leather & Raif Fabrics','Jan 2024 – Present','Product photography edits, paid social ads, web copy and the RAIF TEX company profile.'],
 ['Tetavara','Apr 2024 – Mar 2025','Website redesign, competitor analysis and marketplace management.'],
 ['Chertex','Dec 2022 – Nov 2023','Sales graphics, photo editing and paid campaigns on Facebook and Instagram.'],
 ['EKSON Technology','Mar – Jun 2020','Website development, company profile design and social campaigns.'],
 ['TomVR & OdinVR','Dec 2019 – Jul 2020','Photography, video editing and company profiles.'],
 ['Prime Academy','Feb – Sep 2019','Marketing plans, motion graphics and Facebook ad design.']
];
for(const [brand,dates,work] of jobs){
 const job=document.createElement('div');job.className='job';
 job.innerHTML='<div><b>'+brand+'</b><p>'+work+'</p></div><span>'+dates+'</span>';
 $('#jobs').append(job);
}
function resetZoom(){$('#media').classList.remove('enlarge');$('#zoom').textContent='＋';$('#zoom').setAttribute('aria-pressed',false)}
const stage=$('#stage'),modal=$('dialog'),collection=$('#collection');
const brands=[
 ['ekson','EKSON','Immersive technology',[5,4,2]],
 ['raif-leather','Raif Leather','Leather & upholstery',[2,5,4]],
 ['biggest','Biggest','Menswear',[0,12,2]],
 ['candle','Candle','Business consulting',[3,4,5]],
 ['mezyana','Mezyana','Beauty & wellness',[2,1,5]],
 ['dour-alryada','Dour Alryada','Education & training',[7,5,6]]
];
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>';
const pad=n=>String(n).padStart(2,'0');
let active,position;
function show(i){
 position=(i+active.pages.length)%active.pages.length;
 resetZoom();const page=new Image();page.alt=active.title+' '+(position+1);page.src=active.pages[position];
 $('#media').replaceChildren(page);
 $('#caption').textContent=active.title;
 $('#count').textContent=(active.art?'Design ':'Page ')+(position+1)+' / '+active.total;
 $('#grid').hidden=!active.art;
 const old=modal.querySelector('.pdf');
 if(old)old.remove();
 if(active.pdf){
 const a=document.createElement('a');a.className='pdf';a.href=active.pdf;a.target='_blank';a.rel='noopener';a.download=active.title+'.pdf';a.textContent='Download PDF · '+active.total+' pages ↓';
 if(active.pdf.endsWith('/vec.pdf')){
 a.href='#';
 a.onclick=async e=>{
  e.preventDefault();
  if(a.ariaBusy==='true')return;
  a.ariaBusy='true';
  const parts=Array(23),base='assets/company-profiles/vec/vec.part';
  let cursor=0,done=0,stopped=false;
  try{
   a.textContent='Preparing PDF…';
   async function worker(){
    while(cursor<23&&!stopped){
     const i=cursor++;
     const res=await fetch(base+pad(i));
     if(!res.ok)throw Error(res.status);
     parts[i]=await res.arrayBuffer();
     a.textContent='Preparing PDF '+Math.round(++done*100/23)+'%';
    }
   }
   await Promise.all([worker(),worker(),worker(),worker()]);
   const file=new Blob(parts,{type:'application/pdf'});
   if(file.size!==50455149)throw Error('Incomplete PDF');
   const link=document.createElement('a');
   link.href=URL.createObjectURL(file);link.download='VEC.pdf';
   document.body.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(link.href),60000);
   a.textContent='Download PDF · 230 pages ↓';
  }catch{stopped=true;a.textContent='Retry PDF download ↓'}
  finally{a.ariaBusy='false'}
 };
}
$('#count').after(a);
 }
 if(active.total>active.pages.length)$('#count').textContent='Preview '+(position+1)+' / '+active.pages.length;
}
function openPages(data,n=0){active=data;show(n);modal.showModal()}
$('#grid').onclick=$('#close').onclick=()=>modal.close();
$('#prev').onclick=()=>show(position-1);$('#next').onclick=()=>show(position+1);
collection.querySelector('button').onclick=()=>collection.close();
for(const d of [modal,collection]) d.onclick=e=>{
 const r=d.getBoundingClientRect();
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggle(false);
 if(!modal.open)return;
 if(e.key==='ArrowRight')show(position+1);
 if(e.key==='ArrowLeft')show(position-1);
});
let start;
$('#media').ontouchstart=e=>start=e.touches[0].clientX;
$('#media').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)show(position-Math.sign(dx))};
function browse(slug,title){
 const pages=work.art[slug],tiles=$('.tiles');
 tiles.replaceChildren();$('#collection strong').textContent=title+' · '+pages.length+' designs';
 pages.forEach((src,i)=>{
 const tile=document.createElement('button'),img=new Image();
 img.src=src;img.alt=title+' design '+(i+1);img.loading='lazy';
 tile.append(img);tile.onclick=()=>openPages({title,pages,art:true,total:pages.length},i);
 tiles.append(tile);
 });
 collection.showModal();collection.scrollTop=0;
}
function campaigns(){
 stage.className='campaigns';
 for(const [slug,name,sector,ids] of brands){
 const b=document.createElement('button'),art=work.art[slug];b.className='campaign '+slug;
 b.innerHTML='<span class="art">'+ids.map(i=>'<img loading="lazy" alt="" src="'+art[i%art.length]+'">').join('')+'</span><span class="info"><span><strong>'+name+'</strong><small>'+sector+' · '+art.length+' designs</small></span><span class="enter">'+arrow+'</span></span>';
 b.onclick=()=>browse(slug,name);stage.append(b);
 }
}
function publications(){
 stage.className='shelf';
 for(const i of [1,0,2,5,3,4]){
 const book=work.books[i],b=document.createElement('button');
 b.className='volume'+(book.wide?' wide':'');
 b.innerHTML='<span class="cover"><img loading="lazy" alt="" src="'+book.pages[0]+'"></span><span class="info"><span><strong>'+book.title+'</strong><small>'+book.tag+' · '+book.total+' pages</small></span><span class="enter">'+arrow+'</span></span>';
 b.onclick=()=>openPages(book);stage.append(b);
 }
}
function websites(){
 stage.className='devices';
 const names=['EKSON Technology','SciVR','TAFE Arabia','Glans Rijk','Carway Pro','Egypt Media Forum','Xabilitys','GuideShift','Biggest · Premium jacket','Knaf Al Bahr · Water filter'];
 const industries=['Immersive training','Science education','Education','Cleaning services','Vehicle transport','Media & events','Assistive technology','Work instructions','Product landing page','Product landing page'];
 for(const i of [0,1,3,6,4,5,7,2,8,9]){
 const a=document.createElement('a');a.href=work.web[i];a.target='_blank';a.rel='noopener noreferrer';
 const images=work.screens[i];
 a.innerHTML=(images?'<div class="deviceset"><img loading="lazy" src="'+images[0]+'" alt="Desktop preview"><img loading="lazy" src="'+images[1]+'" alt="Mobile preview"></div>':'')+'<div class="info"><div><strong>'+names[i]+'</strong><small>'+industries[i]+'</small></div><span class="enter">'+arrow+'</span></div>';
 if(!images)a.className='textsite';
 stage.append(a);
 }
}
function social(){
 stage.className='wall';
 for(const [id,name] of [['raif','Raif Leather'],['biggest','Biggest']]){
 const col=document.createElement('article'),links=work.links[id];
 col.innerHTML='<div class="railhead"><div><h3>'+name+'</h3><small>'+links.length+' Facebook links · Opens in a new tab</small></div><div><button aria-label="Scroll left">←</button><button aria-label="Scroll right">→</button></div></div><div class="rail"></div>';
 const rail=col.querySelector('.rail');
 const order=links.map((u,i)=>i);if(id==='biggest')order.push(...order.splice(0,3));
 for(const i of order){
 const url=links[i],type=url.includes('/share/r/')?'Reel':url.includes('/share/v/')?'Video':'Post';
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
 a.innerHTML='<img loading="lazy" src="'+work.thumbs[id][i]+'" alt="">'+(type==='Post'?'':'<b>▶</b>')+'<span>'+type+' '+pad(i+1)+' ↗</span>';rail.append(a);
 }
 col.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.firstChild.offsetWidth+18),behavior:reduce.matches?'instant':'smooth'}));
 stage.append(col);
 }
}
const groups=[['Social design',campaigns],['Company profiles',publications],['Websites',websites],['Reels & posts',social]];
for(const [name,render] of groups){
 const btn=document.createElement('button');btn.textContent=name;
 btn.onclick=()=>{
 for(const b of $('#tabs').children)b.setAttribute('aria-pressed',b===btn);
 stage.replaceChildren();render();sync();
 };
 $('#tabs').append(btn);
}
$('#tabs button').click();document.fonts.ready.then(sync);
$('#zoom').onclick=()=>{if($('#media').classList.contains('enlarge'))return resetZoom();$('#media').classList.add('enlarge');$('#zoom').textContent='−';$('#zoom').setAttribute('aria-pressed',true)};
$('#media').ontouchend=e=>{if($('#media').classList.contains('enlarge'))return;let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>55)show(position-Math.sign(dx))};
const stories=[
 [0,'Training for the moments that matter.','How can a single post explain why a team should practise in VR?','I started with the cost of a mistake. A stopped machine, an inspection and a fire put the reader in a specific work situation before introducing the technology.',[5,4,7], 'Visit EKSON',0],
 [1,'Showing how leather feels.','How do you show texture and finish through a screen?','I paired close-up material shots with product codes and finished pieces. The same visual language carries into the company profile, where buyers can explore the range.',[2,12,9],'Read the profile',null],
 [2,'Making fit visible.','What does a shopper need to see before choosing a size?','I put the clothes on models, kept the available sizes prominent and used individual product shots to show fabric and cut. The jacket page gives shoppers a direct route to order.',[1,11,12],'See the jacket',8]
];
let selected=0;
function feature(n){
 selected=(n+stories.length)%stories.length;
 const [id,title,question,answer,ids,cta,url]=stories[selected], [slug,brand,industry]=brands[id];
 const box=$('#stories');
 box.className='feature f'+id;
 box.innerHTML='<div class="story"><div class="label">'+brand+' &nbsp; / &nbsp; '+industry+'</div><h3>'+title+'</h3><b>'+question+'</b><p>'+answer+'</p><div class="storyLinks"><button class="btn">View designs ↗</button>'+(url===null?'<button class="readBook">'+cta+' ↗</button>':'<a href="'+work.web[url]+'" target="_blank" rel="noopener">'+cta+' ↗</a>')+'</div></div><div class="storyArt">'+ids.map(i=>'<button aria-label="Enlarge '+brand+' artwork"><img src="'+work.art[slug][i%work.art[slug].length]+'" alt=""></button>').join('')+'</div><div class="switcher">'+stories.map(([k])=>'<button aria-pressed="'+(k===id)+'">'+brands[k][1]+'</button>').join('')+'</div>';
 box.querySelector('.btn').onclick=()=>browse(slug,brand);
 if(url===null)box.querySelector('.readBook').onclick=()=>openPages(work.books[0]);
 box.querySelectorAll('.storyArt button').forEach((el,i)=>el.onclick=()=>openPages({title:brand,pages:work.art[slug],total:work.art[slug].length,art:true},ids[i]%work.art[slug].length));
 box.querySelectorAll('.switcher button').forEach((el,i)=>el.onclick=()=>{feature(i);box.querySelectorAll('.switcher button')[i].focus({preventScroll:true})});
}
feature(0);
const plan=[
 ['Define the goal','What should the visitor do?','For an immersive training campaign, I’d start with one action. A request for a demo tells me more about buyer interest than a like.','Goal','Qualified demo requests'],
 ['Research the buyer','Who decides on training?','I’d compare how suppliers explain their systems, then separate the concerns of training managers and operators. One needs a business case. The other needs a realistic practice session.','Audience','Training managers'],
 ['Develop the idea','What makes the risk clear?','I’d show the interrupted shift first, then demonstrate how a technician can practise the inspection in a simulator.','Concept','The cost of downtime'],
 ['Plan the channels','Where does the story continue?','I’d pair a short social demonstration with a landing page that shows the simulator, explains the exercise and offers a demo appointment.','Path','Video → Website → Demo'],
 ['Test the creative','Which opening works better?','I’d test a close-up of the machine against a wide shot of the stopped line, keeping the audience, budget and call to action the same.','Variable','Opening shot'],
 ['Review performance','Which leads are worth pursuing?','I’d match each enquiry to its source, count the demos that meet the sales team’s criteria and compare the cost of a qualified request across creatives.','Metric','Cost per qualified demo']
];
plan.forEach(([label,title,body,tag,value],i)=>{
 const b=document.createElement('button');b.textContent=pad(i+1)+'  '+label;
 b.onclick=()=>{
 for(const el of $('#steps').children)el.setAttribute('aria-pressed',el===b);
 $('#board').innerHTML='<div class="label">EKSON / Sample plan</div><h3>'+title+'</h3><p>'+body+'</p><small>'+tag+'</small><strong>'+value+'</strong>';
 };
 $('#steps').append(b);
});
$('#steps button').click();
const format=n=>n.toLocaleString('en-US',{maximumFractionDigits:1});
function compute(){
 const [spend,orders,revenue]=[...document.querySelectorAll('#inputs input')].map(el=>{el.previousElementSibling.textContent=format(+el.value);return +el.value});
 $('#result').innerHTML='<small>Cost per order</small><strong>EGP '+format(spend/orders)+'</strong><small>Return on ad spend</small><strong>'+format(revenue/spend)+'×</strong><div class="bars"><span style="width:'+spend/Math.max(revenue,spend)*100+'%"></span><span style="width:'+revenue/Math.max(revenue,spend)*100+'%"></span></div><small>Spend / Revenue</small>';
}
for(const [name,min,max,step,initial] of [['Ad spend (EGP)',500,50000,500,10000],['Orders',1,500,1,100],['Revenue (EGP)',0,200000,500,40000]]){
 const label=document.createElement('label');label.innerHTML=name+'<b></b><input aria-label="'+name+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+initial+'">';label.oninput=compute;$('#inputs').append(label)
}
compute();sync();
