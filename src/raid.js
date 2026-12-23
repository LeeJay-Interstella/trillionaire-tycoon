/* ===== mock-up: gold vault raids during shady deals (prototype only) ===== */
const Raid=(()=>{
 const MIN_TH=50,MAX_P=.25,MAX_TAKE=150;
 const chanceAt=th=>th<=MIN_TH?0:Math.min(MAX_P,(th-MIN_TH)/200);
 const takeOf=g=>Math.max(1,Math.min(MAX_TAKE,Math.round(g*(.03+Math.random()*.03))));
 const gold=()=>Math.floor(s.gold||0);
 // the deal's own threat also puts your gold at risk: from 15% deal threat upwards, half of the rest is the raid chance (capped at 25%),
 // so a big, risky deal can be raided even when your empire's threat is low
 const dealP=r=>Math.min(MAX_P,Math.max(0,r-.15)*.5);
 // the deal card gets a vault-raid row once you have gold
 const _card=dealCard;dealCard=function(d,th,live){let h=_card.apply(this,arguments);if(!gold())return h;
  const after=live?Math.round(threatRaw()-(cleanOn()?20:0)):Math.max(0,Math.round(threatRaw()-(cleanOn()?20:0)))+d.add,p=Math.max(chanceAt(after),dealP(dealRisk(d,th)));if(!live)d.raidP=p;
  const row=`<div><span>Vault raid</span><b style="color:${p?'#F5B946':'#8E9893'}">${p?`${Math.max(1,Math.round(p*100))}% · up to 6% of gold`:'Safe: low-risk deal'}</b></div>`;
  return h.replace('<div><span>If caught</span>',row+'<div><span>If caught</span>')};
 // when you say yes, the dice are rolled once: a raid may happen at a random moment while the deal runs
 const _yes=dealYes;dealYes=function(){const before=(s.deals||[]).length,shown=s.deal&&s.deal.raidP;_yes.apply(this,arguments);const d=(s.deals||[])[s.deals.length-1];if(!d||s.deals.length===before)return;
  const th=Math.round(threatRaw()-(cleanOn()?20:0)),p=Math.max(chanceAt(th),shown||0);if(gold()&&Math.random()<p){d.raidAt=d.start+Math.random()*(d.end-d.start)*.9;save()}};
 // a raid is its own thing (not jail): it waits until you're in the game, then you get one go at locking the vault
 setInterval(()=>{if(typeof s==='undefined'||!s)return;const t=now();
  // never both: getting arrested calls off any raid, and no raid starts while you're in jail
  if(s.jail){let ch=false;for(const d of s.deals||[])if(d.raidAt&&!d.raided){d.raided=1;ch=true}if(s.raidPending){s.raidPending=null;ch=true}if(ch)save();return}for(const d of s.deals||[]){if(d.raidAt&&!d.raided&&t>=d.raidAt){d.raided=1;
   // only while the deal is still running: once it has paid out (or ended while you were away) the raid is off
   if(t<d.end)s.raidPending={at:t,who:d.who,end:d.end};save()}}
  // the deal is over (it paid out, was seized, or ran out while you were away): the thieves have gone too
  if(s.raidPending&&(s.raidPending.end?t>=s.raidPending.end:!(s.deals||[]).some(d=>d.who===s.raidPending.who&&d.end>t))){s.raidPending=null;save()}
  if(s.raidPending&&!ovKind&&!document.getElementById('raidfx')&&!document.getElementById('lockfx')&&!document.getElementById('mhero')&&!document.getElementById('mentor'))lockGame()},1000);
 function lockGame(){const pend=s.raidPending;if(!pend)return;const el=document.createElement('div');el.id='lockfx';const LOCKS=3,TIME=20,first=!s.raidSeen;let got=0,ang=0,spd=first?80:110,zone=0,width=50,dead=false,t0=0,last=0,raf=0,practice=first;
  const newZone=()=>{zone=(ang+120+Math.random()*180)%360};newZone();
  el.innerHTML=`<div class="rf-flash"></div><div class="rf-sir l"></div><div class="rf-sir r"></div><div class="lk-in"><div class="rf-tag">🚨 THIEVES AT THE VAULT 🚨</div><p class="lk-sub">${esc(pend.who||'Someone')}'s deal tipped them off. Lock all 3 bolts before they get in!</p>
   <div class="lk-door"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#5A4426"/><circle cx="100" cy="100" r="84" fill="#8A6A3A"/><circle cx="100" cy="100" r="70" fill="#C9A35A"/><path class="lk-zone" fill="none" stroke="#5BE36B" stroke-width="16"/><circle cx="100" cy="100" r="30" fill="#7A5A2A"/><g class="lk-needle"><rect x="96" y="22" width="8" height="58" rx="4" fill="#1E1E1E"/><circle cx="100" cy="100" r="12" fill="#1E1E1E"/></g></svg>
   <div class="lk-bolts">${[0,1,2].map(i=>`<i class="lk-b" data-i="${i}"></i>`).join('')}</div></div>
   <div class="lk-time"><i></i></div><button type="button" class="lk-tap">LOCK</button><small class="lk-hint">${first?'Practice first: the timer starts after your first bolt':'Tap LOCK when the needle is in the green'}</small>${first?`<div class="lk-how"><span class="lk-f">${typeof Mentor!=='undefined'?'<img src="'+(window.MDIR_||'mentor/')+'worried.webp" alt="">':''}</span><p><b>Quick, boss!</b> Watch the needle. When it's inside the <b style="color:#5BE36B">green</b>, tap <b>LOCK</b> to slide a bolt shut. Lock all 3 before the time runs out and they get nothing.</p></div>`:''}</div>`;
  (document.getElementById('app')||document.body).appendChild(el);requestAnimationFrame(()=>el.classList.add('in'));vib&&vib([80,60,80]);
  const needle=el.querySelector('.lk-needle'),zp=el.querySelector('.lk-zone'),bar=el.querySelector('.lk-time i'),hint=el.querySelector('.lk-hint');
  const arc=()=>{const a0=(zone-width/2-90)*Math.PI/180,a1=(zone+width/2-90)*Math.PI/180,r=70-8;zp.setAttribute('d',`M${100+r*Math.cos(a0)} ${100+r*Math.sin(a0)} A${r} ${r} 0 0 1 ${100+r*Math.cos(a1)} ${100+r*Math.sin(a1)}`)};arc();
  const inZone=()=>{let d=Math.abs(((ang-zone)%360+540)%360-180);return d<=width/2+4};
  const end=ok=>{if(dead)return;dead=true;cancelAnimationFrame(raf);s.raidPending=null;save();
   if(ok){el.classList.add('won');el.querySelector('.lk-in').innerHTML=`<div class="rf-tag ok">🔒 VAULT LOCKED</div><div class="rf-art lk-safe">${VAULT_ART}</div><h2>The crooks ran off empty-handed!</h2><p>All ${Math.floor(s.gold||0).toLocaleString('en-US')} gold is still safe in the vault.</p><button type="button" class="rf-ok">Phew</button>`;vib&&vib(30);el.querySelector('.rf-ok').onclick=()=>{el.classList.add('out');setTimeout(()=>el.remove(),300)}}
   else{el.remove();play(takeOf(gold()))}};
  const loop=ts=>{if(dead)return;if(!last)last=ts;if(practice){t0=ts}else if(!t0)t0=ts;const dt=(ts-last)/1000;last=ts;ang=(ang+spd*dt)%360;needle.setAttribute('transform',`rotate(${ang} 100 100)`);
   const left=Math.max(0,1-(ts-t0)/(TIME*1000));bar.style.width=(left*100)+'%';if(left<=0)return end(false);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  let lockUntil=0;if(first&&typeof Mentor!=='undefined'&&Mentor.point)setTimeout(()=>Mentor.point('#lockfx .lk-tap',null),350);
  const tap=el.querySelector('.lk-tap');tap.addEventListener('pointerdown',e=>{e.preventDefault();tap.classList.add('press');setTimeout(()=>tap.classList.remove('press'),120);press()});
  const press=()=>{if(dead||performance.now()<lockUntil)return;if(inZone()){if(practice){practice=false;s.raidSeen=1;save();if(typeof Mentor!=='undefined')Mentor.unpoint();const h=el.querySelector('.lk-how');if(h)h.remove()}el.querySelector(`.lk-b[data-i="${got}"]`).classList.add('on');got++;vib&&vib(20);if(got>=LOCKS)return end(true);spd*=1.3;width=Math.max(32,width-6);newZone();arc();hint.textContent=`${LOCKS-got} more to go!`}
   else{el.querySelector('.lk-door').classList.remove('miss');void el.offsetWidth;el.querySelector('.lk-door').classList.add('miss');vib&&vib(60);if(!practice)t0-=1000;lockUntil=performance.now()+350;hint.textContent=practice?'Not quite. Wait until the needle is in the green':'Missed! −1 second. Wait for the green'}}}
 function play(n){if(!n)return;s.gold=Math.max(0,(s.gold||0)-n);s.lastRaidG={n,at:now()};save();hud&&hud();vib&&vib([60,40,60,40,120]);
  const el=document.createElement('div');el.id='raidfx';let bars='';for(let i=0;i<14;i++){const a=(-160+Math.random()*140)*Math.PI/180,r=180+Math.random()*160;bars+=`<i class="rb" style="--x:${Math.round(Math.cos(a)*r)}px;--y:${Math.round(Math.sin(a)*r)}px;--r:${Math.round(Math.random()*540-270)}deg;animation-delay:${(.5+i*.07).toFixed(2)}s"></i>`}
  el.innerHTML=`<div class="rf-flash"></div><div class="rf-sir l"></div><div class="rf-sir r"></div><div class="rf-in"><div class="rf-tag">🚨 VAULT RAID 🚨</div><div class="rf-vault"><div class="rf-art">${VAULT_ART}</div>${bars}</div><h2>They got in!</h2><p>The bolts didn't hold. The crooks grabbed what they could and ran.</p><div class="rf-loss"><i class="gbar"></i><b class="num">−${n.toLocaleString('en-US')}</b><span>gold stolen</span></div><small>${gold().toLocaleString('en-US')} gold left in the vault</small><button type="button" class="rf-ok">Lock it up</button></div>`;
  (document.getElementById('app')||document.body).appendChild(el);requestAnimationFrame(()=>el.classList.add('in'));
  el.querySelector('.rf-ok').onclick=()=>{el.classList.add('out');setTimeout(()=>el.remove(),350)}}
 return{play,chanceAt,lockGame,test:()=>{s.raidPending={at:now(),who:'Big Tony'};if(!(s.gold>0))s.gold=640;save()}}})();
