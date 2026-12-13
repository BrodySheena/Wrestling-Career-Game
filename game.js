// ===== HS WRESTLING CAREER =====
const KEY='hsw_career_v1';
const STATES=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
const WEIGHTS=[106,113,120,126,132,138,144,150,157,165,175,190,215,285];
const ATTR={str:'Strength',spd:'Speed',sta:'Stamina',tec:'Technique',def:'Defense'};
const K=Object.keys(ATTR);
const STYLES={'Takedown Artist':{spd:8,tec:6},'Pinner':{str:6,tec:8},'Grinder':{sta:10,str:4},'Defensive Wall':{def:10,spd:4},'Scrambler':{spd:6,def:6,sta:2}};
const ASSOC={Pennsylvania:{a:'PIAA',d:'District',r:'Regional'},Ohio:{a:'OHSAA',d:'Sectional',r:'District'},'New Jersey':{a:'NJSIAA',d:'District',r:'Region'},Iowa:{a:'IHSAA',d:'Sectional',r:'District'},California:{a:'CIF',d:'League',r:'Section Masters'},'North Carolina':{a:'NCHSAA',d:'Conference',r:'Regional'},Illinois:{a:'IHSA',d:'Regional',r:'Sectional'},Michigan:{a:'MHSAA',d:'District',r:'Regional'},Minnesota:{a:'MSHSL',d:'Sub-Section',r:'Section'},Oklahoma:{a:'OSSAA',d:'District',r:'Regional'},Texas:{a:'UIL',d:'District',r:'Regional'},Virginia:{a:'VHSL',d:'Conference',r:'Region'},Georgia:{a:'GHSA',d:'Area',r:'Sectional'},Indiana:{a:'IHSAA',d:'Sectional',r:'Regional'},Missouri:{a:'MSHSAA',d:'District',r:'Sectional'},'New York':{a:'NYSPHSAA',d:'League',r:'Section'},Florida:{a:'FHSAA',d:'District',r:'Regional'},Colorado:{a:'CHSAA',d:'League',r:'Regional'},Tennessee:{a:'TSSAA',d:'Region',r:'Sectional'},Wisconsin:{a:'WIAA',d:'Regional',r:'Sectional'},Nebraska:{a:'NSAA',d:'Conference',r:'District'}};
const INV={Ohio:['Walsh Jesuit Ironman'],Pennsylvania:['Powerade Christmas Tournament'],Delaware:['Beast of the East'],California:['Doc Buchanan Invitational'],Nevada:['Reno Tournament of Champions'],'North Carolina':['Super 32 Challenge']};
const FN=["Jake","Tyler","Cole","Mason","Logan","Gavin","Austin","Hunter","Carter","Brody","Wyatt","Eli","Ryan","Nate","Owen","Caleb","Dylan","Luke","Chase","Isaiah","Marcus","Jordan","Dominic","Gage","Cody","Blake","Trent","Xavier","Andre","Kyle"];
const LN=["Miller","Johnson","Smith","Brown","Davis","Wilson","Moore","Taylor","Anderson","Thomas","Jackson","White","Harris","Martin","Thompson","Garcia","Martinez","Robinson","Clark","Lewis","Walker","Hall","Allen","Young","King","Wright","Scott","Green","Baker","Adams","Nelson","Hill","Campbell","Mitchell","Carter","Roberts","Phillips","Evans","Turner","Parker"];
const TOWNS=["Riverside","Oak Ridge","Lincoln","Jefferson","Franklin","Clinton","Madison","Washington","Lakeview","Hillcrest","Westfield","Eastwood","North Valley","South Point","Pine Grove","Cedar Creek","Fairview","Greenfield","Springdale","Maple Heights","Brookside","Highland","Mount Vernon","Granite Falls","Ironwood","Stonebridge","Red Oak","Blue Springs","Union","Liberty","Central Valley","Kingston","Bridgeport","Millbrook","Summit","Harrison","Marshall","Canyon","Prairie View","Northridge","Sycamore","Wellington","Ashland","Dover","Chester","Columbia","Bedford","Hampton"];

const $=id=>document.getElementById(id);
const rnd=Math.random, R=(a,b)=>a+rnd()*(b-a), RI=(a,b)=>Math.floor(R(a,b+1)), pick=a=>a[Math.floor(rnd()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ord=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:n%10]||'th');
const TYPE={FALL:'Fall',TF:'Tech Fall',MD:'Major Dec',DEC:'Decision'};

let S=null, M=null, UI={screen:'menu',cr:{add:{str:0,spd:0,sta:0,tec:0,def:0}}};
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const load=()=>{try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}if(S)fix()};
const ssNew=()=>({w:0,l:0,fall:0,tech:0,maj:0,dec:0,td:0,nf:0,esc:0,rev:0});
const mkRoster=()=>WEIGHTS.map(wt=>wt===S.wt?{wt,p:1}:{wt,n:pick(FN)+' '+pick(LN),g:RI(9,12),w:0,l:0});
function fix(){S.team=S.team||{w:0,l:0,cw:0,cl:0};S.tcar=S.tcar||{w:0,l:0};S.ss=S.ss||ssNew();S.roster=S.roster||mkRoster();S.cstand=S.cstand||S.conf.map(()=>({w:0,l:0}));S.mi=S.mi||0;S.streak=S.streak||0;S.best=S.best||0;S.car.t10=S.car.t10||0;S.hist=S.hist||[];S.wres=S.wres||{}}
function go(s){UI.screen=s;render();window.scrollTo(0,0)}

