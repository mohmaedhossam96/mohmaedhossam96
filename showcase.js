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

// Video collections. No request to Facebook is made until a visitor chooses an original.
(() => {
  'use strict';
  const local=[
    ['ekson','Training in VR','EKSON','Fire safety, machine downtime, inspections and warehouse training.'],
    ['biggest','Fit in focus','Biggest','A polo, a black shirt, casual wear and a blazer in sizes up to 8XL.'],
    ['raif','A closer look','Raif Leather','Upholstery materials in brown, cream and deep blue, followed by velvet.'],
    ['results','Ad results','Meta Ads','40 website purchases, 4.6K conversations, 183.6K accounts reached and 67.9K post engagements across four separate campaigns.']
  ].map(([id,title,brand,alt])=>({id,title,brand,alt,thumb:'assets/films/'+id+'.webp',src:'assets/films/'+id+'.mp4'}));
  // Canonical IDs resolved from the public share links in projects.js. Null entries are photo posts.
  const originalIDs = {
    raif: ["3105224126506023", "1896379918051319", "4615862868695475", "902623089514957", "2136489460246791", "954524734097849", "1851273248873260", "1004267155596843", "1119994346984179", "1868600040509790", "3898101007159183", "26437282929294650", "34219048011073274", "874159578957301"],
    biggest: [null, null, null, "1408707157874395", "903077299147523", "3791347241167226", "1230812728987653", "1638004500672410", null, "1316133603159432", "1378908677273363", "2208838323300272", "1173991564603763", "25321759967417066", "1300775107824483", "1977766853022966", "1154765986526113", "1154079309961021", "4354051788214617"],
  };
  const originals=(key,brand)=>originalIDs[key].map((id,i)=>{
    if(!id)return null;
    const link=work.links[key][i], reel=link.includes('/share/r/');
    const url='https://www.facebook.com/'+(reel?'reel/':'Biggest.mens.wear/videos/')+id+'/';
    return {id,brand,index:i,thumb:work.thumbs[key][i],link,url,title:(reel?'Reel ':'Video ')+pad(i+1)};
  }).filter(Boolean);
  const collections=[
    {name:'Showreels',clips:local},
    {name:'Biggest',key:'biggest',clips:originals('biggest','Biggest')},
    {name:'Raif Leather',key:'raif',clips:originals('raif','Raif Leather')}
  ];
  const frame=$('#frame'), picks=$('#picks'), shelves=$('#shelves'), status=$('#filmStatus');
  let shelf=0, position=0, video, liveFrame;
  const playIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4 20 12 6 20Z" fill="currentColor" stroke-width="1"/></svg>';
  const mark=(group,index)=>[...group.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  const setStatus=(clip)=>{
    status.innerHTML=clip.src?'':`<span>Facebook player</span><a href="${clip.link}" target="_blank" rel="noopener noreferrer">Open on Facebook ↗</a>`;
  };
  function reset(){
    if(video){video.pause();video.removeAttribute('src');video.load();video=null}
    liveFrame=null;
    frame.replaceChildren();
  }
  function showOriginal(clip){
    reset();
    const height=Math.floor(frame.clientHeight), w=Math.floor(Math.min(frame.clientWidth,(clip.index===0?2/3:9/16)*height));
    const embed=document.createElement('iframe');
    embed.title=clip.brand+' · '+clip.title+' on Facebook';
    embed.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    embed.allowFullscreen=true;
    embed.width=w;embed.height=height;
    embed.src='https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(clip.url)+'&show_text=false&width='+w+'&height='+height;
    liveFrame=embed;
    frame.append(embed);
  }
  function cue(clip,playNow){
    reset();
    frame.classList.toggle('vertical',!clip.src);
    frame.style.setProperty('--blur',clip.src?'none':'url("'+clip.thumb+'")');
    setStatus(clip);
    const button=document.createElement('button');
    button.className='curtain';
    button.setAttribute('aria-label','Play '+clip.brand+' · '+clip.title+(clip.src?'':' on the embedded Facebook player'));
    button.innerHTML=`<img src="${clip.thumb}" alt=""><span>${playIcon}</span>`;
    if(clip.src){
      const player=document.createElement('video');
      video=player;
      player.controls=true;player.playsInline=true;player.preload='none';
      player.poster=clip.thumb;
      player.setAttribute('aria-label',clip.title+' · '+clip.alt);
      player.src=clip.src;
      player.addEventListener('error',()=>{
        if(player!==video||!player.hasAttribute('src'))return;
        status.innerHTML='<a href="'+clip.src+'">Open MP4 directly ↗</a>';
      });
      const start=()=>{
        button.remove();
        frame.append(player);
        player.play().catch(()=>{if(player===video&&player.paused)player.controls=true});
      };
      button.onclick=()=>{start();player.focus({preventScroll:true})};
      if(playNow)start();else frame.append(button);
    }else{
      button.onclick=()=>showOriginal(clip);
      if(playNow)showOriginal(clip);else frame.append(button);
    }
  }
  function choose(n,playNow=true,reveal=false){
    const {clips}=collections[shelf];
    position=(n+clips.length)%clips.length;
    const clip=clips[position];
    mark(picks,position);
    $('#clipTitle').textContent=clip.title;
    $('#credit').textContent=clip.brand+(clip.src?'  ·  Silent edit  ·  0:16':'  ·  Facebook original');
    $('#indexText').textContent=pad(position+1)+' / '+pad(clips.length);
    cue(clip,playNow);
    const item=picks.children[position];
    if(item.offsetTop<picks.scrollTop || item.offsetTop+item.offsetHeight>picks.scrollTop+picks.clientHeight)
      picks.scrollTop=item.offsetTop-(picks.clientHeight-item.offsetHeight)/2;
    if(reveal&&matchMedia('(max-width: 800px)').matches&&frame.getBoundingClientRect().top<60)
      frame.scrollIntoView({block:'start'});
  }
  function openCollection(index,n=0,playNow=false){
    shelf=index;
    mark(shelves,index);
    picks.replaceChildren();
    collections[shelf].clips.forEach((clip,i)=>{
      const b=document.createElement('button');
      b.innerHTML=`<img loading="lazy" src="${clip.thumb}" alt=""><span><strong>${clip.title}</strong><span>${clip.brand} · ${clip.src?'0:16':'Facebook'}</span></span>${playIcon}`;
      b.setAttribute('aria-label','Play '+clip.brand+' · '+clip.title+(clip.src?'':' in Facebook player'));
      b.onclick=()=>choose(i,true,true);
      picks.append(b);
    });
    picks.scrollTop=0;
    choose(n,playNow);
  }
  collections.forEach((c,i)=>{
    const b=document.createElement('button');b.textContent=c.name;
    b.setAttribute('aria-label',c.name+(i?' on Facebook':'')+' · '+c.clips.length+' videos');
    b.onclick=()=>{openCollection(i);if(frame.getBoundingClientRect().top<60)frame.scrollIntoView({block:'start'})};
    shelves.append(b);
  });
  $('#prior').onclick=()=>choose(position-1);
  $('#after').onclick=()=>choose(position+1);
  $('#recap').onclick=()=>openCollection(0,3,true);
  window.playOriginal=(key,i)=>{
    const index=collections.findIndex(group=>group.key===key);
    const n=collections[index].clips.findIndex(clip=>clip.index===i);
    openCollection(index,n,true);
  };
  openCollection(0);
  let hasBeenVisible=false;
  new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)hasBeenVisible=true;
      else if(hasBeenVisible){
        if(video && document.pictureInPictureElement!==video)video.pause();
        if(liveFrame)cue(collections[shelf].clips[position],false);
        hasBeenVisible=false;
      }
    }
  }).observe(frame);
  sync();
})();
