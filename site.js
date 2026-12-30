const $=s=>document.querySelector(s);
const nav=$('#nav');
const actor=$('#actor'), docks=[...document.querySelectorAll('.dock')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const poses=['','-206%','-6%','-102%','','-206%'];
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
 const y=Math.max(-innerHeight*.78,Math.min(innerHeight*.8,before.top+before.height/2-after.top-after.height/2));
 const ratio=Math.min(before.width/after.width,innerHeight/after.width*.5);
 if(!reduce.matches) flight=actor.animate([
 {transform:'translate('+x+'px,'+y+'px) scale('+ratio+')'},
 {transform:'translate('+(x*.45+15)+'px,'+(y*.45)+'px) scale('+Math.min(1,ratio)+') rotate(5deg)',offset:.45},
 {transform:'none'}],{duration:650,easing:'cubic-bezier(.22,.68,.2,1)'});
 current=n;
}
function sync(){
 let n=0;
 docks.forEach((d,i)=>{if(d.getBoundingClientRect().top<Math.max(160,innerHeight*.39))n=i});
 if(scrollY<24)n=0;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)n=docks.length-1;
 arrive(n);
 const activeId=docks[n].closest('section,footer').id;
 for(const a of [...nav.children,$('.contact-links .btn')]){
  const active=a.hash==='#'+activeId;
  a.classList.toggle('active',active);
  if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 }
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
 $('#count').after(a);
 }
 if(active.total>active.pages.length)$('#count').textContent='Preview '+(position+1)+' / '+active.pages.length;
}
function openPages(data,n=0){if(!data.art)return readProfile(data);active=data;show(n);modal.showModal()}
$('#grid').onclick=$('#close').onclick=()=>modal.close();
$('#prev').onclick=()=>show(position-1);$('#next').onclick=()=>show(position+1);
collection.querySelector('button').onclick=()=>collection.close();
for(const d of [modal,collection]) d.onclick=e=>{
 const r=d.getBoundingClientRect();
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
};
document.addEventListener('keydown',e=>{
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
 b.innerHTML='<span class="cover"><span class="readTag">Flip through ↗</span><img loading="lazy" alt="" src="'+book.pages[0]+'"></span><span class="info"><span><strong>'+book.title+'</strong><small>'+book.tag+' · '+book.total+' pages</small></span><span class="enter">'+arrow+'</span></span>';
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
function designLibrary(){
 campaigns();
 const posts=document.createElement('div');
 posts.className='postShelf';
 posts.innerHTML='<h3>Biggest on Facebook</h3>';
 const names=['Quilted vests','Shirt collection','Button details','Blazer collection'];
 work.links.biggest.forEach((url,i)=>{
  if(!url.includes('/share/p/'))return;
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  a.innerHTML='<img loading="lazy" src="'+work.thumbs.biggest[i]+'" alt=""><span>'+names.shift()+' ↗</span>';
  posts.append(a);
 });
 stage.append(posts);
}
const groups=[['Case studies',null,'work'],['Social design',designLibrary,'library'],['Company profiles',publications,'profiles'],['Websites',websites,'websites']];
function displayCategory(i){
 for(const b of $('#tabs').children)b.setAttribute('aria-pressed',b===$('#tabs').children[i]);
 stage.replaceChildren();
 $('#stories').hidden=i!==0;
 stage.hidden=i===0;
 groups[i][1]?.();
 sync();
}
function setHash(id){
 const url=new URL(location.href);url.hash=id;
 history.replaceState(history.state,'',url);
}
groups.forEach(([name,render,key],i)=>{
 const btn=document.createElement('button');btn.textContent=name;
 btn.onclick=()=>{displayCategory(i);setHash(key)};
 $('#tabs').append(btn);
});
const aboutTabs=[...document.querySelectorAll('.about-tabs button')];
function showAbout(index){
 aboutTabs.forEach((b,i)=>{
  b.setAttribute('aria-pressed',i===index);
  document.getElementById(b.getAttribute('aria-controls')).hidden=i!==index;
 });
 sync();
}
aboutTabs.forEach((b,i)=>b.onclick=()=>{showAbout(i);setHash(i?'skills':'experience')});
function sectionLink(){
 const hash=location.hash.slice(1),i=groups.findIndex(g=>g[2]===hash);
 if(i>0){
   displayCategory(i);
   $('#work').scrollIntoView({behavior:'instant'});
 }
 if(hash==='skills'){
   showAbout(1);
   $('#experience').scrollIntoView({behavior:'instant'});
 }
 sync();
}
window.addEventListener('hashchange',sectionLink);
document.fonts.ready.then(sectionLink);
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
 if(id>0){
   const films=document.createElement('a');films.href='#player';films.textContent='Watch videos ↑';
   films.onclick=()=>window.showBrand(id===1?'raif':'biggest');
   box.querySelector('.storyLinks').append(films);
 }
 if(url===null)box.querySelector('.readBook').onclick=()=>openPages(work.books[0]);
 box.querySelectorAll('.storyArt button').forEach((el,i)=>el.onclick=()=>openPages({title:brand,pages:work.art[slug],total:work.art[slug].length,art:true},ids[i]%work.art[slug].length));
 box.querySelectorAll('.switcher button').forEach((el,i)=>el.onclick=()=>{feature(i);box.querySelectorAll('.switcher button')[i].focus({preventScroll:true})});
}
feature(0);displayCategory(0);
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

// Flipbook: each cover appears on its own. The following pages pair up.
const reader=$('#reader'),desk=$('#desk'),loupe=$('#loupe'),scrub=$('#scrub');
let download=$('#saveBook');
let volume,flip,spread=0,zoom=false;
function visibleLeaves(){
 return !spread||spread===volume.total-1||flip.getOrientation()==='portrait'?[spread]:[spread,spread+1];
}
function updateBook(){
 if(!flip||!reader.open)return;
 spread=flip.getCurrentPageIndex();
 const pages=visibleLeaves(),last=volume.total-1;
 const single=flip.getOrientation()==='portrait';
 const offset=single?0:!spread?-.5:spread===last?.5:0;
 desk.firstElementChild.style.translate=(offset*flip.getBoundsRect().pageWidth)+'px 0';
 $('#pageCount').textContent=pages.map(n=>n+1).join(' – ')+' / '+volume.total;
 $('#back').disabled=$('#first').disabled=!spread;
 $('#forward').disabled=$('#last').disabled=spread===last;
 scrub.value=spread+1;
 // Keep only the nearby leaves decoded, including across quick jumps.
 desk.querySelectorAll('img[data-i]').forEach(el=>{
  const n=+el.dataset.i;
  if(n>=spread-4&&n<=spread+5){if(!el.hasAttribute('src'))el.src=volume.pages[n]}
  else if(el.hasAttribute('src'))el.removeAttribute('src');
 });
 if(zoom){
  loupe.replaceChildren(...pages.map(n=>{const img=new Image();img.alt=volume.title+' page '+(n+1);img.src=volume.pages[n];return img}));
  loupe.scrollTo(0,0);
 }
}
function setZoom(on){
 zoom=on;loupe.hidden=!on;
 $('#magnify').textContent=on?'Fit page':'Zoom +';$('#magnify').setAttribute('aria-pressed',on);
 if(!on)loupe.replaceChildren();
 updateBook();
}
function readProfile(data){
 volume=data;spread=0;
 $('#reader strong').textContent=data.title;
 scrub.max=data.total;download.replaceWith(download.cloneNode(false));download=$('#saveBook');download.hidden=!data.pdf;download.ariaBusy='false';
 download.onclick=null;download.href=data.pdf||'#';download.download=data.title+'.pdf';download.textContent='PDF ↓';
 if(data.parts)prepareDownload(data);
 reader.showModal();
 const frame=document.createElement('div');frame.className='bookframe';desk.replaceChildren(frame);
 for(let i=0;i<data.total;i++){
  const leaf=document.createElement('div');leaf.className='leaf';
  const img=new Image();img.dataset.i=i;img.alt=data.title+' page '+(i+1);img.draggable=false;
  if(i<5)img.src=data.pages[i];leaf.append(img);frame.append(leaf);
 }
 const book=new St.PageFlip(frame,{width:data.title==='ODIN'?612:595,height:data.title==='ODIN'?792:842,size:'stretch',minWidth:290,minHeight:240,maxWidth:1100,maxHeight:1600,
   flippingTime:reduce.matches?5:650,usePortrait:true,showCover:true,autoSize:false,drawShadow:true,maxShadowOpacity:.34,showPageCorners:!reduce.matches,mobileScrollSupport:true});
 flip=book;
 for(const event of ['init','flip','changeOrientation','update'])book.on(event,()=>{if(flip===book)requestAnimationFrame(updateBook)});
 book.loadFromHTML(frame.querySelectorAll('.leaf'));
 // Paper covers curl from the same spine as the interior leaves.
 book.getPage(0).setDensity('soft');
 book.getPage(data.total-1).setDensity('soft');
 setZoom(false);
}
function moveBook(next){
 if(!flip||$(next?'#forward':'#back').disabled)return;
 if(zoom||reduce.matches){next?flip.turnToNextPage():flip.turnToPrevPage();updateBook();return}
 if(flip.getState()==='flipping')return;
 next?flip.flipNext('bottom'):flip.flipPrev('bottom');
}
function jump(n){if(flip){flip.turnToPage(n);updateBook()}}
$('#first').onclick=()=>jump(0);$('#last').onclick=()=>jump(volume.total-1);
$('#back').onclick=()=>moveBook(false);$('#forward').onclick=()=>moveBook(true);
$('#exitBook').onclick=()=>reader.close();
$('#magnify').onclick=()=>setZoom(!zoom);
scrub.oninput=()=>jump(+scrub.value-1);
reader.onkeydown=e=>{
 if(e.target===scrub)return;
 if(['Home','End','ArrowRight','ArrowLeft'].includes(e.key))e.preventDefault();
 if(e.key==='Home')jump(0);if(e.key==='End')jump(volume.total-1);
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')moveBook(e.key==='ArrowRight');
};
reader.onclose=()=>{const old=flip;flip=null;old?.destroy();loupe.replaceChildren();desk.replaceChildren()};
addEventListener('resize',()=>{if(reader.open)requestAnimationFrame(updateBook)});
document.querySelectorAll('.toys button').forEach(b=>b.onclick=()=>{
 const target=$('#tabs').children[1+Number(b.dataset.group)];target.click();$('#work').scrollIntoView();target.focus({preventScroll:true});
});
const motionWatcher=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  if(!reduce.matches)target.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'translateY(0)'}],{duration:610,easing:'cubic-bezier(.16,.8,.35,1)'});
  motionWatcher.unobserve(target);
 }
},{threshold:.05});
document.querySelectorAll('.block .title>div:first-child,.job,.lab,#process,.clientBand').forEach(o=>motionWatcher.observe(o));

function prepareDownload(data){
 const a=download;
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