// ===== WORLD =====
const ovr=()=>Math.round(K.reduce((t,k)=>t+S.attr[k],0)/5);
const W=id=>id==='P'?null:(String(id)[0]==='n'?S.nat.find(w=>w.id===id):S.pool[id]);
const nm=id=>id==='P'?S.name:W(id).n;
const sch=id=>id==='P'?S.school:(W(id).sc||S.schools[W(id).s].n);
const rating=id=>id==='P'?ovr():W(id).ovr;
const score=id=>id==='P'?ovr()+0.7*(S.season.w-1.3*S.season.l)+S.rep/60:(w=>w.ovr+0.7*(w.w-1.3*w.l))(W(id));
const newW=(id,s,g)=>({id,n:pick(FN)+' '+pick(LN),s,g,ovr:clamp(Math.round(R(40,72)+(g-9)*4),35,92),w:0,l:0});
function genWorld(){
  const towns=shuffle(TOWNS.slice()).filter(t=>!S.school.includes(t)).slice(0,40);
  S.schools=towns.map(t=>({n:t+' High School',str:R(.3,.7)}));
  S.pool=S.schools.map((x,i)=>newW(i,i,RI(9,12)));
  S.conf=[0,1,2,3,4,5,6]; S.rivals=[0,1];
  S.confName=pick(['Valley','Metro','Mid-State','River','Capital','Northern','Southern','Tri-County'])+' Athletic Conference';
}
function newSchedule(){
  const a=ASSOC[S.state]||{}, inv=INV[S.state]||[], c=S.conf,ncs=shuffle(S.schools.map((_,i)=>i).slice(7)),nc=()=>ncs.pop();
  S.sched=[
    {t:'pre',n:'Preseason Training Camp'},
    {t:'dual',opps:[c[2]],home:true},{t:'tri',opps:[c[3],nc()],home:false},
    {t:'tour',n:inv[0]||S.state+' Holiday Classic',size:16,kind:'inv'},
    {t:'dual',opps:[c[0]],home:true},{t:'quad',opps:[c[4],nc(),nc()],home:true},
    {t:'tour',n:S.schools[RI(10,39)].n.replace(' High School','')+' Invitational',size:16,kind:'inv'},
    {t:'tri',opps:[c[5],nc()],home:true},{t:'dual',opps:[c[1]],home:false},{t:'dual',opps:[c[6]],home:true},
    {t:'tour',n:S.confName+' Championship',size:8,kind:'conf'},
    {t:'tour',n:(a.d||'District')+' Championships',size:8,kind:'dist'},
    {t:'tour',n:(a.r||'Regional')+' Championships',size:16,kind:'reg',need:'reg'},
    {t:'tour',n:(a.a?a.a+' ':'')+S.state+' State Championships',size:16,kind:'state',need:'state'},
    {t:'tour',n:'NHSCA High School Nationals',size:16,kind:'nat',need:'nat'},
    {t:'awards',n:'End-of-Season Awards'}];
  S.week=0;S.wres={};S.q={};S.sp={};S.season={w:0,l:0};S.trained=false;S.tour=null;S.mi=0;S.team={w:0,l:0,cw:0,cl:0};S.ss=ssNew();S.roster=mkRoster();S.cstand=S.conf.map(()=>({w:0,l:0}));
}
const evOpps=e=>e.opps||[e.opp];
const DT=['dual','tri','quad'];
const evName=e=>DT.includes(e.t)?(e.t==='dual'?'':e.t==='tri'?'Tri: ':'Quad: ')+(e.home?'vs ':'@ ')+evOpps(e).map(o=>S.schools[o].n.replace(' High School','')+(S.rivals.includes(o)?' (RIVAL)':'')).join(', '):e.n;
const evType=e=>({pre:'Preseason',dual:'Dual Meet',tri:'Tri-Meet',quad:'Quad Meet',tour:{inv:'Invitational',conf:'Conference',dist:'Postseason',reg:'Postseason',state:'State',nat:'National'}[e.kind],awards:'Awards'})[e.t];
function weekDate(i){const d=new Date(S.year,10,22+i*7);return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})}
const repTier=()=>S.rep<20?'Unknown':S.rep<60?'Local Name':S.rep<120?'Conference Star':S.rep<220?'State Contender':S.rep<350?'State Star':'National Name';
function rankList(){return ['P',...S.pool.map(w=>w.id)].sort((a,b)=>score(b)-score(a))}
const myRank=()=>rankList().indexOf('P')+1;

// ===== CREATE =====
function createCareer(){
  const style=$('cStyle').value, attr={};
  K.forEach(k=>attr[k]=60+(STYLES[style][k]||0)+UI.cr.add[k]);
  S={name:$('cName').value.trim()||'Player',school:$('cSchool').value.trim()||'Central High School',state:$('cState').value,wt:+$('cWt').value,style,attr,
    grade:9,year:2026,rep:0,car:{w:0,l:0,fall:0,tech:0,maj:0,dec:0,td:0,nf:0,esc:0,rev:0},seasons:[],trophies:[],nat:[],last:''};
  genWorld();newSchedule();fix();save();go('dash');
}
function crAdd(k,d){const a=UI.cr.add,used=K.reduce((t,x)=>t+a[x],0);if(d>0&&used>=10)return;if(d<0&&a[k]<=0)return;a[k]+=d;render()}

// ===== WEEK FLOW =====
function train(k){if(S.trained)return;const g=S.attr[k]<70?3:S.attr[k]<85?2:1;S.attr[k]=Math.min(99,S.attr[k]+g);S.trained=true;S.last=`Training: ${ATTR[k]} +${g}`;save();render()}
function simAIWeek(){if(S.week<9)S.cstand.forEach(c=>rnd()<.5?c.w++:c.l++);S.pool.forEach(w=>{for(let i=0;i<2;i++)rnd()<clamp(.5+(w.ovr-60)/70,.1,.9)?w.w++:w.l++})}
function nextWeek(){simAIWeek();S.week++;S.trained=false;save();go('dash')}
function playWeek(){
  const e=S.sched[S.week];
  if(e.t==='pre'){K.forEach(k=>S.attr[k]=Math.min(99,S.attr[k]+1));result('Preseason Camp Complete',['All attributes +1. Time to wrestle.']);return}
  if(DT.includes(e.t)){go('prematch');return}
  if(e.t==='awards'){doAwards();return}
  if(e.need&&!S.q[e.need]){(S.wres=S.wres||{})[S.week]='DNQ';result('Did Not Qualify',[`You did not qualify for the ${e.n}.`,'Keep training — next season is yours.']);return}
  if(!S.tour)makeTour(e);else tourStep();
  go('bracket');
}
function result(title,lines){UI.res={title,lines};go('result')}

// ===== MATCH RESULTS =====
function simMatch(id){
  const d=ovr()-rating(id), win=rnd()<clamp(.5+d/40,.05,.95), m=Math.abs(d)+R(-6,10);
  const type=m>18&&rnd()<.6?'FALL':m>14?'TF':m>8?'MD':'DEC';
  return {win,type,st:{td:win?RI(1,4):RI(0,2),nf:win&&type!=='DEC'?RI(1,2):0,esc:RI(0,2),rev:rnd()<.2?1:0},sc:type==='FALL'?'Fall':type==='TF'?'16-1':type==='MD'?RI(10,13)+'-'+RI(1,3):RI(3,7)+'-'+RI(1,3)}
}
function recordResult(id,r){
  const w=W(id),c=S.car;(S.hist=S.hist||[]).push({y:S.year,g:S.grade,ev:S.tour?S.tour.name:evName(S.sched[S.week]),o:w.n,os:sch(id),win:r.win,t:r.type,sc:r.sc});
  const ss=S.ss,ty={FALL:'fall',TF:'tech',MD:'maj',DEC:'dec'}[r.type];
  if(r.win){if(S.pool.includes(w)&&rankList().indexOf(id)<10)c.t10++;S.streak++;S.best=Math.max(S.best,S.streak);ss.w++;ss[ty]++;S.season.w++;c.w++;w.l++;c[ty]++;S.rep+=r.type==='FALL'?3:2;const k=pick(K);if(S.attr[k]<99)S.attr[k]++}
  else{S.streak=0;ss.l++;S.season.l++;c.l++;w.w++}
  if(r.st)['td','nf','esc','rev'].forEach(k=>{c[k]+=r.st[k];ss[k]+=r.st[k]});
}
const resLine=(id,r)=>`${r.win?'WIN':'LOSS'} — ${TYPE[r.type]} (${r.sc}) vs ${nm(id)}, ${sch(id)}`;

