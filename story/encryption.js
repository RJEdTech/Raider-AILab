/* Raider AILab story: "Who can see your texts and photos?" (Dec 2, 2026). Encryption: what you send and what you store.
   Phones encrypt stored data by default; the passcode unlocks the key (Apple Data Protection; Android file-based encryption).
   Math: shift cipher, counting principle, exponents (N^L), dividing by a rate, a log time scale, comparing models.
   Never asks for a real password: every password on the page is a made-up example.
   Sources (checked Dec 2, 2026):
   Hive Systems Password Table 2026 (hivesystems.com/password): bcrypt work factor 10, 16 rented RTX 5090 GPUs,
     138,675 guesses per second; 8 random lowercase letters about two weeks; random passwords that never appeared in a breach.
     Its FAQ: a password from an earlier breach, a dictionary word or a reused password can fall "instantly".
   NordPass, Top 200 Most Common Passwords (Sept 2024-Sept 2025): "123456" #1 worldwide, 6 of the last 7 years;
     U.S. top 10 includes "password", "admin", "Password1"; 32 of the 200 include a special character, e.g. "P@ssw0rd".
   Anthropic Frontier Red Team, July 28, 2026, reported by Live Science and The Hacker News: Claude Mythos Preview helped find
     a 200-800x faster key-recovery attack on 7-round AES-128 (full AES-128 has 10 rounds; still needs an impractical amount
     of data) and a key-recovery attack on HAWK-256, a post-quantum signature candidate still under NIST review
     (about 3 h 42 min on a 96-core server). Anthropic: "neither result affects production systems." Roberta Faux (Arqit):
     users don't need to change key sizes or switch cryptography.
   NIST SP 800-63B-4 (final July 2025): passwords used alone at least 15 characters (8 with a second factor), no forced
     mixes of character types, screen against lists of leaked and common passwords.
   Verizon 2026 DBIR (Descope summary): credential abuse appears at some point in 39% of breaches.
   NIST: AES chosen by an open public contest (FIPS 197, 2001); first post-quantum standards FIPS 203-205 (Aug 2024).
   EFF large word list for passphrases: 7,776 words (5 dice rolls each). */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow,ring,boxring}=Story.h;
const W=1200,H=600,SPEED=138675;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',blue:'#2f6db5',green:'#1f7a45',gold:'#a77d16',amber:'#e0a91b',line:'#d5d9de',card:'#fff',paper:'#f4f6f8'};
const SETS={10:'0123456789',26:'abcdefghijklmnopqrstuvwxyz',52:'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',62:'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',95:'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*?'};
const SETNAME={10:'digits 0–9',26:'lowercase a–z',52:'a–z and A–Z',62:'letters + digits',95:'letters, digits, symbols'};
const YEAR=31557600,LIFE=80*YEAR,UNIVERSE=13.8e9*YEAR;
const bg=(ctx,a,b)=>{const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,a||'#eef3f8');g.addColorStop(1,b||'#f8f9fb');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);};
function card(ctx,x,y,w,h,o){o=o||{};ctx.save();ctx.shadowColor='rgba(20,30,50,.13)';ctx.shadowBlur=14;ctx.shadowOffsetY=3;rr(ctx,x,y,w,h,o.r||14);ctx.fillStyle=o.fill||C.card;ctx.fill();ctx.restore();
  rr(ctx,x,y,w,h,o.r||14);ctx.lineWidth=o.lw||1.2;ctx.strokeStyle=o.stroke||C.line;ctx.stroke();}
/* big numbers in words a student can say out loud */
const WORDS=[[1e21,'sextillion'],[1e18,'quintillion'],[1e15,'quadrillion'],[1e12,'trillion'],[1e9,'billion'],[1e6,'million']];
function big(n){if(n<1e6)return Math.round(n).toLocaleString('en-US');if(n>=1e24){const e=Math.floor(Math.log10(n));return (n/Math.pow(10,e)).toFixed(1)+' × 10^'+e;}
  for(const [v,w] of WORDS)if(n>=v){const q=n/v;return (q<10?q.toFixed(1):Math.round(q).toLocaleString('en-US'))+' '+w;}return String(n);}
function when(s){if(s<1)return 'under a second';if(s<60)return Math.round(s)+' second'+(Math.round(s)===1?'':'s');if(s<3600)return Math.round(s/60)+' minutes';if(s<86400)return (s/3600).toFixed(s<36000?1:0)+' hours';
  if(s<YEAR)return Math.round(s/86400)+' days';const y=s/YEAR;if(y<1000)return Math.round(y).toLocaleString('en-US')+' years';if(y<1e6)return Math.round(y/1000).toLocaleString('en-US')+' thousand years';
  if(y<1e9)return (y/1e6<10?(y/1e6).toFixed(1):Math.round(y/1e6).toLocaleString('en-US'))+' million years';if(y<1e12)return (y/1e9).toFixed(1)+' billion years';return big(y)+' years';}
/* a log time scale from a tenth of a second to past the age of the universe */
const LMIN=-1,LMAX=19.5;
const MARKS=[[1,'1 second','⏱️'],[3600,'1 hour','🕐'],[86400,'1 day','📅'],[YEAR,'1 year','🗓️'],[LIFE,'a lifetime','👵'],[4500*YEAR,'since the pyramids','🏛️'],[UNIVERSE,'age of the universe','🌌']];
function timeline(ctx,x,y,w,secs,o){o=o||{};const X=s=>x+clamp((Math.log10(Math.max(s,.1))-LMIN)/(LMAX-LMIN),0,1)*w;
  rr(ctx,x,y-9,w,18,9);ctx.fillStyle='#e7ebf0';ctx.fill();
  const g=o.grow==null?1:o.grow,xe=lerp(x,X(secs),g),col=secs<YEAR?C.rj:secs<LIFE?C.amber:C.green;
  if(xe>x+2){const gr=ctx.createLinearGradient(x,0,xe,0);gr.addColorStop(0,'#f3b1bb');gr.addColorStop(1,col);rr(ctx,x,y-9,xe-x,18,9);ctx.fillStyle=gr;ctx.fill();}
  MARKS.forEach(([s,l,ic],k)=>{const mx=X(s);ctx.strokeStyle='#9aa3ad';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(mx,y-14);ctx.lineTo(mx,y+14);ctx.stroke();
    txt(ctx,ic,mx,y+(k%2?62:40),{s:16,a:'center'});txt(ctx,l,mx,y+(k%2?80:58),{s:12,w:700,c:C.soft,a:'center'});});
  if(o.label!==false&&g>.98){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(xe,y-12);ctx.lineTo(xe-10,y-30);ctx.lineTo(xe+10,y-30);ctx.closePath();ctx.fill();
    pill(ctx,o.label||when(secs),clamp(xe,x+70,x+w-70),y-48,{s:16,w:800,bg:'#fff',bd:col,c:col});}
  return X;}
