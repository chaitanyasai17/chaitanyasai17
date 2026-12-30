import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
// Technology logo paths from Simple Icons (https://github.com/simple-icons/simple-icons), used as brand identifiers.
const icons=JSON.parse(fs.readFileSync(path.join(root,'icons.json'),'utf8'));
const user='chaitanyasai17';
const preview=process.argv.includes('--preview');
const out=path.join(root, preview?'preview':'cards');
fs.mkdirSync(out,{recursive:true});
const themes={
 dark:{bg:'#16090b',border:'#44191d',ink:'#fff2ee',muted:'#bd9c9c',red:'#d51a27',light:'#e33a40',empty:'#291114',tile:'#220e12',levels:['#291114','#631016','#99151d','#bd1924','#e12b32']},
 light:{bg:'#fff7f4',border:'#e9c5c5',ink:'#261013',muted:'#754e54',red:'#a81120',light:'#94111c',empty:'#f1e0df',tile:'#f7e9e6',levels:['#f1e0df','#e79c98','#cf5151','#b82127','#8a101b']}
};
const stack=[
 ['python','Python','#3776AB'],['react','React','#61DAFB'],['typescript','TypeScript','#3178C6'],['fastapi','FastAPI','#009688'],['flask','Flask','#999999'],['javascript','JavaScript','#F7DF1E'],['tailwindcss','Tailwind CSS','#06B6D4'],['api','REST APIs','#d51a27'],
 ['postgresql','PostgreSQL','#4169E1'],['mongodb','MongoDB','#47A248'],['sqlite','SQLite','#38a5d4'],['docker','Docker','#2496ED'],['linux','Linux','#E5B52F'],['git','Git','#F05032'],['github','GitHub','#a6a9ad'],['ai','Generative AI','#d51a27']
];
const projects=[
 {n:'StudySphere AI',d:['AI-powered learning, coding practice','and career development.'],tags:['React','TypeScript','Flask'],kind:'01',desc:'AI LEARNING'},
 {n:'Autonomous SOC Analyst',d:['Threat detection, risk scoring and','automated incident management.'],tags:['FastAPI','React','PostgreSQL'],kind:'02',desc:'CYBERSECURITY'},
 {n:'Honeypot Nexus',d:['Deception-driven intrusion detection','and security monitoring.'],tags:['Python','Flask','WebSocket'],kind:'03',desc:'CYBERSECURITY'},
 {n:'Aura Support',d:['AI customer support, knowledge base','and ticket management.'],tags:['Python','Flask','JavaScript'],kind:'04',desc:'GENERATIVE AI'}
];
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const r=(x,y,w,h,fill,rx=3,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const t=(x,y,s,size,c,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" ${extra}>${esc(s)}</text>`;
const line=(a,b,c,d,col,extra='')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${col}" fill="none" ${extra}/>`;
const pulse=(i)=>`class="pulse" style="animation-delay:${(i*.075).toFixed(2)}s"`;
const svg=(w,h,p,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><style>.pulse{animation:pulse 12s ease-in-out infinite}@keyframes pulse{0%,100%{opacity:.35}18%,92%{opacity:1}}.trace{animation:trace 6s ease-in-out infinite}@keyframes trace{0%,100%{stroke-dashoffset:0}50%{stroke-dashoffset:18}}@media(prefers-reduced-motion:reduce){*{animation:none!important;opacity:1!important}}</style><g font-family="ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace">${body}</g></svg>\n`;
const card=(w,h,p)=>r(1,1,w-2,h-2,p.bg,15,`stroke="${p.border}" stroke-width="1.5"`);
const head=(p,a,b,x=24,y=31)=>r(x,y-11,10,10,p.red,2,pulse(0))+t(x+19,y,a,17,p.ink,'font-weight="700"')+t(x+19+a.length*11+14,y,b,12,p.muted);
function logo(key,x,y,col,s=35){
 if(icons[key])return `<g transform="translate(${x},${y}) scale(${s/24})" fill="${col}"><path d="${icons[key]}"/></g>`;
 const d=key==='api'?'M8 5 2 12l6 7M16 5l6 7-6 7M14 3l-4 18':'M12 1v22M1 12h22M4 4l16 16M20 4 4 20';
 return `<g transform="translate(${x},${y}) scale(${s/24})"><path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
function about(p){
 let b=card(960,208,p)+head(p,'about','git log --graph');
 const rows=[["EDUCATION","Final-year CSE (Cyber Security) student · Class of 2027"],["FOCUS","Software engineering, full-stack development and Generative AI"],["BUILD","Practical AI applications, Python backends and REST APIs"],["INTERESTS","Intelligent automation, secure systems and modern web apps"],["GOAL","Seeking internships and entry-level software engineering roles"]];
 b+=line(29,59,29,180,p.red,'stroke-width="2" opacity=".7"');
 rows.forEach(([tag,desc],i)=>{const y=65+i*29;b+=r(24,y-11,10,10,p.red,2,pulse(i))+t(48,y,tag,12,p.red,'font-weight="700"')+t(160,y,desc,15,p.ink);});
 return svg(960,208,p,b);
}
function technology(p,mode){
 let b=card(960,255,p)+head(p,'stack','ls ~/stack');
 stack.forEach(([key,name,col],i)=>{const x=23+(i%8)*115,y=48+Math.floor(i/8)*94;
 let c=col;if(key==='github'||key==='flask')c=p.ink;if(mode==='light'&&key==='react')c='#087e90';if(mode==='light'&&key==='javascript')c='#806700';if(mode==='light'&&key==='linux')c='#896300';
 b+=r(x,y,108,85,p.tile,8,`stroke="${p.border}"`)+`<g ${pulse(i)}>`+logo(key,x+36,y+10,c,36)+'</g>'+t(x+54,y+69,name,11.3,p.ink,'text-anchor="middle" font-weight="600"');
 });return svg(960,255,p,b);
}
function project(p,q,i){
 const w=470,h=154;let b=card(w,h,p)+r(21,21,10,10,p.red,2,pulse(i))+t(40,30,q.desc,11,p.light,'font-weight="700"')+t(448,30,'↗',18,p.light,'text-anchor="end"')+t(21,56,q.n,20,p.ink,'font-weight="700"');
 q.d.forEach((l,j)=>b+=t(21,79+j*17,l,12.5,p.muted));
 let x=21;q.tags.forEach(a=>{let ww=17+a.length*7.3;b+=r(x,116,ww,23,p.tile,4,`stroke="${p.border}"`)+t(x+8,132,a,11,p.ink);x+=ww+8;});
 return svg(w,h,p,b);
}
function stats(p,data){
 const w=470,h=283, labels=['Commits','PRs','Issues','Stars','Repos'];
 let b=card(w,h,p)+head(p,'stats','GitHub metrics',22,31)+t(22,52,preview?'SAMPLE DATA • PREVIEW ONLY':'Commits / PRs / issues: past year',11,p.muted);
 const vals=[data.commits,data.prs,data.issues,data.stars,data.repos];const mx=Math.max(1,...vals.filter(Number.isFinite));let steps=11;
 labels.forEach((label,i)=>{let x=26+i*88,n=vals[i],height=Number.isFinite(n)?Math.round(Math.log1p(n)/Math.log1p(mx)*steps):0;if(n>0)height=Math.max(1,height);for(let k=0;k<steps;k++){let y=200-k*10.5;b+=r(x,y,70,8,k<height?p.levels[2+Math.min(2,Math.floor(k/4))]:p.empty,2,k<height?pulse(i+k):'');}
 b+=t(x+35,82,String(Number.isFinite(n)?n:'—'),22,p.ink,'text-anchor="middle" font-weight="700"')+t(x+35,224,label,12,p.muted,'text-anchor="middle"');});
 b+=line(22,241,448,241,p.border)+t(22,260,'Log-scaled bars • stars / repos: public owned',10.7,p.muted);
 return svg(w,h,p,b);
}
function language(p,data,mode){
 const w=470,h=283;let b=card(w,h,p)+head(p,'languages','repository code',22,31)+t(22,52,preview?'SAMPLE DATA • PREVIEW ONLY':'Public non-fork repositories • by bytes',11,p.muted);
 const pairs=Object.entries(data.languages||{}).sort((a,b)=>b[1]-a[1]);let top=pairs.slice(0,5);if(pairs.length>5)top.push(['Other',pairs.slice(5).reduce((a,v)=>a+v[1],0)]);
 let sum=top.reduce((a,v)=>a+v[1],0);const colors=mode==='dark'?['#d51a27','#bf303c','#8f3547','#be784f','#9a7ec0','#6e3439']:['#b72039','#dd768a','#804d67','#b46b38','#74559a','#ad8a90'];
 let sizes=sum?top.map(([name,n],i)=>({name,pct:n/sum*100,q:Math.floor(n/sum*100),c:colors[i]})):[];
 let rem=100-sizes.reduce((a,z)=>a+z.q,0);for(let z of [...sizes].sort((a,b)=>(b.pct-b.q)-(a.pct-a.q)).slice(0,rem))z.q++;
 let cells=sizes.flatMap(z=>Array(z.q).fill(z.c));for(let i=0;i<100;i++)b+=r(23+i%10*16,69+Math.floor(i/10)*16,13,13,cells[i]||p.empty,2,cells[i]?pulse(i%15):'');
 sizes.forEach((z,i)=>{let y=84+26*i;b+=r(201,y-10,11,11,z.c,2)+t(220,y,z.name.length>18?z.name.slice(0,17)+'…':z.name,12,p.ink)+t(447,y,z.pct.toFixed(1)+'%',12,p.ink,'text-anchor="end" font-weight="700"');});
 if(!sum)b+=t(201,100,'Awaiting GitHub data',12,p.muted);
 b+=line(22,241,448,241,p.border)+t(22,260,'100 squares • 1 square ≈ 1% of code',11,p.muted);
 return svg(w,h,p,b);
}
function streak(p,data){
 const w=960,h=250;let b=card(w,h,p)+head(p,'contributions','git activity --year');
 b+=t(24,55,preview?'SAMPLE DATA • PREVIEW ONLY':'Rolling 12 months • GitHub contribution calendar',12,p.muted);
 const weeks=data.weeks||[];let lastMonth='';
 weeks.forEach((week,i)=>{let m=week.find(d=>d.date)?.date?.slice(0,7);if(m&&m!==lastMonth){lastMonth=m;if(i<51&&!(i===0&&weeks[1]?.[0]?.date?.slice(0,7)!==m))b+=t(25+i*16,78,new Date(m+'-01T12:00:00Z').toLocaleString('en',{month:'short',timeZone:'UTC'}),10,p.muted);}
 week.forEach(d=>{const x=25+i*16,y=87+d.weekday*16;b+=r(x,y,13,13,p.levels[d.level??0],2,d.level?pulse(i%19):'');});});
 if(!weeks.length){for(let i=0;i<53;i++)for(let j=0;j<7;j++)b+=r(25+i*16,87+j*16,13,13,p.empty,2);}
 const metrics=[['Total contributions',data.total],['Current streak',data.current],['Longest streak',data.longest]];
 metrics.forEach(([label,n],i)=>{let x=24+i*310;b+=t(x,224,label,12,p.muted)+t(x+285,225,Number.isFinite(n)?String(n)+(i?(n===1?' day':' days'):''):'—',20,p.ink,'text-anchor="end" font-weight="700"');if(i<2)b+=line(x+299,207,x+299,232,p.border);});
 b+=t(798,55,'Less',10,p.muted);
 for(let i=0;i<5;i++)b+=r(832+i*13,46,10,10,p.levels[i],1);
 b+=t(906,55,'More',10,p.muted);
 return svg(w,h,p,b);
}
function divider(p){return svg(960,45,p,head(p,'projects','gh repo list --pinned',8,27));}
function button(p,name,key){return svg(222,44,p,r(1,1,220,42,p.tile,8,`stroke="${p.border}"`)+(name==='LinkedIn'?r(14,10,22,22,p.red,3)+t(25,27,'in',15,p.bg,'text-anchor="middle" font-weight="700"'):logo(key,14,11,p.ink,21))+t(48,28,name,14,p.ink,'font-weight="700"')+t(205,28,'↗',15,p.light,'text-anchor="end"'));}
function footer(p){let b=card(960,86,p)+t(24,27,'$ git push origin main',15,p.light,'font-weight="700"')+t(936,27,'Everything up-to-date.',12,p.ink,'text-anchor="end"');for(let i=0;i<75;i++)b+=r(24+i*12.2,45,9.5,15,p.red,2,pulse(i%22));return svg(960,86,p,b);}
function calc(days){let longest=0,run=0;for(let d of days){run=d.count>0?run+1:0;longest=Math.max(run,longest);}let current=0,idx=days.length-1;if(days[idx]?.count===0)idx--;while(idx>=0&&days[idx].count>0){current++;idx--;}return {current,longest};}
async function github(){
 const token=process.env.GITHUB_TOKEN;if(!token)throw Error('GITHUB_TOKEN required');
 const query=`query($login:String!,$cursor:String){user(login:$login){contributionsCollection{totalCommitContributions totalPullRequestContributions totalIssueContributions contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionCount contributionLevel}}}} repositories(first:100,after:$cursor,ownerAffiliations:[OWNER],privacy:PUBLIC){totalCount pageInfo{hasNextPage endCursor} nodes{name isFork stargazerCount languages(first:100,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}`;
 let cursor=null,collection,repoCount=0,stars=0,languages={};
 do{const response=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','User-Agent':'profile-cards'},body:JSON.stringify({query,variables:{login:user,cursor}})});if(!response.ok)throw Error('GitHub '+response.status);const result=await response.json();if(result.errors?.length||!result.data?.user)throw Error(JSON.stringify(result.errors||'Missing user'));
 const u=result.data.user;collection=u.contributionsCollection;repoCount=u.repositories.totalCount;for(let repo of u.repositories.nodes){stars+=repo.stargazerCount;if(repo.isFork||repo.name===user)continue;for(let {size,node} of repo.languages.edges)languages[node.name]=(languages[node.name]||0)+size;}
 cursor=u.repositories.pageInfo.hasNextPage?u.repositories.pageInfo.endCursor:null;
 }while(cursor);
 const cal=collection.contributionCalendar;let level={NONE:0,FIRST_QUARTILE:1,SECOND_QUARTILE:2,THIRD_QUARTILE:3,FOURTH_QUARTILE:4};
 let weeks=cal.weeks.map(w=>w.contributionDays.map(d=>({date:d.date,weekday:d.weekday,count:d.contributionCount,level:level[d.contributionLevel]??0})));
 return {commits:collection.totalCommitContributions,prs:collection.totalPullRequestContributions,issues:collection.totalIssueContributions,stars,repos:repoCount,total:cal.totalContributions,weeks,languages,...calc(weeks.flat())};
}
let data;
if(preview){let weeks=[];for(let i=0;i<53;i++){let w=[];for(let j=0;j<7;j++){let date=new Date(Date.UTC(2026,0,4+i*7+j)).toISOString().slice(0,10);let count=(i*13+j*7)%19===0?2:0;w.push({date,weekday:j,count,level:count?2:0});}weeks.push(w);}data={commits:82,prs:5,issues:9,stars:13,repos:21,languages:{Python:380,TypeScript:260,JavaScript:155,HTML:90,CSS:65,Other:50},total:weeks.flat().reduce((a,d)=>a+d.count,0),weeks,...calc(weeks.flat())};}
else if(process.argv.includes('--offline')){data=JSON.parse(fs.readFileSync(path.join(root,'snapshot.json'),'utf8'));}
else data=await github();
for(const [mode,p] of Object.entries(themes)){
 const files={about:about(p),stack:technology(p,mode),stats:stats(p,data),languages:language(p,data,mode),streak:streak(p,data),projects:divider(p),footer:footer(p),github:button(p,'GitHub','github'),linkedin:button(p,'LinkedIn','api')};
 projects.forEach((q,i)=>files['project-'+i]=project(p,q,i));
 for(const [name,content] of Object.entries(files))fs.writeFileSync(path.join(out,name+'-'+mode+'.svg'),content);
}
console.log('Rendered profile cards to '+out);
