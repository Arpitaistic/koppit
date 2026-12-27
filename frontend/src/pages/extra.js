(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);setTimeout(()=>x.target.classList.remove('kr','in'),900)}}),{threshold:.08});
const scan=()=>{
 if(!still)document.querySelectorAll('main h2,.genie,.cats,.look5,.giant').forEach(e=>{if(!e.dataset.kr){e.dataset.kr=1;e.classList.add('kr');io.observe(e)}});
};
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true,characterData:true});scan();
const f=window.fetch;window.fetch=async(u,o)=>{const r=await f(u,o);if(String(u).endsWith('/api/orders')&&o?.method==='POST')r.clone().json().then(j=>window.kcEmailed=j.emailed).catch(()=>{});return r};
})();
(()=>{
const $=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* sound: short synthesized tones, only after a click, with a saved mute */
let ac,on=false;try{on=localStorage.getItem('kc_sound')==='on'}catch{}
const tone=(...n)=>{if(!on)return;try{ac??=new AudioContext();ac.resume();n.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.08;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.15)})}catch{}};
const mute=$('button','kmute');mute.type='button';const label=()=>{mute.textContent=on?'Sound on':'Sound off';mute.setAttribute('aria-pressed',on)};label();
mute.onclick=()=>{on=!on;try{localStorage.setItem('kc_sound',on?'on':'off')}catch{}label();tone(660)};
document.addEventListener('click',e=>{const b=e.target.closest('button,summary,a');if(!b||b===mute)return;const t=b.textContent.trim();
 if(b.dataset.a==='bag')tone(587,880);else if(/^save /i.test(b.ariaLabel||''))tone(784,1047);else if(/add to bag|^\+$/i.test(t)||b.ariaLabel==='More')tone(523,784);else if(/kop it|lock it/i.test(t))tone(523,659,988);else if(b.ariaLabel==='Less')tone(330);else tone(440)},true);
/* sign in and sign up: height and copy ease between modes */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a=tojoin],[data-a=tologin]');if(!b)return;const s=b.closest('.sheet'),f=s.querySelector('form'),h=f.offsetHeight;
 setTimeout(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;f.animate([{height:h+'px',opacity:.2},{height:f.offsetHeight+'px',opacity:1}],{duration:350,easing:'ease'});s.querySelector('.kcopy').animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:350,easing:'ease'})},20)},true);
let hi;new MutationObserver(()=>{const x=document.querySelector('.kx.hi');if(x&&x!==hi)tone(523,659,784);hi=x}).observe(document.body,{childList:true,subtree:true});
/* similar products, ranked by bag, saved items and the free delivery gap */
let seen=[];try{seen=JSON.parse(localStorage.getItem('kc_seen'))||[]}catch{}
document.addEventListener('click',e=>{const t=e.target.closest('header nav button,.cbar button,.cats .cat,.chips button'),c=t?.textContent.toLowerCase().match(/room|desk|carry|tech|wear/);if(!c)return;seen=[c[0],...seen.filter(x=>x!==c[0])].slice(0,3);try{localStorage.setItem('kc_seen',JSON.stringify(seen))}catch{}},true);
window.kcRec=(el,a,all,img)=>{
 const bag=Object.keys(a.bag||{}),mine=[...bag,...a.saved],cats=[...all.filter(p=>mine.includes(p.s)).map(p=>p.c),...seen],gap=a.total&&a.total<999?999-a.total:0,key=bag+'|'+a.saved+'|'+gap+'|'+seen;
 if(el.dataset.k===key&&el.children.length)return;el.dataset.k=key;
 const score=p=>cats.filter(c=>c===p.c).length*3+(a.saved.includes(p.s)?4:0)+(gap&&p.r>=gap?3:0),row=$('div','klist'),old=el.querySelector('.klist')?.scrollLeft||0;
 all.filter(p=>!bag.includes(p.s)).sort((x,y)=>score(y)-score(x)).slice(0,8).forEach((p,i)=>{const c=card(p,img,a,'You might love this');c.style.animationDelay=i*60+'ms';row.append(c)});
 const head=$('div','kbarh'),nav=$('span');[['←','Previous products',-1],['→','Next products',1]].forEach(([t,l,d])=>{const b=$('button','karrow',t);b.type='button';b.setAttribute('aria-label',l);b.onclick=()=>row.scrollBy({left:d*row.clientWidth*.8,behavior:'smooth'});nav.append(b)});
 head.append($('h3',0,bag.length?'Pairs well with your bag':'Picked for you'),nav);el.replaceChildren(head,row);row.scrollLeft=old;
};
const card=(p,img,a,tag)=>{const c=$('article'),f=$('div','kimg'),m=$('img'),b=$('button','kadd','Add to bag');m.src=img(p.s);m.alt=p.n;m.loading='lazy';f.append(m);b.type='button';b.setAttribute('aria-label','Add '+p.n+' to bag');b.onclick=()=>a.add(p.s);
 c.append(f,$('small',0,tag),$('b',0,p.n),$('span',0,'₹'+p.r),b);return c};