/* a password field with the characters shown (made-up examples only) */
function field(ctx,x,y,w,s,o){o=o||{};card(ctx,x,y,w,58,{r:10});txt(ctx,'🔒',x+28,y+38,{s:20,a:'center'});txt(ctx,s,x+52,y+38,{s:o.s||24,w:700,c:C.ink});if(o.tag)pill(ctx,o.tag,x+w-12,y+29,{s:12,w:700,a:'right',bg:'#fff3c4',bd:C.amber,c:'#5a3d00'});}
/* one lock wheel: a tall drum showing a symbol that rolls */
function wheel(ctx,x,y,w,h,set,t,k,still){const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#c9d1db');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#c9d1db');
  rr(ctx,x,y,w,h,8);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#8a94a0';ctx.lineWidth=1.5;ctx.stroke();
  const sp=still?0:Math.pow(1.9,k),i=Math.floor((t*sp*3+k*7))%set.length,j=(i+1)%set.length,f=still?0:((t*sp*3+k*7)%1);
  ctx.save();rr(ctx,x,y,w,h,8);ctx.clip();const fs=Math.min(w*.62,34);
  txt(ctx,set[i],x+w/2,y+h/2+fs*.36-f*h,{s:fs,w:800,a:'center',c:C.ink});txt(ctx,set[j],x+w/2,y+h/2+fs*.36+h-f*h,{s:fs,w:800,a:'center',c:C.ink});ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.06)';ctx.fillRect(x,y,w,h*.18);ctx.fillRect(x,y+h*.82,w,h*.18);}
function gpu(ctx,x,y,s){rr(ctx,x,y,s*2.2,s,6);ctx.fillStyle='#2b2f36';ctx.fill();[0,1].forEach(k=>{ctx.fillStyle='#4a505a';ctx.beginPath();ctx.arc(x+s*.55+k*s*1.1,y+s/2,s*.36,0,7);ctx.fill();ctx.strokeStyle='#7b828c';ctx.lineWidth=1.5;ctx.stroke();});}

/* ---------- step 1: sent and stored, both scrambled ---------- */
const GIB='Qx7#vL2@pZ9!kM4$tR8%wB3^';
function phone(ctx,x,y,w,h,o){o=o||{};card(ctx,x,y,w,h,{r:w*.16,fill:'#15181d',stroke:'#15181d'});const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.c1||'#2b4c7e');g.addColorStop(1,o.c2||'#7a4f8f');rr(ctx,x+w*.06,y+w*.06,w*.88,h-w*.12,w*.11);ctx.fillStyle=g;ctx.fill();}
function bubble(ctx,x,y,s,col,ink,w){const lines=s.split('|');rr(ctx,x,y,w,14+lines.length*19,14);ctx.fillStyle=col;ctx.fill();lines.forEach((l,k)=>txt(ctx,l,x+12,y+25+k*19,{s:15,w:700,c:ink}));}
function photoTile(ctx,x,y,s,k,scr){if(scr){for(let i=0;i<4;i++)for(let j=0;j<4;j++){ctx.fillStyle='hsl('+((k*61+i*37+j*91)%360)+',35%,55%)';ctx.fillRect(x+i*s/4,y+j*s/4,s/4,s/4);}return;}
  const sky=ctx.createLinearGradient(0,y,0,y+s);sky.addColorStop(0,['#7fb3e6','#f2b880','#9ad0c2','#c9a7e0'][k%4]);sky.addColorStop(1,'#f8f4e8');ctx.fillStyle=sky;ctx.fillRect(x,y,s,s);
  ctx.fillStyle=['#3c7a4a','#7a5c3a','#2f6db5','#8a3b5c'][k%4];ctx.beginPath();ctx.moveTo(x,y+s);ctx.lineTo(x+s*.35,y+s*.5);ctx.lineTo(x+s*.6,y+s*.75);ctx.lineTo(x+s*.8,y+s*.45);ctx.lineTo(x+s,y+s);ctx.fill();ctx.fillStyle='#fff6c2';ctx.beginPath();ctx.arc(x+s*.75,y+s*.25,s*.1,0,7);ctx.fill();}