// ===== DUAL =====
const curOpp=()=>evOpps(S.sched[S.week])[S.mi];
function dualOpp(){return S.pool.find(w=>w.s===curOpp()).id}
function nextDual(){go('prematch')}
const BP={FALL:6,TF:5,MD:4,DEC:3};
function wrestleDual(sim){
  const id=dualOpp(),so=curOpp(),e=S.sched[S.week],fin=r=>{
    recordResult(id,r);
    const str=S.schools[so].str;let us=r.win?BP[r.type]:0,them=r.win?0:BP[r.type];
    S.roster.forEach(m=>{if(m.p)return;const p=pick([3,3,3,4,4,5,6,6]);if(rnd()<.5+(.5-str)*.6){us+=p;m.w++}else{them+=p;m.l++}});
    if(us===them)us++;
    const tw=us>them,ci=S.conf.indexOf(so);
    if(tw){S.team.w++;S.tcar.w++}else{S.team.l++;S.tcar.l++}
    if(ci>=0){if(tw){S.team.cw++;S.cstand[ci].l++}else{S.team.cl++;S.cstand[ci].w++}}
    S.last=resLine(id,r);
    S.wres[S.week]=(S.wres[S.week]?S.wres[S.week]+' | ':'')+(r.win?'W ':'L ')+TYPE[r.type]+' · Team '+(tw?'W ':'L ')+us+'-'+them;
    const n=evOpps(e).length,more=++S.mi<n;if(!more)S.mi=0;
    save();
    UI.res={title:r.win?'Victory!':'Defeat',lines:[resLine(id,r),`Team score: ${S.school} ${us}, ${S.schools[so].n} ${them} — ${tw?'TEAM WIN':'Team loss'}`,`Team record: ${S.team.w}-${S.team.l} (${S.team.cw}-${S.team.cl} conference)`,more?`Next up: dual ${S.mi+1} of ${n}`:''],next:more};go('result');
  };
  sim?fin(simMatch(id)):startMatch(id,fin);
}

// ===== TOURNAMENTS =====
const SEED={8:[1,8,4,5,3,6,2,7],16:[1,16,8,9,4,13,5,12,2,15,7,10,3,14,6,11]};
function entrants(kind,size){
  let ids=S.pool.map(w=>w.id);
  if(kind==='conf')ids=S.conf.map(s=>S.pool.find(w=>w.s===s).id);
  else if(kind==='nat'){
    S.nat=Array.from({length:15},(_,i)=>({id:'n'+i,n:pick(FN)+' '+pick(LN),sc:pick(TOWNS)+' HS ('+pick(STATES.filter(s=>s!==S.state))+')',ovr:RI(72,93),w:0,l:0}));
    ids=S.nat.map(w=>w.id);
  }else{
    ids.sort((a,b)=>score(b)-score(a));
    if(kind==='reg')ids=shuffle(ids.slice(0,30));
    else if(kind==='dist')ids=shuffle(ids.slice(8));
    else if(kind==='inv')ids=shuffle(ids);
  }
  return ['P',...ids.slice(0,size-1)];
}
function makeTour(e){
  const ids=entrants(e.kind,e.size).sort((a,b)=>score(b)-score(a)),o=SEED[e.size].map(s=>ids[s-1]),m=[];
  for(let i=0;i<o.length;i+=2)m.push({a:o[i],b:o[i+1],w:null});
  S.tour={name:e.n,path:[],kind:e.kind,seeds:ids,rounds:[m],cons:[],cur:m,stage:'champ',places:{},qfL:[],sfL:[],done:false};
  tourStep();
}
function simAI(a,b){const w=rnd()<1/(1+Math.exp(-(rating(a)-rating(b))/7))?a:b,l=w===a?b:a;W(w).w++;W(l).l++;return w}
const loser=m=>m.w===m.a?m.b:m.a;
function advanceTour(){
  const t=S.tour,n=t.cur.length;
  if(t.stage==='champ'){
    if(n===4)t.qfL=t.cur.map(loser);if(n===2)t.sfL=t.cur.map(loser);
    if(n===1){t.places[1]=t.cur[0].w;t.places[2]=loser(t.cur[0]);t.stage='c1';
      t.cur=[{a:t.sfL[0],b:t.sfL[1],lab:'3rd Place'},{a:t.qfL[0],b:t.qfL[1],lab:'Consolation Semi'},{a:t.qfL[2],b:t.qfL[3],lab:'Consolation Semi'}];t.cons.push(t.cur)}
    else{const nx=[];for(let i=0;i<n;i+=2)nx.push({a:t.cur[i].w,b:t.cur[i+1].w,w:null});t.rounds.push(nx);t.cur=nx}
  }else if(t.stage==='c1'){
    const[m3,a,b]=t.cur;t.places[3]=m3.w;t.places[4]=loser(m3);t.stage='c2';
    t.cur=[{a:a.w,b:b.w,lab:'5th Place'},{a:loser(a),b:loser(b),lab:'7th Place'}];t.cons.push(t.cur);
  }else{const[a,b]=t.cur;t.places[5]=a.w;t.places[6]=loser(a);t.places[7]=b.w;t.places[8]=loser(b);t.done=true;t.cur=[]}
}
function tourStep(){
  const t=S.tour;
  while(!t.done){
    t.cur.forEach(m=>{if(m.w==null&&m.a!=='P'&&m.b!=='P')m.w=simAI(m.a,m.b)});
    if(t.cur.some(m=>m.w==null))break;
    advanceTour();
  }
  save();
}
const pendingP=()=>S.tour&&S.tour.cur.find(m=>m.w==null&&(m.a==='P'||m.b==='P'));
function roundName(n,lab){return lab||{8:'Round of 16',4:'Quarterfinal',2:'Semifinal',1:'Championship Final'}[n]}
function wrestleTour(sim){
  const m=pendingP(),id=m.a==='P'?m.b:m.a,lab=roundName(S.tour.cur.length,m.lab);
  const fin=r=>{const up=r.win&&S.tour.seeds.indexOf(id)<S.tour.seeds.indexOf('P');(S.tour.path=S.tour.path||[]).push({r:lab,o:nm(id),sc:r.sc,t:r.type,win:r.win,up});recordResult(id,r);m.w=r.win?'P':id;m.sc=r.sc;S.last=lab+': '+resLine(id,r);tourStep();go('bracket')};
  sim?fin(simMatch(id)):startMatch(id,fin,S.tour.name+' — '+lab);
}
function finishTour(){
  const t=S.tour,pl=+(Object.keys(t.places).find(k=>t.places[k]==='P')||0),lines=[];
  S.sp[t.kind]=pl||null;(S.wres=S.wres||{})[S.week]=pl?ord(pl)+' Place':'Did not place';
  if(pl){
    lines.push(`You placed ${ord(pl)} at the ${t.name}.`);
    if(pl<=3||((t.kind==='state'||t.kind==='nat')&&pl<=8))S.trophies.push({n:t.name,place:pl,year:S.year,grade:S.grade});
    S.rep+=pl===1?{state:40,nat:60}[t.kind]||10:Math.max(0,8-pl);
  }else lines.push(`You were eliminated early at the ${t.name}. No placement.`);
  const qmap={dist:'reg',reg:'state',state:'nat'};
  if(qmap[t.kind]){if(pl&&pl<=4){S.q[qmap[t.kind]]=true;lines.push({reg:'Qualified for Regionals!',state:'QUALIFIED FOR THE STATE TOURNAMENT!',nat:'Earned an invite to NHSCA Nationals!'}[qmap[t.kind]])}
    else lines.push('Top 4 advance — your postseason is over.')}
  const path=t.path||[];lines.push(`Seed #${t.seeds.indexOf('P')+1} · Went ${path.filter(x=>x.win).length}-${path.filter(x=>!x.win).length}`);
  path.forEach(x=>lines.push(`${x.r}: ${x.win?'W':'L'} ${TYPE[x.t]} ${x.sc} vs ${x.o}${x.up?' — UPSET!':''}`));
  const nT=t.kind==='nat'?40:RI(8,24),tp=clamp(Math.round(R(.2,.7)*nT-([0,20,16,13,11,9,7,5,3][pl]||0)/4),1,nT);
  lines.push(`Team standings: ${S.school} finished ${ord(tp)} of ${nT} teams`);
  if(pl===1&&path.length&&path.every(x=>x.win&&x.t!=='DEC')){lines.push('⭐ Named OUTSTANDING WRESTLER of the tournament!');S.trophies.push({n:'Outstanding Wrestler — '+t.name,place:0,year:S.year,grade:S.grade,award:true});S.rep+=8}
  if(t.kind==='state'&&pl===1)lines.push('🏆 STATE CHAMPION! 🏆');
  S.tour=null;result(pl===1?'CHAMPION!':'Tournament Complete',lines);
}