/* completion meter and PIN to state */
const pins={11:'Delhi',12:'Haryana',13:'Haryana',14:'Punjab',15:'Punjab',16:'Chandigarh',17:'Himachal Pradesh',30:'Rajasthan',31:'Rajasthan',32:'Rajasthan',33:'Rajasthan',34:'Rajasthan',36:'Gujarat',37:'Gujarat',38:'Gujarat',39:'Gujarat',41:'Maharashtra',42:'Maharashtra',43:'Maharashtra',44:'Maharashtra',45:'Madhya Pradesh',46:'Madhya Pradesh',47:'Madhya Pradesh',48:'Madhya Pradesh',49:'Chhattisgarh',50:'Telangana',51:'Andhra Pradesh',52:'Andhra Pradesh',53:'Andhra Pradesh',56:'Karnataka',57:'Karnataka',58:'Karnataka',59:'Karnataka',60:'Tamil Nadu',61:'Tamil Nadu',62:'Tamil Nadu',63:'Tamil Nadu',64:'Tamil Nadu',67:'Kerala',68:'Kerala',69:'Kerala',70:'West Bengal',71:'West Bengal',72:'West Bengal',75:'Odisha',76:'Odisha',77:'Odisha',78:'Assam',80:'Bihar',81:'Jharkhand',82:'Jharkhand',83:'Jharkhand',84:'Bihar',85:'Bihar'};
const meter=()=>{const d=document.querySelector('dialog[open]'),host=d||document.body;if(mute.parentNode!==host)host.append(mute);
 const box=d?.querySelector('.ac-form');if(!box)return;
 const f=['name','phone','address','city','state','pincode'].map(n=>box.querySelector(`[name=${n}]`)).filter(Boolean);if(!f.length)return;
 let m=box.querySelector('.kmeter');if(!m){m=$('div','kmeter');m.setAttribute('role','status');m.append($('span'),$('progress'));box.append(m)}
 const n=f.filter(i=>i.value.trim()&&i.checkValidity()).length,t=n===f.length?'Delivery details complete':`${n} of ${f.length} details ready`;
 if(m.firstChild.textContent!==t){m.firstChild.textContent=t;m.lastChild.max=f.length;m.lastChild.value=n}};
document.addEventListener('input',e=>{const i=e.target;if(i.name==='pincode'&&/^\d{6}$/.test(i.value)){const s=i.form?.querySelector('[name=state]'),v=pins[i.value.slice(0,2)];if(s&&v&&!s.value){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(s,v);s.dispatchEvent(new Event('input',{bubbles:true}))}}meter()});
new MutationObserver(meter).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});meter();
})();

/* flower burst on the welcome screen after sign in or sign up */
(()=>{
let last;
const colors=['#FAF7F0','#FFD84D','#FF762E','#FF5FA2','#D7FF72'],rand=(a,b)=>a+Math.random()*(b-a);
const burst=box=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const w=innerWidth,h=innerHeight,n=w<600?70:140;
 for(let i=0;i<n;i++){
  const s=document.createElement('span'),side=i%3; /* left corner, right corner, rain from the top */
  s.textContent=['✿','❀','✾'][i%3===0?0:i%2+1];s.setAttribute('aria-hidden','true');
  const x=side===0?0:side===1?w:rand(0,w),y=side===2?-60:h;
  s.style.cssText=`position:fixed;left:0;top:0;z-index:5;pointer-events:none;line-height:1;font-size:${rand(18,54)}px;color:${colors[i%colors.length]}`;
  box.append(s);
  const peakX=side===0?rand(w*.05,w*.7):side===1?rand(w*.3,w*.95):x+rand(-80,80),peakY=side===2?rand(h*.2,h*.5):rand(h*.05,h*.55),spin=rand(-540,540);
  s.animate([
   {transform:`translate(${x}px,${y}px) rotate(0deg) scale(.3)`,opacity:1},
   {transform:`translate(${peakX}px,${peakY}px) rotate(${spin/2}deg) scale(1)`,opacity:1,offset:.4,easing:'cubic-bezier(.4,0,.8,.6)'},
   {transform:`translate(${peakX+rand(-120,120)}px,${h+80}px) rotate(${spin}deg) scale(1)`,opacity:.9}
  ],{duration:rand(2600,4200),delay:side===2?rand(300,1800):rand(0,500),easing:'cubic-bezier(.15,.7,.3,1)',fill:'both'}).onfinish=()=>s.remove();
 }
};
new MutationObserver(()=>{const x=document.querySelector('.kx.hi');if(x&&x!==last)burst(x);last=x}).observe(document.body,{childList:true,subtree:true});
})();
