(() => {
  'use strict';
  // Selected, deduplicated Ads Manager rows. Keep the reported precision and units.
  // Fields: display title, result, cost in EGP, spend in EGP.
  const metrics = [
    {
      name:'Website purchases', unit:'purchase',
      icon:'M3 4h2l2.5 12h11l2.5-8H6M10 20h.01M17 20h.01',
      rows:[
        ['Sales 01 · 24 Jun 2025','40','67.16','2.69K'],
        ['Half-sleeve shirts','30','88.50','2.65K'],
        ['Last sales campaign','21','233.72','4.91K'],
        ['Summer 02','13','245.10','3.19K']
      ]
    },{
      name:'Conversations started', unit:'conversation',
      icon:'M20 11a8 8 0 0 1-8 8c-1 0-2-.16-3-.5L4 20l1.4-4.4A8 8 0 1 1 20 11ZM9 10h6M9 13h3',
      rows:[
        ['Basic campaign','4.6K','3.11','14.28K'],
        ['General · Second campaign','394','5.92','2.33K'],
        ['Retargeting','246','10.28','2.53K'],
        ['Summer sale','195','7.50','1.46K'],
        ['New engagement campaign','135','12.93','1.75K'],
        ['Facebook post','107','9.14','977.64']
      ]
    },{
      name:'Accounts reached', unit:'1,000 accounts reached',
      icon:'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM7 6a8 8 0 0 0 0 12M17 6a8 8 0 0 1 0 12M4 3a12 12 0 0 0 0 18M20 3a12 12 0 0 1 0 18',
      rows:[
        ['New awareness campaign','183.6K','4.82','884.29'],
        ['6 October branch','112.8K','3.97','448.07']
      ]
    },{
      name:'Post engagements', unit:'engagement',
      icon:'M12 21C10 19 2 14 2 8.4 2 3 9 1 12 6.5 15 1 22 3 22 8.4 22 14 14 19 12 21Z',
      rows:[
        ['Conversion campaign','67.9K','0.05','3.19K'],
        ['Exhibition','50.7K','0.04','2.22K'],
        ['Crocodile','48.1K','0.00865','415.91'],
        ['New post engagement','33.1K','0.03','1.05K'],
        ['New Giza branch','30.4K','0.05','1.43K'],
        ['Shoes','1.9K','0.04','74.62']
      ]
    }
  ];
  const traffic = [
    ['Page growth campaign','Follows or likes','5K','0.63','3.19K'],
    ['Page Like campaign','Follows or likes','4.3K','0.71','3.05K'],
    ['New Page Like · 2 Oct 2025','Follows or likes','4K','1.17','4.73K'],
    ['New engagement · 01','Follows or likes','1.6K','0.96','1.52K'],
    ['New engagement · 02','Follows or likes','200','2.69','538.76'],
    ['Page visits campaign','Facebook Page visits','4.9K','0.20','1.00K'],
    ['Summer 01','Website content views','142','3.29','466.53']
  ];
  const numeric = value => parseFloat(value)*(value.endsWith('K') ? 1000 : 1);
  const pressed = (group,idx) => [...group.children].forEach((b,i) => b.setAttribute('aria-pressed', i===idx));
  const action = (group,html,fn) => {
    const b=document.createElement('button');
    b.innerHTML=html;
    b.onclick=fn;
    group.append(b);
    return b;
  };
  let metric=0, unit=0;
  const panel=$('#reading'), list=$('#series');
  function selectRow(i) {
    const {name,unit:per,rows}=metrics[metric];
    const [title,n,cost,spend]=rows[i];
    pressed(list,i);
    panel.innerHTML=`<div class="label"><span></span> ${title}</div>
      <div class="bigfigure"><b>${n}</b>${name}</div>
      <dl><div><dt>Cost per ${per}</dt><dd>EGP ${cost}</dd></div>
      <div><dt>Ad spend</dt><dd>EGP ${spend}</dd></div></dl>`;
    if(!reduce.matches)panel.querySelector('.bigfigure').animate(
      [{opacity:.35,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280});
  }
  function compare(rowIndex=0){
    const group=metrics[metric];
    const col=unit+1;
    pressed($('#highlights'),metric);
    pressed($('#units'),unit);
    list.replaceChildren();
    $('#measure').textContent=unit?'Cost per '+group.unit+' (EGP)':group.name;
    const largest=Math.max(...group.rows.map(r=>numeric(r[col])));
    group.rows.forEach((r,i)=>{
      const share=numeric(r[col])/largest*100;
      const b=action(list,`<span>${r[0]}</span><strong>${r[col]}</strong>
        <span aria-hidden="true" class="meter"><span style="width:${share}%"></span></span>`,()=>{
          selectRow(i);
          if(panel.getBoundingClientRect().top<70 && matchMedia('(max-width:900px)').matches)
            panel.scrollIntoView({block:'start'});
        });
      b.setAttribute('aria-label',r[0]+', '+r[col]+' '+(unit?'EGP per '+group.unit:group.name.toLowerCase())+'. Show details');
    });
    selectRow(rowIndex);
  }
  metrics.forEach(({name,icon,rows},i)=>{
    action($('#highlights'),`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}"/></svg>
      <b>${rows[0][1]}</b><span>${name}</span>`,()=>{metric=i;compare()});
  });
  [...$('#units').children].forEach((b,i)=>b.onclick=()=>{
    unit=i;
    compare([...list.children].findIndex(el=>el.getAttribute('aria-pressed')==='true'));
  });
  compare();
  $('#moreResults').innerHTML=`<table aria-label="Additional Meta campaigns, in Egyptian pounds">
    <thead><tr><th>Campaign</th><th>Metric</th><th>Result</th><th>Cost per result</th><th>Spend</th></tr></thead>
    <tbody>${traffic.map(([title,name,n,cost,spend])=>`<tr><th scope="row">${title}</th><td>${name}</td>
      <td data-col="Result">${n}</td><td data-col="Unit cost">EGP ${cost}</td><td data-col="Spend">EGP ${spend}</td></tr>`).join('')}</tbody></table>`;
})();


// Public Facebook snapshots, 30 December 2026. The Like and Comment counters
// come from each embedded video. Rounded views come from its public title.
// Never substitute aggregate reactions, advertising results or hidden counts.
// [brand, link index, Facebook video ID, title, likes, comments, views]
(() => {
  'use strict';
  const snapshots = [
    ["biggest", 14, "1300775107824483", "Gabardine trousers", 194, 351, "38K"],
    ["raif", 12, "34219048011073274", "What to check before buying", 379, 40, "30K"],
    ["biggest", 18, "4354051788214617", "One blazer, seven colours", 180, 241, "37K"],
    ["biggest", 9, "1316133603159432", "Outerwear up to 8XL", 130, 230, "25K"],
    ["raif", 3, "902623089514957", "Exploring the range", 260, 24, "25K"],
    ["biggest", 11, "2208838323300272", "Store opening", 376, 33, null],
    ["biggest", 16, "1154765986526113", "Cargo trousers", 135, 323, null],
    ["raif", 9, "1868600040509790", "Surface details", 77, 29, "7.2K"],
    ["biggest", 17, "1154079309961021", "The blazer collection", 172, 176, "38K"],
    ["biggest", 7, "1638004500672410", "How to style a blazer", 125, 99, null],
    ["raif", 4, "2136489460246791", "Leather for every finish", 121, 15, "11K"],
    ["biggest", 12, "1173991564603763", "A closer look at gabardine", 115, 122, "20K"],
    ["raif", 7, "1004267155596843", "At the fabric counter", 111, 17, "9.1K"],
    ["biggest", 13, "25321759967417066", "Shirts up to 8XL", 103, 112, "20K"],
    ["biggest", 3, "1408707157874395", "Printed summer shirts", 100, 14, "15K"],
    ["raif", 10, "3898101007159183", "Shoe materials", 99, 16, "8.7K"],
    ["biggest", 15, "1977766853022966", "The seasonal sale", 98, 213, "24K"],
    ["raif", 8, "1119994346984179", "Colour and texture", 93, 12, "6.8K"],
    ["raif", 11, "26437282929294650", "From bags to upholstery", 85, 22, "7K"],
    ["raif", 6, "1851273248873260", "Materials for bags", 74, 14, "5.3K"],
    ["raif", 13, "874159578957301", "The sample book", 74, 27, "7K"],
    ["raif", 2, "4615862868695475", "Cairo Leather Fair", 57, 14, "5.4K"],
    ["biggest", 4, "903077299147523", "6 October store tour", 49, 4, "6.7K"],
    ["biggest", 10, "1378908677273363", "Gabardine shirts", 47, 55, "10K"],
    ["raif", 5, "954524734097849", "Evening shoe materials", 42, 10, "3.5K"],
    ["raif", 1, "1896379918051319", "Materials for modern designs", 39, 1, "3.3K"],
    ["biggest", 5, "3791347241167226", "Leather jackets", 38, 46, "6.3K"],
    ["biggest", 6, "1230812728987653", "Waterproof jackets", 36, 34, "5.4K"],
    ["raif", 0, "3105224126506023", "Inside the showroom", 35, 2, "4.1K"],
  ];
  const all=snapshots.map(([key,i,id,title,likes,comments,views])=>{
    const reel=work.links[key][i].includes('/share/r/');
    const url='https://www.facebook.com/'+(reel?'reel/':'Biggest.mens.wear/videos/')+id+'/';
    return {key,i,id,title,likes,comments,views,url,reel,thumb:work.thumbs[key][i],
      brand:key==='biggest'?'Biggest':'Raif Leather'};
  });
  // The headline always covers the full collection, independent of the playlist filter.
  const total=field=>all.reduce((sum,clip)=>sum+clip[field],0).toLocaleString('en-US');
  $('#sumLikes').textContent=total('likes');
  $('#sumComments').textContent=total('comments');
  $('#totalVideos').textContent=all.length;
  const frame=$('#frame'),picks=$('#picks'),filters=$('#shelves'),sort=$('#sortClips');
  const icon=name=>'<svg aria-hidden="true"><use href="#i-'+name+'"/></svg>';
  const viewLink=$('#viewOriginal');
  let clips=all.slice(),current=null,brand='all',messageTimer;
  const stat=(symbol,label,value)=>'<div><dt>'+icon(symbol)+label+'</dt><dd>'+value+'</dd></div>';
  function poster(){
    const button=document.createElement('button');
    button.className='curtain';
    button.setAttribute('aria-label','Play '+current.title+' in the Facebook player');
    button.innerHTML='<img alt="" src="'+current.thumb+'"><span>'+icon('play')+'</span>';
    button.onclick=embed;
    frame.style.setProperty('--preview','url("'+current.thumb+'")');
    frame.removeAttribute("aria-busy");
    frame.replaceChildren(button);
  }
  function embed(){
    if(frame.querySelector('iframe'))return;
    const height=frame.clientHeight,ratio=current.key==='raif'&&current.i===0?2/3:9/16;
    const width=Math.floor(Math.min(frame.clientWidth,height*ratio));
    const player=document.createElement('iframe');
    player.title=current.brand+' · '+current.title+' on Facebook';
    player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen=true;
    player.width=width;player.height=height;
    player.src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(current.url)+
      '&show_text=false&width='+width+'&height='+height;
    frame.setAttribute('aria-busy','true');
    const ready=()=>{if(player.isConnected)frame.removeAttribute('aria-busy')};
    player.addEventListener('load',ready,{once:true});
    setTimeout(ready,12000);
    frame.replaceChildren(player);
  }
  function markSelected(reveal){
    const n=clips.indexOf(current);
    $('#indexText').textContent=pad(n+1)+' / '+pad(clips.length);
    [...picks.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===n));
    const item=picks.children[n];
    if(reveal&&(item.offsetTop<picks.scrollTop||item.offsetTop+item.offsetHeight>picks.scrollTop+picks.clientHeight))
      picks.scrollTop=item.offsetTop-(picks.clientHeight-item.offsetHeight)/2;
  }
  function select(clip,{load=false,reveal=true,mobile=false}={}){
    const changed=current!==clip;
    current=clip;
    if(changed){
      $('#credit').textContent=clip.brand+' · '+(clip.reel?'Reel':'Video');
      $('#clipTitle').textContent=clip.title;
      $('#counts').innerHTML=stat('like','Likes',clip.likes)+stat('chat','Comments',clip.comments)+
        (clip.views?stat('views','Views',clip.views):'');
      viewLink.href=clip.url;
      $('#copied').textContent='';
      poster();
    }
    markSelected(reveal);
    if(load)embed();
    if(mobile&&matchMedia('(max-width: 820px)').matches){
      $('.screen').scrollIntoView({block:'start'});
    }
  }
  function render(key,keep=false,preferred=null){
    brand=key;
    clips=all.filter(c=>brand==='all'||c.key===brand);
    const order=sort.value;
    if(order!=='featured')clips.sort((a,b)=>b[order]-a[order]);
    for(const b of filters.children)b.setAttribute('aria-pressed',b.dataset.key===key);
    picks.replaceChildren();
    $('#numClips').textContent=clips.length;
    for(const clip of clips){
      const item=document.createElement('button');
      item.setAttribute('aria-label',clip.brand+' · '+clip.title+', '+clip.likes+' likes, '+clip.comments+' comments');
      item.innerHTML='<img loading="lazy" src="'+clip.thumb+'" alt=""><span class="clipInfo"><b>'+clip.title+
        '</b><span>'+clip.brand+'</span></span><span class="miniCounts"><span title="Likes">'+icon('like')+clip.likes+
        '</span><span title="Comments">'+icon('chat')+clip.comments+'</span></span>';
      item.onclick=()=>select(clip,{load:true,mobile:true});
      picks.append(item);
    }
    picks.scrollTop=0;
    select(preferred||(keep&&clips.includes(current)?current:clips[0]),{reveal:!!preferred});
  }
  for(const b of filters.children)b.onclick=()=>render(b.dataset.key,true);
  sort.onchange=()=>render(brand);
  function move(delta){
    const n=(clips.indexOf(current)+delta+clips.length)%clips.length;
    select(clips[n],{load:!!frame.querySelector('iframe')});
  }
  $('#prior').onclick=()=>move(-1);
  $('#after').onclick=()=>move(1);
  picks.onkeydown=e=>{
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    e.preventDefault();
    const i=[...picks.children].indexOf(document.activeElement);
    const target=e.key==='Home'?0:e.key==='End'?clips.length-1:(i+(e.key==='ArrowDown'?1:-1)+clips.length)%clips.length;
    picks.children[target].focus();
  };
  $('#copyClip').onclick=async()=>{
    const url=new URL(location.href);
    url.searchParams.set('film',current.id);url.hash='player';
    try{
      await navigator.clipboard.writeText(url.href);
      $('#copied').textContent='Link copied';
      clearTimeout(messageTimer);
      messageTimer=setTimeout(()=>$('#copied').textContent='',2400);
    }catch{window.prompt('Copy this video link',url.href)}
  };
  $('.toList').onclick=()=>sort.focus({preventScroll:true});
  const linked=new URLSearchParams(location.search).get('film');
  render('all',false,all.find(c=>c.id===linked));
  new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting && frame.querySelector('iframe')&&!document.fullscreenElement)poster();
    }
  }).observe(frame);
  sync();
})();