// ===== AWARDS / SEASONS =====
function doAwards(){
  const sp=S.sp,ss=S.ss,a=[],aw=(i,n,d)=>a.push({i,n,d});
  if(S.season.w>0)aw('🎽','Varsity Letter',`${S.season.w}-${S.season.l} on the season`);
  if(sp.conf===1)aw('🥇','All-Conference 1st Team','Conference champion');else if(sp.conf&&sp.conf<=3)aw('🥈','All-Conference 2nd Team',ord(sp.conf)+' at conference');
  if(sp.state&&sp.state<=8)aw('🏅','All-State',ord(sp.state)+' at the state tournament');
  if(sp.state===1)aw('🏆','State Champion',S.wt+' lbs');
  if(sp.state===1&&S.season.l===0)aw('💎','Undefeated State Champion','Perfect season');
  if(sp.state===1&&myRank()===1)aw('👑','State Wrestler of the Year','#1 in '+S.state);
  if(sp.nat&&sp.nat<=8)aw('🇺🇸','NHSCA All-American',ord(sp.nat)+' at Nationals');
  if(S.grade===9&&sp.state&&sp.state<=8)aw('🌟','Freshman of the Year','State placer as a freshman');
  if(S.season.w>=Math.max(...S.roster.filter(m=>!m.p).map(m=>m.w)))aw('🔥','Team MVP','Most wins on the roster');
  if(ss.fall>=8)aw('📌','Pin Leader',ss.fall+' pins');
  if(ss.td>=40)aw('🤼','Takedown Leader',ss.td+' takedowns');
  if(S.season.w+S.season.l>=35)aw('🛡️','Iron Man',(S.season.w+S.season.l)+' matches wrestled');
  const team=[`Team record: ${S.team.w}-${S.team.l}`,`Conference duals: ${S.team.cw}-${S.team.cl}`];
  if(S.team.cw>=Math.max(...S.cstand.map(c=>c.w))){team.push('🏆 Conference Dual Champions!');S.trophies.push({n:S.confName+' Dual Champions',place:0,year:S.year,grade:S.grade,award:true})}
  a.forEach(x=>S.trophies.push({n:x.n,place:0,year:S.year,grade:S.grade,award:true}));
  S.seasons.push({year:S.year,grade:S.grade,w:S.season.w,l:S.season.l,state:sp.state||'-',rank:myRank(),pins:ss.fall,td:ss.td,tw:S.team.w,tl:S.team.l,wt:S.wt});
  const q=sp.state===1?'"That is a state champion. Hard work pays off."':sp.state?'"You proved you belong on the state podium. Next year we go higher."':S.season.w>S.season.l?'"Solid season. Get in the room this summer and come back hungry."':'"Tough year. Champions are built in the offseason."';
  UI.cer={a,team,q};save();go('ceremony');
}
function newSeason(){if(S.grade>=12){go('career');return}go('weight')}
function startSeason(d){
  S.grade++;S.year++;K.forEach(k=>S.attr[k]=Math.min(99,S.attr[k]+3));
  S.pool=S.pool.map(w=>w.g>=12?newW(w.id,w.s,9):{...w,g:w.g+1,ovr:Math.min(95,w.ovr+RI(1,5)),w:0,l:0});
  if(d){S.wt=WEIGHTS[WEIGHTS.indexOf(S.wt)+d];
    if(d>0){S.attr.str=Math.min(99,S.attr.str+3);S.attr.spd=Math.max(30,S.attr.spd-1)}else{S.attr.spd=Math.min(99,S.attr.spd+2);S.attr.str=Math.max(30,S.attr.str-1)}
    S.pool=S.pool.map(w=>newW(w.id,w.s,RI(9,12)))}
  newSchedule();save();go('dash');
}