function drawNews(ctx,S){bg(ctx);const t=S.t;
  // notification banner
  card(ctx,330,16,540,64,{r:16});txt(ctx,'📰 NEWS',350,42,{s:12,w:800,c:C.soft});txt(ctx,'AI finds weak spot in the code that guards the internet',350,64,{s:16,w:800});
  // SENT: two phones, a message crossing the internet scrambled
  card(ctx,20,96,560,486);txt(ctx,'1 · What you send',40,128,{s:18,w:800,c:C.blue});
  phone(ctx,50,150,130,250);phone(ctx,420,150,130,250,{c1:'#2f6b5a',c2:'#4b8a6e'});
  bubble(ctx,62,190,'pizza after|practice?','#2f80ed','#fff',104);txt(ctx,'you',115,422,{s:14,w:700,a:'center',c:C.soft});txt(ctx,'your friend',485,422,{s:14,w:700,a:'center',c:C.soft});
  ctx.strokeStyle='#9aa3ad';ctx.setLineDash([6,6]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(185,260);ctx.bezierCurveTo(260,180,340,180,415,260);ctx.stroke();ctx.setLineDash([]);
  txt(ctx,'☁️',300,190,{s:30,a:'center'});txt(ctx,'the internet',300,228,{s:12,w:700,a:'center',c:C.soft});
  const k=(t*.35)%1,px=lerp(185,415,k),py=260-Math.sin(k*Math.PI)*62;pill(ctx,k<.12||k>.88?'pizza after…':GIB.slice(0,10),px,py,{s:13,w:800,bg:k<.12||k>.88?'#2f80ed':'#3a3f47',bd:null,c:'#fff'});
  if(k>.88)bubble(ctx,432,190,'pizza after|practice?','#e9ecef',C.ink,104);
  txt(ctx,'🕵️',300,322,{s:34,a:'center'});txt(ctx,'a snoop sees only',300,356,{s:13,w:700,a:'center',c:C.soft});txt(ctx,GIB.slice(0,10),300,380,{s:16,w:800,a:'center',c:C.rj});
  txt(ctx,'Scrambled on your phone, unscrambled only on theirs.',300,470,{s:15,w:700,a:'center'});txt(ctx,'The lock icon in your browser means the same thing for websites.',300,494,{s:13,a:'center',c:C.soft});
  // STORED: a phone's photos, scrambled in memory
  card(ctx,600,96,580,486);txt(ctx,'2 · What you store',620,128,{s:18,w:800,c:C.green});
  phone(ctx,640,150,170,330,{c1:'#20242b',c2:'#20242b'});for(let i=0;i<9;i++)photoTile(ctx,656+(i%3)*48,180+Math.floor(i/3)*48,44,i,false);
  txt(ctx,'🔒',725,400,{s:30,a:'center'});txt(ctx,'your photos, phone unlocked',725,505,{s:13,w:700,a:'center',c:C.soft});
  arrow(ctx,830,300,890,300,{c:C.ink,lw:3,head:12});
  card(ctx,900,160,250,250,{fill:'#2b2f36',stroke:'#2b2f36',r:12});txt(ctx,'the memory chip inside',1025,188,{s:13,w:800,a:'center',c:'#d5d9de'});
  for(let i=0;i<9;i++)photoTile(ctx,935+(i%3)*62,204+Math.floor(i/3)*62,58,i,true);
  txt(ctx,'A thief who pulls out the chip sees',1025,450,{s:14,w:700,a:'center'});txt(ctx,'scrambled data. Your passcode unlocks',1025,470,{s:14,w:700,a:'center'});txt(ctx,'the key that unscrambles it.',1025,490,{s:14,w:700,a:'center'});}

/* ---------- step 2: scramble a message yourself (a shift cipher) ---------- */
const MSGS={a:'meet at the gym at three',b:'great game today',c:'pizza after practice'};
const shift=(s,k)=>s.replace(/[a-z]/g,ch=>String.fromCharCode((ch.charCodeAt(0)-97+k+26)%26+97));
function drawCipher(ctx,S){bg(ctx);const m=MSGS[S.v.msg],k=S.v.key,c=shift(m,k);
  txt(ctx,'Scramble a message: shift every letter '+k+' place'+(k===1?'':'s')+' down the alphabet',40,46,{s:19,w:800});
  // alphabet wheel strips
  const ax=60,ay=86,cw=40;for(let i=0;i<26;i++){const x=ax+i*cw;rr(ctx,x,ay,cw-4,40,6);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle=C.line;ctx.stroke();txt(ctx,String.fromCharCode(97+i),x+(cw-4)/2,ay+28,{s:18,w:800,a:'center',c:C.blue});
    rr(ctx,x,ay+52,cw-4,40,6);ctx.fillStyle='#3a3f47';ctx.fill();txt(ctx,String.fromCharCode(97+(i+k)%26),x+(cw-4)/2,ay+80,{s:18,w:800,a:'center',c:'#fff'});}
  txt(ctx,'plain',ax-10,ay+28,{s:12,w:700,a:'right',c:C.soft});txt(ctx,'scrambled',ax-10,ay+80,{s:12,w:700,a:'right',c:C.soft});
  const hi=(S.t*1.2)%m.replace(/ /g,'').length|0,letters=m.replace(/ /g,''),ch=letters[hi],ix=ch.charCodeAt(0)-97;
  ring(ctx,ax+ix*cw+18,ay+20,22,S.t,C.rj);ring(ctx,ax+((ix+k)%26)*cw+18,ay+72,22,S.t,C.rj);
  // the three people
  [[60,'You write','📝',m,'#2f80ed'],[430,'A snoop sees','🕵️',c,'#3a3f47'],[800,'Your friend, with the key','🔑',m,'#1f7a45']].forEach(([x,l,ic,s,col],j)=>{card(ctx,x,220,340,170);txt(ctx,ic,x+34,262,{s:28,a:'center'});txt(ctx,l,x+60,258,{s:16,w:800});
    PS_wrap(ctx,s,x+20,310,300,{s:22,w:800,c:col});if(j<2)arrow(ctx,x+346,305,x+366,305,{c:C.ink,lw:3,head:10});});
  txt(ctx,'key = '+k,600,410,{s:16,w:800,a:'center',c:C.rj});
  // try every key
  card(ctx,40,430,1120,150,{fill:S.v.brute?'#fde9ec':'#fff',stroke:S.v.brute?C.rj:C.line});
  if(!S.v.brute){txt(ctx,'How strong is this lock? There are only 25 possible keys.',64,470,{s:18,w:800});txt(ctx,'Press “Try every key” to be the snoop.',64,500,{s:16,c:C.soft});}
  else{const n=Math.min(25,Math.floor((S.t-S.v.bruteT)*6)+1);txt(ctx,'The snoop tries key '+n+' of 25…',64,464,{s:16,w:800,c:C.rj});
    const show=[];for(let j=Math.max(0,n-4);j<n;j++)show.push(j);if(n>=k&&!show.includes(k-1))show[0]=k-1;
    show.sort((a,b)=>a-b).forEach((j,q)=>{const s=shift(c,-(j+1)),ok=j+1===k;txt(ctx,'key '+(j+1)+': '+s,64+q*270,512,{s:15,w:ok?900:600,c:ok?C.green:C.soft});});
    if(n>=k)txt(ctx,'Found it in '+k+' tries. A shift cipher has too few keys. Real encryption uses a key with 2¹²⁸ possibilities.',64,556,{s:16,w:800,c:C.ink});}}

/* ---------- step 2: build the lock ---------- */
function drawBuild(ctx,S){bg(ctx);const L=S.v.len,N=S.v.set,set=SETS[N],combos=Math.pow(N,L),secs=combos/SPEED;
  txt(ctx,'Your lock: '+L+' character'+(L>1?'s':'')+', each one from '+N+' choices ('+SETNAME[N]+')',40,46,{s:19,w:800});
  const ww=Math.min(62,(820-(L-1)*8)/L),x0=40;for(let k=0;k<L;k++){const x=x0+k*(ww+8);wheel(ctx,x,70,ww,96,set,S.t,L-1-k,false);txt(ctx,String(N),x+ww/2,186,{s:15,w:800,a:'center',c:C.blue});}
  const eq=L<=6?Array(L).fill(N).join(' × '):N+' × '+N+' × … × '+N+'   ('+L+' times)';
  txt(ctx,eq+'  =',40,226,{s:18,w:700,c:C.blue});txt(ctx,big(combos)+' possible passwords',40,262,{s:28,w:900,c:C.ink});
  // the machine at work
  card(ctx,890,40,270,240);txt(ctx,'Guessing machine',910,72,{s:16,w:800});for(let k=0;k<4;k++)gpu(ctx,910+k*62,88,24);
  txt(ctx,'138,675 / second',1025,148,{s:18,w:900,a:'center',c:C.rj});
  const frac=secs<4?((S.t%4)/4):clamp((S.t*SPEED)/combos,0,1);rr(ctx,910,170,230,22,11);ctx.fillStyle='#e7ebf0';ctx.fill();rr(ctx,910,170,Math.max(8,230*frac),22,11);ctx.fillStyle=C.rj;ctx.fill();
  txt(ctx,frac>=1||secs<4?'tried them all':frac<1e-4?'tried so far: almost 0%':'tried so far: '+(frac*100).toFixed(frac<.01?3:1)+'%',1025,216,{s:13,w:700,a:'center',c:C.soft});
  txt(ctx,'to try every one:',1025,246,{s:13,c:C.soft,a:'center'});txt(ctx,when(secs),1025,270,{s:17,w:900,a:'center',c:secs<LIFE?C.rj:C.green});
  // the time scale
  card(ctx,20,300,1160,280);txt(ctx,'Time to try every password (each step on this scale is 10 times longer)',40,334,{s:16,w:800});
  timeline(ctx,60,430,1060,secs,{grow:ease(clamp(S.tau*1.2,0,1))});
  if(S.v.aes){const X=s2=>60+clamp((Math.log10(s2)-LMIN)/(LMAX-LMIN),0,1)*1060;pill(ctx,'A real 128-bit encryption key: 2¹²⁸ possible keys, far off the right end of this scale',600,540,{s:14,w:800,bg:'#e6f4ec',bd:C.green,c:C.green});
    txt(ctx,'Even a machine a billion times faster would need millions of times the age of the universe.',600,570,{s:13,w:700,a:'center',c:C.green});}
  else if(L===8&&N===26)pill(ctx,'Your prediction question: about '+when(secs),600,552,{s:14,w:800,bg:'#fff3c4',bd:C.amber,c:'#5a3d00'});}

/* ---------- step 3: the rule: each new character multiplies ---------- */
function drawRule(ctx,S){bg(ctx);const L=S.v.len3,N=S.v.set3,prev=Math.pow(N,L-1),now=Math.pow(N,L);
  txt(ctx,'Add one character, and every old password gets '+N+' new endings',40,46,{s:19,w:800});
  // the old total as one block
  card(ctx,40,80,300,300);txt(ctx,L-1+' character'+(L-1===1?'':'s'),190,112,{s:16,w:800,a:'center'});
  const gb=ctx.createLinearGradient(0,150,0,330);gb.addColorStop(0,'#5b8fd0');gb.addColorStop(1,C.blue);rr(ctx,115,140,150,150,10);ctx.fillStyle=gb;ctx.fill();
  txt(ctx,big(prev),190,222,{s:20,w:900,a:'center',c:'#fff'});txt(ctx,'passwords',190,244,{s:13,w:700,a:'center',c:'rgba(255,255,255,.9)'});
  txt(ctx,'= '+N+(L-1>1?'^'+(L-1):''),190,350,{s:20,w:800,a:'center',c:C.blue});
  arrow(ctx,355,230,430,230,{c:C.ink,lw:4,head:16});txt(ctx,'× '+N,392,212,{s:22,w:900,a:'center',c:C.rj});
  // the new total: N copies of the old block
  card(ctx,445,80,715,300);txt(ctx,L+' characters: '+N+' copies of the blue block, one for each new last character',800,112,{s:16,w:800,a:'center'});
  const cols=N<=10?N:N<=26?13:N<=62?16:19,rows=Math.ceil(N/cols),cs=Math.min(48,640/cols,200/rows),gx=800-cols*cs/2,set=SETS[N];
  const shown=Math.min(N,Math.floor(ease(clamp(S.tau*1.4,0,1))*N)+1);
  for(let i=0;i<shown;i++){const x=gx+(i%cols)*cs,y=140+Math.floor(i/cols)*cs;rr(ctx,x+2,y+2,cs-4,cs-4,5);ctx.fillStyle=C.blue;ctx.fill();txt(ctx,set[i],x+cs/2,y+cs/2+cs*.16,{s:cs*.42,w:800,a:'center',c:'#fff'});}
  txt(ctx,'= '+big(now)+' passwords = '+N+'^'+L,800,362,{s:20,w:900,a:'center',c:C.rj});
  card(ctx,40,400,1120,180,{fill:'#fff8e6',stroke:C.amber});
  txt(ctx,'The rule',64,436,{s:15,w:800,c:'#7a5300'});txt(ctx,'combinations = N ^ L',64,478,{s:30,w:900,c:C.ink});
  txt(ctx,'N = choices for each character,  L = length (how many characters)',64,510,{s:16,w:700,c:C.soft});
  txt(ctx,'time = combinations ÷ 138,675 guesses per second',64,548,{s:18,w:800,c:C.blue});
  PS_wrap(ctx,'Length is the exponent. That is why adding characters beats adding symbol types.',640,470,480,{s:17,w:700,c:C.ink});}

/* ---------- step 4: real passwords vs. the math ---------- */
const EX={
 a:{s:'123456',rand:1e6,real:1,why:'#1 most common password in the world, 6 of the last 7 years. It is the first guess.',src:'NordPass 2025'},
 b:{s:'Password1',rand:Math.pow(62,9),real:5,why:'On the U.S. top-10 list. A guesser tries common passwords before any math.',src:'NordPass 2025'},
 c:{s:'P@ssw0rd!',rand:Math.pow(95,9),real:200,why:'Swapping a→@ and o→0 is one of the first tricks guessers try. “P@ssw0rd” is on the common list too.',src:'NordPass 2025'},
 d:{s:'soccer2010',rand:Math.pow(36,10),real:1e5*100,why:'A word plus a year. Guessers try every dictionary word with every year: about 10 million guesses (model).',src:'model'},
 e:{s:'maple orbit tuba sneeze',rand:Math.pow(7776,4),real:Math.pow(7776,4),why:'Four words picked by rolling dice from a 7,776-word list. Even a guesser who knows the trick faces 7,776⁴ choices.',src:'EFF word list'},
 f:{s:'kqvrzmtjwpxhnbd',rand:Math.pow(26,15),real:Math.pow(26,15),why:'15 random lowercase letters: the NIST length for a password used alone. No shortcut, only 26¹⁵ guesses.',src:'NIST 2025'}};
const GUESSLIST=['123456','admin','12345678','123456789','12345','password','Aa123456','1234567890','Password1','P@ssw0rd','qwerty','iloveyou','soccer','soccer2010','…'];
function drawReal(ctx,S){bg(ctx);const e=EX[S.v.ex];field(ctx,40,30,780,e.s,{s:26,tag:e.src});
  const tr=e.rand/SPEED,tl=e.real/SPEED;
  card(ctx,40,108,780,212);txt(ctx,'If the thief guessed in random order (pure math)',60,140,{s:16,w:800,c:C.soft});timeline(ctx,80,212,700,tr,{grow:ease(clamp(S.tau*1.4,0,1)),label:when(tr)});
  card(ctx,40,336,780,244);txt(ctx,'A real guessing machine: common passwords and tricks first',60,368,{s:16,w:800,c:C.rj});timeline(ctx,80,440,700,tl,{grow:ease(clamp(S.tau*1.4-.3,0,1)),label:when(tl)});
  PS_wrap(ctx,e.why,60,542,740,{s:15,w:700,c:C.ink});
  // the guess list, in the order the machine tries it
  card(ctx,850,30,310,550);txt(ctx,'The machine’s guess list',870,62,{s:16,w:800});txt(ctx,'tried first, in this order',870,82,{s:12,c:C.soft});
  GUESSLIST.forEach((g,k)=>{const y=112+k*31,hit=g===e.s||(S.v.ex==='c'&&g==='P@ssw0rd')||(S.v.ex==='d'&&g==='soccer2010');if(hit){rr(ctx,862,y-19,286,28,7);ctx.fillStyle='#fde2e6';ctx.fill();}
    txt(ctx,(k<14?(k+1)+'.':''),884,y,{s:13,w:700,c:C.soft,a:'right'});txt(ctx,g,896,y,{s:15,w:hit?900:600,c:hit?C.rj:C.ink});});
  if(S.v.ex==='e'||S.v.ex==='f')pill(ctx,'not on any list',1005,560,{s:13,w:800,bg:'#e6f4ec',bd:C.green,c:C.green});}
function PS_wrap(ctx,s,x,y,w,o){ctx.font=(o.w||500)+' '+(o.s||15)+'px "Segoe UI",system-ui,sans-serif';const words=s.split(' ');let line='',yy=y;words.forEach(wd=>{const tst=line?line+' '+wd:wd;if(ctx.measureText(tst).width>w&&line){txt(ctx,line,x,yy,o);line=wd;yy+=(o.s||15)*1.3;}else line=tst;});if(line)txt(ctx,line,x,yy,o);}

/* ---------- step 5: what the AI actually found ---------- */
function drawAI(ctx,S){bg(ctx,'#eef1f6','#f8f9fb');const v=S.v.ver,t=S.t;
  card(ctx,20,20,690,560);txt(ctx,'AES-128: the code that scrambles most of your data',40,54,{s:18,w:800});
  txt(ctx,'Your texts and photos go in 16 bytes at a time and are scrambled through 10 rounds.',40,80,{s:14,c:C.soft});
  const x0=56,rw=58;for(let r=0;r<10;r++){const x=x0+r*rw,hit=r<7;
    for(let i=0;i<16;i++){const yy=128+i*16,h=((i*37+r*53+Math.floor(t*2)*(r+1))%360);ctx.fillStyle='hsl('+h+',55%,'+(hit&&v==='7'?58:62)+'%)';ctx.fillRect(x,yy,rw-12,13);}
    txt(ctx,String(r+1),x+(rw-12)/2,404,{s:14,w:800,a:'center',c:hit?(v==='7'?C.rj:C.ink):(v==='7'?C.green:C.ink)});}
  txt(ctx,'round',x0-6,404,{s:12,c:C.soft,a:'right'});
  if(v==='7'){ctx.strokeStyle=C.rj;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0,116);ctx.lineTo(x0,106);ctx.lineTo(x0+7*rw-12,106);ctx.lineTo(x0+7*rw-12,116);ctx.stroke();
    txt(ctx,'the AI’s shortcut works on a 7-round test version',x0,98,{s:14,w:800,c:C.rj});
    ctx.fillStyle='rgba(31,122,69,.12)';ctx.fillRect(x0+7*rw-6,118,3*rw,268);txt(ctx,'3 more rounds',x0+8.5*rw-12,112,{s:13,w:800,a:'center',c:C.green});}
  card(ctx,40,424,650,140,{fill:v==='7'?'#fde9ec':'#e6f4ec',stroke:v==='7'?C.rj:C.green});
  if(v==='7'){txt(ctx,'7 rounds: a new attack 200 to 800 times faster than the old best',60,458,{s:17,w:800,c:C.rj});
    txt(ctx,'It still needs an impossible amount of chosen data to work.',60,486,{s:15,w:700});txt(ctx,'Real AES-128 uses all 10 rounds. This shortcut does not reach it.',60,512,{s:15,w:700});
    txt(ctx,'Possible keys: 2¹²⁸ ≈ 340 followed by 36 zeros',60,544,{s:15,w:800,c:C.soft});}
  else{txt(ctx,'10 rounds (the real thing): not affected',60,462,{s:20,w:900,c:C.green});txt(ctx,'No shortcut known. A thief would still face 2¹²⁸ possible keys:',60,492,{s:15,w:700});
    txt(ctx,'340,282,366,920,938,463,463,374,607,431,768,211,456',60,520,{s:15,w:800,c:C.ink});txt(ctx,'Anthropic: “neither result affects production systems.”',60,548,{s:14,i:true,c:C.soft});}
  // HAWK
  card(ctx,730,20,450,560);txt(ctx,'HAWK-256: a new code still being tested',750,54,{s:18,w:800});
  txt(ctx,'A candidate meant to resist future quantum computers.',750,80,{s:14,c:C.soft});txt(ctx,'NIST is still reviewing it. No one relies on it yet.',750,100,{s:14,c:C.soft});
  // test tube + lock
  rr(ctx,800,140,90,200,12);ctx.fillStyle='#eaf2fb';ctx.fill();ctx.strokeStyle=C.blue;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#bcd5f0';rr(ctx,804,250,82,86,10);ctx.fill();txt(ctx,'🔐',845,230,{s:40,a:'center'});
  txt(ctx,'The AI spotted a hidden symmetry',920,170,{s:15,w:800});txt(ctx,'(a mirror pattern) nobody had used.',920,190,{s:15,w:700,c:C.soft});
  txt(ctx,'Secret key recovered in about',920,240,{s:15,w:700});txt(ctx,'3 h 42 min',920,272,{s:28,w:900,c:C.rj});txt(ctx,'on one 96-core server',920,294,{s:14,c:C.soft});
  card(ctx,750,370,410,110,{fill:'#e6f4ec',stroke:C.green});txt(ctx,'Found in testing,',770,408,{s:22,w:900,c:C.green});txt(ctx,'before anyone trusted it.',770,438,{s:22,w:900,c:C.green});
  txt(ctx,'That is the system working.',770,464,{s:14,w:700,c:C.soft});
  txt(ctx,'Anthropic, July 28, 2026 (the company that makes Claude); outside',750,520,{s:12,c:C.soft});txt(ctx,'experts quoted by Live Science and The Hacker News.',750,538,{s:12,c:C.soft});}

