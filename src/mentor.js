/* ================= mentor: Mr Tycoon ================= */
// A retired tycoon who pops up at key moments (Pokémon-style text box), drops small idle tips,
// and files every lesson in the Business Book. Separate from phone notifications.
const Mentor=(()=>{
 const MDIR='mentor/',FACES={n:'n',talk:'n',happy:'happy',worried:'worried',thinking:'thinking',surprised:'surprised',wink:'wink',proud:'proud'};
 const F=e=>`<img src="${MDIR}${FACES[e]||'n'}.webp" alt="" draggable="false">`;window.MDIR_=MDIR;
 // warm the cache so faces swap instantly
 Object.values(FACES).forEach(f=>{const i=new Image();i.src=MDIR+f+'.webp'});

 // 24 lessons: id, title, how you unlock it, the lesson, and what Mr Tycoon says in the moment
 const LES=[
  ['revenue','Revenue','Buy your first business',"Revenue is the money a business brings in. Each of your businesses has an earning rate: the cash it makes every minute.",'happy',["Your first business, boss! Well done.","It earns money every minute. That's called revenue. Watch the stack grow, then tap it to collect."]],
  ['cashflow','Cash flow','Collect your first stack',"Money earned isn't money you can spend until you collect it. Cash flow is cash actually moving into your pocket.",'n',["Ka-ching! Money only counts once it's in your pocket.","Cash coming in that you can actually spend is called cash flow."]],
  ['capacity','Capacity','Let a business fill up',"Every business can only hold so much. When it's full, it stops earning. Real businesses hit limits too: more space, staff or stock lets them grow.",'worried',["Uh-oh, {biz} is full. A full business stops earning.","Collect often, or upgrade it to hold more. Real businesses hit limits like this too."]],
  ['passive','Passive income','Come back after time away',"Passive income is money that arrives while you're busy with something else. Your businesses keep earning while you're away.",'happy',["Welcome back, boss! While you were away, your businesses made {gain}.","Money that arrives while you're doing something else is passive income. The best kind."]],
  ['reinvest','Reinvesting','Own 3 businesses',"Using your profits to buy more things that earn is reinvesting. It's how a lemonade stand becomes an empire.",'proud',["Three businesses already! You used your profits to buy more earners.","That's reinvesting: how a lemonade stand becomes an empire."]],
  ['roi','Return on investment','Weigh an upgrade against saving',"Return on investment compares what you spend with what comes back. The faster your money comes back, the better the deal.",'thinking',["Hold on, boss. This upgrade pays for itself in about {upPay}.","{next} would pay for itself in {nextPay}. Comparing how fast money comes back is called return on investment."]],
  ['opportunity','Opportunity cost','Turn down a shady deal',"Every choice costs you the thing you didn't pick. That's opportunity cost.",'n',["You said no to {who}. Smart, or a missed chance?","Whatever you don't pick is the opportunity cost of what you did pick."]],
  ['compounding','Compounding','Upgrade businesses 10 times',"Each upgrade multiplies what a business earns, and bigger earnings pay for bigger upgrades. Growth on top of growth is compounding.",'happy',["Ten upgrades! Each one multiplies what a business earns.","Bigger earnings buy bigger upgrades. Growth on top of growth is called compounding."]],
  ['diversify','Diversification','Own 5 earning businesses',"Owning different kinds of business spreads your risk. If one has a bad day, the others keep earning.",'n',["Five businesses, all different. That spreads your risk.","If one has a bad day, the others keep earning. That's diversification."]],
  ['reputation','Reputation','Let your threat pass 50%',"Risky businesses attract attention. Good causes bring threat down, just like real companies protecting their reputation.",'worried',["Whoa, {th}% threat! Risky businesses get the police's attention.","Good causes bring threat down, just like real companies protecting their reputation."]],
  ['risk','Risk and reward','Get offered a shady deal',"Bigger rewards usually come with bigger risks. A smart boss checks both before saying yes.",'thinking',["Your phone's buzzing. That'll be a shady deal.","Big rewards come with big risks. Check the deal's threat before you say yes."]],
  ['legal','Legal risk','Get caught by the police',"Bending the rules costs time, money and freedom. Real companies pay lawyers to stay out of trouble.",'worried',["Caught! That's the cost of bending the rules.","Time, money and freedom. Real companies pay lawyers to stay out of trouble."]],
  ['delegation','Delegation','Put a manager on duty',"You can't run everything yourself. Delegating means trusting others with the work so you can focus on growing.",'proud',["A manager on duty! Now your businesses run without you.","Trusting others with the work is called delegation. It's how one person runs a hundred businesses."]],
  ['salary','Salaries','Finish a manager shift',"A manager takes a cut. Paying people is a cost, but if they earn you more than they cost, it's worth it.",'n',["Your manager's shift is over, and they took their cut.","Paying people costs money. If they earn you more than they cost, it's worth it."]],
  ['scale','Economies of scale','Own 10 businesses',"The bigger you get, the easier growth gets. Big companies buy in bulk and spread their costs over more sales.",'surprised',["Ten businesses! Look at the size of this empire.","The bigger you get, the easier growth gets. That's economies of scale."]],
  ['investing','Investing','Gild your first business',"Spending now to earn more later is investing. Gilding costs gold today and doubles a business's earnings forever.",'proud',["Your first gilded business! It cost gold today, and it earns double forever.","Spending now to earn more later is called investing."]],
  ['assets','Assets','Earn your first gold',"An asset is something you own that holds its value. People have stored their wealth in gold for thousands of years.",'surprised',["Gold! One of your businesses struck gold.","Gold is an asset: something you own that holds its value. People have stored wealth in it for thousands of years."]],
  ['networth','Net worth','Reach $1M net worth',"Net worth is the value of everything you own. Cash is only the part you can spend right now.",'happy',["You're worth over a million, boss!","Net worth is everything you own. Cash is only the part you can spend right now."]],
  ['liquidity','Liquidity','Come up short of cash',"Liquidity is how quickly you can turn what you own into cash. Even a rich boss can be short of cash.",'worried',["Short of cash? Even rich bosses run dry sometimes.","How quickly you can turn what you own into cash is called liquidity."]],
  ['expansion','Expansion','Open a new world',"Moving into new markets brings new customers and new chances, and new risks too.",'surprised',["A whole new world is open! New businesses, new customers.","Moving into new markets is called expansion. New chances, and new risks."]],
  ['luck','Luck and strategy','Play the daily chance',"Luck gives you a boost now and then, but strategy is what wins over time.",'wink',["Feeling lucky? The daily chance is a nice bonus.","Luck gives you a boost now and then. Strategy is what wins over time."]],
  ['philanthropy','Philanthropy','Fund your first good cause',"Giving back helps others and builds trust in your name. Many of the world's richest people pledge to give most of their wealth away.",'proud',["Your first good cause. The city noticed.","Giving back is called philanthropy. It helps others, and it builds trust in your name."]],
  ['rest','Rest','Come back after 8 hours away',"Great businesses run without their boss. Taking a break is part of the plan: your empire keeps earning while you rest.",'happy',["Back after a long break? Good. Your empire kept going.","Great businesses run without their boss. Rest is part of the plan."]],
  ['legacy','Legacy','Reach $1 trillion',"Money comes and goes. What you built, and how you built it, is your legacy.",'proud',["A trillionaire. I always knew you had it in you.","Money comes and goes. What you built, and how you built it, is your legacy."]]];
 const LI={};LES.forEach((l,i)=>LI[l[0]]={i,id:l[0],t:l[1],h:l[2],b:l[3],e:l[4],say:l[5]});
 const SPECIAL={
  intro:{e:'happy',say:["Hello, boss! I'm Mr Tycoon.","I turned one lemonade stand into a trillion-dollar empire. Stick with me and I'll show you how it's done.","The goal: reach $1 trillion, then gild your businesses in gold and leave a legacy.","I'll pop up at the big moments, and everything I teach you goes in your Business Book."]},
  catchup:{e:'proud',say:["Well, well. I've been watching your empire, boss. I'm Mr Tycoon.","Your Business Book is ready. Work down the lesson trail, pass each quick quiz for 5 crystals, then take on the mega quiz.","From now on I'll pop up at the big moments. You can change how often in Settings."]}};
 const PEEK=["Psst, boss. Got a minute?","Boss! Quick tip?","A word of advice, boss?","Got a sec? I've been crunching your numbers.","Boss, I spotted something."];

 const M=()=>{const m=s.mentor||(s.mentor={});m.mode=m.mode||'all';m.seen=m.seen||{};m.learned=m.learned||{};m.read=m.read||{};m.col=m.col||0;m.lastTip=m.lastTip||0;m.recent=m.recent||[];return m};
 const fill=(t,c)=>t.replace(/\{(\w+)\}/g,(_,k)=>c&&c[k]!=null?c[k]:'');
 const learn=id=>{const m=M();if(m.learned[id])return false;m.learned[id]=Date.now();return true};
 let q=[],box=null,peekEl=null,tmr=null,lastChk=0,freeAt=Date.now();
 // The Business Book is a trail: lessons open one after another (nothing waits for something to happen in the game).
 // Finish all 24, pass the mega quiz, and the next level starts again with harder questions (4 levels).
 const LV_GEM={1:5,2:10,3:20,4:30},MEGA_GEM={1:25,2:50,3:150,4:300},LV_AU={1:0,2:2,3:5,4:10},MEGA_AU={1:0,2:50,3:100,4:250},AU='<i class="gbar"></i>',RW=(g,a)=>`+${g} ${GEM}${a?` <span class="rwau">+${a} ${AU}</span>`:''}`,RWT=(g,a)=>`${g} CRYSTALS${a?` + ${a} GOLD`:''}`,RWS=(g,a)=>`+${g} crystals${a?` and ${a} gold`:''}`,payBook=(g,a)=>{s.gems+=g;gemLog(g,'Business Book');if(a){s.gold=(s.gold||0)+a;s.goldTot=(s.goldTot||0)+a}},MEGA_N=12,MEGA_PASS=10,LV_TOP=4,LV_NAME={1:'Basics',2:'Applied',3:'Expert',4:'Master'},LV_DESC={2:'the same lessons, harder questions',3:'Expert questions where you work out the numbers',4:'Master questions: the big judgement calls'};
 const passed=lv=>{const m=M(),k='read'+(lv>1?lv:'');return m[k]||(m[k]={})};
 const megaDone=lv=>!!(M().mega&&M().mega[lv]);
 const lvNow=()=>{const m=M();let l=Math.min(LV_TOP,m.lv||1);while(l<LV_TOP&&m.mega&&m.mega[l])l++;return l};
 const nextStep=lv=>{const P=passed(lv),f=LES.find(l=>!P[l[0]]);return f?f[0]:megaDone(lv)?null:'mega'};
 const qOf=(id,lv)=>[null,LX,LX2,LX3,LX4][lv][id],qSet=(id,lv)=>lv===2?[LX2[id],...(LX2B[id]||[])]:[qOf(id,lv)];
 // the book's badge shows 1 when the next step on the trail hasn't been opened yet
 const unread=()=>{const lv=lvNow(),n=nextStep(lv);return n&&M().opened!==lv+':'+n?1:0};
 function dot(){const d=document.getElementById('bookDot');if(!d)return;const n=unread();d.hidden=!n;d.textContent=n>9?'9+':n}

 // a key moment: learn it, file it, and queue the text box (once, ever)
 function moment(id,ctx){const m=M();if(m.seen[id])return;m.seen[id]=1;learn(id);dot();save();if(m.mode!=='off')q.push({id,ctx:ctx||{}})}
 const app=()=>document.getElementById('app')||document.body;
 const busy=()=>!!ovKind||heroOn||!!document.querySelector('#gildfx,.vaultcover,#splash,#lx,#lockfx,#raidfx,.gmsg'); // a game message on screen is the one thing in focus: Mr Tycoon waits
 let hushTo=0; // after the player taps him away, he stays quiet for a while
 const canShow=()=>!box&&!busy()&&Date.now()-freeAt>1500&&Date.now()>hushTo;

 function show(o){if(box)close(true);if(o&&(o.id||o.tip))M().lastSay=Date.now();hidePeek();const L=LI[o.id]||SPECIAL[o.id]||{},tip=o.tip;
  const pages=(tip?[tip.t]:(o.pages||L.say||[])).map(p=>fill(p,o.ctx)),e=(tip?tip.e:o.e||L.e)||'n',isL=!!LI[o.id]&&!tip;
  const el=document.createElement('div');el.id='mentor';el.className='mt'+(tip?' tip':'');
  el.innerHTML=`<div class="mt-dim"></div><div class="mt-wrap"><div class="mt-face">${F(e)}</div><div class="mt-name">MR TYCOON</div><div class="mt-box" role="dialog" aria-label="Mr Tycoon says">${isL?`<div class="mt-tag">TIP · ${LI[o.id].t.toUpperCase()}</div>`:o.ruleTag?`<div class="mt-tag${o.ruleTag==='MILESTONE'?' mile':''}">${o.ruleTag}</div>`:''}<p class="mt-txt" aria-live="polite"></p><div class="mt-foot"><span class="mt-step"></span><span class="mt-arr">▼</span></div><div class="mt-btns" hidden></div></div></div>`;
  app().appendChild(el);box={el,pages,i:0,e,o,btns:o.btns||null,typing:false};if(o.point)point(o.point,null)
  el.addEventListener('click',ev=>{if(ev.target.closest('.mt-btns button'))return;if(box&&!box.o.tut&&!ev.target.closest('.mt-wrap'))return dismiss();if(box&&box.btns&&box.i===box.pages.length-1&&!box.typing)return;next()});
  requestAnimationFrame(()=>el.classList.add('in'));page();vib&&vib(10);try{window.moneyBurst&&window.moneyBurst()}catch(_){}}
 function page(){const b=box,txt=b.el.querySelector('.mt-txt'),full=b.pages[b.i],last=b.i===b.pages.length-1,fc=b.el.querySelector('.mt-face');
  b.el.querySelector('.mt-step').textContent=b.pages.length>1?`${b.i+1} / ${b.pages.length}`:'';
  b.el.querySelector('.mt-arr').style.visibility=last&&b.btns?'hidden':'';
  const bt=b.el.querySelector('.mt-btns');bt.hidden=true;bt.innerHTML='';txt.textContent='';b.typing=true;let n=0;clearInterval(tmr);fc.innerHTML=F(b.e);fc.classList.add('talking');
  const done=()=>{clearInterval(tmr);b.typing=false;txt.textContent=full;fc.classList.remove('talking');
   if(last&&b.btns){bt.hidden=false;b.btns.forEach(x=>{const k=document.createElement('button');k.type='button';k.className=x.p?'p':'';k.textContent=x.l;k.onclick=()=>{close();x.a&&setTimeout(x.a,60)};bt.appendChild(k)})}};
  b.done=done;
  tmr=setInterval(()=>{n+=2;txt.textContent=full.slice(0,n);if(n>=full.length)done()},24)}
 // full-screen introduction: he steps out properly before shrinking into the corner box
 let heroOn=false;
 function hero(o){hidePeek();if(box)close(true);heroOn=true;const pages=o.pages.map(p=>fill(p,o.ctx));let i=0,typing=false,n=0,ht=0;
  const el=document.createElement('div');el.id='mhero';el.className='mhero';const img=o.e==='proud'?'proud':o.e==='n'?'n':'happy';
  el.innerHTML=`<div class="mh-rays"></div><div class="mh-name"><small>MEET YOUR MENTOR</small><b>MR TYCOON</b></div><div class="mh-stage"><img class="mh-img" src="${MDIR}hero-body.webp" alt="Mr Tycoon" draggable="false"></div><div class="mh-box" role="dialog" aria-label="Mr Tycoon says"><p class="mh-txt" aria-live="polite"></p><div class="mt-foot"><span class="mt-step"></span><span class="mt-arr">▼</span></div></div><button type="button" class="mh-skip">Skip</button>`;
  app().appendChild(el);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')));const txt=el.querySelector('.mh-txt'),stp=el.querySelector('.mt-step');
  const one=()=>{const full=pages[i];stp.textContent=pages.length>1?`${i+1} / ${pages.length}`:'';typing=true;n=0;clearInterval(ht);el.querySelector('.mh-img').classList.add('talking');
   ht=setInterval(()=>{n+=2;txt.textContent=full.slice(0,n);if(n>=full.length){clearInterval(ht);typing=false;el.querySelector('.mh-img').classList.remove('talking')}},24)};
  let gone=false;const end=()=>{if(gone)return;gone=true;clearInterval(ht);el.classList.add('out');setTimeout(()=>{el.remove();heroOn=false;freeAt=Date.now()-1000;o.onEnd&&o.onEnd()},650)};
  el.addEventListener('click',e=>{if(!el.classList.contains('ready'))return;if(e.target.closest('.mh-skip'))return end();if(typing){clearInterval(ht);typing=false;txt.textContent=pages[i];el.querySelector('.mh-img').classList.remove('talking');return}if(++i<pages.length)one();else end()});
  setTimeout(()=>{el.classList.add('ready');one()},1100);vib&&vib([20,40,20])}
 function next(){const b=box;if(!b)return;if(b.typing)return b.done();if(b.i<b.pages.length-1){b.i++;page()}else close()}
 // a tap on the main screen sends him away straight away, with anything else he was waiting to say (it's all kept in the Business Book)
 function dismiss(){q.length=0;const m=M();if(m.mq)m.mq.length=0;m.lastSay=Date.now();hushTo=Date.now()+90e3;close()}
 function close(now){clearInterval(tmr);const b=box;box=null;if(!b)return;const m=M();if(b.o.tip||b.o.id)m.lastTip=Date.now();save();if(b.o.point)unpoint();
  if(now)return b.el.remove();if(b.o.onEnd)setTimeout(b.o.onEnd,280);b.el.classList.remove('in');b.el.classList.add('out');setTimeout(()=>b.el.remove(),260)}

 // the small "Psst, boss" peek: only on the main screen, never blocks, gone after 25s
 function showPeek(force){if(peekEl||box||(!force&&ovKind))return;const m=M(),el=document.createElement('button');el.type='button';el.id='mpeek';
  el.setAttribute('aria-label','Mr Tycoon has a tip');const t=PEEK[Math.floor(Math.random()*PEEK.length)];
  el.innerHTML=`<span class="mp-face">${F('wink')}</span><span class="mp-b">${t} <i>Tap for a tip</i></span>`;
  const p=document.getElementById('panel');el.style.bottom=((p?p.getBoundingClientRect().height:200)+10)+'px';
  el.onclick=()=>{hidePeek();tipNow()};app().appendChild(el);peekEl=el;requestAnimationFrame(()=>el.classList.add('in'));
  m.col=0;m.lastTip=Date.now();save();setTimeout(()=>{if(peekEl===el)hidePeek()},25000)}
 function hidePeek(){if(!peekEl)return;const el=peekEl;peekEl=null;el.classList.remove('in');setTimeout(()=>el.remove(),250)}

 // idle tips use your real numbers, so they stay fresh
 function tips(){const out=[],w=s.world|0,inc=income();
  const full=s.owned.find(o=>B[o.bid].rate>0&&!o.busy&&o.stored>=st(o).hold*.85);
  if(mgrOn()){const cm=commission(),safe=s.owned.reduce((a,o)=>a+(o.safe||0),0),left=dur((s.mgrUntil-Date.now())/1000);
   if(full)out.push({k:'mfull',e:'happy',t:`${B[full.bid].name} is full, and that's fine while your manager's here. Everything past full goes in the safe, and you keep ${Math.round((1-cm)*100)}%.`});
   if(safe>0)out.push({k:'msafe',e:'happy',t:`Your safes hold ${$m(safe)} so far. Collecting empties them, but your manager keeps working, so nothing is lost.`});
   out.push({k:'mleft',e:'thinking',t:`Your manager's shift ends in ${left}. Collect before then and you're set.`});
   if(s.mgr&&s.mgr.level<MGR_MAX)out.push({k:'mcut',e:'thinking',t:`Your manager takes a ${Math.round(cm*100)}% cut. Each training level lowers it, so more of the overflow is yours.`})}
  else if(full){const x=st(full);out.push({k:'full'+full.bid,e:'worried',t:`${B[full.bid].name} is ${Math.min(100,Math.round(full.stored/x.hold*100))}% full. Collect it before it stops earning, boss.`})}
  const nb=nextBiz();if(nb)out.push({k:'nb'+nb.id,e:'thinking',t:`${nb.name} costs ${$m(nb.price)} and earns ${$m(nb.rate)} a minute. It would pay for itself in ${dur(nb.price/nb.rate*60)}.`});
  if(inc>0)out.push({k:'inc',e:'happy',t:`You're making ${$m(inc)} a minute. That's ${$m(inc*60)} an hour while you sit back.`});
  const th=threat();if(th>30)out.push({k:'th',e:'worried',t:`Your threat is ${Math.round(th)}%. A good cause would bring it down before the police come knocking.`});
  if(!mgrOn()&&s.owned.length>=3)out.push({k:'mgr',e:'n',t:"Heading off soon? A manager keeps full businesses earning while you're away."});
  if(!mgrOn())out.push({k:'rest',e:'happy',t:"Take a break, boss. Your businesses keep earning while you're away, up to what they can hold."});
  out.push({k:'gold',e:'surprised',t:"All the gold ever mined would fit in a cube about 22 metres wide. That's why it's worth so much."});
  out.push({k:'buffett',e:'n',t:"Warren Buffett bought his first shares when he was 11. He says his only regret is not starting sooner."});
  out.push({k:'comp',e:'thinking',t:"Small upgrades add up. Growth on top of growth is how empires get big."});
  return out}
 function tipNow(){const m0=M();if(Date.now()-(m0.planAt||0)>5*6e4&&advise(true))return;const m=M(),L=tips(),fresh=L.filter(x=>!m.recent.includes(x.k)),t=(fresh.length?fresh:L)[Math.floor(Math.random()*(fresh.length||L.length))];
  m.recent=[t.k,...m.recent].slice(0,6);show({tip:t})}
 // ---- the plan: every upgrade and every business you could buy, ranked by how soon it has paid for itself ----
 // score = minutes to save up for it + build/upgrade time + minutes to earn the cost (and any earnings lost while it's shut) back
 function gplan(){if(typeof goldRate!=='function'||typeof canGild!=='function')return null;
  const rate=s.owned.reduce((a,o)=>a+(o.busy?0:goldRate(o)),0),pend=s.owned.reduce((a,o)=>a+(typeof goldPend==='function'?goldPend(o):0),0),g=s.gold||0;
  const all=B.filter(b=>b.rate>0&&!b.secret),done=all.filter(b=>isGild(b)).length;
  const L=s.owned.filter(o=>canGild(B[o.bid])).map(o=>({o,b:B[o.bid],c:gildCost(B[o.bid]),r:st(o).rate})).sort((a,c)=>c.r/c.c-a.r/a.c);
  const next=L[0]||null,ratio=next?next.r/next.c:0;
  return{rate,pend,g,done,total:all.length,next,ratio,need:next?Math.max(0,next.c-g):0,eta:next&&rate>0?Math.max(0,next.c-g-pend)/rate:Infinity}}
 function moves(minShare){const gp=gplan();const inc=s.owned.reduce((a,o)=>a+(o.busy?0:st(o).rate),0),cash=s.cash,out=[];
  const wait=c=>c<=cash?0:inc>0?(c-cash)/inc:1e12;
  for(const o of s.owned){const b=B[o.bid];if(!(b.rate>0)||gemPay(b)||o.busy)continue;const x=st(o);if(x.maxed)continue;const g=x.nRate-x.rate;if(!(g>0))continue;
   const dg=typeof goldRate==='function'&&goldRate(o)>0?goldRate(o)/(1+.05*(o.level-1))*.05:0,gq=gp&&dg?dg*6*gp.ratio:0;
   const T=x.upTime/60,be=T+(x.up+x.rate*T)/g;out.push({k:'up',o,b,cost:x.up,gain:g+gq,earn:g,dg,lv:o.level+1,be,w:wait(x.up),sc:wait(x.up)+be})}
  for(const b of B){if(!(b.rate>0)||b.secret||gemPay(b)||own(b.id)||!available(b))continue;const c=buyPrice(b),T=b.time/60,be=T+c/b.rate;out.push({k:'buy',b,cost:c,gain:b.rate,be,w:wait(c),sc:wait(c)+be})}
  // tiny moves (under 1% more income) aren't worth a mention once the empire is big
  // money spent still counts in net worth, and tapping the site finishes the build in a minute or two,
  // so the fastest growth comes from the most extra income per dollar
  const big=out.filter(m=>m.gain>=inc*(minShare||.01));return(minShare?big:big.length?big:out).sort((a,c)=>c.gain/c.cost-a.gain/a.cost)}
 // only what you can do right now: the fastest payers you can afford with the cash you have, one per business, up to 3
 // what counts as "can do now": cash in hand, plus the piles you can collect, plus about a minute of earnings
 function picks(){const inc=s.owned.reduce((a,o)=>a+(o.busy?0:st(o).rate),0),pile=s.owned.reduce((a,o)=>a+(o.busy?0:(o.stored||0)+(o.safe||0)),0),cap=s.cash+pile+inc;let used=0;
  // cash: growth moves worth at least 0.2% more income, the fastest payers you can afford now (or after collecting / within a minute)
  const all=moves(.002),cashL=[];for(const m of all){if(cashL.length>=3)break;if(used+m.cost>cap||cashL.some(x=>x.b===m.b))continue;used+=m.cost;m.need=used<=s.cash?'now':used<=s.cash+pile?'collect':'soon';m.cur='cash';cashL.push(m)}
  if(!cashL.length){
   // nothing to grow with right now: put spare cash into cutting threat if there is any, then name the next upgrade to save for
   const th=threat();if(th>0){const gc=[];for(const o of s.owned){const b=B[o.bid];if(b.rate>0||o.busy||gemPay(b))continue;const x=st(o);if(x.maxed)continue;const cut=x.threat-x.nThreat;if(cut>0&&x.up<=cap)gc.push({k:'up',o,b,cost:x.up,cut,lv:o.level+1})}
    for(const b of B){if(b.rate>0||b.secret||gemPay(b)||own(b.id)||!available(b)||!(b.threat<0))continue;const c=buyPrice(b);if(c<=cap)gc.push({k:'buy',b,cost:c,cut:-b.threat})}
    const g=gc.sort((a,c)=>c.cut-a.cut||a.cost-c.cost)[0];if(g)cashL.push(Object.assign(g,{cur:'cash',need:g.cost<=s.cash?'now':g.cost<=s.cash+pile?'collect':'soon',why:'threat',gain:0,be:0}))}
   const nx=all.find(m=>m.cost>cap);if(nx)cashL.push(Object.assign(nx,{cur:'cash',need:'save'}))}
  // gold: gilding doubles a business's earnings forever, so the biggest earners you can afford to gild come first
  const goldL=[];if(typeof canGild==='function'&&(typeof goldOn!=='function'||goldOn())){let g=s.gold||0;for(const o of s.owned.filter(o=>canGild(B[o.bid])&&!o.busy).sort((a,c)=>st(c).rate/gildCost(B[c.bid])-st(a).rate/gildCost(B[a.bid]))){const b=B[o.bid],c=gildCost(b),r=st(o).rate;if(c>g||r<inc*.001)continue;g-=c;goldL.push({k:'gild',o,b,cost:c,gain:r,cur:'gold',need:'now',be:0})}}
  // crystals: crystal-only businesses and their upgrades, best earnings per crystal first, keeping 50 crystals spare
  const gemL=[];{let g=(s.gems||0)-50;const L=[];for(const o of s.owned){const b=B[o.bid];if(!gemPay(b)||!(b.rate>0)||o.busy)continue;const x=st(o);if(x.maxed)continue;const gn=(x.nRate-x.rate);if(gn>0)L.push({k:'up',o,b,cost:x.up,gain:gn,lv:o.level+1,cur:'gems',need:'now',be:0})}
   for(const b of B){if(!gemPay(b)||!(b.rate>0)||b.secret||own(b.id)||!available(b))continue;L.push({k:'buy',b,cost:buyPrice(b),gain:b.rate,cur:'gems',need:'now',be:0})}
   for(const m of L.filter(m=>m.gain>=inc*.005).sort((a,c)=>c.gain/c.cost-a.gain/a.cost)){if(m.cost>g||gemL.some(x=>x.b===m.b))continue;g-=m.cost;gemL.push(m)}}
  const d=s.deal,dealL=[];let risk=1;try{risk=dealRisk(d,dealTh(now())+d.add)}catch(_){}
  // only when it's clearly worth it: caught at most 1 time in 3, and expected profit at least a quarter of the stake
  if(d&&!s.jail&&risk<=.34&&(1-risk)*d.pay-d.cost>=d.cost*.25&&d.cost<=cap&&now()<d.exp)dealL.push({k:'deal',d,risk,b:{id:'deal'+d.at,name:d.who,w:s.world|0},cost:d.cost,gain:d.pay-d.cost,cur:'cash',need:d.cost<=s.cash?'now':'collect',be:0});
  // longer term: a bigger move you can save for soon can beat the best one you can buy now.
  // Score = extra income it brings over the next 12 hours, after the time it takes to save for it
  const H=12*60,sc=x=>x.gain*Math.max(0,H-(x.need==='save'?x.w:0));
  if(cashL.length&&cashL[0].need!=='save'&&!cashL[0].why&&inc>0){const best=all.filter(x=>x.cost>cap).map(x=>Object.assign(x,{w:(x.cost-cap)/inc})).sort((a,c)=>sc(Object.assign(c,{need:'save'}))-sc(Object.assign(a,{need:'save'})))[0];
   // only hold off if spending now would push the bigger move back by more than the small one is worth:
   // buying the small one delays the big one by (its cost / your income) minutes
   if(best&&sc(best)>sc(cashL[0])*1.5&&best.gain*(cashL[0].cost/inc)>cashL[0].gain*H){best.cur='cash';best.need='save';best.vs=cashL[0];cashL.unshift(best)}}
  return dealL.concat(goldL,cashL,gemL).slice(0,3)}
 // nothing worth buying yet: something useful to do instead (each points at where to tap)
 function todo(){const t=now(),vn=typeof Vault!=='undefined'&&Vault.count?Vault.count():0,tap=sel=>()=>{const e=document.querySelector(sel);if(e)e.click();else hint(sel)};
  if(vn)return{t:`You've got ${vn===1?'a reward':vn+' rewards'} waiting in the Net Worth Vault. Go and claim ${vn===1?'it':'them'}.`,e:'happy',go:tap('[data-act=vault]')};
  const gp=gplan();if(gp&&gp.next&&gp.g<gp.next.c&&gp.g+gp.pend>=gp.next.c){const pr=s.owned.filter(o=>goldPend(o)>=1).sort((a,c)=>goldPend(c)-goldPend(a))[0];
   if(pr)return{t:`Collect your gold from ${B[pr.bid].name} and you'll have enough to gild ${gp.next.b.name}. Gilding doubles what it earns, forever.`,e:'happy',go:()=>goMove({k:'up',o:pr,b:B[pr.bid],nopt:1})}}
  if(s.chestAt<=t&&document.querySelector('[data-act=chest]'))return{t:`The treasure chest is open, with about ${$m(Math.max(500,income()*15))} inside. Grab it.`,e:'happy',go:tap('[data-act=chest]')};
  const full=!mgrOn()&&s.owned.find(o=>B[o.bid].rate>0&&!o.busy&&o.stored>=st(o).hold*.999);
  if(full)return{t:`${B[full.bid].name} is full and has stopped earning. Collect it so it starts again.`,e:'worried',go:()=>{const i=s.owned.indexOf(full);if(i>=0){if((B[full.bid].w|0)!==(s.world|0)&&worldOpen(B[full.bid].w|0))travel(B[full.bid].w|0);s.cur=s.owned.indexOf(full);save();upd();hint(document.getElementById('pltap')?'#pltap':'#panel .collect')}}};
  if(!boostOn()&&!(s.boostReady>t)&&document.querySelector('[data-act=boost]'))return{t:"Your boost is ready. Fire it up and everything earns double for 3 minutes.",e:'wink',go:()=>hint('[data-act=boost]')};
  if(!(s.freeAt>t)&&document.querySelector('[data-act=free]'))return{t:"There's a free gift waiting for you. Go and grab it.",e:'happy',go:()=>hint('[data-act=free]')};
  if(typeof dcReady==='function'&&dcReady()&&document.getElementById('dailyTool'))return{t:"Today's daily card is waiting. Flip it for a prize.",e:'happy',go:()=>hint('#dailyTool')};
  if(threat()>=50)return{t:`Your threat is ${Math.round(threat())}%. Put some money into a good cause before the police come knocking.`,e:'worried',go:()=>{try{openShop('good')}catch(e){}}};
  if(gp&&gp.next&&gp.need>0&&isFinite(gp.eta))return{t:`Gold plan: ${gp.need.toLocaleString('en-US')} more gold gilds ${gp.next.b.name}, about ${dur(Math.max(60,gp.eta*3600))} at your gold rate. You've gilded ${gp.done} of ${gp.total} businesses so far.`,e:'thinking',go:()=>goMove({k:'up',o:gp.next.o,b:gp.next.b,nopt:1})};
  return null}
 // a pointing hand on something for a few seconds (or until you tap)
 function hint(sel){setTimeout(()=>{if(!document.querySelector(sel))return;point(sel);const off=()=>{if(hand&&hand.sel===sel)unpoint()};setTimeout(off,6000);document.addEventListener('click',off,{once:true,capture:true})},350)}
 // the next island, and the next business still locked behind net worth on the islands you've opened
 function horizon(){const inc=s.owned.reduce((a,o)=>a+(o.busy?0:st(o).rate),0),w=nw(),wn=(s.wopen|0)+1,o={};
  if(wn<WU.length&&inc>0)o.world={name:WN[wn],need:WU[wn],eta:(WU[wn]-w)/inc};
  const lk=B.filter(b=>b.rate>0&&!b.secret&&!gemPay(b)&&!own(b.id)&&b.w&&worldOpen(b.w)&&!available(b)&&wtNeed(b)>w).sort((a,c)=>wtNeed(a)-wtNeed(c))[0];
  if(lk&&inc>0)o.lock={b:lk,need:wtNeed(lk),eta:(wtNeed(lk)-w)/inc};return o}
 const mvName=m=>m.k==='up'?`${m.b.name} to level ${m.lv}`:m.b.name,mvKey=m=>m.k+m.b.id+(m.lv||'');
 const mvDo=m=>m.k==='deal'?`take ${m.d.who}'s deal`:m.k==='gild'?`gild ${m.b.name}`:m.k==='up'?`upgrade ${m.b.name} to level ${m.lv}`:`buy ${m.b.name}`;
 const mvCost=m=>m.cur==='gold'?`${Math.round(m.cost).toLocaleString('en-US')} gold`:m.cur==='gems'?`${Math.round(m.cost).toLocaleString('en-US')} crystals`:$m(m.cost);
 const mvShort=x=>x.k==='gild'?`gild ${x.b.name} (${mvCost(x)})`:x.k==='up'?`level ${x.lv} for ${x.b.name} (${mvCost(x)})`:`${x.b.name} (${mvCost(x)})`;
 // jump straight to the business (or the shop) the plan points at
 function goMove(m){if(!m)return;if(m.k==='deal'){try{openDeals()}catch(e){}return}const w=m.b.w|0;if(w!==(s.world|0)&&typeof travel==='function'&&worldOpen(w))travel(w);
  if(m.k==='up'||m.k==='gild'){const i=s.owned.indexOf(m.o);if(i>=0){s.cur=i;save();upd();if(!m.nopt)hint(m.k==='gild'?(document.querySelector('.ngild')?'.ngild':document.querySelector('#panel.npile .cinf')?'#panel.npile .cinf':'[data-act=gild]'):document.querySelector('.nupg')?'.nupg':'[data-act=upgrade]')}}
  else{try{bizInfo(m.b.id)}catch(e){try{openShop(m.b.rate>0?'biz':'good')}catch(_){}}}}
 // one line for a pick, worded for how soon you can do it and what it's for
 const SAY={
  save:["Hold your cash, boss, and save up to {what}: it costs {cost}, about {wait} of earnings, and adds {gain} a minute.{vs}","Here's a bigger play: {what}. Save for about {wait} ({cost}) and it adds {gain} a minute.{vs}","Patience pays. In about {wait} you can {what} for {cost}, adding {gain} a minute.{vs}"],
  none:["Nothing's worth buying with what you have. Next up: save up to {what}. It costs {cost}, about {wait} of earnings, and adds {gain} a minute.","Keep collecting, boss. Your next big move is to {what}: {cost}, about {wait} away. It adds {gain} a minute."],
  now:["My pick, boss: {what}. It costs {cost} and adds {gain} a minute, the most growth for your money.{tap}","If I were you, I'd {what}. {cost} for {gain} more a minute. Best value going.{tap}","Best bang for your buck right now: {what}. {cost}, and you earn {gain} more a minute.{tap}"]};
 function say(x,first){const what=mvDo(x),cost=mvCost(x),tap=x.k==='up'||x.k==='buy'?' Tap the site while it builds to finish it fast.':'';
  const fillS=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>o[k]==null?'':o[k]);
  const ctx={what,cost,gain:$m(x.earn!=null?x.earn:x.gain)+(x.dg?` and ${+(x.dg).toFixed(2)} more gold an hour for gilding`:''),wait:dur(Math.max(60,Math.ceil(Math.max(0,x.cost-s.cash)/Math.max(1e-9,income())*60))),tap,vs:x.vs?` That beats ${mvDo(x.vs)} by a long way.`:''};
  if(x.need==='save')return fillS(pick(x.vs?SAY.save:SAY.none,x.vs?'psave':'pnone'),ctx);
  const lead=x.need==='now'?`My pick, boss: ${what}.`:x.need==='collect'?`Collect your cash piles, then ${what}.`:`Collect your piles, and within a minute you can ${what}.`;
  if(x.k==='deal')return`${lead} Put in ${cost} and get ${$m(x.d.pay)} back in ${Math.round(x.d.sec/60)} minutes. That's the quickest money you'll make, with about a ${Math.max(1,Math.round(x.risk*100))}% chance of getting caught.`;
  if(x.why==='threat')return`Nothing big to grow right now, so let's keep the police away. ${lead} It costs ${cost} and cuts your threat by ${(+x.cut.toFixed(1))}%.`;
  if(x.k==='gild')return`${lead} It costs ${cost} and doubles what it earns forever: ${$m(x.gain)} more a minute.`;
  if(x.cur==='gems')return`${lead} It costs ${cost} and adds ${$m(x.gain)} a minute, for good.`;
  if(x.need==='now')return fillS(pick(SAY.now,'pnow'),ctx);
  return`${lead} It costs ${cost} and adds ${$m(x.gain)} a minute, the most growth for your money.${tap}`}
 // while you're saving up: a boost gets you there sooner (one in your wallet, the free one, or one from the Store for crystals)
 function boostTip(W){if(typeof boostOn!=='function'||boostOn()||!(W>2))return null;const P=s.perks||{},sav=(x,D)=>Math.round(W<=x*D?W*(1-1/x):(x-1)*D),ab=m=>m<60?`${m} minutes`:dur(m*60);
  if(P.boost4)return{t:`You've got a 4× boost in your wallet. Use it now and you'll get there about ${ab(sav(4,30))} sooner.`,l:'Use 4× boost',a:()=>usePerk('boost4')};
  if(P.boost)return{t:`You've got a 2× boost in your wallet. Use it now and you'll get there about ${ab(sav(2,30))} sooner.`,l:'Use boost',a:()=>usePerk('boost')};
  let c=0;try{c=stPrice('boost',30)}catch(_){}
  if(W>=20&&c&&(s.gems||0)>=c&&typeof openStore==='function')return{t:`Want it sooner? A 2× boost from the Store costs ${c} crystals and gets you there about ${ab(sav(2,30))} sooner.`,l:'Get a boost',a:()=>{try{storeTab='perks';openStore();setTimeout(()=>{try{stInfo('boost')}catch(_){}},200)}catch(_){}}};
  if(!(s.boostReady>now())&&document.querySelector('[data-act=boost]'))return{t:`Your free boost is ready too: fire it for a few minutes of double income.`,l:'Boost',a:()=>document.querySelector('[data-act=boost]')?.click()};
  return null}
 // one recommendation, one button that takes you to it
 function advise(auto){const top=picks()[0],m=M();let page,e='wink',go=null;
  let bt=null;if(top&&!(auto&&top.need==='save')){page=say(top,true);e=top.need==='save'?'thinking':'wink';go=()=>goMove(top);
   if(top.need==='save'&&top.cur==='cash'){
    // cash sitting in your businesses: collecting it puts it toward the goal, and while a boost runs it stops full businesses wasting the double income
    const L=s.owned.filter(o=>!o.busy&&B[o.bid].rate>0),pile=L.reduce((a,o)=>a+(o.stored||0)+(o.safe||0),0),nFull=L.filter(o=>(o.stored||0)>=st(o).hold*.9).length,left=Math.max(0,top.cost-s.cash);
    const collect=()=>{try{collectAll()}catch(_){}};
    if(pile>0&&typeof boostOn==='function'&&boostOn()&&(nFull||pile>=left*.05)){const w=Math.max(0,left-pile)/Math.max(1e-9,income());
     bt={t:`Your boost is running, so collect your cash now${nFull?`: ${nFull===1?'1 business is':nFull+' businesses are'} full and earning nothing`:''}. That's ${$m(pile)} toward it${w>0?`, leaving about ${dur(Math.max(60,Math.ceil(w*60)))}`:', enough to do it now'}.`,l:'Collect all',a:collect};page+=' '+bt.t}
    else if(pile>=left*.1){const w=Math.max(0,left-pile)/Math.max(1e-9,income());bt={t:`Collect your cash piles first: that's ${$m(pile)} toward it${w>0?`, leaving about ${dur(Math.max(60,Math.ceil(w*60)))}`:', enough to do it now'}.`,l:'Collect all',a:collect};page+=' '+bt.t}
    else{bt=boostTip(left/Math.max(1e-9,income()));if(bt)page+=' '+bt.t}}}
  else{const td=todo();
   if(td){if(auto&&Date.now()-(m.todoAt||0)<30*6e4)return false;m.todoAt=Date.now();e=td.e;page=td.t;go=td.go}
   else if(auto)return false;
   else{e='thinking';page="Nothing to do right now, boss. Keep collecting, and I'll tell you the moment there's a good move."}}
  m.planAt=Date.now();if(top)m.planKey=mvKey(top);m.lastSay=Date.now();save();
  show({id:'plan',pages:[page],e,ruleTag:"TYCOON'S PLAN",btns:go?(bt?[{l:'Show me',a:go},{l:bt.l,p:1,a:bt.a}]:[{l:'Later',a:later},{l:'Show me',p:1,a:go}]):null});return true}
 function later(){setTimeout(()=>{if(document.getElementById('mentor'))return;const td=todo();if(td){M().todoAt=Date.now();show({id:'plan2',pages:[`Fair enough. In the meantime: ${td.t.charAt(0).toLowerCase()+td.t.slice(1)}`],e:td.e||'wink',ruleTag:'WHILE YOU WAIT',btns:[{l:'No thanks'},{l:'Show me',p:1,a:td.go}]})}else tipNow()},450)}
 // when a better move becomes affordable he says so, at most every 12 minutes and never the same pick twice in a row
 function planCheck(){const m=M(),t=Date.now();
  // you just bought or upgraded something yourself: give you room to think
  const sig=s.owned.length+':'+s.owned.reduce((a,o)=>a+(o.level||0),0);if(sig!==m.actSig){if(m.actSig)m.actAt=t;m.actSig=sig}
  if(t-(m.actAt||0)<10*6e4)return false;
  if(t-(m.planAt||0)<30*6e4)return false;
  if((m.planSeen||{})[(picks()[0]&&mvKey(picks()[0]))]>t-3*36e5)return false;const top=picks()[0];if(!top||top.need==='save'||(top.cur==='cash'&&!top.why&&top.k!=='deal'&&top.be<1))return false;(m.planSeen||(m.planSeen={}))[mvKey(top)]=t;for(const k in m.planSeen)if(m.planSeen[k]<t-6*36e5)delete m.planSeen[k];return advise(true)}
 function nextBiz(){const w=s.world|0;return B.filter(b=>(b.w|0)===w&&b.rate>0&&!b.secret&&!gemPay(b)&&!own(b.id)&&(typeof available!=='function'||available(b))).sort((a,c)=>a.price-c.price)[0]}

 // conditions checked as you play
 const T={revenue:()=>s.owned.length>=1,cashflow:()=>(s.collects||0)>=1,
  capacity:()=>{const o=s.owned.find(o=>B[o.bid].rate>0&&!o.busy&&o.stored>=st(o).hold*.999);return o&&{biz:B[o.bid].name}},
  reinvest:()=>s.owned.length>=3,compounding:()=>s.owned.reduce((a,o)=>a+Math.max(0,(o.level||1)-1),0)>=10,
  diversify:()=>s.owned.filter(o=>B[o.bid].rate>0).length>=5,reputation:()=>threat()>50&&{th:Math.round(threat())},
  risk:()=>!!s.deal,legal:()=>!!s.jail,delegation:()=>mgrOn(),salary:()=>M().mgrWas&&!mgrOn(),scale:()=>s.owned.length>=10,
  investing:()=>!!(s.gild&&Object.keys(s.gild).length),assets:()=>(s.goldTot||0)>0||(s.gold||0)>0,networth:()=>nw()>=1e6,
  expansion:()=>typeof worldOpen==='function'&&worldOpen(1),luck:()=>!!(s.dc&&s.dc.streak>0),
  philanthropy:()=>s.owned.some(o=>!(B[o.bid].rate>0)),legacy:()=>!!s.tril};
 function init(){const m=M();if(m.init)return;m.init=1;
  if(s.owned.length>=4){let n=0;for(const k in T){try{if(T[k]()){m.seen[k]=1;if(learn(k))n++}}catch(e){}}if(s.earned>0){m.seen.passive=1;if(learn('passive'))n++}
   if(m.mode!=='off')q.push({id:'catchup',ctx:{n}})}
  else{m.tut=0}save();dot()}
 function check(){const t=Date.now();if(t-lastChk<400)return;lastChk=t;if(typeof s==='undefined'||!s||!clockReady)return;const m=M();if(!m.init)init();
  if(t-(check.dt||0)>5000){check.dt=t;const d=document.querySelector('#mtTool .dot');if(d){let on=false;try{on=m.mode!=='off'&&picks().some(x=>x.need==='now')}catch(_){}d.hidden=!on}}
  if(m.tut!=null&&m.tut!=='done'){tutTick();return}
  if(busy()){freeAt=Date.now();if(box&&!box.el.classList.contains('out')){const o=box.o;close(true);q.unshift(o)}hidePeek();return}
  if(mgrOn())m.mgrWas=1;
  if(!box)for(const k in T){if(m.seen[k])continue;let r=false;try{r=T[k]()}catch(e){}if(r){moment(k,typeof r==='object'?r:{});if(k==='salary')m.mgrWas=0;break}}
  if(canShow()&&q.length){show(q.shift());return}
  if(!box&&!q.length){try{sense()}catch(e){}if(box)return}
  if(m.mode==='all'&&!box&&!peekEl&&!ovKind&&!q.length&&m.col>=6&&t-m.lastTip>8*6e4&&gap()>3*6e4)showPeek()}

 // ---- lesson pages: the idea, your own numbers, the real world, and a quiz that pays 5 crystals ----
 const earners=()=>s.owned.filter(o=>B[o.bid].rate>0),best=()=>earners().map(o=>[o,st(o)]).sort((a,b)=>b[1].rate-a[1].rate)[0],goodN=()=>s.owned.filter(o=>!(B[o.bid].rate>0)).length;
 const stored=()=>s.owned.reduce((a,o)=>a+(o.stored||0)+(o.safe||0),0),ups=()=>s.owned.reduce((a,o)=>a+Math.max(0,(o.level||1)-1),0);
 const LX={
  revenue:{you:()=>{const b=best();return b?`Your empire brings in <b>${$m(income())}</b> a minute. Your top earner is <b>${B[b[0].bid].name}</b> at <b>${$m(b[1].rate)}</b> a minute.`:'Buy a business and its earning rate shows here.'},real:"Apple brings in around $1 billion of revenue every day.",q:"What is revenue?",a:["Money a business brings in","Money left over after costs","Money a business owes"],why:"Revenue is everything coming in. What's left after costs is profit."},
  cashflow:{you:()=>`Your businesses are holding <b>${$m(stored())}</b> right now. You can't spend a penny of it until you collect.`,real:"Plenty of businesses that make a profit on paper still fail because they run out of cash.",q:"Your business has earned money you haven't collected. Can you spend it?",a:["No, collect it first","Yes, straight away","Only half of it"],why:"Money only counts once it's in your pocket. Collect first."},
  capacity:{you:()=>{const b=best();if(!b)return'Every business shows its max capacity.';const x=b[1];return`<b>${B[b[0].bid].name}</b> holds up to <b>${$m(x.hold)}</b>. At <b>${$m(x.rate)}</b> a minute, it's full in about <b>${dur(x.hold/x.rate*60)}</b>.`},real:"A restaurant can only serve as many people as it has seats, however good the food is.",q:"What happens when a business is full?",a:["It stops earning","It earns double","It closes for good"],why:"A full business stops earning until you collect or a manager steps in."},
  passive:{you:()=>`Right now your empire makes <b>${$m(income()*60)}</b> an hour, even while you sleep.`,real:"Rent from property and dividends from shares are two of the most common kinds of passive income.",q:"Which of these is passive income?",a:["Rent from a flat you own","Wages for working a shift","Winning a bet"],why:"Passive income keeps arriving without you working for it, like rent."},
  reinvest:{you:()=>`You own <b>${s.owned.length}</b> businesses. Every one of them was paid for by the ones before it.`,real:"Amazon spent years putting its profits back into growth instead of paying them out.",q:"You've made a profit. Reinvesting it means...",a:["Buying more things that earn","Keeping it in a drawer","Giving it all away"],why:"Reinvesting puts your profit to work so it earns even more."},
  roi:{you:()=>{const nb=nextBiz();return nb?`<b>${nb.name}</b> costs <b>${$m(nb.price)}</b> and earns <b>${$m(nb.rate)}</b> a minute, so it pays for itself in about <b>${dur(nb.price/nb.rate*60)}</b>.`:'Compare what things cost with how fast they pay you back.'},real:"Investors often compare deals by how many years each one takes to pay for itself.",q:"Upgrade A pays for itself in 1 hour. Upgrade B takes 5 hours. Which is the better return?",a:["Upgrade A","Upgrade B","They're the same"],why:"The faster your money comes back, the better the return."},
  opportunity:{you:()=>`You have <b>${$m(s.cash)}</b> to spend. Whatever you buy with it, you can't buy something else.`,real:"Going to university costs the fees, plus the wages you could have earned instead.",q:"You buy a Lemonade Stand instead of a Gift Kiosk. The kiosk you didn't buy is your...",a:["Opportunity cost","Revenue","Asset"],why:"What you give up by choosing something else is the opportunity cost."},
  compounding:{you:()=>`Your businesses have <b>${ups()}</b> upgrades between them, and each one multiplies what that business earns.`,real:"Albert Einstein is often said to have called compound interest the eighth wonder of the world, though there's no proof he ever said it.",q:"Growth on top of growth is called...",a:["Compounding","Inflation","Liquidity"],why:"Compounding is when what you've grown starts growing too."},
  diversify:{you:()=>`You run <b>${earners().length}</b> different earning businesses across <b>${new Set(s.owned.map(o=>B[o.bid].tier)).size}</b> tiers.`,real:"\"Don't put all your eggs in one basket\" is one of the oldest bits of investing advice.",q:"Why own lots of different businesses?",a:["If one struggles, the others keep earning","They cost less","Your threat drops to zero"],why:"Spreading out means one bad day doesn't sink you."},
  reputation:{you:()=>`Your threat is <b>${Math.round(threat())}%</b>, and <b>${goodN()}</b> good cause${goodN()===1?' is':'s are'} working to bring it down.`,real:"Companies spend millions on charity and community projects, partly to build trust in their name.",q:"What brings your threat down?",a:["Good causes","Shady deals","Upgrading risky businesses"],why:"Good causes protect your reputation and lower your threat."},
  risk:{you:()=>"Big Tony's deals pay back 3× but carry up to 65% threat. Margot's pay 1.4× with far less.",real:"Shares usually grow more than a savings account over time, but they can also fall.",q:"A deal pays more than the others. What usually comes with it?",a:["More risk","Less risk","No change"],why:"Bigger rewards almost always come with bigger risks."},
  legal:{you:()=>`You've been caught <b>${s.arrests||0}</b> time${(s.arrests||0)===1?'':'s'} so far.`,real:"Big companies keep whole teams of lawyers to make sure they follow the rules.",q:"What can breaking the rules cost a business?",a:["Fines, time and freedom","Nothing, if it's rich enough","Only a bit of reputation"],why:"Getting caught costs time, money and freedom, whoever you are."},
  delegation:{you:()=>mgrOn()?"Your manager is on duty, so full businesses keep earning while you're away.":"A manager keeps full businesses earning while you're away.",real:"Most big companies are run by thousands of people their founder has never met.",q:"Delegation means...",a:["Trusting others with the work","Doing everything yourself","Selling the business"],why:"Delegating frees you to grow instead of doing every job yourself."},
  salary:{you:()=>"Your manager takes a cut of what they earn you, and you keep the rest.",real:"For many businesses, paying staff is the single biggest cost.",q:"A manager costs you $10 and earns you $50. Worth it?",a:["Yes","No","Only on Mondays"],why:"If someone earns you more than they cost, hiring them pays."},
  scale:{you:()=>`You own <b>${s.owned.length}</b> businesses earning <b>${$m(income())}</b> a minute. A new one costs you far fewer minutes of income than your first did.`,real:"Supermarkets buy in huge amounts, so each item costs them less than it would cost a corner shop.",q:"Economies of scale means growing bigger makes each item...",a:["Cheaper","More expensive","Slower to make"],why:"The bigger you are, the cheaper each unit gets."},
  investing:{you:()=>{const g=s.gild?Object.keys(s.gild).length:0;return g?`<b>${g}</b> of your businesses ${g===1?'is':'are'} gilded and earn double forever.`:'Gild a business with gold and it earns double forever.'},real:"Over the long run, the stock market has grown despite crashes along the way.",q:"Investing means...",a:["Spending now to earn more later","Spending everything now","Hiding your money"],why:"Investing gives up a little today for a lot more tomorrow."},
  assets:{you:()=>`You have <b>${Math.floor(s.gold||0).toLocaleString('en-US')}</b> gold in your vault.`,real:"Central banks around the world hold thousands of tonnes of gold in reserve.",q:"Which of these is an asset?",a:["Gold you own","Money you owe","An unpaid bill"],why:"An asset is something you own that holds its value."},
  networth:{you:()=>`Your net worth is <b>${$m(nw())}</b>, but only <b>${$m(s.cash)}</b> of that is cash.`,real:"Most of a billionaire's wealth is usually in company shares, not cash in the bank.",q:"Net worth is...",a:["The value of everything you own","Just your cash","This month's income"],why:"Net worth counts everything, not just the cash in your pocket."},
  liquidity:{you:()=>`You can spend <b>${$m(s.cash)}</b> right now, out of <b>${$m(nw())}</b> in total.`,real:"A house can be worth a lot, but it can take months to sell.",q:"Which is the most liquid?",a:["Cash","A house","A factory"],why:"Cash is the most liquid. You can spend it straight away."},
  expansion:{you:()=>{const w=(s.wopen||0)+1;return`You've opened <b>${w}</b> world${w===1?'':'s'} so far.`},real:"Coca-Cola is sold in more than 200 countries and territories.",q:"Moving into a new market brings...",a:["New customers and new risks","Guaranteed profit","Lower threat"],why:"Expansion means new chances, and new risks to manage."},
  luck:{you:()=>`Your daily chance streak is <b>${(s.dc&&s.dc.streak)||0}</b> day${((s.dc&&s.dc.streak)||0)===1?'':'s'}.`,real:"Casinos are designed so that over time, the house always wins.",q:"What wins over time?",a:["Strategy","Luck","Neither"],why:"Luck helps now and then. Strategy wins in the end."},
  philanthropy:{you:()=>`You fund <b>${goodN()}</b> good cause${goodN()===1?'':'s'}.`,real:"More than 200 of the world's richest people have signed the Giving Pledge, promising to give most of their wealth away.",q:"Philanthropy means...",a:["Giving to help others","Avoiding tax","Buying out rivals"],why:"Philanthropy is giving to help others, and it builds trust."},
  rest:{you:()=>`While you rest, your empire makes <b>${$m(income()*60)}</b> an hour, up to what it can hold.`,real:"Studies link a good night's sleep with better decisions.",q:"Does your empire keep earning while you're away?",a:["Yes, up to what it can hold","No, never","Only if you pay crystals"],why:"Your businesses keep earning until they're full."},
  legacy:{you:()=>s.tril?`You reached $1 trillion${s.tril.n?` as Trillionaire #${s.tril.n}`:''}.`:'Reach $1 trillion to make your mark.',real:"Many founders are remembered far more for what they built than for how much money they made.",q:"Your legacy is...",a:["What you built and how you built it","How much cash you have","Your threat level"],why:"Money comes and goes. What you built stays."}};
 // ---- Level 2: the same lessons, harder questions (four answers, applied to a situation). The first answer is the right one ----
 const LX2={
  revenue:{q:"A café takes $2,000 on Saturday and spends $1,500 on staff and coffee. What was its revenue?",a:["$2,000","$500","$1,500","$3,500"],why:"Revenue is everything that comes in, before any costs. The $500 left over is profit."},
  cashflow:{q:"A shop is owed $50,000 by customers but has $200 in the bank, and rent of $3,000 is due tomorrow. What's its problem?",a:["Cash flow: the money isn't in yet","Revenue: it isn't selling enough","Capacity: it's too full","None: it's owed plenty"],why:"Money you're owed can't pay tomorrow's bills. That's a cash flow problem, even for a busy business."},
  capacity:{q:"A business earns $100 a minute and holds $6,000. You check it once every 2 hours. How much do you miss each time?",a:["$6,000","Nothing","$12,000","$600"],why:"It fills in 60 minutes, so for the second hour it earns nothing. That's $6,000 missed. More capacity, or collecting sooner, fixes it."},
  passive:{q:"Which of these is the most passive?",a:["Shares that pay a dividend every year","Driving a taxi","Selling things at a market every weekend","Freelance design work"],why:"Dividends arrive whether you work or not. The others stop the moment you stop working."},
  reinvest:{q:"Two bosses both make $1,000 profit a month. One spends it; the other buys a business that earns $100 a month with it each time. After a year, who earns more each month?",a:["The one who reinvests","The one who spends","They earn the same","Neither earns anything"],why:"Reinvesting adds a new earner every month, so the reinvestor's income keeps climbing."},
  roi:{q:"You spend $500 and it earns you $50 a minute. How long until it has paid for itself?",a:["10 minutes","50 minutes","5 minutes","1 hour"],why:"$500 ÷ $50 a minute = 10 minutes. After that, everything it earns is profit."},
  opportunity:{q:"You can earn $40 working a shift or go to a free concert. What does the concert really cost you?",a:["$40","Nothing, it's free","The ticket price","The bus fare only"],why:"The concert costs the $40 you'd have earned instead. That's its opportunity cost."},
  compounding:{q:"Two businesses start at $100 a minute. One adds $10 every hour; the other grows by 10% every hour. Which earns more after a long time?",a:["The one growing by 10%","The one adding $10","They stay the same","Whichever started first"],why:"A percentage grows on top of what you've already grown. That's compounding, and over time it pulls far ahead."},
  diversify:{q:"Which empire is the safest if one industry crashes?",a:["Five businesses in five different industries","Five businesses all in one industry","One huge business","All your money in cash"],why:"Spread across different industries, one crash only hurts one part of your empire."},
  reputation:{q:"A company's factory is caught polluting a river. What's the biggest long-term cost?",a:["Customers stop trusting it","The cost of the clean-up","A one-off fine","Nothing, people forget"],why:"Fines are paid once, but lost trust keeps costing sales for years."},
  risk:{q:"Deal A pays 1.4× with almost no risk. Deal B pays 3× but you might lose it all. When is Deal B the smarter choice?",a:["When you can afford to lose the stake","Always, it pays more","Never","When you need the money tomorrow"],why:"Only take a big risk with money you can afford to lose."},
  legal:{q:"A shortcut saves a company $1 million but breaks the law, and the fine is $5 million if caught. Is it worth it?",a:["No, the risk and fine outweigh the saving","Yes, it might not get caught","Yes, it saves $1 million","Only if the boss agrees"],why:"The possible cost is far bigger than the saving, and that's before the damage to its name."},
  delegation:{q:"You spend 3 hours a day on a task someone else could do for $30 an hour. Your own time earns you $200 an hour. What should you do?",a:["Delegate it","Keep doing it yourself","Stop the task completely","Do it at night instead"],why:"Paying $90 to free up time worth $600 is a great trade."},
  salary:{q:"A manager costs $2,000 a month and lets your business earn $1,500 more. Should you keep them?",a:["No, they cost more than they bring in","Yes, managers always pay","Yes, but only half the time","It makes no difference"],why:"Keep staff who earn you more than they cost. This one loses you $500 a month."},
  scale:{q:"A factory costs $10,000 a month to run. It makes 1,000 toys or 10,000 toys. What happens to the cost of each toy?",a:["It drops from $10 to $1","It stays the same","It rises","It doubles"],why:"The same cost spread over more toys makes each one cheaper. That's economies of scale."},
  investing:{q:"Spending 100 gold doubles a business's earnings forever. When is the best time to do it?",a:["As early as you can","Right before you stop playing","Never, gold is for keeping","Only on your weakest business"],why:"The sooner you invest, the longer the extra earnings keep coming."},
  assets:{q:"Which of these is a liability, not an asset?",a:["A loan you have to pay back","A house you own","Gold in a vault","Shares in a company"],why:"A liability is something you owe. Assets are things you own that hold their value."},
  networth:{q:"You own a $300,000 house, have $20,000 in cash and owe $250,000 on the house. What's your net worth?",a:["$70,000","$320,000","$300,000","$20,000"],why:"Add up what you own ($320,000), then take away what you owe ($250,000)."},
  liquidity:{q:"You're worth $2 million, almost all in a factory, and you need $10,000 by Friday. What's your problem?",a:["Liquidity","Net worth","Revenue","Capacity"],why:"You're rich on paper, but the money is stuck in the factory. You're short of liquid cash."},
  expansion:{q:"A restaurant chain opens in a new country. Which risk is NEW for it?",a:["Different tastes, rules and rivals","Paying its staff","Buying ingredients","Customers being hungry"],why:"A new market brings things the chain hasn't faced before: new customers, new rules and new competitors."},
  luck:{q:"A player wins the daily chance three days running. What's the smartest thing to do next?",a:["Stick to a plan; luck evens out","Bet everything on it again","Expect to win every day now","Stop playing completely"],why:"A lucky streak doesn't change the odds. Strategy is what lasts."},
  philanthropy:{q:"Why do big companies often fund charities?",a:["To help, and to build trust in their name","Because the law makes them","To hide their profits","It doesn't help them at all"],why:"Giving helps people, and it also builds a reputation that customers trust."},
  rest:{q:"Your empire fills up in 4 hours, and you sleep for 8. What's the smartest move?",a:["Hire a manager or grow capacity before bed","Stay up all night","Sell everything first","Nothing, it can't be helped"],why:"Plan ahead so your empire keeps earning for the whole time you're away."},
  legacy:{q:"Two founders each make $1 billion. One built a company that still helps people; the other made it all in one lucky trade. Who leaves the bigger legacy?",a:["The one who built something lasting","The lucky trader","They're the same","Whoever spends more"],why:"A legacy is what you build and leave behind, not just the number in the bank."}};
 // what Mr Tycoon says under 'In your empire' and 'In the real world', different for every lesson
 const LSAY={"revenue": ["Every minute, that number ticks up. Lovely sound.", "Same idea, just a lot more lemonade."], "cashflow": ["Go on, collect it. It's no use sitting there.", "Rich on paper, broke at the till. Don't be that boss."], "capacity": ["A full business is a lazy business. Keep it moving.", "Even the best restaurant only has so many tables."], "passive": ["Money while you sleep. My favourite kind.", "The trick is getting money to work so you don't have to."], "reinvest": ["Every one of them bought the next. That's the snowball.", "Feed the machine and it grows. Simple as that."], "roi": ["Fast payback, then it's pure profit. Do the maths.", "The pros always ask: how long until I get it back?"], "opportunity": ["Choose wisely. Every yes is a no to something else.", "Nothing's free, boss. Not even free things."], "compounding": ["Growth on growth. Give it time and watch it fly.", "Start early. Time is what makes it magic."], "diversify": ["Spread it out and one bad day won't sink you.", "Plenty of baskets. Keep that in mind."], "reputation": ["Keep that threat down. People are watching.", "Trust takes years to build and a day to lose."], "risk": ["Check the risk before you check the reward.", "Bigger payday, bigger danger. Every time."], "legal": ["Keep that number as low as you can, boss.", "Crime doesn't pay. Well, not for long."], "delegation": ["Let others do the work. You do the growing.", "Nobody builds an empire on their own."], "salary": ["Good staff pay for themselves. Bad ones don't.", "Pay people well, and make sure they earn it."], "scale": ["The bigger you get, the cheaper growth gets.", "Bulk buying. The oldest trick in the shop."], "investing": ["Spend a little now, earn a lot later.", "Patient money is the richest money."], "assets": ["Gold doesn't go out of fashion, boss.", "Own things that hold their value."], "networth": ["Cash is just the tip of the iceberg.", "The rich own things. Not just cash."], "liquidity": ["Keep some cash handy for the good deals.", "Worth a fortune, can't buy lunch. It happens."], "expansion": ["New lands, new customers, new trouble.", "Grow outwards, but look before you leap."], "luck": ["Luck's nice. A plan is better.", "Even casinos don't trust luck. They trust maths."], "philanthropy": ["Give a little back. It pays in ways you'd not expect.", "The more you give, the more people trust you."], "rest": ["Go on, take a break. The money won't mind.", "A rested boss makes better calls."], "legacy": ["Build something they'll talk about.", "What you leave behind matters more than what you keep."]},LFACE={"legal": ["worried", "thinking"], "reputation": ["thinking", "wink"], "risk": ["thinking", "worried"], "rest": ["happy", "wink"], "philanthropy": ["happy", "proud"], "legacy": ["proud", "thinking"], "luck": ["wink", "thinking"], "liquidity": ["thinking", "surprised"], "compounding": ["surprised", "proud"], "opportunity": ["thinking", "wink"]};
 // ---- Level 3 (Expert): numbers and trade-offs. Level 4 (Master): judgement calls with no easy answer. The first answer is the right one ----
 const LX3={
  revenue:{q:"A shop sells 400 coffees at $3 and 100 cakes at $4. Costs are $1,200. What's its revenue?",a:["$1,600","$400","$1,200","$2,800"],why:"400 × $3 + 100 × $4 = $1,600. Costs don't come off revenue; they come off profit."},
  cashflow:{q:"You earn $9,000 a month but customers pay 60 days late, and rent of $5,000 is due on the 1st. In your first month, what do you need?",a:["$5,000 saved to cover the gap","Nothing, you're profitable","A cheaper coffee machine","More customers"],why:"Profitable on paper, but the cash arrives two months late. You need a buffer to bridge it."},
  capacity:{q:"A business earns $50 a minute and holds $15,000. You can check it every 4 hours. Which upgrade helps most?",a:["Bigger capacity","Faster earnings","Neither, it's fine","A cheaper manager"],why:"It fills in 5 hours, so it's nearly full when you check. More capacity lets it keep earning between visits; faster earnings would just fill it sooner."},
  passive:{q:"Job A pays $100 an hour while you work. Asset B costs $50,000 and pays $40 an hour forever. After how many hours of B have you got your money back?",a:["1,250 hours","500 hours","40 hours","Never"],why:"$50,000 ÷ $40 = 1,250 hours. After that, B pays you whether you're working or not."},
  reinvest:{q:"You make $1,000 profit and can buy a $1,000 machine that adds $100 profit a month. How long until the machine has paid for itself?",a:["10 months","1 month","100 months","It never does"],why:"$1,000 ÷ $100 = 10 months. After that, every month is extra profit you can reinvest again."},
  roi:{q:"Upgrade A costs $200 and adds $20 a minute. Upgrade B costs $900 and adds $60 a minute. Which pays back faster?",a:["A (10 minutes vs 15)","B, it adds more","They're the same","Can't tell"],why:"A: $200 ÷ $20 = 10 min. B: $900 ÷ $60 = 15 min. Bigger isn't always better value."},
  opportunity:{q:"You can keep $10,000 in cash, or put it in a business earning $500 a month. What does holding the cash cost you over a year?",a:["$6,000 of missed earnings","Nothing, cash is safe","$10,000","$500"],why:"$500 × 12 = $6,000. Idle money has a cost: what it could have been earning."},
  compounding:{q:"$1,000 grows 10% a year. Roughly how much is it after 7 years?",a:["About $2,000","$1,700","$1,070","$7,000"],why:"Growth on growth: 1.1⁷ is about 1.95. That's the rule of 72: 72 ÷ 10 ≈ 7 years to double."},
  diversify:{q:"You own 3 businesses. One makes 80% of your income. Which risk is biggest?",a:["If that one fails, most of your income goes","Too many businesses","Not enough threat","The other two growing"],why:"Concentration risk: one failure hits almost everything. Growing the other two spreads it out."},
  reputation:{q:"A scandal knocks 20% off a company's sales for 3 years. It earned $10M a year. What did the scandal really cost?",a:["About $6M in lost sales","Nothing, it recovered","$2M once","$20M"],why:"20% × $10M × 3 years = $6M. Reputation damage keeps costing long after the headlines stop."},
  risk:{q:"A bet pays $1,000 with a 30% chance, or nothing. What's it worth on average?",a:["$300","$1,000","$700","$30"],why:"Expected value = chance × payout = 0.3 × $1,000 = $300. Only pay less than that to take it."},
  legal:{q:"A shortcut saves $2M. There's a 25% chance of a $10M fine. Is it worth it on average?",a:["No: the expected fine is $2.5M","Yes: it saves $2M","Yes: 75% you're fine","It's exactly even"],why:"25% × $10M = $2.5M expected cost, more than the $2M saving, and that's before the reputation damage."},
  delegation:{q:"Your time earns $500 an hour. A task takes you 4 hours, or an assistant 6 hours at $40 an hour. Who should do it?",a:["The assistant","You, you're faster","Nobody","Split it 50/50"],why:"Assistant: 6 × $40 = $240. You: 4 hours of $500 time = $2,000. Delegating saves $1,760 of value."},
  salary:{q:"Two managers: A costs 20% of extra earnings; B costs 35% but works twice as long. Over a day, who leaves you more money?",a:["B, they cover twice the time","A, a smaller cut","They're the same","Neither"],why:"A keeps you 80% of half a day's overflow (40%); B keeps you 65% of a full day (65%). Coverage can matter more than the cut."},
  scale:{q:"Fixed costs are $50,000 a month and each item costs $5 to make. What's the cost per item at 10,000 items?",a:["$10","$5","$50","$15"],why:"($50,000 + 10,000 × $5) ÷ 10,000 = $10. At 50,000 items it drops to $6. That's economies of scale."},
  investing:{q:"Gilding doubles a business's earnings. Your two options earn $100 and $400 a minute. Which should you gild first?",a:["The $400 one","The $100 one","Whichever is cheaper to run","Neither, keep the gold"],why:"Doubling $400 adds $400 a minute; doubling $100 adds only $100. Gild your best earners first."},
  assets:{q:"A car costs $30,000 and loses 15% of its value a year. Is it an asset for an investor?",a:["No, it loses value","Yes, you own it","Only if it's red","Yes, cars are assets"],why:"An investor's asset should hold or grow its value, or earn money. A car that shrinks 15% a year does neither."},
  networth:{q:"You own $500k of businesses and $80k cash, and owe $200k. You pay off $50k of debt with cash. What's your net worth now?",a:["$380k, unchanged","$330k","$430k","$580k"],why:"Before: $580k − $200k = $380k. After: $530k − $150k = $380k. Paying debt with cash doesn't change your net worth."},
  liquidity:{q:"Which is the most liquid?",a:["$50,000 in a bank account","A $50,000 factory","$50,000 of rare art","A $50,000 share in a private company"],why:"Liquidity is how fast you can turn something into cash without losing value. Bank money is already cash."},
  expansion:{q:"Opening abroad costs $5M and adds $1M a year. Staying home and upgrading costs $2M and adds $600k a year. Which pays back faster?",a:["Upgrading at home (3.3 years vs 5)","Going abroad","The same","Can't tell"],why:"Home: $2M ÷ $600k ≈ 3.3 years. Abroad: $5M ÷ $1M = 5 years. Expansion can still be right, but it's slower here."},
  luck:{q:"A coin has landed heads 6 times in a row. What's the chance of heads next?",a:["50%","Less than 50%","More than 50%","Close to 0%"],why:"Each flip is independent. Past luck doesn't change the odds: that's the gambler's fallacy."},
  philanthropy:{q:"Giving $1M to charity cuts your threat enough to avoid one $3M fine a year. What's the net effect each year?",a:["+$2M better off","−$1M worse off","No difference","+$3M"],why:"You spend $1M but avoid $3M of losses, so you come out $2M ahead, and people get helped too."},
  rest:{q:"Your empire holds 6 hours of earnings. You'll be offline for 10 hours. What fraction of those hours earn money without a manager?",a:["60%","100%","40%","0%"],why:"It earns for 6 of the 10 hours, then sits full. A manager or more capacity covers the other 4."},
  legacy:{q:"A founder can sell for $100M today, or build for 10 more years with a 50% chance of $500M and 50% of $50M. What's the expected value of building?",a:["$275M","$500M","$100M","$50M"],why:"0.5 × $500M + 0.5 × $50M = $275M. Higher on average, but riskier. Legacy decisions weigh both."}};
 const LX4={
  revenue:{q:"Revenue doubled this year, but profit fell. What's the most likely cause?",a:["Costs grew faster than revenue","Customers stopped buying","Prices were too high","Nothing, that's impossible"],why:"Revenue is only half the story. If costs outpace it, you can grow and still earn less."},
  cashflow:{q:"A fast-growing business keeps running out of cash despite record sales. What's the classic fix?",a:["Get paid sooner or arrange a credit line","Sell more","Cut prices","Hire more salespeople"],why:"Growth eats cash: you pay costs before customers pay you. Shorten payment terms or line up financing."},
  capacity:{q:"Every one of your businesses is full whenever you check. What's the smartest next move?",a:["Raise capacity or get a manager before buying more","Buy another business","Lower your threat","Check less often"],why:"Full businesses waste earnings. Fix the leak first; buying more just adds more businesses sitting full."},
  passive:{q:"Which statement about passive income is most accurate?",a:["It takes active work up front to build","It needs no work, ever","It's always risk-free","It's only for the rich"],why:"Passive income comes from assets someone built or bought. The work comes first."},
  reinvest:{q:"When should a business stop reinvesting and start paying out?",a:["When new investments no longer earn enough","Never","As soon as it's profitable","When the owner is bored"],why:"Reinvest while each dollar earns more inside the business than outside it. When returns fall, pay out."},
  roi:{q:"An upgrade has great ROI but takes 10 hours, during which the business earns nothing. When might you skip it?",a:["When you need that business's cash right now","Never, ROI is everything","When it's cheap","When the business is new"],why:"Downtime has a cost. ROI on paper doesn't help if the pause leaves you short when you need the money."},
  opportunity:{q:"You have time for one: tap for goodwill, run a shady deal, or upgrade your best earner. How should you choose?",a:["Pick what adds the most value for the time","Always tap","Always the deal","Whatever's quickest"],why:"Opportunity cost applies to time too. Compare what each option adds, not just whether it's positive."},
  compounding:{q:"Which habit compounds best over a year of play?",a:["Reinvesting a little every day","One big spend at the end","Saving cash and never spending","Only buying when bored"],why:"Small, steady reinvestment compounds. Each upgrade earns money that funds the next one sooner."},
  diversify:{q:"Diversifying always lowers risk. True?",a:["Not if you spread into things you don't understand","True, always","True, but only for gold","False, it raises risk"],why:"Diversify into what you know. Spreading into unfamiliar businesses can add risk instead of removing it."},
  reputation:{q:"A rival is caught cheating and loses customers. What's the best long-term play?",a:["Win customers on trust and quality","Copy the cheating, more carefully","Mock them in ads","Do nothing ever"],why:"Their loss of trust is your opening. Earning that trust is what keeps those customers."},
  risk:{q:"Two players take the same 50/50 bets. One bets 5% of their cash each time, the other 50%. Who's more likely to still be playing in a year?",a:["The 5% bettor","The 50% bettor","Both the same","Neither"],why:"Bet sizing matters as much as odds. A run of bad luck can wipe out a big bettor; small bets survive it."},
  legal:{q:"A shady deal pays well and the odds of getting caught look low. What's the hidden risk?",a:["Your threat stays up, so other risks pile on","None, low odds are safe","The money is fake","Contacts stop texting"],why:"Low odds don't mean no risk, and while the deal runs your good causes can't cover you."},
  delegation:{q:"You've hired a manager. What should you still do yourself?",a:["Decide where to invest","Collect every coin by hand","Watch them every minute","Nothing at all"],why:"Delegate the routine; keep the decisions that shape the business."},
  salary:{q:"Paying staff more than rivals is always wasteful. True?",a:["False, if it keeps your best people","True","True for managers only","False, pay is never a cost"],why:"Losing a great person costs hiring, training and lost output. Fair pay is often the cheaper option."},
  scale:{q:"When can getting bigger make each unit MORE expensive?",a:["When the business becomes hard to manage","Never","Always","Only on islands"],why:"Diseconomies of scale: past a point, coordination, bureaucracy and slow decisions push costs back up."},
  investing:{q:"You have gold for one gild. Business A is your top earner but is often full; B earns slightly less and is rarely full. Which should you gild?",a:["B, its extra earnings actually get collected","A, it earns most","Neither","Whichever looks nicer"],why:"Doubling earnings that hit the cap wastes the boost. Gild where the extra money will really arrive."},
  assets:{q:"When can an asset become a liability?",a:["When it costs more to keep than it brings in","Never","When it's expensive","When you own too many"],why:"An empty factory with big running costs is technically owned, but it drains money every month."},
  networth:{q:"Why can net worth be misleading?",a:["It ignores whether you can access the money","It's always wrong","It counts gold twice","It doesn't include cash"],why:"A big net worth tied up in things you can't sell quickly won't pay tomorrow's bills."},
  liquidity:{q:"When is low liquidity a good trade-off?",a:["When the asset earns much more and you won't need the cash soon","Never","Always","When you're in a rush"],why:"Locking money up can pay off, as long as you've kept enough cash for surprises."},
  expansion:{q:"What should you do before opening on a new island?",a:["Make sure your current businesses run well without you","Sell everything first","Max your threat","Buy every business at once"],why:"Expansion stretches attention and cash. Make the core solid so it keeps earning while you build the new one."},
  luck:{q:"How should a smart player treat a lucky windfall?",a:["Invest it in what already works","Spend it all on risky bets","Expect another one","Ignore it"],why:"Luck can't be repeated, but turning it into lasting income can."},
  philanthropy:{q:"What makes giving most effective for a business?",a:["Sustained support for causes that fit its values","One big flashy donation","Giving only when caught","Never mentioning it"],why:"Consistent, genuine giving builds trust that lasts. One-off stunts are quickly forgotten."},
  rest:{q:"Which shows the best balance between playing and resting?",a:["Set things up to earn while you're away","Play every hour","Never log in","Collect by hand at 3am"],why:"The best empires run without you. Good setup turns your time off into earning time."},
  legacy:{q:"In the end, what's the best measure of a tycoon's success?",a:["What they built and how they built it","Only their net worth","How many rivals they beat","How fast they got rich"],why:"Money is the score, but legacy is what you leave behind: what you built, who you helped and how you did it."}};
 // ---- Level 2 lessons ask five questions: the one in LX2 plus these four. The first answer is the right one ----
 const LX2B={
  revenue:[
   {q:"A lemonade stand sells 50 cups at $2. What's its revenue?",a:["$100","$50","$52","$25"],why:"Revenue = cups sold × price = 50 × $2 = $100."},
   {q:"Which of these is NOT revenue for a bakery?",a:["A bank loan","Selling bread","Selling cakes","A catering order"],why:"A loan is borrowed money you must pay back. Revenue comes from selling what you make."},
   {q:"Revenue went up, but the owner has less money at the end of the month. How?",a:["Costs went up even more","Revenue can't go up","Customers paid too early","The prices were too low to count"],why:"Revenue is only what comes in. If costs grow faster, there's less left over."},
   {q:"A gym has 200 members paying $30 a month. What's its monthly revenue?",a:["$6,000","$230","$3,000","$600"],why:"200 × $30 = $6,000 coming in every month, before any costs."}],
  cashflow:[
   {q:"Which business is most likely to run short of cash?",a:["One whose customers pay months later","One paid upfront in cash","One with savings in the bank","One with few bills"],why:"When money comes in late but bills go out now, the gap has to be covered somehow."},
   {q:"What does 'cash flow' track?",a:["Money moving in and out over time","Only total sales","How much stock you hold","The value of your buildings"],why:"Cash flow is the timing of money in and money out, not just the totals."},
   {q:"A builder gets paid when a job ends but pays workers every week. What should they do?",a:["Ask for part of the payment upfront","Take on bigger jobs","Pay workers less often","Ignore it, it evens out"],why:"Deposits and stage payments bring cash in sooner, so the weekly bills are covered."},
   {q:"In the game, why collect cash from businesses often?",a:["So the money can be spent and earn more","Collecting raises your threat","It makes businesses fuller","It doesn't matter at all"],why:"Cash sitting in a business can't be reinvested. Collect it and put it to work."}],
  capacity:[
   {q:"A business holds $1,000 and earns $100 a minute. How long until it's full?",a:["10 minutes","100 minutes","1 minute","1,000 minutes"],why:"$1,000 ÷ $100 a minute = 10 minutes. After that it stops earning."},
   {q:"A pizza shop has 10 seats and a queue out the door every night. What's limiting it?",a:["Capacity","Revenue","Reputation","Luck"],why:"Demand is there; the shop simply can't serve more people. More capacity means more sales."},
   {q:"What happens to a full business in the game?",a:["It stops earning until you collect","It earns double","It closes for good","It raises your threat"],why:"A full till earns nothing more. Collect or upgrade capacity to keep it going."},
   {q:"You're going to bed for 8 hours. Which business wastes the most?",a:["The one that fills in 1 hour","The one that fills in 10 hours","The one that fills in 8 hours","They all waste the same"],why:"The 1-hour one sits full for 7 hours, earning nothing. That's where capacity or a manager helps most."}],
  passive:[
   {q:"Which of these is passive income?",a:["Rent from a flat you own","Wages from a shift","Tips while waiting tables","Pay for a freelance job"],why:"Rent keeps coming without you working each hour. The others stop when you stop."},
   {q:"What's the catch with most passive income?",a:["You usually need money or work up front","It's illegal","It never pays","It only works at night"],why:"Someone has to build or buy the asset first. The passive part comes after."},
   {q:"In the game, what earns while you're offline?",a:["Your businesses, until they're full","Only taps","Nothing at all","Only gold"],why:"Businesses keep earning until they hit capacity. That's your passive income."},
   {q:"A YouTuber makes a video once and it earns ads for years. What kind of income is that?",a:["Passive income","A salary","A loan","A one-off sale"],why:"The work was done once; the money keeps coming. That's passive."}],
  reinvest:[
   {q:"You earn $500. Which choice is reinvesting?",a:["Buying a machine that makes more","Buying a new phone","Keeping it under the bed","Giving it all away"],why:"Reinvesting means putting profit back into things that earn more."},
   {q:"Why do big companies often reinvest most of their profit?",a:["To grow faster","Because they have to by law","To lower their sales","To avoid customers"],why:"Profit put back in builds more capacity, more products and more earnings."},
   {q:"In the game, what's a good use of spare cash?",a:["Upgrading your best earners","Letting it pile up","Waiting for it to double itself","Ignoring your businesses"],why:"Upgrades raise earnings, which pays for the next upgrade sooner."},
   {q:"Two players earn the same. One reinvests every hour, the other once a day. Who grows faster?",a:["The hourly reinvester","The daily one","They grow the same","Neither grows"],why:"Reinvesting sooner means the new earnings start sooner, and they stack up."}],
  roi:[
   {q:"An upgrade costs $100 and earns you $10 a minute more. How long to pay back?",a:["10 minutes","100 minutes","1 minute","It never does"],why:"$100 ÷ $10 = 10 minutes. After that, it's pure gain."},
   {q:"What does ROI stand for?",a:["Return on investment","Rate of income","Risk of interest","Reward over inflation"],why:"Return on investment: what you get back compared with what you put in."},
   {q:"Which has better ROI: spend $50 to earn $25, or spend $500 to earn $100?",a:["$50 to earn $25 (50%)","$500 to earn $100","They're the same","Can't compare"],why:"$25 ÷ $50 = 50%. $100 ÷ $500 = 20%. Smaller can be better value."},
   {q:"Why compare ROI before buying?",a:["To spend money where it earns most","To spend the most money","To lower your threat","To buy the shiniest thing"],why:"Every dollar can only be spent once. ROI shows which choice earns most for it."}],
  opportunity:[
   {q:"You spend Saturday at a party instead of a $100 shift. What's the opportunity cost?",a:["The $100 you didn't earn","Nothing","The cost of the party","Sunday"],why:"Opportunity cost is what you give up by choosing something else."},
   {q:"You buy upgrade A. What's the opportunity cost?",a:["The upgrade B you couldn't afford","Nothing, you got A","The time it took","Your threat"],why:"Money spent on A can't also be spent on B. The best option you gave up is the real cost."},
   {q:"Why can keeping lots of cash be costly?",a:["It could be earning more elsewhere","Cash disappears","It raises your threat","It's illegal"],why:"Idle cash has an opportunity cost: everything it could have earned."},
   {q:"A shop owner spends 3 hours doing their own accounts instead of selling. What's the hidden cost?",a:["The sales they could have made","Nothing, it was free","The pen they used","A bigger tax bill"],why:"Time is a resource too. Doing one thing means not doing another."}],
  compounding:[
   {q:"$100 grows 10% a year. How much after 2 years?",a:["$121","$120","$110","$200"],why:"Year 1: $110. Year 2: 10% of $110 is $11, so $121. Growth on growth."},
   {q:"Why does compounding feel slow at first?",a:["The growth builds on a small amount","It doesn't work early","Banks hold it back","It only works for the rich"],why:"Early growth is small because the base is small. It speeds up as the base grows."},
   {q:"Which grows more over 20 years: starting at 20 or starting at 30?",a:["Starting at 20","Starting at 30","The same","It depends on luck"],why:"Ten extra years of compounding can matter more than how much you start with."},
   {q:"In the game, what compounds?",a:["Earnings spent on upgrades that earn more","Your threat","Plot sizes","The clock"],why:"Upgrades raise earnings, which fund more upgrades sooner. That loop is compounding."}],
  diversify:[
   {q:"A farmer grows only one crop and a disease wipes it out. What would have helped?",a:["Growing several crops","Growing more of the same crop","Raising prices","Buying a bigger tractor"],why:"Different crops don't all fail at once. That's diversifying."},
   {q:"What does diversifying protect you from?",a:["One failure hurting everything","All risk forever","Paying tax","Customers"],why:"Spread out, one bad result only hits part of your income."},
   {q:"Which owner is most diversified?",a:["Owns a café, a gym and a laundry","Owns three cafés on one street","Owns one huge café","Owns no businesses"],why:"Different kinds of business react differently to bad times."},
   {q:"In the game, why own businesses on different islands?",a:["More income streams to grow","It lowers taps","It makes gold cheaper","It's required to collect"],why:"More businesses in more places means more ways to earn."}],
  reputation:[
   {q:"A restaurant gets a viral bad review. What's most likely?",a:["Fewer customers for a while","More customers forever","Nothing changes","Lower rent"],why:"Reputation shapes whether people trust you. Damage drives customers away."},
   {q:"How do businesses build a good reputation?",a:["Treating customers well, consistently","One big advert","Lowering prices once","Hiding problems"],why:"Trust grows slowly from many good experiences."},
   {q:"In the game, what helps your reputation with the police?",a:["Good causes","Shady deals","Full businesses","Tapping fast"],why:"Good causes lower your threat, making it less likely you get caught."},
   {q:"Why do brands care about what they're linked to?",a:["Bad links can hurt their name","They don't care","It changes their taxes","It raises their prices"],why:"People judge you by the company you keep."}],
  risk:[
   {q:"Which is the riskier choice?",a:["Putting all your savings in one new idea","Keeping half in the bank","Spreading money across several ideas","Saving a little each month"],why:"Everything on one uncertain bet means one bad result can wipe you out."},
   {q:"Why do riskier investments usually offer bigger rewards?",a:["To tempt people to take the risk","Because they always win","Because they're illegal","They don't"],why:"People need a bigger possible payout to accept a bigger chance of losing."},
   {q:"What's a sensible rule for risky bets?",a:["Only risk what you can afford to lose","Bet everything to win big","Never take any risk","Bet more after you lose"],why:"If losing wouldn't ruin you, you can survive a bad result and try again."},
   {q:"In the game, what's the risk of a shady deal?",a:["Getting caught and losing time and money","None at all","Your businesses grow","Gold disappears forever"],why:"The payout is tempting, but a raid can put you in jail and cost you."}],
  legal:[
   {q:"A shop sells fake brand-name goods to save money. What's the risk?",a:["Fines and losing the business","Nothing, everyone does it","Better reviews","Lower rent"],why:"Breaking the law can cost far more than the shortcut saves."},
   {q:"Why do businesses follow safety rules even when it costs money?",a:["Accidents and fines cost much more","They have nothing better to do","It increases sales directly","Rules are optional"],why:"Rules protect people, and breaking them risks huge costs and lost trust."},
   {q:"In the game, what happens when you get caught?",a:["You go to jail and lose earning time","You earn double","Nothing","Your threat goes up forever"],why:"Jail stops you playing for a while. That's lost earning time."},
   {q:"What's the best way to stay out of trouble in the game?",a:["Keep your threat low with good causes","Do more shady deals","Never collect cash","Ignore the threat meter"],why:"Good causes lower your threat, so raids are less likely."}],
  delegation:[
   {q:"A busy owner hires someone to answer emails. Why might that pay off?",a:["The owner can focus on growing the business","Emails stop coming","It costs nothing","The owner can stop working forever"],why:"Delegating routine work frees your time for the decisions that matter most."},
   {q:"What should you delegate first?",a:["Repeated tasks someone else can do well","Your biggest decisions","Nothing ever","Everything at once"],why:"Routine tasks are easiest to hand over; key decisions stay with you."},
   {q:"In the game, what does a manager do?",a:["Keeps businesses earning while you're away","Doubles your taps","Lowers your threat","Builds new islands"],why:"A manager keeps earning going past full, so your time away still pays."},
   {q:"Why do some owners struggle to grow?",a:["They try to do every job themselves","They hire too well","They have too much time","They delegate decisions"],why:"One person has limited hours. Growth needs other people's help."}],
  salary:[
   {q:"Why pay good staff a fair wage?",a:["They stay longer and work better","It's always cheaper to pay less","Pay doesn't matter","To raise prices"],why:"Replacing people is costly. Fair pay keeps good people."},
   {q:"A manager costs $100 a day and brings in $300 more. Worth it?",a:["Yes, you're $200 better off","No, they cost money","Only on weekends","Can't tell"],why:"$300 − $100 = $200 extra a day. A good hire pays for themselves."},
   {q:"What's a salary?",a:["A fixed amount paid regularly for work","A one-off bonus","Profit from shares","A loan"],why:"A salary is regular, set pay, often monthly."},
   {q:"In the game, what does a manager's cut mean?",a:["They keep part of what they earn for you","They take all your cash","They raise your threat","They reduce your taps"],why:"You keep the rest, which is more than a full business that earns nothing."}],
  scale:[
   {q:"Why can a big bakery sell bread cheaper than a tiny one?",a:["Its costs are spread over more loaves","It uses worse flour","It pays no rent","It's lucky"],why:"Economies of scale: fixed costs shared across more items make each one cheaper."},
   {q:"What's a fixed cost?",a:["A cost that stays the same however much you sell","A cost that changes with sales","A repair bill","A one-off fine"],why:"Rent and machines cost the same whether you sell 10 or 1,000."},
   {q:"A T-shirt printer pays $1,000 for a machine. Cost per shirt for the machine at 100 shirts vs 1,000?",a:["$10 vs $1","$1 vs $10","$10 vs $10","$100 vs $1,000"],why:"$1,000 ÷ 100 = $10. $1,000 ÷ 1,000 = $1. More output, cheaper per item."},
   {q:"What's scaling a business?",a:["Growing output without costs growing as fast","Weighing it","Making it smaller","Raising prices only"],why:"Scaling means you can grow a lot without costs growing just as much."}],
  investing:[
   {q:"What's the main goal of investing?",a:["Making your money grow over time","Spending it quickly","Hiding it","Paying more tax"],why:"Investing puts money into things expected to grow or pay you."},
   {q:"Which is an investment?",a:["Buying shares in a company","Buying a takeaway","Paying a parking fine","Buying a cinema ticket"],why:"Shares can grow in value or pay dividends. The others are spending."},
   {q:"In the game, what does gilding do?",a:["Doubles a business's earnings forever","Lowers your threat","Opens a new island","Doubles taps"],why:"Gilding is a permanent investment: gold in, double earnings out."},
   {q:"Why invest for the long term?",a:["Growth builds on itself over years","Short-term always wins","It avoids all risk","Prices never change"],why:"Time lets compounding work, and smooths out short-term ups and downs."}],
  assets:[
   {q:"Which is an asset?",a:["A shop that earns rent","A credit card bill","A parking fine","A takeaway dinner"],why:"Assets put money in your pocket. Bills and fines take it out."},
   {q:"Why buy assets instead of just things?",a:["Assets can earn or grow in value","Things are always cheaper","Assets are always risk-free","Things earn more"],why:"Assets work for you. Most things lose value once you buy them."},
   {q:"In the game, what are your main assets?",a:["Your businesses","Your taps","Your threat","Your name"],why:"Businesses earn money for you, which makes them assets."},
   {q:"A delivery van earns $200 a week for a courier. Is it an asset for them?",a:["Yes, it earns money","No, it's a vehicle","Only if it's new","Only on Mondays"],why:"If something earns more than it costs to keep, it's an asset."}],
  networth:[
   {q:"You own $10,000 of stuff and owe $3,000. What's your net worth?",a:["$7,000","$13,000","$10,000","$3,000"],why:"Net worth = what you own − what you owe = $10,000 − $3,000."},
   {q:"Can net worth go up without earning more?",a:["Yes, by paying off debt or assets rising","No, never","Only by luck","Only by spending"],why:"Owing less or owning things that gain value both raise net worth."},
   {q:"In the game, what does net worth include?",a:["Your cash and the value of your businesses","Only your cash","Only your taps","Your threat"],why:"It's your whole empire: cash plus what your businesses are worth."},
   {q:"Two people earn the same. One has a higher net worth. Why might that be?",a:["They saved and invested more","They earn more","They spend more","Net worth is random"],why:"Net worth grows from what you keep and invest, not just what you earn."}],
  liquidity:[
   {q:"What does 'liquid' mean for money?",a:["Easy to turn into cash quickly","Wet","Locked away","Worth nothing"],why:"Liquid assets can be spent or sold fast without losing value."},
   {q:"Which is least liquid?",a:["A house","Cash in your wallet","Money in a bank account","A gift card"],why:"Selling a house takes weeks or months. The others are ready almost instantly."},
   {q:"Why keep some cash even if investments earn more?",a:["For emergencies and bills","Cash earns the most","To raise your threat","It's required"],why:"You can't pay a surprise bill with something you can't sell quickly."},
   {q:"A business owns valuable land but can't pay wages this week. What's the problem?",a:["Low liquidity","Low net worth","Too much cash","Too many customers"],why:"Wealth tied up in land doesn't pay this week's wages."}],
  expansion:[
   {q:"A popular café opens a second shop. What's that called?",a:["Expansion","Diversifying out of coffee","Liquidity","Delegation only"],why:"Expansion means growing into new places or markets."},
   {q:"What's a risk of expanding too fast?",a:["Running out of cash and control","Too much profit","Too few customers ever","Nothing"],why:"New sites cost money and attention before they pay back."},
   {q:"When is a good time to expand?",a:["When your current business runs well","When you're struggling","Before you've made any profit","Never"],why:"A strong base funds and supports the new venture."},
   {q:"In the game, what lets you expand to a new island?",a:["Reaching the net worth it needs","Tapping a lot","Doing shady deals","Collecting gold only"],why:"Each island opens at a net worth target, so you grow into it."}],
  luck:[
   {q:"A player hits a lucky tap. What's the smart move?",a:["Put the winnings to work","Expect it every time","Stop playing","Ignore it"],why:"You can't plan luck, but you can make it last by investing it."},
   {q:"Why shouldn't a business plan around luck?",a:["You can't count on it happening","Luck is illegal","Luck always runs out at noon","Luck only helps rivals"],why:"Plans need things you can control. Luck is a bonus."},
   {q:"Someone wins three bets in a row. Are they more likely to win the next?",a:["No, each bet is separate","Yes, they're on a streak","Yes, luck builds up","No, they're due a loss"],why:"Separate chances don't remember the past."},
   {q:"What turns luck into success more often?",a:["Being prepared when chances appear","Waiting for luck","Avoiding all chances","Copying others"],why:"Preparation lets you grab good luck when it comes."}],
  philanthropy:[
   {q:"What's philanthropy?",a:["Giving money or time to help others","Making a profit","Buying a company","Paying staff"],why:"Philanthropy is giving to good causes."},
   {q:"Why do some businesses give to charity?",a:["It helps people and builds trust","It's always required","It raises prices","To hide money"],why:"Giving helps the community and earns goodwill."},
   {q:"In the game, what do good causes do?",a:["Lower your threat","Double earnings","Open new islands","Make gold"],why:"Good causes keep the police off your back."},
   {q:"Which giving tends to make the most difference?",a:["Regular support for a cause","One tiny gift","Promising and not giving","Giving only when it's noticed"],why:"Steady support lets causes plan and grow."}],
  rest:[
   {q:"Why do good businesses still work when the owner rests?",a:["They're set up to run without them","They stop","They get lucky","They don't"],why:"Systems, staff and managers keep things going."},
   {q:"What's a risk of never taking breaks?",a:["Burnout and worse decisions","More profit forever","Better sleep","Nothing"],why:"Tired people make costly mistakes."},
   {q:"In the game, what keeps earning while you sleep?",a:["Businesses with room, and managers","Taps","Shady deals","Nothing"],why:"Capacity and managers turn time away into earning time."},
   {q:"Before logging off for the night, what's a smart move?",a:["Collect and upgrade capacity","Do a shady deal","Spend all your gold randomly","Nothing"],why:"Empty tills and more room mean more earned while you're away."}],
  legacy:[
   {q:"What's a legacy?",a:["What you leave behind for others","Your daily income","A type of loan","A tax bill"],why:"Legacy is the lasting mark you make: what you built and who you helped."},
   {q:"Which builds a stronger legacy?",a:["A business that runs well for generations","A quick win that collapses","A big party","Spending everything"],why:"Things that last outlive you."},
   {q:"Why do some founders keep their company for decades?",a:["To build something lasting","They can't sell it","It's required","For the parking"],why:"Some value building over selling quickly."},
   {q:"In the game, where can you see your legacy?",a:["The Vault","The jail","The shop","The threat meter"],why:"The Vault holds your trophies, medals and plaques."}]};
 const order=(id,n)=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;const o=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=(h*1103515245+12345)>>>0;const j=h%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o};
 let quizPick=null,quizWrong=null;
 function lessonPage(id){const L=LI[id],X=LX[id],m=M(),done=!!m.read[id];let you='';try{you=X.you()}catch(e){you=''}
  const ord=order(id,3),opts=ord.map(k=>{const ok=k===0,picked=quizPick===k||(done&&ok),wrong=quizWrong===k;return`<button type="button" class="lq-o${picked&&ok?' good':''}${wrong?' bad':''}" data-mact="quiz" data-l="${id}" data-k="${k}"${done?' disabled':''}><span>${'ABC'[ord.indexOf(k)]}</span>${X.a[k]}</button>`}).join('');
  return`<div class="lp"><button type="button" class="lp-back" data-mact="lback">‹ Business Book</button>
  <div class="lp-hd"><span class="lp-no">${L.i+1}</span><div><small>LESSON ${L.i+1} OF ${LES.length}</small><h2>${L.t}</h2></div></div>
  <div class="lp-talk"><span class="lp-f">${F(done?'proud':'n')}</span><p>${L.b}</p></div>
  ${you?`<div class="lp-c you"><small>IN YOUR EMPIRE</small><p>${you}</p></div>`:''}
  <div class="lp-c real"><small>IN THE REAL WORLD</small><p>${X.real}</p></div>
  <div class="lp-c quiz"><small>${done?'QUIZ PASSED':'QUICK QUIZ · 5 CRYSTALS'}</small><p class="lq-q">${X.q}</p><div class="lq">${opts}</div>
  ${quizWrong!=null&&!done?`<div class="lq-why bad"><span class="lp-f s">${F('worried')}</span><span>Not quite. Have another go, boss.</span></div>`:''}
  ${done?`<div class="lq-why good"><span class="lp-f s">${F('happy')}</span><span>${X.why}</span></div>`:''}</div></div>`}
 // ---- fresh wisdom after the first lessons: 48 Tycoon's Rules, recurring situations, milestone reactions ----
 const RULES=[
  ['full','capacity',"A full till earns nothing. Empty it."],['full','capacity',"Idle stock is idle money."],['full','capacity',"Grow the shelf, not just the shop."],['full','capacity',"Check on your earners before they check out."],
  ['collect','cashflow',"Cash in hand beats cash in theory."],['collect','cashflow',"Count it, then spend it."],['collect','cashflow',"Profit is an opinion. Cash is a fact."],
  ['cash','reinvest',"Money sitting still is money going nowhere."],['cash','reinvest',"Every coin should have a job."],['cash','opportunity',"The best time to reinvest was yesterday. The next best is now."],['cash','opportunity',"Spending well beats saving forever."],
  ['bought','diversify',"Never trust one business with your whole fortune."],['bought','diversify',"Ten small earners beat one big gamble."],['bought','scale',"Every new shop makes the next one easier."],['bought','scale',"Build wide, then build tall."],
  ['upgraded','compounding',"Small upgrades, big futures."],['upgraded','compounding',"Growth on top of growth is the closest thing to magic."],['upgraded','roi',"Upgrade what pays you back fastest first."],['upgraded','compounding',"Patience is just compounding with a smile."],
  ['threat','reputation',"A good name takes years to build and minutes to lose."],['threat','reputation',"A good cause is the best insurance money can buy."],['threat','reputation',"The police notice money. They notice kindness too."],['threat','reputation',"Keep your name clean and your threat low."],
  ['deal','risk',"If it sounds too good to be true, check the threat."],['deal','risk',"Never bet what you can't afford to lose."],['deal','risk',"The bigger the payout, the bigger the catch."],['deal','opportunity',"Saying no is a strategy too."],
  ['jail','legal',"Shortcuts are the longest way round."],['jail','legal',"Every rule you bend bends back."],['jail','legal',"Time inside is time not earning."],
  ['back','passive',"The best businesses miss you, but they don't need you."],['back','rest',"Rest is part of the plan."],['back','passive',"Money should work harder than you do."],['back','rest',"Sleep well, earn well."],
  ['gold','investing',"Gold doesn't shout. It waits."],['gold','investing',"Spend gold where it doubles forever."],['gold','assets',"Assets pay you. Things cost you."],
  ['worth','networth',"Net worth is the scoreboard. The game is what you build."],['worth','networth',"Every fortune starts as a small one."],['worth','legacy',"Celebrate, then get back to work."],
  ['mgr','delegation',"Hire people who make you money while you sleep."],['mgr','salary',"A good manager pays for themselves."],['mgr','delegation',"You can't grow if you do every job yourself."],
  ['any','luck',"Luck is a bonus, not a plan."],['any','philanthropy',"Give a little, gain a lot of trust."],['any','expansion',"New markets, new rules. Learn them fast."],['any','legacy',"The richest boss is the one who keeps learning."],['any','cashflow',"Fortune favours the boss who collects on time."],
  ['mgrfull','delegation',"Let good people run the shop while you build the empire."],['mgrfull','salary',"A fair cut for a good manager is money well spent."],['mgrfull','capacity',"Full is only a problem when nobody's minding the till."]];
 const OPEN={
  // while a manager is on shift, full businesses keep earning into the safe, so he talks about that instead of nagging
  mgrfull:[["{biz} is full, and that's fine. Your manager keeps it earning into the safe.",'happy'],["Full is good on a shift, boss. You keep {keep}% of everything past full.",'wink'],["Your safes are holding {safe}. Collect when you're back and it's all yours.",'happy'],["Your manager takes {cut}% of the overflow. Train them and that cut shrinks.",'thinking'],["Shift ends in {left}. After that, full businesses stop earning again.",'thinking']],
  full:[["{biz} is full again, boss.",'worried'],["{biz} has stopped earning. It's full to the brim.",'worried'],["Psst. {biz} is overflowing.",'wink']],
  collect:[["{amt} in one go! Nice.",'happy'],["That's {amt} in your pocket.",'happy'],["Ka-ching, {amt}!",'surprised']],
  cash:[["You're sitting on {cash}, boss.",'thinking'],["{cash} in the bank and nothing to do.",'thinking'],["That {cash} is getting bored.",'wink']],
  bought:[["{biz}! Welcome to the family.",'happy'],["Another one: {biz}.",'proud'],["{biz} is open. That's business number {n}.",'happy']],
  upgraded:[["{biz} just hit level {lv}.",'happy'],["Level {lv} for {biz}. Lovely.",'proud'],["{biz} is earning more already.",'happy']],
  threat:[["Threat's at {th}%, boss.",'worried'],["{th}% threat. The police are taking notes.",'worried'],["Careful, your threat's climbing: {th}%.",'thinking']],
  deal:[["{who} is on the phone again.",'thinking'],["Another offer from {who}.",'thinking'],["{who} wants a word.",'wink']],
  jail:[["Caught again? Oh, boss.",'worried'],["Behind bars. Not your best look.",'worried'],["Well, this is awkward.",'worried']],
  back:[["Welcome back! You made {gain} while you were gone.",'happy'],["There you are! {gain} came in while you were away.",'happy'],["Good to see you. Your empire made {gain}.",'proud']],
  gold:[["You've got {gold} gold. That's enough to gild something.",'surprised'],["{gold} gold in the vault, boss.",'thinking'],["Your gold is piling up: {gold}.",'surprised']],
  worth:[["You're worth {nw} now!",'surprised'],["{nw} net worth. Who'd have thought it?",'proud'],["Look at that: {nw}.",'happy']],
  mgr:[["{n} businesses are full and nobody's minding them.",'thinking'],["No manager on duty, and {n} businesses have stopped earning.",'worried']],
  any:[["A thought for you, boss.",'n'],["Something I learned the hard way.",'thinking'],["Here's one for the book.",'wink']]};
 const MILE={
  rank:[["#{rank} on the rich list! {who} won't like that.",'surprised'],["You passed {who}. Number {rank} and climbing!",'happy'],["Top {rank}, boss. They're whispering your name.",'proud']],
  goals:[["{n} goals done! Pop into the Vault and grab your crystals.",'happy'],["{n} more trophies for the Vault. Go and claim them.",'proud']],
  tier:[["New businesses just unlocked: {tier}. Bigger shops, bigger money.",'surprised'],["{tier} is open to you now. Have a look in the shop.",'happy']]};
 const COOL={full:30,mgrfull:30,collect:25,cash:40,bought:12,upgraded:15,threat:30,deal:45,jail:0,back:90,gold:60,worth:0,mgr:60,any:45};
 const pick=(L,key)=>{const m=M(),r=m.rot||(m.rot={}),n=L.length;const i=((r[key]||0)+Math.floor(Math.random()*Math.max(1,n-1))+1)%n;r[key]=i;return L[i]};
 function ruleFor(sit){const m=M(),got=m.rules||(m.rules={});const L=RULES.map((r,i)=>({r,i})).filter(x=>x.r[0]===sit),fresh=L.filter(x=>!got[x.i]);const x=(fresh.length?fresh:L)[Math.floor(Math.random()*(fresh.length||L.length))];return x}
 const tutOnNow=()=>{const m=M();return m.tut!=null&&m.tut!=='done'};
 function gap(){const m=M();return Date.now()-(m.lastSay||0)}
 function situation(sit,ctx,force){const m=M();if(!force){if(m.mode!=='all'||tutOnNow()||box||!canShow())return false;const cd=m.cool||(m.cool={});if(gap()<4*6e4)return false;if(COOL[sit]&&Date.now()-(cd[sit]||0)<COOL[sit]*6e4)return false;cd[sit]=Date.now()}
  const [o,e]=pick(OPEN[sit],'o'+sit),x=ruleFor(sit),isNew=!(m.rules&&m.rules[x.i]);(m.rules||(m.rules={}))[x.i]=Date.now();m.lastSay=Date.now();save();
  show({id:'rule',ctx,pages:[o,`Tycoon's Rule #${x.i+1}: ${x.r[2]}`],e,ruleTag:`${isNew?'NEW ':''}TYCOON'S RULE #${x.i+1}`});return true}
 function milestone(kind,ctx){const m=M();if(m.mode==='off'||tutOnNow())return;if(box||!canShow()||gap()<90e3){(m.mq||(m.mq=[])).push([kind,ctx]);m.mq=m.mq.slice(-2);return}
  const [o,e]=pick(MILE[kind],'m'+kind);m.lastSay=Date.now();save();show({id:'mile',ctx,pages:[o],e,ruleTag:'MILESTONE'})}
 function sense(){const m=M(),t=Date.now();if(m.mode==='off'||tutOnNow())return;
  if(m.mq&&m.mq.length&&gap()>=90e3&&canShow()){const [k,c]=m.mq.shift();return milestone(k,c)}
  if(!canShow())return;
  // net worth steps from $10M upward, every power of ten
  const w=nw(),step=w>=1e7?Math.floor(Math.log10(w)):0;if(step>(m.nwStep||6)){const was=m.nwStep;m.nwStep=step;save();if(was&&gap()>=90e3)return situation('worth',{nw:$m(Math.pow(10,step))},true)}
  if(m.mode!=='all'||gap()<4*6e4)return;
  if(s.deal&&s.deal.at!==m.lastDeal){m.lastDeal=s.deal.at;if(situation('deal',{who:s.deal.who}))return}
  if(s.jail&&s.jail.until!==m.lastJail){m.lastJail=s.jail.until;if(situation('jail',{}))return}
  const fulls=s.owned.filter(o=>B[o.bid].rate>0&&!o.busy&&o.stored>=st(o).hold*.999);
  if(fulls.length>=3&&!mgrOn()&&situation('mgr',{n:fulls.length}))return;
  if(fulls.length&&mgrOn()){const cm=commission();if(situation('mgrfull',{biz:B[fulls[0].bid].name,cut:Math.round(cm*100),keep:Math.round((1-cm)*100),safe:$m(s.owned.reduce((a,o)=>a+(o.safe||0),0)),left:dur((s.mgrUntil-Date.now())/1000)}))return}
  else if(fulls.length&&situation('full',{biz:B[fulls[0].bid].name}))return;
  const th=Math.round(threat());if(th>=40&&th>=(m.lastTh||0)+10){m.lastTh=th;if(situation('threat',{th}))return}if(th<30)m.lastTh=0;
  const gb=goldOn&&goldOn()&&s.owned.map(o=>B[o.bid]).filter(canGild).sort((a,b)=>gildCost(a)-gildCost(b))[0];if(gb&&(s.gold||0)>=gildCost(gb)&&situation('gold',{gold:Math.floor(s.gold).toLocaleString('en-US')}))return;
  if(planCheck())return;
  const nb=nextBiz();if(nb&&s.cash>=nb.price*3&&situation('cash',{cash:$m(s.cash)}))return;
  if(t-(m.lastSay||0)>25*6e4&&m.col>=4&&situation('any',{}))return}
 function bookRulesLink(){const n=Object.keys(M().rules||{}).length;return`<button type="button" class="mbk-rl" data-act="rulesroom"><span class="ri">📜</span><span class="tx"><b>Tycoon's Rules</b><small>${n} of ${RULES.length} plaques in the Vault's Rules Room</small></span><span class="go">›</span></button>`}
 function bookRules(){const m=M(),got=m.rules||{},n=Object.keys(got).length;
  return`<div class="mbk-s">TYCOON'S RULES · ${n} OF ${RULES.length} COLLECTED</div>${RULES.map((r,i)=>got[i]?`<div class="mbk-r"><span class="rn">#${i+1}</span><b>${r[2]}</b></div>`:'').join('')}${n<RULES.length?`<div class="mbk-r lock"><span class="rn">?</span><span>${RULES.length-n} more to collect. Mr Tycoon shares them as you play.</span></div>`:''}`}
 // ---- Duolingo-style lessons: a winding path in the book, and a full-screen player for each lesson ----
 let bookLv=null;const viewLv=()=>Math.min(bookLv||lvNow(),lvNow());
 const LOCK='<svg viewBox="0 0 24 24"><rect x="6" y="10.5" width="12" height="9" rx="1.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',TICK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',CUP='<svg viewBox="0 0 24 24"><path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 13v4M8.5 20h7M10 17h4"/></svg>';
 function bookPath(){const lv=viewLv(),P=passed(lv),cur=nextStep(lv),X=[0,34,52,34,0,-34,-52,-34];
  const nodes=LES.map((l,i)=>{const L=LI[l[0]],done=!!P[L.id],isCur=L.id===cur,st_=done?'done':isCur?'new':'lock';
   return`<div class="lnode${st_==='lock'?' locked':''}" style="transform:translateX(${X[i%8]}px)">${isCur?`<span class="lstart">${i?'NEXT':'START'}</span>`:''}<button type="button" class="node ${st_}${isCur?' cur':''}" ${st_!=='lock'?`data-mact="lesson" data-l="${L.id}" data-lv="${lv}"`:'disabled'} aria-label="Lesson ${i+1}: ${L.t}${st_==='lock'?', locked':''}">${st_==='done'?TICK:st_==='lock'?LOCK:`<b>${i+1}</b>`}</button><small>${L.t}</small>${isCur?`<span class="lgem">${RW(LV_GEM[lv],LV_AU[lv])}</span>`:''}</div>`}).join('');
  const md=megaDone(lv),mc=cur==='mega',ms=md?'done':mc?'new':'lock';
  const mega=`<div class="lnode mega${ms==='lock'?' locked':''}">${mc?'<span class="lstart">FINAL</span>':''}<button type="button" class="node mega ${ms}${mc?' cur':''}" ${ms!=='lock'?`data-mact="mega" data-lv="${lv}"`:'disabled'} aria-label="Level ${lv} mega quiz${ms==='lock'?', locked':''}">${ms==='lock'?LOCK:CUP}</button><small>Level ${lv} mega quiz<br><span>${MEGA_N} questions from every lesson</span></small>${mc?`<span class="lgem">${RW(MEGA_GEM[lv],MEGA_AU[lv])}</span>`:''}</div>`;
  const top=lv>=LV_TOP,next=md?(top?`<div class="lnext open">Business Book mastered! You can replay any lesson.</div>`:`<div class="lnext open">Level ${lv+1} unlocked: ${LV_DESC[lv+1]}</div>`):`<div class="lnext">Pass the mega quiz to ${top?'master the <b>Business Book</b>':`unlock <b>Level ${lv+1}</b>`}</div>`;
  return`<div class="lpath">${nodes}${mega}${next}</div>`}
 let LX_=null;
 const shuf=n=>{const o=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
 function lxShell(gem){const el=document.createElement('div');el.id='lx';el.innerHTML=`<div class="lx-top"><button type="button" class="lx-x" data-mact="lxclose" aria-label="Close">✕</button><div class="lx-bar"><i></i></div><span class="lx-gem">${gem||''}</span></div><div class="lx-body"></div><div class="lx-foot"><div class="lx-fb"></div><button type="button" class="lx-go" data-mact="lxgo">CONTINUE</button></div>`;
  document.getElementById('lx')?.remove();app().appendChild(el);requestAnimationFrame(()=>el.classList.add('in'))}
 function openLesson(id,lv){const L=LI[id],X=LX[id],m=M();lv=+lv||viewLv();if(!L||!X||lv>lvNow())return;const P=passed(lv);if(!P[id]&&nextStep(lv)!==id)return;
  let you='';if(lv===1)try{you=X.you()}catch(e){}
  const qs=qSet(id,lv),first=!P[id],steps=lv===1?['intro','talk',...(you?['you']:[]),'real','quiz','done']:['intro','talk',...qs.map(()=>'quiz'),'done'];
  LX_={kind:'lesson',id,lv,i:0,steps,pick:null,checked:false,qs,ords:qs.map((q,k)=>order((lv>1?id+lv:id)+(k?'q'+k:''),q.a.length)),get ord(){return this.ords[this.qk()]},qk(){return Math.max(0,this.i-this.steps.indexOf('quiz'))},you,first};
  if(first){m.opened=lv+':'+id;save();dot()}lxShell(first?RW(LV_GEM[lv],LV_AU[lv]):'');lxRender()}
 function openMega(lv){lv=+lv||viewLv();const m=M();if(lv>lvNow()||(!megaDone(lv)&&nextStep(lv)!=='mega'))return;
  const ids=shuf(LES.length).slice(0,MEGA_N).map(k=>LES[k][0]),first=!megaDone(lv);
  LX_={kind:'mega',lv,qs:ids,ords:ids.map(id=>shuf(qOf(id,lv).a.length)),score:0,i:0,steps:['intro',...ids.map(()=>'mq'),'result'],pick:null,checked:false,first};
  if(first){m.opened=lv+':mega';save();dot()}lxShell(first?RW(MEGA_GEM[lv],MEGA_AU[lv]):'');lxRender()}
 const optsHTML=(Qd,ord,S,good)=>`<div class="lx-opts">${ord.map((k,j)=>`<button type="button" class="lx-o${S.pick===k?' sel':''}${S.checked&&k===0&&(good||S.pick===0)?' good':''}${S.checked&&S.pick===k&&k!==0?' bad':''}" data-mact="lxpick" data-k="${k}"${S.checked?' disabled':''}><span>${'ABCD'[j]}</span>${Qd.a[k]}</button>`).join('')}</div>`;
 const COINS=()=>`<div class="lx-coins">${Array.from({length:12},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i*.27).toFixed(2)}s;animation-duration:${(2.6+(i%4)*.5).toFixed(1)}s"></i>`).join('')}</div>`;
 function lxRender(){const el=document.getElementById('lx');if(!el||!LX_)return;const S=LX_,step=S.steps[S.i],body=el.querySelector('.lx-body'),go=el.querySelector('.lx-go'),fb=el.querySelector('.lx-fb');
  el.querySelector('.lx-bar i').style.width=(S.i/(S.steps.length-1)*100)+'%';fb.className='lx-fb';fb.innerHTML='';go.className='lx-go';go.disabled=false;go.textContent='CONTINUE';
  let h='';
  if(S.kind==='mega'){const lv=S.lv;
   if(step==='intro'){h=`<div class="lx-intro">${COINS()}<div class="lx-badge mega"><small>LEVEL ${lv}</small><b>🏆</b></div><h2 class="lx-big">Mega quiz</h2><div class="lx-bub">${MEGA_N} questions from every lesson. Get ${MEGA_PASS} right to ${lv<LV_TOP?'unlock Level '+(lv+1):'master the book'}!</div>
    <img class="lx-body-img" src="${MDIR}hero-body.webp" alt="Mr Tycoon" draggable="false"><div class="lx-floor"></div></div>`;go.textContent="BRING IT ON!";go.classList.add('claim')}
   else if(step==='mq'){const k=S.i-1,id=S.qs[k],Qd=qOf(id,lv);h=`<small class="lx-k">QUESTION ${k+1} OF ${MEGA_N} · ${LI[id].t.toUpperCase()}</small><h2 class="lx-t">${Qd.q}</h2>${optsHTML(Qd,S.ords[k],S,true)}${k?`<div class="lx-score">Score <b class="num">${S.score}</b> / ${k}</div>`:''}`;
    if(!S.checked){go.textContent='CHECK';go.disabled=S.pick==null;go.classList.add('check')}}
   else if(step==='result'){const ok=S.score>=MEGA_PASS;
    h=ok?`<div class="lx-win"><div class="lx-burst"></div><span class="lx-face big">${F('proud')}</span><h2>Mega quiz passed!</h2><p>${lv<LV_TOP?`Level ${lv+1} is unlocked: ${LV_DESC[lv+1]}.`:'You\'ve mastered the Business Book, boss.'}</p><div class="lx-stats"><div><small>SCORE</small><b class="num">${S.score}/${MEGA_N}</b></div><div><small>REWARD</small><b class="num">${S.first?RW(MEGA_GEM[lv],MEGA_AU[lv]):'Replay'}</b></div></div></div>`
     :`<div class="lx-win miss"><span class="lx-face big">${F('worried')}</span><h2>So close, boss</h2><p>You need ${MEGA_PASS} out of ${MEGA_N}. Each try asks a fresh mix of questions.</p><div class="lx-stats"><div><small>SCORE</small><b class="num">${S.score}/${MEGA_N}</b></div><div><small>TO PASS</small><b class="num">${MEGA_PASS}</b></div></div></div>`;
    go.textContent=ok?(S.first?`CLAIM ${RWT(MEGA_GEM[lv],MEGA_AU[lv])}`:'CONTINUE'):'TRY AGAIN';go.classList.add(ok?'claim':'check')}}
  else{const L=LI[S.id],X=LX[S.id],lv=S.lv,Qd=S.qs[S.qk()]||qOf(S.id,lv);
   if(step==='intro'){const lines=lv===1?['Class is in session, boss!','Pull up a chair, boss.','Pop quiz incoming. Kidding. Mostly.','Time to get smarter and richer.','My favourite lesson, this one.']:lv===2?['Level 2, boss. No more easy ones.','Think it through on this one.','Same lesson, tougher question.','Let\'s see what really stuck.']:lv===3?['Expert level. Grab a calculator, boss.','Numbers time. Take it slow.','Do the maths, then decide.','This one\'s a thinker.']:['Master level. No easy answers here.','Big decision time, boss.','Think like a real tycoon.','Judgement call. What would you do?'];
    h=`<div class="lx-intro">${COINS()}<div class="lx-badge${lv>1?' l'+lv:''}"><small>${lv>1?`LEVEL ${lv} · `:''}LESSON</small><b>${L.i+1}</b></div><h2 class="lx-big">${L.t}</h2><div class="lx-bub">${lines[(L.i*7)%lines.length]}</div>
     <img class="lx-body-img" src="${MDIR}hero-body.webp" alt="Mr Tycoon" draggable="false"><div class="lx-floor"></div></div>`;go.textContent="LET'S GO!";go.classList.add('claim')}
   else if(step==='talk')h=`<small class="lx-k">${lv>1?`LEVEL ${lv} · QUICK RECAP`:`LESSON ${L.i+1} · NEW IDEA`}</small><h2 class="lx-t">${L.t}</h2><div class="lx-talk"><span class="lx-face">${F('n')}</span><p class="lx-say"></p></div>`;
   else if(step==='you')h=`<small class="lx-k">IN YOUR EMPIRE</small><h2 class="lx-t">How it shows up for you</h2><div class="lx-card you"><span class="lx-ic">📈</span><p>${S.you}</p></div><div class="lx-talk sm"><span class="lx-face">${F((LFACE[S.id]||[])[0]||'happy')}</span><p>${(LSAY[S.id]||[])[0]||"See? You're already doing it, boss."}</p></div>`;
   else if(step==='real')h=`<small class="lx-k">IN THE REAL WORLD</small><h2 class="lx-t">It's not just a game</h2><div class="lx-card real"><span class="lx-ic">🌍</span><p>${X.real}</p></div><div class="lx-talk sm"><span class="lx-face">${F((LFACE[S.id]||[])[1]||'wink')}</span><p>${(LSAY[S.id]||[])[1]||'Same rules, bigger numbers.'}</p></div>`;
   else if(step==='quiz'){h=`<small class="lx-k">${lv>1?`LEVEL ${lv} QUIZ${S.qs.length>1?` · ${S.qk()+1} OF ${S.qs.length}`:''}`:'QUICK QUIZ'}</small><h2 class="lx-t">${Qd.q}</h2>${optsHTML(Qd,S.ord,S,false)}`;
    if(!S.checked){go.textContent='CHECK';go.disabled=S.pick==null;go.classList.add('check')}}
   else if(step==='done'){const P=passed(lv),n=Object.keys(P).filter(k=>LI[k]).length+(S.first&&!P[S.id]?1:0),g=LV_GEM[lv];h=`<div class="lx-win"><div class="lx-burst"></div><span class="lx-face big">${F('proud')}</span><h2>Lesson complete!</h2><p>${L.t}</p><div class="lx-stats"><div><small>REWARD</small><b class="num">${S.first?RW(g,LV_AU[lv]):'Review'}</b></div><div><small>LEVEL ${lv}</small><b class="num">${n}/${LES.length}</b></div></div></div>`;go.textContent=S.first?`CLAIM ${RWT(g,LV_AU[lv])}`:'CONTINUE';go.classList.add('claim')}}
  body.innerHTML=h;body.classList.remove('slide');void body.offsetWidth;body.classList.add('slide');
  if(step==='talk'){const p=body.querySelector('.lx-say'),full=LI[S.id].b;let n=0;const fc=body.querySelector('.lx-face');fc.classList.add('talking');const iv=setInterval(()=>{n+=2;p.textContent=full.slice(0,n);if(n>=full.length||!document.getElementById('lx')){clearInterval(iv);p.textContent=full;fc.classList.remove('talking')}},22)}}
 function lxGo(){const S=LX_,el=document.getElementById('lx');if(!S||!el)return;const step=S.steps[S.i],m=M();
  if((step==='quiz'||step==='mq')&&!S.checked){if(S.pick==null)return;S.checked=true;const ok=S.pick===0,mega=step==='mq',Qd=mega?qOf(S.qs[S.i-1],S.lv):S.qs[S.qk()],fb=el.querySelector('.lx-fb'),go=el.querySelector('.lx-go');
   el.querySelectorAll('.lx-o').forEach(b=>{const k=+b.dataset.k;b.disabled=true;if(k===0&&(ok||mega))b.classList.add('good');if(k===S.pick&&!ok)b.classList.add('bad')});
   if(mega&&ok)S.score++;
   if(ok){fb.className='lx-fb good on';fb.innerHTML=`<b>✓ Nailed it!</b><span>${Qd.why}</span>`;go.textContent='CONTINUE';go.className='lx-go good';vib&&vib([20,30,40])}
   else if(mega){fb.className='lx-fb bad on';fb.innerHTML=`<b>✕ Not this time</b><span>${Qd.why}</span>`;go.textContent='CONTINUE';go.className='lx-go bad';vib&&vib(40)}
   else{fb.className='lx-fb bad on';fb.innerHTML=`<b>✕ Not quite</b><span>Have another go, boss.</span>`;go.textContent='TRY AGAIN';go.className='lx-go bad';S.retry=true;vib&&vib(40)}
   const sc=el.querySelector('.lx-score b');if(sc)sc.textContent=S.score;return}
  if(step==='quiz'&&S.retry){S.retry=false;S.checked=false;S.pick=null;return lxRender()}
  if(step==='mq'||step==='quiz'){S.checked=false;S.pick=null}
  if(step==='done'){const P=passed(S.lv);if(S.first&&!P[S.id]){const g=LV_GEM[S.lv],a=LV_AU[S.lv];P[S.id]=1;payBook(g,a);save();upd();dot();toast(`${RWS(g,a)} for "${LI[S.id].t}"`,'good');if(nextStep(S.lv)==='mega')setTimeout(()=>toast('Mega quiz unlocked! Find it at the top of the trail','good'),900)}lxClose();return}
  if(step==='result'){const lv=S.lv;if(S.score<MEGA_PASS){lxClose();setTimeout(()=>openMega(lv),300);return}
   if(S.first&&!megaDone(lv)){const g=MEGA_GEM[lv],a=MEGA_AU[lv];(m.mega||(m.mega={}))[lv]=Date.now();if(lv<LV_TOP){m.lv=lv+1;bookLv=null}payBook(g,a);save();upd();dot();toast(lv<LV_TOP?`${RWS(g,a)}! Level ${lv+1} of the Business Book is unlocked`:`${RWS(g,a)}! You've mastered the Business Book`,'good')}
   lxClose();return}
  S.i++;lxRender()}
 function lxClose(){const el=document.getElementById('lx');LX_=null;if(el){el.classList.remove('in');el.classList.add('out');setTimeout(()=>el.remove(),260)}rebook();setTimeout(()=>bookCur(true),120)}
 // the Business Book
 let openL=null;
 function bookBody(){const m=M(),got=LES.filter(l=>m.learned[l[0]]).sort((a,b)=>m.learned[a[0]]-m.learned[b[0]]),left=LES.filter(l=>!m.learned[l[0]]),n=got.length;
  if(openL)return lessonPage(openL);
  const row=l=>{const L=LI[l[0]],nu=!m.read[L.id];return`<button type="button" class="mbk-l" data-mact="lesson" data-l="${L.id}"><span class="no">${L.i+1}</span><span class="tx"><b>${L.t}</b><small>${nu?'New lesson · quiz pays 5 crystals':'Quiz passed ✓'}</small></span>${nu?`<span class="new">+5 ${GEM}</span>`:`<span class="chev">›</span>`}</button>`};
  const lv=viewLv(),P=passed(lv),k=LES.filter(l=>P[l[0]]).length,tabs=lvNow()>1?`<div class="mbk-lv">${Array.from({length:lvNow()},(_,i)=>i+1).map(v=>`<button type="button" class="t${v}" data-mact="blv" data-v="${v}" aria-pressed="${v===lv}">Level ${v}${megaDone(v)?' ✓':''}</button>`).join('')}</div>`:'';
  const tip=megaDone(lv)?(lv>=LV_TOP?'Business Book mastered!':`Level ${lv} complete. Replay any lesson for practice.`):lv===1?`Each quiz pays ${LV_GEM[1]} crystals. Climb the trail, then pass the mega quiz to unlock Level 2.`:`${LV_NAME[lv]} questions. Each pays ${RWS(LV_GEM[lv],LV_AU[lv]).slice(1)}, and the mega quiz pays ${RWS(MEGA_GEM[lv],MEGA_AU[lv]).slice(1)}.`;
  return`<div class="mbk">${tabs}<div class="mbk-hd"><span class="mbk-f">${F('n')}</span><span class="mbk-p"><b>Level ${lv} · ${LV_NAME[lv]} · ${k} of ${LES.length}</b><span class="bar"><i style="width:${Math.round(k/LES.length*100)}%"></i></span><small>${tip}</small></span></div>
  ${bookPath()}${bookRulesLink()}</div>`}
 function openBook(id){openL=null;bookLv=null;quizPick=quizWrong=null;hidePeek();if(box)close(true);sheet('Business Book',bookBody(),'book');bookCur(false);if(id)openLesson(id)}
 let bookY=0;function rebook(top){const sb=document.getElementById('sb');if(sb&&ovKind==='book'){const y=sb.scrollTop;sb.innerHTML=bookBody();if(top==='top')bookCur(false);else sb.scrollTop=top==='list'?bookY:y}}
 // the trail climbs from the bottom: scroll so the current node sits in view (the bottom on a fresh book)
 function bookCur(smooth){const sb=document.getElementById('sb');if(!sb)return;const n=sb.querySelector('.lpath .node.cur');
  if(!n){const p=sb.querySelector('.lpath');if(p)sb.scrollTop=megaDone(viewLv())?0:p.offsetTop+p.offsetHeight-sb.clientHeight;return}
  const r=n.getBoundingClientRect(),b=sb.getBoundingClientRect(),t=sb.scrollTop+r.top-b.top-(b.height-r.height)*.55;
  if(smooth&&sb.scrollTo)sb.scrollTo({top:t,behavior:'smooth'});else sb.scrollTop=t}

 // settings row (separate from phone notifications)
 const MODES=[['off','Off'],['key','Key'],['all','All']];
 const modeTxt=m=>m==='off'?'Off. Lessons still go in your Business Book':m==='key'?'Key moments only: big wins, high threat, gold, new worlds':'Key moments plus small idle tips while you collect';
 const setRow=()=>`<div class="switch" id="mtSet"><span>Mentor tips<small id="mtSetT">${modeTxt(M().mode)}</small></span><span class="seg">${MODES.map(([k,l])=>`<button type="button" data-mact="mmode" data-v="${k}" aria-pressed="${M().mode===k}">${l}</button>`).join('')}</span></div>`;

 document.addEventListener('click',e=>{const el=e.target.closest('[data-mact]');if(!el)return;const a=el.dataset.mact;
  if(a==='book')openBook();
  else if(a==='advise'){try{closeOv()}catch(_){}setTimeout(()=>{if(!advise())tipNow()},280)}
  else if(a==='lesson'){openLesson(el.dataset.l,el.dataset.lv)}
  else if(a==='mega'){openMega(el.dataset.lv)}
  else if(a==='blv'){bookLv=+el.dataset.v;rebook('top')}
  else if(a==='lxgo')lxGo();
  else if(a==='lxclose')lxClose();
  else if(a==='lxpick'){if(!LX_||LX_.checked)return;LX_.pick=+el.dataset.k;document.querySelectorAll('#lx .lx-o').forEach(b=>b.classList.toggle('sel',+b.dataset.k===LX_.pick));const g=document.querySelector('#lx .lx-go');if(g)g.disabled=false}
  else if(a==='lback'){openL=null;quizPick=quizWrong=null;rebook('list')}
  else if(a==='quiz'){const id=el.dataset.l,k=+el.dataset.k,m=M();if(m.read[id])return;
   if(k===0){quizPick=0;quizWrong=null;m.read[id]=1;s.gems+=5;gemLog(5,'Business Book');save();vib&&vib([20,30,40]);rebook();upd();dot();
    const r=el.getBoundingClientRect();try{tapFloat(r.left+r.width/2,r.top,'+5 💎','#9FE3FF')}catch(e){}toast(`Correct! +5 crystals for "${LI[id].t}"`,'good')}
   else{quizWrong=k;vib&&vib(30);rebook();const b=document.querySelector('.lq-o.bad');if(b){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}}}
  else if(a==='mmode'){M().mode=el.dataset.v;save();document.querySelectorAll('[data-mact=mmode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===el.dataset.v));const t=document.getElementById('mtSetT');if(t)t.textContent=modeTxt(el.dataset.v);if(el.dataset.v!=='all')hidePeek()}
  else if(a==='mtest')testPanel();
  else if(a==='tutskip'){M().tut='done';unpoint();document.getElementById('app')?.classList.remove('tut');save();toast('Tutorial skipped')}
  else if(a==='mt'){const k=el.dataset.k;closeOv();setTimeout(()=>testRun(k),120)}});

 // hooks into the game
 const _upd=upd;upd=function(){_upd.apply(this,arguments);try{check()}catch(e){}};
 const _col=collect;collect=function(){const e0=s.earned;_col.apply(this,arguments);M().col++;const got=s.earned-e0,inc=income();if(inc>0&&got>=inc*20)setTimeout(()=>situation('collect',{amt:$m(got)}),900)};
 const _wel=welcome;welcome=function(r,arr){_wel.apply(this,arguments);try{const m=M();const had=m.seen.passive;moment('passive',{gain:$m(r.gained)});if(r.dt>=8*36e5)moment('rest',{});if(had)setTimeout(()=>{if(canShow())situation('back',{gain:$m(r.gained)})},2500)}catch(e){}};
 const _dno=dealNo;dealNo=function(){const d=s.deal;_dno.apply(this,arguments);if(d)moment('opportunity',{who:d.who})};
 const _toast=toast;toast=function(m,c){_toast.apply(this,arguments);if(typeof m!=='string')return;try{let r;
  if(/^(You need .* more|Not enough cash)/.test(m))moment('liquidity',{});
  else if((r=m.match(/^You passed (.+)\. Now #(\d+) on the rich list/))&&(+r[2]<=10||+r[2]%10===0))milestone('rank',{who:r[1],rank:r[2]});
  else if(r=m.match(/^(\d+) goals? complete/))milestone('goals',{n:r[1]});
  else if(r=m.match(/^New businesses unlocked: (.+)/))milestone('tier',{tier:r[1]});
  else if(r=m.match(/^(.+) is now level (\d+)/))setTimeout(()=>situation('upgraded',{biz:r[1],lv:r[2]}),1500);
  else if(r=m.match(/^(.+) is open for business/))setTimeout(()=>situation('bought',{biz:r[1],n:s.owned.length}),1500);
 }catch(e){}};
 const _au=askUpgrade;askUpgrade=function(){const o=cur(),m=M();
  if(o&&!o.busy&&!m.seen.roi&&m.mode!=='off'&&!box&&(m.tut==null||m.tut==='done')){const b=B[o.bid],x=st(o);
   if(b.rate>0&&!gemPay(b)&&!x.maxed){const g=x.nRate-x.rate,up=g>0?x.up/g:Infinity,nb=nextBiz();
    if(nb&&isFinite(up)){const np=nb.price/nb.rate;if(up>2*np){m.seen.roi=1;learn('roi');dot();save();
     show({id:'roi',ctx:{upPay:dur(up*60),nextPay:dur(np*60),next:nb.name},btns:[{l:'Upgrade',a:()=>_au()},{l:'Save up',p:1}]});return}}}}
  _au.apply(this,arguments)};
 const _dlg=dialog;dialog=function(title){if(typeof title==='string'&&/^Welcome, /.test(title)&&s.mentor&&s.mentor.tut===0)return;return _dlg.apply(this,arguments)};
 const _bm=bossMain;bossMain=function(){return _bm.apply(this,arguments).replace('<div class="srow" data-act="howto"',setRow()+'<div class="srow" data-act="howto"')};
 // reputation's button opens the shop; the book button lives on the right-hand rail
 LI.reputation.btns=[{l:'Got it'},{l:'Show causes',p:1,a:()=>openShop()}];
 const _show=show;show=function(o){if(!o.btns&&o.id&&LI[o.id]&&LI[o.id].btns)o.btns=LI[o.id].btns;if((o.id==='catchup'||o.id==='intro')&&!o.mini){const S=SPECIAL[o.id];return hero({pages:S.say,e:S.e,ctx:o.ctx,onEnd:()=>pointBook()})}_show(o)};
 function mountRail(){const tl=document.querySelector('.tools');if(!tl||document.getElementById('bookTool'))return;const b=document.createElement('button');b.className='tool';b.id='bookTool';b.dataset.mact='book';b.setAttribute('aria-label','Business Book');
  b.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 7h6M9 10.5h4"/></svg><span class="dot y" id="bookDot" hidden>0</span>';{const gt=document.getElementById('globeTool');gt?tl.insertBefore(b,gt):tl.appendChild(b)}dot()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountRail);else mountRail();

 // ---- the pointing hand ----
 const HAND=["....KK......","...KWWK.....","...KWWK.....","...KWWK.....","...KWWKKK...","...KWWKWWKK.",".KKKWWKWWKWK","KWWKWWWWWWWK","KWWWWWWWWWWK",".KWWWWWWWWWK",".KWWWWWWWWK.","..KWWWWWWWK.","...KWWWWWK..","...KKKKKKK.."];
 const HANDSVG=(()=>{let p='';HAND.forEach((r,y)=>{for(let x=0;x<12;x++){const c=r[x]==='K'?'#1E1E1E':r[x]==='W'?'#FFFFFF':null;if(c)p+=`<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${c}"/>`}});return`<svg viewBox="0 0 12 14" shape-rendering="crispEdges" aria-hidden="true">${p}</svg>`})();
 let hand=null,coach=null,raf=0;
 function point(sel,text){if(sel==='#bookTool'&&document.documentElement.classList.contains('nui')){sel='.t-boss';if(text)text='Your Business Book is in your Boss menu'}if(sel==='#panel .collect'&&document.getElementById('pltap')){sel='#pltap';if(text)text='Tap the cash to collect'}unpoint(true);hand=document.createElement('div');hand.className='mhand';hand.innerHTML=`<div class="mh-i">${HANDSVG}</div>`;document.body.appendChild(hand);hand.sel=sel;
  if(text){coach=document.createElement('div');coach.className='mcoach';coach.innerHTML=`<span class="mc-f">${F('n')}</span><span class="mc-t">${text}</span>${M().tut!=null&&M().tut!=='done'?'<button type="button" class="mc-s" data-mact="tutskip">Skip</button>':''}`;document.body.appendChild(coach)}
  const loop=()=>{raf=requestAnimationFrame(loop);place()};loop()}
 function place(){if(!hand)return;const el=typeof hand.sel==='function'?hand.sel():document.querySelector(hand.sel),A=app().getBoundingClientRect();
  if(coach){coach.style.left=(A.left+12)+'px';coach.style.width=(A.width-24)+'px';coach.style.top=(A.top+Math.max(10,parseFloat(getComputedStyle(document.documentElement).paddingTop)||0)+6)+'px'}
  if(hand.soft&&busy()){hand.style.opacity=0;if(coach)coach.style.visibility='hidden';return}if(coach)coach.style.visibility='';
  if(!el||!el.getClientRects().length){hand.style.opacity=0;return}hand.style.opacity=1;const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  let x=cx,y=r.top+r.height*.7,rot=0;if(cx>A.right-90){x=r.left+r.width*.25;y=cy;rot=90}else if(cy>A.top+A.height*.68){y=r.top+r.height*.3;rot=180}
  hand.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg)`}
 function unpoint(keep){cancelAnimationFrame(raf);hand&&hand.remove();hand=null;coach&&coach.remove();coach=null}
 let pbT=0;function pointBook(){point('#bookTool','Your Business Book lives here');hand.soft=1;clearTimeout(pbT);pbT=setTimeout(()=>{if(hand&&(hand.sel==='#bookTool'||hand.sel==='.t-boss'))unpoint()},8000)}

 // ---- step-by-step onboarding for a brand-new player ----
 const lem=()=>own(0)||own(B.find(b=>b.code==='lem')?.id),bizEl=()=>document.querySelector('#sb [data-act=ask][data-bid="'+(B.find(b=>b.code==='lem')?.id??0)+'"]')||document.querySelector('#sb [data-act=ask]');
 const TUT=[
  {hero:1,say:["Welcome, {name}! I'm Mr Tycoon.","I built a trillion-dollar empire from one lemonade stand. Now I'm retiring, and I need someone to carry on my name."],e:'happy'},
  {say:["But you're not the only one who wants it. Every tycoon on the rich list is racing to be the next Trillionaire.","Some will cut corners with shady deals. And the police are watching all of you.","Get there first, gild your empire in gold, and your name lives forever. Ready, boss?"],e:'n'},
  {say:["Every empire starts with one business. Let's buy yours."],e:'n'},
  {go:'shop',text:'Tap the globe',at:'.allbtn',done:()=>ovKind==='shop'||!!lem()},
  {text:'Pick the Lemonade Stand',at:bizEl,done:()=>ovKind==='askbuy'||!!lem(),back:()=>!ovKind?'shop':null},
  {text:'Tap Buy',at:'#ovl [data-act=buy]',done:()=>!!lem(),back:()=>ovKind!=='askbuy'?'shop':null},
  {say:["Your first business! It takes a couple of minutes to build.","Tap the building site to build it faster."],e:'happy',skip:()=>!lem()?.busy},
  {text:'Tap the site to build faster',at:'#art',done:()=>!lem()?.busy},
  {say:["It's open! Your Lemonade Stand makes money every minute. That's called revenue.","Cash piles up in the stack. When you're ready, collect it."],e:'surprised',learn:'revenue'},
  {go:'collect',text:'Tap Collect',at:'#panel .collect',done:()=>(s.collects||0)>M().tc0,enter:()=>{M().tc0=s.collects||0}},
  {say:["Ka-ching! Money only counts once it's in your pocket. That's cash flow.","Your stand can only hold so much, so come back and collect often."],e:'happy',learn:'cashflow'},
  {go:'up',text:'Tap the green arrow to upgrade',at:'#upBtn',done:()=>!!document.querySelector('#ovl [data-act=doupgrade]')||lem()?.busy==='up',skip:()=>{const o=lem();return !o||o.busy||s.cash<st(o).up}},
  {text:'Tap Yes',at:'#ovl [data-act=doupgrade]',done:()=>lem()?.busy==='up'||(lem()?.level||1)>=2,back:()=>!document.querySelector('#ovl [data-act=doupgrade]')?'up':null},
  {say:["Upgrades make a business earn more and hold more. They take a little while to finish."],e:'n',skip:()=>(lem()?.level||1)<2&&lem()?.busy!=='up'},
  {say:["See this? That's your threat.","Some businesses attract the police. If your threat gets high, you can get caught. Good causes bring it down."],e:'worried',point:'#thrT'},
  {go:'gift',text:'Grab your free gift',at:'.tools [data-act=free]',done:()=>!!document.getElementById('claimBtn'),skip:()=>s.freeAt>now()},
  {text:'Tap Claim',at:'#claimBtn',done:()=>s.freeAt>now(),back:()=>!document.getElementById('claimBtn')&&s.freeAt<=now()?'gift':null},
  {say:["Everything I teach you goes in your Business Book.","Pass a lesson's quick quiz to earn 5 crystals. Tap the book to have a look."],e:'proud',point:'#bookTool'},
  {go:'book',text:'Open your Business Book',at:'#bookTool',done:()=>ovKind==='book'},
  {text:'Tap your first lesson',at:()=>document.querySelector('#lx .lx-o:not([disabled])')&&!document.querySelector('#lx .lx-go:not([disabled])')?document.querySelector('#lx .lx-opts'):document.querySelector('#lx .lx-go:not([disabled])')||document.querySelector('.lpath .node.cur')||document.querySelector('.lpath .node.new'),done:()=>Object.keys(M().read).length>0&&!document.getElementById('lx')},
  {text:'Close the book',at:'.sheet-h [data-act=close]',done:()=>ovKind!=='book'},
  {say:["That's the basics, boss! Buy more businesses, keep your threat low and collect often.","Remember, the rich list is racing you: $1 trillion first, then turn it all gold. I'll pop up at the big moments. Now go!"],e:'happy'}];
 let tutOn=-1;
 function tutGo(i){const m=M();m.tut=i;tutOn=-1;unpoint();save()}
 function tutTick(){const m=M();if(!s.name){return}
  // the goal talk was added as step 1: anyone already past the welcome moves up one so they carry on where they were
  if(!m.tutG){m.tutG=1;if(typeof m.tut==='number'&&m.tut>=1)m.tut++}
  let i=m.tut|0;if(i>=TUT.length){m.tut='done';unpoint();document.getElementById('app')?.classList.remove('tut');save();return}
  document.getElementById('app')?.classList.add('tut');const st_=TUT[i];
  if(st_.skip&&tutOn!==i&&st_.skip()){return tutGo(i+1)}
  if(st_.say){if(box||tutOn===i)return;if(busy()){freeAt=Date.now();return}if(Date.now()-freeAt<900)return;tutOn=i;if(st_.learn){learn(st_.learn);m.seen[st_.learn]=1;dot()}
   if(st_.hero){heroOn=true;setTimeout(()=>hero({pages:st_.say,e:st_.e,ctx:{name:esc(s.name||'boss')},onEnd:()=>tutGo(i+1)}),0);return}
   _show({id:st_.learn||'tut',ctx:{name:esc(s.name||'boss')},onEnd:()=>tutGo(i+1),point:st_.point,tut:1,pages:st_.say,e:st_.e});return}
  if(tutOn!==i){tutOn=i;st_.enter&&st_.enter();point(st_.at,st_.text)}
  if(st_.done()){return tutGo(i+1)}
  if(st_.back){const g=st_.back();if(g){const j=TUT.findIndex(x=>x.go===g);if(j>=0&&j<i)return tutGo(j)}}}

 const SIT_HINT={full:'when a business fills up',collect:'when you collect',cash:'when cash piles up',bought:'when you buy a business',upgraded:'after an upgrade',deal:'around shady deals',gold:'when you deal in gold',jail:'after a spell in jail',mgr:'when you hire a manager',mgrfull:'while a manager covers you',threat:'when your threat climbs',worth:'as your net worth grows',back:'when you come back',any:'at any moment'};
 const rulesList=()=>{const got=M().rules||{};return RULES.map((r,i)=>({t:r[2],les:(LI[r[1]]||{}).t||'',hint:SIT_HINT[r[0]]||'as you play',at:+got[i]||0}))};
 // ---- prototype only: fire any moment on demand ----
 function testPanel(){const L=LES.map(l=>`<button type="button" class="mtt" data-mact="mt" data-k="${l[0]}">${LI[l[0]].i+1}. ${l[1]}</button>`).join('');
  sheet('Mentor test',`<div class="mtp"><p>Prototype only. Fire any moment, whether or not it's happened in your game.</p>
  <div class="mtg"><button type="button" class="mtt hi new" data-mact="mt" data-k="newplayer">Start as a brand-new player</button><button type="button" class="mtt hi" data-mact="mt" data-k="intro">Short intro (no tutorial)</button><button type="button" class="mtt hi" data-mact="mt" data-k="catchup">Existing player intro</button><button type="button" class="mtt hi" data-mact="mt" data-k="peek">Idle peek</button><button type="button" class="mtt hi" data-mact="mt" data-k="tip">Idle tip now</button><button type="button" class="mtt hi" data-mact="mt" data-k="roiReal">Upgrade check (real numbers)</button><button type="button" class="mtt hi" data-mact="mt" data-k="rich">Give me $5B and 12 businesses</button><button type="button" class="mtt hi" data-mact="mt" data-k="rule">Tycoon's Rule moment</button><button type="button" class="mtt hi" data-mact="mt" data-k="mile">Milestone reaction</button><button type="button" class="mtt hi" data-mact="mt" data-k="raid">Gold vault raid</button><button type="button" class="mtt" data-mact="mt" data-k="reset">Reset mentor</button><button type="button" class="mtt" data-mact="mt" data-k="faces">All 7 faces</button></div>
  <h4>Lessons</h4><div class="mtg">${L}</div></div>`,'mtest')}
 function testRun(k){const m=M(),c=cur(),nb=nextBiz();
  const demo={biz:c?B[c.bid].name:'Lemonade Stand',th:Math.max(65,Math.round(threat())),gain:$m(Math.max(1000,income()*45)),upPay:'6 hours',nextPay:'2 hours',next:nb?nb.name:'Savings Bank',who:'Big Tony',n:Object.keys(m.learned).length||6};
  if(k==='newplayer'){try{s=fresh();s.mentor={};save();localStorage.setItem('mt.new','1')}catch(e){}return location.reload()}
  if(k==='rule'){const S=Object.keys(OPEN),sit=S[Math.floor(Math.random()*S.length)];return situation(sit,{biz:demo.biz,amt:$m(Math.max(1000,income()*30)),cash:$m(Math.max(s.cash,1e6)),n:s.owned.length||3,lv:12,th:demo.th,who:'Big Tony',gain:demo.gain,gold:'250',nw:'$1B'},true)}
  if(k==='mile'){const K=[['rank',{who:'The Kraken Syndicate',rank:5}],['goals',{n:14}],['tier',{tier:'Power Players'}]][Math.floor(Math.random()*3)];M().lastSay=0;return milestone(K[0],K[1])}
  if(k==='raid'){Raid.test();return}
  if(k==='peek')return showPeek(true);if(k==='tip')return tipNow();
  if(k==='reset'){s.mentor={mode:m.mode,init:1,tut:'done'};q=[];save();dot();return toast('Mentor reset. He\'ll greet you again in a moment.')}
  if(k==='rich'){s.cash=5e9;let i=0;for(const b of B){if(s.owned.length>=12)break;if((b.w|0)!==(s.world|0)||own(b.id)||b.secret||gemPay(b))continue;try{buy(b.id)}catch(e){}closeOv()}s.cash=5e9;save();upd();return toast('Done: $5B and a bigger empire','good')}
  if(k==='roiReal'){const o=c&&B[c.bid].rate>0?c:s.owned.find(o=>B[o.bid].rate>0);if(!o||!nb)return toast('Buy a business first');const x=st(o),g=x.nRate-x.rate,up=x.up/Math.max(1e-9,g),np=nb.price/nb.rate;learn('roi');m.seen.roi=1;dot();save();
   return show({id:'roi',ctx:{upPay:dur(up*60),nextPay:dur(np*60),next:nb.name},btns:[{l:'Upgrade',a:()=>toast('In the game this opens the upgrade')},{l:'Save up',p:1}]})}
  if(k==='faces'){const fs=['n','happy','worried','thinking','surprised','wink','proud'];return dialog('Mr Tycoon’s faces',`<div class="mtfaces">${fs.map(f=>`<span><i>${F(f)}</i>${f==='n'?'talking':f}</span>`).join('')}</div>`,'<button class="yes" data-act="close">Close</button>')}
  if(LI[k]){learn(k);m.seen[k]=1;dot();save()}
  show({id:k,ctx:demo})}
 function mountTest(){if(document.getElementById('mtestBtn'))return;const b=document.createElement('button');b.id='mtestBtn';b.type='button';b.dataset.mact='mtest';b.textContent='Mentor test';app().appendChild(b)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountTest);else mountTest();

 return{check,advise,moves,picks,gplan,rulesList,moment,openBook,show,tipNow,showPeek,point,unpoint,_tgt:()=>hand&&(typeof hand.sel==="function"?hand.sel():document.querySelector(hand.sel)),_step:()=>M().tut}})();