// ===== MATCH ENGINE =====
const EXP=4;
function startMatch(id,onDone,title){
  const o={};K.forEach(k=>o[k]=clamp(rating(id)+RI(-8,8),30,99));
  M={id,o,onDone,title:title||evName(S.sched[S.week]),ps:0,os:0,per:1,ex:0,pos:'N',ride:0,psta:100,osta:100,log:[],ot:0,choose:false,def:false,pas:0,stall:0,end:null,st:{td:0,nf:0,esc:0,rev:0}};
  log('ev','Period 1 — wrestlers start in neutral.');go('match');
}
function log(c,t){M.log.unshift({c,t})}
const P=k=>S.attr[k]*(.65+.35*M.psta/100), O=k=>M.o[k]*(.65+.35*M.osta/100);
const ch=(a,b,x)=>clamp(.5+(a-b)/70+(x||0),.05,.93);
function pts(who,n,t){who==='p'?M.ps+=n:M.os+=n;log(who==='p'?'pp':'op',`${t} (+${n})`)}
function tdP(t){pts('p',2,'TAKEDOWN '+S.name+' — '+t);M.pos='T';M.st.td++}
function tdO(t){pts('o',2,'Takedown '+nm(M.id)+' — '+t);M.pos='B'}
function pinTry(who,pc){if(rnd()<pc){M.end={win:who==='p',type:'FALL',sc:'Fall'};log('ev',(who==='p'?S.name:nm(M.id))+' gets the PIN! 📌');return true}return false}
function act(a){
  if(M.end||M.choose)return;
  const start=M.pos,oMove=pick(['single leg','double leg','high crotch']);
  if(M.pos==='N'){
    const oShoot=rnd()<.35+(M.o.spd-50)/200;
    if(a==='headlock'){if(rnd()<ch(P('str'),O('def'),-.2)){tdP('HEADLOCK THROW');pts('p',2,'Lands on his back — near fall');M.st.nf++;if(pinTry('p',.25))return finish()}else if(rnd()<.5){tdO('headlock countered');pts('o',2,'You get caught on your back')}else log('','Headlock attempt slips off.')}
    else if(a==='single'||a==='double'||a==='ankle'){
      const att=a==='double'?(P('str')+P('spd'))/2:(P('spd')+P('tec'))/2,nmv={single:'single leg',double:'double leg',ankle:'ankle pick'}[a];
      if(oShoot){log('ev','Both shoot — SCRAMBLE!');rnd()<ch(att,(O('spd')+O('tec'))/2)?tdP('wins the scramble'):tdO('wins the scramble')}
      else{const spr=rnd()<.55,p=ch(att,O('def'),{single:.05,double:-.02,ankle:-.06}[a])-(spr?.18:0);
        if(rnd()<p){tdP(nmv+' finish');if(a==='double'&&rnd()<.25){pts('p',2,'Near fall off the double');M.st.nf++;pinTry('p',.08)}}
        else if(spr&&rnd()<({double:.45,single:.3,ankle:.1}[a]))tdO('sprawl and spin behind');
        else log('','Your '+nmv+' is stuffed. Back to the feet.')}
    }else if(a==='sprawl'){
      if(oShoot){rnd()<ch(P('def'),O('tec'),.12)?tdP('sprawl & go-behind counter'):tdO(oMove)}
      else{log('','No shots taken — hand-fighting in the middle.');M.psta=Math.min(100,M.psta+3)}
    }else{
      M.psta=Math.min(100,M.psta+12);
      if(oShoot&&rnd()<ch(O('tec'),P('def'),-.05))tdO(oMove);else log('','You control the ties and catch your breath.');
    }
  }else if(M.pos==='T'){
    let em=0;
    if(a==='legride'){em=-.1;if(rnd()<ch(P('tec'),O('def'),-.3)){pts('p',2,'Power half off the legs — NEAR FALL');M.st.nf++}else log('','You throw in the legs and ride.')}
    else if(a==='ride'){em=-.15;log('','You break him down and ride hard.')}
    else{const cr=a==='cradle';
      if(rnd()<ch(P('tec'),O('def'),cr?-.22:-.12)){const n=cr||rnd()<.35?3:2;pts('p',n,(cr?'Cradle':'Tilt')+' — NEAR FALL');M.st.nf++;
        if(pinTry('p',clamp(.12+(P('str')-O('def'))/150+(100-M.osta)/250+(cr?.12:0),.03,.6)))return finish()}
      else if(cr&&rnd()<.3){pts('o',2,'Reversal '+nm(M.id)+' off the failed cradle');M.pos='B'}
      else{em=cr?.1:.05;log('',(cr?'Cradle':'Tilt')+' attempt fails.')}}
    if(M.pos==='T'&&rnd()<ch((O('spd')+O('str'))/2,(P('str')+P('tec'))/2,-.22+em)){
      if(rnd()<.3){pts('o',2,'Reversal '+nm(M.id));M.pos='B'}else{pts('o',1,'Escape '+nm(M.id));M.pos='N'}}
  }else{
    const tilt=rnd()<.35;
    if(a==='stand'){if(rnd()<ch(P('spd'),O('str'),-.05)){pts('p',1,'ESCAPE '+S.name+' — stand-up');M.pos='N';M.st.esc++}else log('','Stand-up attempt broken down.')}
    else if(a==='granby'){if(rnd()<ch(P('spd'),O('tec'),-.12)){if(rnd()<.4){pts('p',2,'REVERSAL '+S.name+' — granby roll');M.pos='T';M.st.rev++}else{pts('p',1,'ESCAPE '+S.name+' — granby roll');M.pos='N';M.st.esc++}}else log('','Granby stuffed.')}
    else if(a==='switch'){if(rnd()<ch(P('tec'),O('tec'),-.15)){pts('p',2,'REVERSAL '+S.name+' — switch');M.pos='T';M.st.rev++}else log('','Switch countered.')}
    else log('','You base up and protect.');
    if(M.pos==='B'&&tilt&&rnd()<ch(O('tec'),P('def'),-.2-(a==='base'?.25:0))){pts('o',rnd()<.3?3:2,'Near fall '+nm(M.id));
      if(pinTry('o',clamp(.08+(O('str')-P('def'))/150+(100-M.psta)/250,.02,.5)))return finish()}
  }
  if(['hand','base','ride'].includes(a)){if(++M.pas>=3){M.pas=0;if(++M.stall===1)log('op','Stalling warning on '+S.name);else pts('o',1,'Stalling penalty on '+S.name)}}else M.pas=0;
  if(start==='T')M.ride+=30;if(start==='B')M.ride-=30;
  const cost={single:10,double:12,sprawl:6,hand:0,ride:5,tilt:8,cradle:12,stand:8,switch:10,base:4,ankle:8,headlock:12,legride:6,granby:10}[a];
  M.psta=Math.max(5,M.psta-cost*(1.4-S.attr.sta/100));M.osta=Math.max(5,M.osta-7*(1.4-M.o.sta/100));
  if(M.end)return finish();
  if(Math.abs(M.ps-M.os)>=15)return finish();
  if(M.ot&&M.ps!==M.os)return finish();
  M.ex++;
  if(M.ot&&M.ex>=3){log('ev','Ultimate tiebreaker ride-out!');rnd()<ch(P('sta'),O('sta'))?pts('p',1,'Escape in tiebreaker'):pts('o',1,'Escape in tiebreaker');return finish()}
  if(!M.ot&&M.ex>=EXP)endPeriod();
  render();
}
function endPeriod(){
  M.ex=0;M.psta=Math.min(100,M.psta+15*S.attr.sta/70);M.osta=Math.min(100,M.osta+15*M.o.sta/70);
  if(M.per===1){M.per=2;M.choose=true;log('ev','End of period 1. Your choice.')}
  else if(M.per===2){M.per=3;if(M.def){M.choose=true;log('ev','End of period 2. Your choice.')}else oppChoose()}
  else regEnd();
}
function oppChoose(){const c=pick(['T','B','N']);M.pos=c==='B'?'T':c==='T'?'B':'N';log('ev',`Period ${M.per}: opponent chooses ${{T:'top',B:'bottom',N:'neutral'}[c]}.`)}
function choosePos(c){
  M.choose=false;
  if(c==='D'){M.def=true;log('ev','You defer.');oppChoose()}
  else{M.pos=c;log('ev',`Period ${M.per}: you choose ${{T:'top',B:'bottom',N:'neutral'}[c]}.`)}
  render();
}
function regEnd(){
  if(M.ride>=60)pts('p',1,'Riding time point');else if(M.ride<=-60)pts('o',1,'Riding time point');
  if(M.ps!==M.os)return finish();
  M.ot=1;M.pos='N';M.ex=0;log('ev','TIED — Sudden Victory overtime!');
}
function finish(){
  if(!M.end||M.end.type!=='FALL'){const d=Math.abs(M.ps-M.os);M.end={win:M.ps>M.os,type:d>=15?'TF':d>=8?'MD':'DEC',sc:Math.max(M.ps,M.os)+'-'+Math.min(M.ps,M.os)+(M.ot?' OT':'')}}
  M.end.st=M.st;log('ev',(M.end.win?'🏆 '+S.name:nm(M.id))+' wins by '+TYPE[M.end.type]+'!');render();
}
function matchDone(){const r=M.end,f=M.onDone;M=null;f(r)}