/* ---------- step 6: three doors a thief tries ---------- */
const DOORS=[['guess','Guessing','🎲','long','Long passphrase','4+ random words or 15+ characters'],['leak','A password leaked from another site','📜','unique','A different password for every site','a password manager remembers them'],['fake','A fake login page','🎣','second','A second step or a passkey','a code, an app tap, or your face/fingerprint']];
function drawDoors(ctx,S){bg(ctx);const on=S.v.habits||{};txt(ctx,'Three ways a thief gets your texts and photos, and the habit that locks each door',40,46,{s:19,w:800});
  DOORS.forEach(([k,l,ic,hk,hl,hs],i)=>{const x=40+i*282,y=80,locked=!!on[hk];card(ctx,x,y,262,470,{fill:locked?'#e6f4ec':'#fff',stroke:locked?C.green:C.line,lw:locked?3:1.2});
    txt(ctx,ic,x+131,y+56,{s:40,a:'center'});PS_wrap(ctx,l,x+20,y+100,222,{s:16,w:800});
    // the door
    const dx=x+66,dy=y+150;rr(ctx,dx,dy,130,190,8);ctx.fillStyle=locked?'#3f7d58':'#8b5a2b';ctx.fill();ctx.strokeStyle='#3d2614';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#e0b84a';ctx.beginPath();ctx.arc(dx+108,dy+100,8,0,7);ctx.fill();
    if(locked){txt(ctx,'🔒',dx+65,dy+110,{s:46,a:'center'});}
    else{const b=Math.abs(Math.sin(S.t*3+i))*14;txt(ctx,'🦹',dx+65,dy+118-b,{s:42,a:'center'});}
    txt(ctx,locked?'Locked by:':'Open. Locked by:',x+20,y+378,{s:14,w:800,c:locked?C.green:C.rj});PS_wrap(ctx,hl,x+20,y+402,222,{s:15,w:800});PS_wrap(ctx,hs,x+20,y+440,222,{s:13,c:C.soft});});}

/* ---------- tell-it-back frames ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'Texts you send and photos you store are scrambled; only the right key unscrambles them',draw:fr(ctx=>{pill(ctx,'pizza after practice?',150,70,{s:13,w:800,bg:'#2f80ed',bd:null,c:'#fff'});pill(ctx,'Qx7#vL2@pZ9!k',150,130,{s:13,w:800,bg:'#3a3f47',bd:null,c:'#fff'});})},
 {label:'A lock with only 25 keys falls when a snoop simply tries every key',draw:fr(ctx=>{txt(ctx,'key 1, 2, 3 … 25',150,105,{s:22,w:900,a:'center',c:C.rj});})},
 {label:'Each extra character multiplies the number of keys: N to the power L',draw:fr(ctx=>{txt(ctx,'N ^ L',150,110,{s:48,w:900,a:'center',c:C.blue});})},
 {label:'The scrambling key is huge, so thieves guess the password that unlocks it, common ones first',draw:fr(ctx=>{field(ctx,30,60,240,'P@ssw0rd!',{s:20});txt(ctx,'⚡ seconds',150,160,{s:20,w:900,a:'center',c:C.rj});})},
 {label:'The AI found a shortcut in a 7-round test version and broke a code still in testing, not the real AES',draw:fr(ctx=>{for(let r=0;r<10;r++){ctx.fillStyle=r<7?'#e88':'#8c8';ctx.fillRect(30+r*24,60,18,70);}txt(ctx,'7 of 10',150,165,{s:20,w:900,a:'center',c:C.rj});})},
 {label:'A long passphrase, a different password for each site, and a second step lock the three doors',draw:fr(ctx=>{txt(ctx,'🔒 🔒 🔒',150,115,{s:40,a:'center'});})}];

/* ---------- chapters ---------- */
Story.start({
  id:'encryption',title:'Who can see your texts and photos?',W,H,labHref:'../index.html#defenders',
  about:'<p><b>What is real (checked Dec 2, 2026).</b> Messaging apps with end-to-end encryption scramble a message on your phone and unscramble it only on your friend’s; websites with the lock icon scramble what travels between you and them. Modern iPhones and Android phones scramble what is stored on them, and your passcode unlocks the key. The guessing speed is from the Hive Systems Password Table 2026: 16 rented RTX 5090 graphics cards against passwords stored with bcrypt (a slow scrambling method many sites use), 138,675 guesses a second, about two weeks for every 8-letter lowercase password. Sites that store passwords badly can be guessed far faster; logins that lock you out after a few tries are far slower, which is why thieves work on stolen lists. The common passwords are from NordPass’s 2025 list. The “word plus a year” count is a model (100,000 words × 100 years). The AI results were published by Anthropic’s Frontier Red Team on July 28, 2026 and reported by Live Science and The Hacker News: a 200–800× faster attack on a 7-round test version of AES-128 that still needs an impractical amount of data, and a key-recovery attack on HAWK-256, a quantum-safe candidate still under review. Anthropic makes Claude, the AI that helped build this page, so check the outside reporting yourself. Length rules: NIST SP 800-63B-4 (2025). The 39% figure: Verizon’s 2026 Data Breach Investigations Report.</p><p><b>Simplified:</b> the shift cipher is a classroom code, far weaker than real encryption. “Every password” is the worst case; on average a random password falls in half that time.</p>',
  tell:{frames:FRAMES,terms:['scrambl|encrypt','25|every key','N ^ L|exponent|multipl','password|passcode|common','7 rounds|test version|HAWK','second step|passkey|different password'],
    nudge:'For each picture ask: who has the key, and how hard is it to get?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Who can see your texts and photos? Explain what encryption does, use one number from this page, and say what the AI actually found. Then name one habit you will start this week, and why.',placeholder:'Encryption scrambles… Only someone with the key… The weak spot is… The AI found… This week I will…'},
  chapters:[
  {rail:'The news',title:'Your texts and photos are scrambled. Who has the key?',
   text:'Every text you send and every photo on your phone is <b>encrypted</b>: scrambled so it looks like nonsense to anyone without the key. A news alert says AI found a weak spot in the code that does the scrambling. Should you worry?',
   alt:'Encryption is like a lockbox. What you send travels in a locked box only your friend can open. What you store sits in a locked box your passcode opens.',
   predict:{key:'chip',q:'Your locked phone is stolen. The thief pulls out the memory chip. Can they see your photos?',opts:['Yes, photos are just files on the chip','No: on a modern phone with a passcode they are scrambled, and the key needs the passcode'],right:1,after:i=>i===1?'<b>Right.</b> Modern iPhones and Android phones scramble what they store once a passcode is set. So the real questions are how strong the scrambling is, and how strong your passcode is.':'<b>Not on a modern phone with a passcode.</b> It scrambles what it stores; the key needs the passcode. So the real questions are how strong the scrambling is, and how strong your passcode is.'},
   draw(ctx,S){drawNews(ctx,S);}},

  {rail:'Scramble it',title:'Scramble a message yourself',live:true,
   text(S){return 'Here is the simplest code: shift every letter the same number of places. The number is the <b>key</b>. You and your friend share it; the snoop does not. Change the key, then be the snoop and <b>try every key</b>.';},
   alt:'If the key is 3, a becomes d and b becomes e. Your friend shifts back 3. A snoop who knows the trick only has to try 25 shifts.',
   ui:[{type:'seg',key:'msg',val:'c',label:'Message',opts:[{v:'c',l:'pizza after practice'},{v:'a',l:'meet at the gym at three'},{v:'b',l:'great game today'}]},
       {type:'range',key:'key',min:1,max:25,step:1,val:3,label:'Key (shift)',fmt:v=>v},
       {type:'button',label:'Try every key',act(S){S.v.brute=1;S.v.bruteT=S.t;}}],
   todo:[{t:'Change the key',ok:S=>S.v.key!==3},{t:'Be the snoop: try every key',ok:S=>S.v.brute&&S.t-S.v.bruteT>4}],
   enter(S){S.v.msg='c';S.v.key=3;S.v.brute=0;},
   draw(ctx,S){drawCipher(ctx,S);}},

  {rail:'Count the keys',title:'More keys, more guessing: build a password',live:true,
   text(S){const c=Math.pow(S.v.set,S.v.len);return 'Real encryption fixes the shift cipher’s problem with a key so big no one can try them all. Your password works the same way: each character is a wheel with <b>'+S.v.set+'</b> choices, and every wheel <b>multiplies</b> the total: '+big(c)+'. A thief’s machine tries 138,675 a second. Make it outlast a lifetime.';},
   alt:'A bike lock with 3 wheels of 10 digits has 10 × 10 × 10 = 1,000 combinations. A 4th wheel makes it 10,000. Passwords and encryption keys work the same way.',
   predict:{key:'p8',q:'The machine tries 138,675 guesses a second. How long to try every 8-letter password made of lowercase letters?',opts:['Under a minute','About 2 hours','About 2 weeks','About 100 years'],right:2,after:'<b>Locked in.</b> Set 8 lowercase letters and check.'},
   ui:[{type:'range',key:'len',min:1,max:16,step:1,val:4,label:'Length (characters)',fmt:v=>v,stops:[{v:8,l:'8'},{v:15,l:'15'}]},
       {type:'seg',key:'set',val:26,label:'Each character comes from',opts:[{v:10,l:'0–9'},{v:26,l:'a–z'},{v:52,l:'a–z A–Z'},{v:62,l:'+ 0–9'},{v:95,l:'+ symbols'}]},
       {type:'button',label:'Compare a real encryption key',ghost:true,act(S){S.v.aes=!S.v.aes;}}],
   todo:[{t:'Set 8 lowercase letters (the prediction)',ok:S=>S.did.eight},{t:'Make it take longer than a lifetime',ok:S=>S.did.life}],
   enter(S){S.v.len=4;S.v.set=26;S.v.aes=0;},
   tick(S){if(S.v.len===8&&S.v.set===26)S.did.eight=1;if(Math.pow(S.v.set,S.v.len)/SPEED>LIFE)S.did.life=1;},
   draw(ctx,S){drawBuild(ctx,S);}},

  {rail:'The rule',title:'The rule: length is the exponent',live:true,
   text(S){return 'Add one character and every old password gets <b>'+S.v.set3+'</b> new endings, so the total is multiplied by '+S.v.set3+'. Do that L times and you get <b>N<sup>L</sup></b>. A real encryption key is 128 characters of 0 or 1: 2<sup>128</sup>. Change the length and watch the blocks.';},
   alt:'Doubling a pile once is ×2. Doubling it 10 times is 2¹⁰ = 1,024. Each new character is one more multiply, so length goes in the exponent.',
   ui:[{type:'range',key:'len3',min:2,max:6,step:1,val:2,label:'Length (characters)',fmt:v=>v},
       {type:'seg',key:'set3',val:10,label:'Choices for each character',opts:[{v:10,l:'10'},{v:26,l:'26'},{v:62,l:'62'}]}],
   strip:{terms:[{k:'c',html:'combinations',note:'Every possible password or key.'},{k:'n',html:'N',note:'Choices for each character (26 for a–z, 2 for a bit).'},{k:'l',html:'L',note:'Length: the number of characters. It is the exponent.'}],ops:['=','^'],hint:'combinations = N ^ L'},
   todo:[{t:'Change the length two times',ok:S=>Object.keys(S.v.l3seen||{}).length>=3}],
   enter(S){S.v.len3=2;S.v.set3=10;S.v.l3seen={2:1};},
   tick(S){S.v.l3seen[S.v.len3]=1;},
   draw(ctx,S){drawRule(ctx,S);}},

  {rail:'The weak spot',title:'The weak spot: the password that unlocks the key',live:true,
   text(S){return 'Nobody guesses a 128-bit key. Thieves guess the <b>password or passcode</b> that unlocks it, and they don’t guess in random order: common passwords first, then words, names, years and the usual tricks. Pick each made-up example and compare the two time bars.';},
   alt:'If you guessed a friend’s locker code, you would try their birthday first, not 0000 to 9999 in order. Guessing machines do the same thing, millions of times faster.',
   predict:{key:'p4',q:'Which holds out longer against a real guessing machine?',opts:['P@ssw0rd! (symbols and a number)','maple orbit tuba sneeze (four random words)'],right:1,after:'<b>Locked in.</b> Try both, and the others.'},
   ui:[{type:'seg',key:'ex',val:'a',label:'Made-up example',opts:[{v:'a',l:'123456'},{v:'b',l:'Password1'},{v:'c',l:'P@ssw0rd!'},{v:'d',l:'soccer2010'},{v:'e',l:'4 random words'},{v:'f',l:'15 random letters'}]}],
   todo:[{t:'Try at least 4 examples',ok:S=>Object.keys(S.v.exSeen||{}).length>=4}],
   enter(S){S.v.ex='a';S.v.exSeen={a:1};},
   tick(S){S.v.exSeen[S.v.ex]=1;},
   draw(ctx,S){drawReal(ctx,S);}},
  {rail:'The AI news',title:'Think again: what did the AI actually find?',live:true,
   text(S){return 'Back to the headline. In July 2026 an AI model found <b>two</b> things. One was a faster shortcut against a <b>7-round test version</b> of AES-128, the code that scrambles most internet traffic and phone storage; the real one has 10 rounds. The other was a break in <b>HAWK-256</b>, a new code still being tested. Switch between 7 and 10 rounds.';},
   alt:'Engineers crash-test cars on purpose so the ones you drive are safe. Cryptographers attack weaker test versions of codes on purpose, and new codes before anyone uses them. A dent in a crash test is not a car falling apart on the road.',
   predict:{key:'p5',q:'Should you change your passwords because of this news?',opts:['Yes, today','No: the real AES was not broken, and the broken code was still being tested','Only on my phone'],right:1,after:i=>i===1?'<b>Right.</b> A cryptographer quoted by Live Science: “There is nothing you need to change.” The good habits in the next step still matter.':'<b>Not this time.</b> The real AES was not broken, and HAWK was still being tested. The habits in the next step are what matter.'},
   ui:[{type:'seg',key:'ver',val:'7',label:'Which version?',opts:[{v:'7',l:'7 rounds (test version)'},{v:'10',l:'10 rounds (the real AES-128)'}]}],
   todo:[{t:'Look at both versions',ok:S=>S.v.verSeen&&S.v.verSeen['7']&&S.v.verSeen['10']}],
   enter(S){S.v.ver='7';S.v.verSeen={'7':1};},
   tick(S){S.v.verSeen[S.v.ver]=1;},
   draw(ctx,S){drawAI(ctx,S);}},

  {rail:'Your move',title:'Who is doing this: defenders, and you',live:true,
   links:[{t:'Hive Systems: Password Table 2026',u:'https://www.hivesystems.com/password',d:'how long guessing takes'},{t:'Live Science: AI found a weakness in encryption. Is your data under threat?',u:'https://www.livescience.com/technology/artificial-intelligence/ai-found-a-weakness-in-one-of-the-worlds-most-studied-encryption-systems-is-your-data-under-threat',d:'the July 2026 results, with outside experts'},{t:'NIST: new password rules (SP 800-63B-4)',u:'https://pages.nist.gov/800-63-4/sp800-63b/passwords',d:'length over symbols'},{t:'AILab: How defenders win',u:'../index.html#defenders',d:'the same AI that breaks in can lock the doors'},{t:'EFF Surveillance Self-Defense: Interested in encryption?',u:'https://ssd.eff.org/playlist/interested-in-encryption',d:'plain guides, starting with the basics'}],
   text:'Cryptographers attack codes on purpose before the world trusts them: AES was chosen in an open contest in 2001, and new quantum-safe codes like HAWK face years of public attack first. AI now helps them find flaws faster. But most break-ins still use people’s logins: misused logins show up in 39% of breaches. <b>Turn on each habit</b> and lock the doors.',
   alt:'Thieves rarely break the math. They walk through the easiest door: a short password, a password reused from a site that was hacked, or a fake login page that tricks you into typing it.',
   ui:[{type:'button',label:'Long passphrase',act(S){S.v.habits.long=!S.v.habits.long;}},{type:'button',label:'A different password for every site',act(S){S.v.habits.unique=!S.v.habits.unique;}},{type:'button',label:'A second step or passkey',act(S){S.v.habits.second=!S.v.habits.second;}}],
   todo:[{t:'Lock all three doors',ok:S=>S.v.habits.long&&S.v.habits.unique&&S.v.habits.second}],
   enter(S){S.v.habits=S.v.habits||{};},
   draw(ctx,S){drawDoors(ctx,S);
     Who.panel(ctx,'Who tests the locks',[['🏛️','2001: AES, open contest'],['🔐','2024: quantum-safe codes'],['🤖','2026: AI tests HAWK, AES'],['📏','2025: NIST: 15+ characters'],['🧾','2026: logins in 39% of breaches']],['NIST; Anthropic via Live Science;','Verizon DBIR 2026.']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