// ===== RENDER =====
const NAV=[['dash','Career'],['team','Team'],['schedule','Schedule'],['rankings','Rankings'],['stats','Stats'],['history','Past Matches'],['trophies','Trophies']];
function render(){
  const s=UI.screen,inGame=S&&!['menu','create','match'].includes(s);
  $('nav').innerHTML=inGame?NAV.map(([k,l])=>`<button class="${s===k?'on':''}" onclick="go('${k}')">${l}</button>`).join('')+`<button onclick="go('menu')">Menu</button>`:'';
  $('app').innerHTML=(V[s]||V.menu)();
}
const tile=(l,v,c)=>`<div class="tile"><div class="tv" style="color:${c||'#fff'}">${v}</div><div class="tl">${l}</div></div>`;
const pct=(a,b)=>b?Math.round(a/b*100):0;
function strip(){const c=S.car,m=c.w+c.l,b=c.fall+c.tech+c.maj;return `<div class="tiles">${tile('Overall',ovr(),'var(--gold)')}${tile('State Rank','#'+myRank(),'var(--red)')}${tile('Win %',pct(c.w,m)+'%')}${tile('Pins',c.fall)}${tile('Bonus %',pct(b,c.w)+'%')}${tile('Takedowns',c.td)}${tile('Near Falls',c.nf)}${tile('Team Record',S.team.w+'-'+S.team.l)}${tile('Win Streak',S.streak)}${tile('Reputation',S.rep)}${tile('Medals',S.trophies.filter(t=>!t.award).length,'var(--gold)')}</div>`}
const bar=(l,v)=>`<div class="stat"><b>${l}</b><div class="bar"><i style="width:${v}%"></i></div><span>${Math.round(v)}</span></div>`;
const V={
menu:()=>`<div class="hero"><h1>HIGH SCHOOL <span>WRESTLING</span><br>CAREER</h1><p>Start on varsity. Climb the rankings. Become a state champion.</p>
  <div class="row" style="justify-content:center">${S?`<button class="btn gold" onclick="go('dash')">Continue Career</button>`:''}
  <button class="btn" onclick="UI.cr.add={str:0,spd:0,sta:0,tec:0,def:0};go('create')">New Career</button>
  ${S?`<button class="btn alt" onclick="if(confirm('Delete saved career?')){localStorage.removeItem(KEY);S=null;render()}">Delete Save</button>`:''}</div>
  ${S?`<p class="mut">Saved: ${S.name} · ${S.school} · ${S.wt} lbs · ${S.car.w}-${S.car.l}</p>`:''}</div>`,
create:()=>{const a=UI.cr.add,left=10-K.reduce((t,k)=>t+a[k],0),st=($('cStyle')||{}).value||'Takedown Artist',keep=id=>($(id)||{}).value;
  return `<h1>Create Wrestler</h1><div class="grid g2" style="margin-top:16px"><div class="card">
  <label>Name</label><input id="cName" value="${keep('cName')||''}" placeholder="Your name">
  <label>High School</label><input id="cSchool" value="${keep('cSchool')||''}" placeholder="e.g. Matthews High School">
  <label>State</label><select id="cState">${STATES.map(x=>`<option ${keep('cState')===x?'selected':''}>${x}</option>`).join('')}</select>
  <label>Weight Class</label><select id="cWt">${WEIGHTS.map(w=>`<option value="${w}" ${keep('cWt')==w?'selected':''}>${w} lbs</option>`).join('')}</select>
  <label>Style</label><select id="cStyle" onchange="render()">${Object.keys(STYLES).map(x=>`<option ${st===x?'selected':''}>${x}</option>`).join('')}</select>
  <label>Starting Level</label><input value="Varsity — Freshman" disabled></div>
  <div class="card"><h2>Attributes · <span style="color:var(--gold)">${left} points left</span></h2>
  ${K.map(k=>{const v=60+(STYLES[st][k]||0)+a[k];return `<div class="row">${bar(ATTR[k],v).replace('class="stat"','class="stat" style="flex:1"')}<button class="btn alt sm" onclick="crAdd('${k}',-1)">−</button><button class="btn alt sm" onclick="crAdd('${k}',1)">+</button></div>`}).join('')}
  <p class="mut" style="margin:14px 0">Style bonuses are already applied. Spend 10 points.</p>
  <button class="btn" onclick="createCareer()">Start Career</button></div></div>`},
dash:()=>{const e=S.sched[S.week];return `<div class="row sp"><div><h1>${S.name}</h1><div class="mut">${S.school} · ${S.state} · ${S.wt} lbs · ${['Freshman','Sophomore','Junior','Senior'][S.grade-9]} · ${S.style}</div></div>
  <div class="row"><span class="tag r">#${myRank()} in ${S.state}</span><span class="tag g">${repTier()}</span></div></div>
  ${strip()}<div class="grid g3" style="margin-top:18px">
   <div class="card"><h2>Overall</h2><div class="big">${ovr()}</div>${K.map(k=>bar(ATTR[k],S.attr[k])).join('')}</div>
   <div class="card"><h2>Season ${S.year}-${(S.year+1)%100}</h2><div class="big">${S.season.w}-${S.season.l}</div><div class="mut">Career ${S.car.w}-${S.car.l} · ${S.car.fall} pins · Rep ${S.rep}</div>
    <h2 style="margin-top:16px">Training (1/week)</h2><div class="row">${K.map(k=>`<button class="btn alt sm" ${S.trained?'disabled':''} onclick="train('${k}')">${ATTR[k]}</button>`).join('')}</div>
    <p class="mut" style="margin-top:10px">${S.last||''}</p></div>
   <div class="card"><h2>Week ${S.week+1} · ${weekDate(S.week)}</h2><span class="tag">${evType(e)}</span><h3 style="margin:10px 0 16px">${evName(e)}</h3>
    ${e.need&&!S.q[e.need]?'<p class="mut" style="margin-bottom:12px">Not qualified.</p>':''}
    <button class="btn" onclick="playWeek()">${e.t==='pre'?'Complete Camp':e.t==='awards'?'View Awards':S.tour?'Resume Tournament':'Go to Event'}</button></div></div>`},
prematch:()=>{const id=dualOpp(),e=S.sched[S.week],w=W(id),so=curOpp(),n=evOpps(e).length;return `<h1>${evType(e)} ${e.home?'(Home)':'(Away)'}${n>1?` · Dual ${S.mi+1} of ${n}`:''}</h1><div class="card" style="margin-top:16px"><div class="board">
  <div><div class="nm">${S.name}</div><div class="mut">${S.school}<br>${S.season.w}-${S.season.l} · OVR ${ovr()}</div></div><div class="clk"><div>VS</div><div class="mut">${S.wt} lbs</div></div>
  <div style="text-align:right"><div class="nm">${w.n}</div><div class="mut">${S.schools[so].n}<br>${w.w}-${w.l} · OVR ${w.ovr} · Gr ${w.g}</div></div></div>
  ${S.rivals.includes(so)?'<p style="margin-top:12px"><span class="tag r">Rivalry Dual</span></p>':''}
  <h2 style="margin-top:18px">Tale of the Tape</h2>${[['Overall',ovr(),w.ovr],['Record',S.season.w,w.w],['State Rank',myRank(),rankList().indexOf(id)+1]].map(([l,a,b])=>`<div class="cmp"><b>${l==='Record'?S.season.w+'-'+S.season.l:a}</b><span>${l}</span><b>${l==='Record'?w.w+'-'+w.l:b}</b></div>`).join('')}
  <div class="acts"><button class="btn" onclick="wrestleDual(false)">Wrestle</button><button class="btn alt" onclick="wrestleDual(true)">Sim Match</button><button class="btn alt" onclick="go('dash')">Back</button></div></div>`},
match:()=>{const pos={N:'Neutral',T:'You are on TOP',B:'You are on BOTTOM'}[M.pos],clk=M.ot?'SV':`${Math.floor((120-M.ex*30)/60)}:${String((120-M.ex*30)%60).padStart(2,'0')}`;
  const A={N:[['single','Single Leg'],['double','Double Leg'],['sprawl','Sprawl / Counter'],['ankle','Ankle Pick'],['headlock','Headlock Throw'],['hand','Hand Fight']],T:[['ride','Breakdown & Ride'],['tilt','Tilt / Half Nelson'],['legride','Leg Ride'],['cradle','Cradle (risky)']],B:[['stand','Stand-Up'],['switch','Switch'],['granby','Granby Roll'],['base','Base Up']]}[M.pos];
  return `<div class="mut" style="margin-bottom:8px">${M.title}</div><div class="board"><div><div class="nm">${S.name}</div><div class="mut">${S.school}</div><div class="sc">${M.ps}</div></div>
  <div class="clk"><div>${clk}</div><div class="mut">${M.ot?'OVERTIME':'PERIOD '+M.per}</div><div class="mut">RT ${M.ride>=0?'+':'-'}${Math.floor(Math.abs(M.ride)/60)}:${String(Math.abs(M.ride)%60).padStart(2,'0')}</div></div>
  <div style="text-align:right"><div class="nm">${nm(M.id)}</div><div class="mut">${sch(M.id)}</div><div class="sc">${M.os}</div></div></div>
  <div class="grid g2" style="margin-top:16px"><div class="card"><h2>${M.end?'Final':pos}</h2>${bar('Your Gas',M.psta)}${bar('Opp Gas',M.osta)}<div class="mut" style="margin-top:6px">TD ${M.st.td} · NF ${M.st.nf} · Esc ${M.st.esc} · Rev ${M.st.rev} · Stall warnings ${M.stall}</div>
   <div class="acts">${M.end?`<button class="btn gold" onclick="matchDone()">Continue</button>`:M.choose?`<span class="mut" style="width:100%">Choose position for period ${M.per}:</span>${[['T','Top'],['B','Bottom'],['N','Neutral']].map(([c,l])=>`<button class="btn" onclick="choosePos('${c}')">${l}</button>`).join('')}${M.per===2?`<button class="btn alt" onclick="choosePos('D')">Defer</button>`:''}`:A.map(([k,l])=>`<button class="btn" onclick="act('${k}')">${l}</button>`).join('')}</div></div>
  <div class="card"><h2>Match Log</h2><div class="log">${M.log.map(l=>`<div class="${l.c}">${l.t}</div>`).join('')}</div></div></div>`},
bracket:()=>{const t=S.tour;if(!t)return V.dash();const p=pendingP(),seed=id=>t.seeds.indexOf(id)+1;
  const mt=m=>`<div class="mt">${m.lab?`<div class="mut">${m.lab}</div>`:''}${[m.a,m.b].map(id=>`<div class="${m.w!=null?(m.w===id?'win':'lose'):''} ${id==='P'?'pl':''}"><span>(${seed(id)}) ${nm(id)}</span><span>${m.w===id?'W':''}</span></div>`).join('')}</div>`;
  return `<div class="row sp"><h1>${t.name}</h1>${t.done?`<button class="btn gold" onclick="finishTour()">Finish Tournament</button>`:p?`<div class="row"><button class="btn" onclick="wrestleTour(false)">Wrestle ${roundName(t.cur.length,p.lab)}</button><button class="btn alt" onclick="wrestleTour(true)">Sim</button></div>`:''}</div>
  <p class="mut" style="margin:8px 0">Your seed: #${seed('P')} of ${t.seeds.length}</p>${(t.path||[]).length?`<div class="card"><h2>Your Path</h2>${t.path.map(x=>`<div class="cmp"><span>${x.r}</span><b style="width:auto">${x.win?'W':'L'} ${TYPE[x.t]} ${x.sc}</b><span>vs ${x.o}${x.up?' · UPSET':''}</span></div>`).join('')}</div>`:''}${p?`<p class="mut" style="margin:8px 0">Next: vs ${nm(p.a==='P'?p.b:p.a)} (${sch(p.a==='P'?p.b:p.a)})</p>`:''}
  <div class="card" style="margin-top:14px"><h2>Championship Bracket</h2><div class="brk">${t.rounds.map(r=>`<div class="col"><div class="mut">${roundName(r.length)}</div>${r.map(mt).join('')}</div>`).join('')}</div></div>
  ${t.cons.length?`<div class="card"><h2>Placement Matches</h2><div class="brk">${t.cons.map(r=>`<div class="col">${r.map(mt).join('')}</div>`).join('')}</div></div>`:''}
  ${t.done?`<div class="card"><h2>Final Placings</h2>${Object.keys(t.places).map(k=>`<div class="${t.places[k]==='P'?'pl':''}" style="padding:4px 0">${ord(+k)} — ${nm(t.places[k])}, ${sch(t.places[k])}</div>`).join('')}</div>`:''}`},
result:()=>`<div class="card" style="text-align:center;padding:50px;margin-top:30px"><h1>${UI.res.title}</h1>${UI.res.lines.map(l=>`<p style="margin:12px 0;font-size:17px">${l}</p>`).join('')}
  <button class="btn" style="margin-top:20px" onclick="${UI.res.end?'newSeason()':UI.res.next?'nextDual()':'nextWeek()'}">${UI.res.end?(S.grade>=12?'Finish Career':'Continue to Offseason'):UI.res.next?'Next Dual':'Continue'}</button></div>`,
schedule:()=>`<h1>${S.year}-${(S.year+1)%100} Schedule</h1><div class="card" style="margin-top:16px"><table><tr><th>Wk</th><th>Date</th><th>Type</th><th>Event</th><th>Status</th></tr>
  ${S.sched.map((e,i)=>`<tr class="${i===S.week?'me':''}"><td>${i+1}</td><td>${weekDate(i)}</td><td>${evType(e)}</td><td>${evName(e)}</td><td>${i<S.week?((S.wres||{})[i]||'Done'):i===S.week?'<span class="tag r">Now</span>':e.need?(S.q[e.need]?'<span class="tag w">Qualified</span>':'Qualify'):''}</td></tr>`).join('')}</table></div>`,
rankings:()=>{const L=rankList(),me=L.indexOf('P');return `<h1>${S.state} Rankings · ${S.wt} lbs</h1><div class="card" style="margin-top:16px"><table><tr><th>#</th><th>Wrestler</th><th>School</th><th>Gr</th><th>Record</th><th>OVR</th></tr>
  ${L.slice(0,25).concat(me>=25?['P']:[]).map(id=>{const w=W(id),p=id==='P';return `<tr class="${p?'me':''}"><td>${L.indexOf(id)+1}</td><td>${nm(id)}</td><td>${sch(id)}</td><td>${p?S.grade:w.g}</td><td>${p?S.season.w+'-'+S.season.l:w.w+'-'+w.l}</td><td>${rating(id)}</td></tr>`}).join('')}</table></div>`},
stats:()=>{const c=S.car,tot=c.w+c.l;const br=(l,v)=>`<div class="stat"><b>${l}</b><div class="bar"><i style="width:${pct(v,c.w)}%"></i></div><span>${v}</span></div>`,av=v=>tot?(v/tot).toFixed(2):'0.00';
  return `<h1>Career Statistics</h1>${strip()}<div class="tiles">${tile('Best Streak',S.best)}${tile('Top-10 Wins',c.t10||0,'var(--gold)')}${tile('Season Record',S.ss.w+'-'+S.ss.l)}${tile('Season Pins',S.ss.fall)}${tile('Season TD',S.ss.td)}${tile('Team All-Time',S.tcar.w+'-'+S.tcar.l)}</div><div class="grid g2" style="margin-top:16px"><div class="card"><h2>Win Breakdown</h2>${br('Pins',c.fall)}${br('Tech Falls',c.tech)}${br('Major Decs',c.maj)}${br('Decisions',c.dec)}</div>
  <div class="card"><h2>Per Match Averages</h2><div class="tiles" style="margin:0">${tile('TD / Match',av(c.td))}${tile('NF / Match',av(c.nf))}${tile('Esc / Match',av(c.esc))}${tile('Rev / Match',av(c.rev))}</div></div></div><div class="grid g3">
  <div class="card"><h2>Record</h2><div class="big">${c.w}-${c.l}</div><div class="mut">Win % ${tot?Math.round(c.w/tot*100):0}</div></div>
  <div class="card"><h2>Bonus Wins</h2><p>Pins: <b>${c.fall}</b></p><p>Tech Falls: <b>${c.tech}</b></p><p>Major Decs: <b>${c.maj}</b></p><p>Decisions: <b>${c.dec}</b></p></div>
  <div class="card"><h2>Mat Stats (wrestled)</h2><p>Takedowns: <b>${c.td}</b></p><p>Near Falls: <b>${c.nf}</b></p><p>Escapes: <b>${c.esc}</b></p><p>Reversals: <b>${c.rev}</b></p></div></div>
  <div class="card"><h2>By Season</h2><table><tr><th>Season</th><th>Grade</th><th>Record</th><th>State Place</th><th>Final Rank</th><th>Wt</th><th>Pins</th><th>TD</th><th>Team</th></tr>
  ${S.seasons.map(s=>`<tr><td>${s.year}-${(s.year+1)%100}</td><td>${s.grade}</td><td>${s.w}-${s.l}</td><td>${s.state==='-'?'-':ord(s.state)}</td><td>#${s.rank}</td><td>${s.wt||'-'}</td><td>${s.pins??'-'}</td><td>${s.td??'-'}</td><td>${s.tw!=null?s.tw+'-'+s.tl:'-'}</td></tr>`).join('')||'<tr><td colspan=5 class="mut">First season in progress</td></tr>'}</table></div>`},
team:()=>{const st=[{n:S.school,w:S.team.cw,l:S.team.cl,me:1},...S.conf.map((s,i)=>({n:S.schools[s].n,w:S.cstand[i].w,l:S.cstand[i].l}))].sort((a,b)=>b.w-a.w||a.l-b.l);
  return `<h1>${S.school} Wrestling</h1><div class="tiles">${tile('Team Record',S.team.w+'-'+S.team.l,'var(--gold)')}${tile('Conference',S.team.cw+'-'+S.team.cl)}${tile('Conf Standing',ord(st.findIndex(x=>x.me)+1),'var(--red)')}${tile('All-Time',S.tcar.w+'-'+S.tcar.l)}</div>
  <div class="grid g2" style="margin-top:16px"><div class="card"><h2>Varsity Lineup</h2><table><tr><th>Wt</th><th>Wrestler</th><th>Gr</th><th>Record</th></tr>${S.roster.map(m=>`<tr class="${m.p?'me':''}"><td>${m.wt}</td><td>${m.p?S.name:m.n}</td><td>${m.p?S.grade:m.g}</td><td>${m.p?S.season.w+'-'+S.season.l:m.w+'-'+m.l}</td></tr>`).join('')}</table></div>
  <div class="card"><h2>${S.confName} Dual Standings</h2><table><tr><th>#</th><th>School</th><th>W-L</th></tr>${st.map((x,i)=>`<tr class="${x.me?'me':''}"><td>${i+1}</td><td>${x.n}</td><td>${x.w}-${x.l}</td></tr>`).join('')}</table></div></div>`},
ceremony:()=>{const c=UI.cer;if(!c)return V.dash();const ss=S.ss;return `<h1 style="text-align:center">${S.year}-${(S.year+1)%100} Awards Banquet</h1><p class="mut" style="text-align:center">${S.school} Wrestling</p>
  <div class="tiles">${tile('Record',S.season.w+'-'+S.season.l,'var(--gold)')}${tile('Team',S.team.w+'-'+S.team.l)}${tile('Pins',ss.fall)}${tile('Takedowns',ss.td)}${tile('State',S.sp.state?ord(S.sp.state):'—','var(--red)')}${tile('Final Rank','#'+myRank())}</div>
  <div class="card" style="margin-top:16px"><h2>Individual Awards</h2><div class="trophies">${c.a.map(x=>`<div class="tro"><div class="ic">${x.i}</div><b>${x.n}</b><div class="mut">${x.d}</div></div>`).join('')||'<p class="mut">No awards this year.</p>'}</div></div>
  <div class="grid g2"><div class="card"><h2>Team</h2>${c.team.map(l=>`<p style="margin:6px 0">${l}</p>`).join('')}</div><div class="card"><h2>Coach's Words</h2><p style="font-style:italic;font-size:17px">${c.q}</p><p class="mut">— Head Coach</p></div></div>
  <div style="text-align:center"><button class="btn gold" onclick="newSeason()">${S.grade>=12?'Finish Career':'Continue to Offseason'}</button></div>`},
weight:()=>{const i=WEIGHTS.indexOf(S.wt),o=[[-1,'Cut Down','+2 Speed, -1 Strength'],[0,'Stay','Keep your weight class'],[1,'Move Up','+3 Strength, -1 Speed']].filter(([d])=>WEIGHTS[i+d]);
  return `<h1>Offseason · Weight Class</h1><p class="mut" style="margin:8px 0 18px">You wrestled ${S.wt} lbs. Choose your weight for next season.</p><div class="grid g3">${o.map(([d,l,x])=>`<div class="card" style="text-align:center"><div class="big">${WEIGHTS[i+d]}</div><h3 style="margin:8px 0">${l}</h3><p class="mut">${x}</p><button class="btn ${d?'':'gold'}" style="margin-top:14px" onclick="startSeason(${d})">Select</button></div>`).join('')}</div>`},
history:()=>`<h1>Past Matches</h1><div class="card" style="margin-top:16px"><table><tr><th>Season</th><th>Event</th><th>Opponent</th><th>Result</th><th>Score</th></tr>${(S.hist||[]).slice().reverse().map(h=>`<tr><td>${h.y}-${(h.y+1)%100} (Gr ${h.g})</td><td>${h.ev}</td><td>${h.o}<div class="mut">${h.os}</div></td><td><span class="tag ${h.win?'w':'r'}">${h.win?'W':'L'}</span> ${TYPE[h.t]}</td><td>${h.sc}</td></tr>`).join('')||'<tr><td colspan=5 class="mut">No matches yet.</td></tr>'}</table></div>`,
trophies:()=>`<h1>Trophy Cabinet</h1><div class="trophies" style="margin-top:16px">${S.trophies.map(t=>`<div class="tro"><div class="ic">${t.award?'🎖':t.place===1?'🏆':t.place===2?'🥈':t.place===3?'🥉':'🏅'}</div><b>${t.award?t.n:ord(t.place)+' Place'}</b><div class="mut">${t.award?'':t.n+'<br>'}${t.year}-${(t.year+1)%100}</div></div>`).join('')||'<p class="mut">Empty for now. Go win something.</p>'}</div>`,
career:()=>{const st=S.trophies.filter(t=>t.place===1&&t.n.includes('State Championships')).length;return `<div class="hero"><h1>CAREER <span>COMPLETE</span></h1><p>${S.name} · ${S.school} · ${S.car.w}-${S.car.l} career · ${S.car.fall} pins</p>
  <div class="big" style="color:var(--gold)">${st?st+'x STATE CHAMPION':'Final legacy: '+repTier()}</div><p></p><button class="btn" onclick="go('trophies')">View Trophies</button></div>`}
};
load();render();
