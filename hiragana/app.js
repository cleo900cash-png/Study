{
const $ = id => document.getElementById(id);
const ROWS = ['あいうえお','かきくけこ','さしすせそ','たちつてと','なにぬねの','はひふへほ','まみむめも','やゆよ','らりるれろ','わをん'];
const ALL = ROWS.join('');
// 文字 → [ことば, 絵]
const WORDS = {
あ:[['あり','🐜'],['あめ','🍬']],い:[['いぬ','🐶'],['いちご','🍓']],う:[['うさぎ','🐰'],['うし','🐮']],え:[['えび','🦐'],['えんぴつ','✏️']],お:[['おにぎり','🍙'],['おに','👹']],
か:[['かめ','🐢'],['かに','🦀']],き:[['きりん','🦒'],['きのこ','🍄']],く:[['くま','🐻'],['くるま','🚗']],け:[['とけい','⏰'],['いけ','🏞️']],こ:[['こあら','🐨'],['ねこ','🐱']],
さ:[['さかな','🐟'],['さる','🐵']],し:[['しか','🦌'],['うし','🐮']],す:[['すいか','🍉'],['すし','🍣']],せ:[['せかい','🌍'],['あせ','💦']],そ:[['そり','🛷']],
た:[['たこ','🐙'],['たまご','🥚']],ち:[['くち','👄'],['はち','🐝']],つ:[['つき','🌙'],['くつ','👟']],て:[['てがみ','✉️'],['て','✋']],と:[['とり','🐦'],['とら','🐯']],
な:[['なす','🍆'],['さかな','🐟']],に:[['にわとり','🐔'],['かに','🦀']],ぬ:[['いぬ','🐶']],ね:[['ねこ','🐱'],['ねずみ','🐭']],の:[['きのこ','🍄']],
は:[['はな','🌸'],['はち','🐝']],ひ:[['ひつじ','🐑'],['ひよこ','🐤']],ふ:[['ふね','🚢'],['ふくろう','🦉']],へ:[['へび','🐍']],ほ:[['ほし','⭐'],['ほん','📖']],
ま:[['うま','🐴'],['くま','🐻']],み:[['みかん','🍊'],['みみ','👂']],む:[['むし','🐛']],め:[['めがね','👓'],['かめ','🐢']],も:[['もも','🍑']],
や:[['やま','🗻'],['やぎ','🐐']],ゆ:[['ゆき','❄️'],['ゆきだるま','⛄']],よ:[['ひよこ','🐤']],
ら:[['らくだ','🐫'],['とら','🐯']],り:[['りんご','🍎'],['りす','🐿️']],る:[['くるま','🚗'],['かえる','🐸']],れ:[['れもん','🍋']],ろ:[['ろうそく','🕯️'],['ふくろう','🦉']],
わ:[['わに','🐊'],['にわとり','🐔']],を:[['てをふる','👋']],ん:[['みかん','🍊'],['りんご','🍎']]};
// 形が似ていて まちがえやすい字
const LOOK = {あ:'お',お:'あ',い:'り',り:'い',き:'さ',さ:'きち',ち:'さ',ぬ:'め',め:'ぬ',ね:'れわ',れ:'ねわ',わ:'ねれ',は:'ほ',ほ:'はま',ま:'ほ',る:'ろ',ろ:'る',く:'へ',へ:'く',た:'に',に:'たこ',こ:'に',つ:'し',し:'つ'};
const LV = [0,50,150,300,500,750,1050,1400,1800,2300];
const ANI = [['shika','しか',2],['usagi','うさぎ',2],['risu','りす',2],['zou','ぞう',3],['lion','らいおん',3],['kirin','きりん',4],['shima','しまうま',4],['flam','ふらみんご',4],['panda','ぱんだ',5],['pen','ぺんぎん',5],['koala','こあら',6],['shiro','しろくま',6],['kaba','かば',6],['red','れっさーぱんだ',7],['kawa','かわうそ',7],['wolf','おおかみ',8],['sai','さい',8],['chee','ちーたー',8],['ooha','おおはし',8],['gori','ごりら',9],['inko','いんこ',10],['fuku','ふくろう',10],['tora','とら',10]];
const KEY = 'hiragana-zoo-v1', NQ = 5;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 記録 ---------- */
const fresh = () => ({v:1,pt:0,rows:1,snd:true,ch:{},days:{},log:[]});
let S = fresh();
try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v === 1) S = {...fresh(), ...j}; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const C = c => S.ch[c] ||= {t:0,ok:0,ng:0,m:0};      // t=なぞり回数 ok/ng=1回目で正解/まちがい m=苦手度
const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const level = (p = S.pt) => LV.filter(x => p >= x).length;
const learned = c => { const a = S.ch[c]; return !!a && a.t >= 1 && a.ok >= 2; };
const openChars = () => ROWS.slice(0, S.rows).join('');
const pick = a => a[Math.floor(Math.random()*a.length)];
const shuffle = a => { a = [...a]; for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };

/* ---------- 音 ---------- */
let voice = null, ac = null;
const kata = c => String.fromCharCode(c.charCodeAt(0)+0x60);  // 「は」を「わ」と読ませないため 1文字はカタカナで渡す
function findVoice(){ if(!('speechSynthesis' in window)) return; const v = speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang)); voice = v.find(x=>/kyoko|o-ren|enhanced|premium/i.test(x.name)) || v[0] || null; }
findVoice(); try { speechSynthesis.addEventListener('voiceschanged', findVoice); } catch {}
function say(t, force){ if((!S.snd && !force) || !('speechSynthesis' in window)) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang='ja-JP'; u.rate=.8; u.pitch=1.1; if(voice) u.voice=voice; speechSynthesis.speak(u); } catch {} }
function tone(fs, len=.14, type='sine', gap=.09){ if(!S.snd) return; try { ac ||= new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); fs.forEach((f,i)=>{ const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime+i*gap; o.type=type; o.frequency.value=f; g.gain.setValueAtTime(.16,t); g.gain.exponentialRampToValueAtTime(.001,t+len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+len); }); } catch {} }
const good = () => tone([660,880,1175]), soft = () => tone([300],.2), stroke = () => tone([780],.1), fan = () => tone([523,659,784,1047,1319],.35,'triangle',.12);

/* ---------- 画面 ---------- */
const glyph = c => KANA[c] ? `<svg class="kana" viewBox="0 0 109 109" role="img" aria-label="${c}">${KANA[c].map(d=>`<path d="${d}"/>`).join('')}</svg>` : c;
function show(id){ document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on', v.id===id)); scrollTo(0,0); }
function nextInfo(txt, bar){ const l = level(); if(l>=10){ $(txt).textContent='どうぶつ ぜんぶ あつまったよ！'; $(bar).style.width='100%'; return; } $(txt).textContent=`つぎの どうぶつまで あと ${LV[l]-S.pt} ポイント`; $(bar).style.width=(S.pt-LV[l-1])/(LV[l]-LV[l-1])*100+'%'; }
function home(){
  try { speechSynthesis.cancel(); } catch {}
  const l = level(); $('zooimg').src=`img/zoo${l}.jpg`; $('lv').textContent='レベル '+l; $('pt').textContent=S.pt+' ポイント'; nextInfo('nexttxt','nextbar');
  $('rows').innerHTML = ROWS.map((r,i)=>`<span class="${i>=S.rows?'lock':i===S.rows-1?'now':''}">${glyph(r[0])}</span>`).join('');
  $('sndBtn').textContent = S.snd?'おと あり':'おと なし'; $('sndBtn').setAttribute('aria-pressed',S.snd); show('home');
}

/* ---------- 出題 ---------- */
let Q=[], qi=0, mode='', gain=0, before=1, started=0, qStart=0, alive=0, secs=0, okN=0;
function weighted(pool, last){ const now = ROWS[S.rows-1]; let list = [...pool].filter(c=>c!==last); if(!list.length) list=[...pool];
  const w = list.map(c => (now.includes(c)?3:1) + Math.min(C(c).m,4)*2 + (learned(c)?0:2)); let r=Math.random()*w.reduce((a,b)=>a+b,0);
  for(let i=0;i<list.length;i++){ r-=w[i]; if(r<0) return list[i]; } return list[0]; }
function makeSet(m){
  const open = openChars(), out=[];
  if(m!=='mix'){ let last=''; for(let i=0;i<NQ;i++){ const c = m==='t' ? ([...open].filter(x=>!C(x).t && !out.some(q=>q.c===x))[0] || weighted(open,last)) : weighted(open,last); out.push({k:m,c}); last=c; } return out; }
  const fresh2 = [...open].filter(c=>!C(c).t).slice(0,2);
  for(const c of fresh2) out.push({k:'t',c},{k:'l',c});
  const known = [...open].filter(c=>C(c).t || fresh2.includes(c)); let last = out.at(-1)?.c || '';
  if(!fresh2.length){ const c=weighted(open,''); out.push({k:'t',c}); last=c; }
  while(out.length<NQ){ const c=weighted(known,last); out.push({k: out.length%2 ? 'l':'w', c}); last=c; }
  return out;
}
function options(c){ const open=[...openChars()].filter(x=>x!==c), near=shuffle(open.filter(x=>(LOOK[c]||'').includes(x)));
  const a = C(c).ok>=2 && near.length ? [near[0]] : [];           // 慣れてきたら 似た字を混ぜる
  const rest = shuffle(open.filter(x=>!a.includes(x) && (C(c).ok>=2 || !near.includes(x) || open.length<4)));
  return shuffle([c,...a,...rest].slice(0,3)); }
function start(m){ mode=m; Q=makeSet(m); qi=0; gain=0; okN=0; secs=0; before=level(); alive=++started; tone([1],.01); show('play'); ask(); }
function ask(){ $('dots').innerHTML=Q.map((_,i)=>`<i class="${i<qi?'done':''}"></i>`).join(''); $('ppt').textContent='+'+gain; qStart=Date.now(); ({t:trace,l:listen,w:word})[Q[qi].k](Q[qi].c, started); }
function done(first, text){ const q=Q[qi], a=C(q.c), p = first?10:5; gain+=p; S.pt+=p;
  if(first){ okN++; a.m=Math.max(0,a.m-1); }
  if(q.k==='t') a.t++; else if(first) a.ok++; else { a.ng++; a.m+=2; }
  const s=Math.min(90,Math.round((Date.now()-qStart)/1000)); secs+=s;
  const d = S.days[dkey()] ||= {n:0,ok:0,t:0,l:0,w:0,s:0}; d.n++; d[q.k]++; d.s+=s; if(first) d.ok++; save();
  good(); say(text); const me=alive; $('ppt').textContent='+'+gain; $('dots').children[qi].className='done';
  setTimeout(()=>{ if(me!==alive || !$('play').classList.contains('on')) return; qi++; qi<Q.length ? ask() : finish(); }, 2300); }
const SPK='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 22H20L34 10V50L20 38H8Z" fill="#fff"/><path d="M41 21Q48 30 41 39M48 14Q60 30 48 46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';

function choices(c, onNo, onYes){ let first=true, over=false; document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{ if(over||b.classList.contains('no')) return; if(b.dataset.c===c){ over=true; b.classList.add('yes'); onYes(first); } else { first=false; b.classList.add('no'); soft(); onNo(); } }); }
const optHtml = c => `<div class="opts">${options(c).map(x=>`<button data-c="${x}">${glyph(x)}</button>`).join('')}</div>`;
function listen(c){ const [w] = WORDS[c][0];
  $('stage').innerHTML=`<div class="msg">どの じ かな？</div><button class="spk" id="spk" aria-label="もういちど きく">${SPK}</button>${optHtml(c)}`;
  const s=()=>say(kata(c)); $('spk').onclick=s; s();
  choices(c, ()=>setTimeout(s,350), f=>done(f,`${kata(c)}。${w}の、${kata(c)}`)); }
function word(c){ const [w,e]=pick(WORDS[c]), at=w.indexOf(c);
  $('stage').innerHTML=`<div class="pic">${e}</div><div class="word">${[...w].map((x,i)=>`<span class="${i===at?'hole':''}">${i===at?'':glyph(x)}</span>`).join('')}</div><button class="spk small" id="spk" aria-label="もういちど きく">${SPK}</button>${optHtml(c)}`;
  const s=()=>say(w); $('spk').onclick=s; s();
  choices(c, ()=>setTimeout(s,350), f=>{ const h=document.querySelector('.hole'); h.innerHTML=glyph(c); h.classList.add('fill'); done(f,w); }); }

/* ---------- なぞり ---------- */
function trace(c, id){ const [w,e]=WORDS[c][0], ds=KANA[c], NS='http://www.w3.org/2000/svg';
  $('stage').innerHTML=`<div class="msg">${e} ゆびで なぞってね</div><div class="pad"><svg viewBox="0 0 109 109" id="tr" aria-label="${c}を なぞる"><path d="M54.5 4V105M4 54.5H105" stroke="#dccfae" stroke-width=".6" stroke-dasharray="3 3"/>${ds.map(d=>`<path d="${d}" stroke="#e3d8bd" stroke-width="11"/>`).join('')}<g id="ink"></g><path id="arrow" fill="#e4511f"/><circle id="ghost" r="4" fill="#e4511f" opacity=".45"/><circle id="dot" r="6.5" fill="#e4511f" stroke="#fff" stroke-width="1.5"/><text id="num" text-anchor="middle" font-size="8" fill="#fff" stroke="none"></text></svg></div><button class="spk small" id="spk" aria-label="もういちど きく">${SPK}</button>`;
  const svg=$('tr'), ink=$('ink'), dot=$('dot'), num=$('num'), ghost=$('ghost'), arrow=$('arrow');
  let si=-1, pts=[], pos=0, path, len, down=false, lastP=null, over=false, g0=performance.now();
  $('spk').onclick=()=>say(kata(c)); say(`${kata(c)}。なぞってね`);
  const mark=()=>{ const p=pts[pos]; dot.setAttribute('cx',p.x); dot.setAttribute('cy',p.y); num.setAttribute('x',p.x); num.setAttribute('y',p.y+2.9); num.textContent=si+1;
    const q=pts[Math.min(pos+7,pts.length-1)], a=Math.atan2(q.y-p.y,q.x-p.x), P=(r,b)=>`${p.x+Math.cos(a+b)*r} ${p.y+Math.sin(a+b)*r}`; arrow.setAttribute('d',pos<pts.length-8?`M${P(14,0)}L${P(9.5,.5)}L${P(9.5,-.5)}Z`:''); };
  function next(){ si++; if(si>=ds.length){ over=true; [dot,num,ghost,arrow].forEach(x=>x.remove()); ink.querySelectorAll('path').forEach(p=>p.setAttribute('stroke','#2f6b2a')); done(true,`${kata(c)}。${w}の、${kata(c)}`); return; }
    path=document.createElementNS(NS,'path'); path.setAttribute('d',ds[si]); path.setAttribute('stroke','#e4511f'); path.setAttribute('stroke-width','11'); ink.append(path); len=path.getTotalLength(); const n=Math.max(4,Math.round(len/2));
    pts=Array.from({length:n+1},(_,i)=>path.getPointAtLength(len*i/n)); pos=0; path.setAttribute('stroke-dasharray',`0 ${len+20}`); path.style.visibility='hidden'; g0=performance.now(); mark(); }
  const at=ev=>{ const r=svg.getBoundingClientRect(); return {x:(ev.clientX-r.left)/r.width*109,y:(ev.clientY-r.top)/r.height*109}; };
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function step(p){ // 少し先までしか進めない → とばし書き・逆走は進まない
    let best=pos, bd=14; for(let j=pos;j<=Math.min(pos+9,pts.length-1);j++){ const d=dist(p,pts[j]); if(d<=bd){ bd=d; best=j; } }
    if(best>pos){ pos=best; path.style.visibility='visible'; path.setAttribute('stroke-dasharray',`${len*pos/(pts.length-1)} ${len+20}`); mark(); }
    if(pos>=pts.length-1-(len<30?4:3)){ path.removeAttribute('stroke-dasharray'); down=false; stroke(); next(); } }
  svg.onpointerdown=ev=>{ if(over) return; ev.preventDefault(); const p=at(ev); if(dist(p,pts[pos])>20){ g0=performance.now(); return; } down=true; lastP=p; try{svg.setPointerCapture(ev.pointerId);}catch{} };
  svg.onpointermove=ev=>{ if(!down||over) return; for(const e2 of (ev.getCoalescedEvents?.().length?ev.getCoalescedEvents():[ev])){ const p=at(e2), n=Math.max(1,Math.ceil(dist(p,lastP)/2)), a=lastP; for(let i=1;i<=n&&down;i++) step({x:a.x+(p.x-a.x)*i/n,y:a.y+(p.y-a.y)*i/n}); lastP=p; } };
  svg.onpointerup=svg.onpointercancel=()=>{ down=false; g0=performance.now(); };
  next();
  if(calm) ghost.remove(); else (function loop(t){ if(over||id!==started||!svg.isConnected) return; const k=((t-g0)/1400)%1.4; ghost.style.display=down||k>1||k<0?'none':''; const q=pts[Math.round(pos+(pts.length-1-pos)*Math.max(0,Math.min(1,k)))]; ghost.setAttribute('cx',q.x); ghost.setAttribute('cy',q.y); requestAnimationFrame(loop); })(performance.now());
}

/* ---------- おわり ---------- */
function finish(){
  const today=S.days[dkey()]; let bonus=0; if(!today.b){ today.b=1; bonus=20; S.pt+=20; gain+=20; }
  let opened=''; while(S.rows<ROWS.length && [...ROWS[S.rows-1]].every(learned)){ S.rows++; opened=ROWS[S.rows-1][0]; }
  S.log.unshift({at:Date.now(),n:Q.length,ok:okN,s:secs,pt:gain,c:[...new Set(Q.map(q=>q.c))].join('')}); S.log.length=Math.min(S.log.length,60); save();
  const l=level(), up=l>before, img=$('endimg'); img.classList.remove('flash'); img.src=`img/zoo${l}.jpg`; if(up){ void img.offsetWidth; img.classList.add('flash'); }
  $('elv').textContent='レベル '+l; $('ept').textContent=S.pt+' ポイント';
  const news=ANI.filter(a=>a[2]>before&&a[2]<=l);
  $('endtitle').innerHTML = up?'あたらしい どうぶつが きたよ！':`よく がんばったね！ +${gain}`;
  if(opened) $('endtitle').innerHTML+=`<br><span style="font-size:22px">「${opened}」の ぎょうが できるように なったよ</span>`;
  $('newani').innerHTML=news.map(a=>`<figure><img src="img/${a[0]}.jpg" alt="">${a[1]}</figure>`).join('');
  nextInfo('endnext','endbar'); show('end'); fan();
  setTimeout(()=>say(up?`やったあ。${news.map(a=>a[1]).join('、')}が、きたよ`:'よく、がんばったね'),700);
}

/* ---------- ずかん ---------- */
function zukan(){ const l=level(), have=ANI.filter(a=>a[2]<=l); $('zc').textContent=`${have.length} / ${ANI.length}`;
  $('zk').innerHTML=ANI.map((a,i)=>a[2]<=l?`<button data-i="${i}"><img src="img/${a[0]}.jpg" alt="">${a[1]}</button>`:`<button class="q" disabled><img src="img/${a[0]}.jpg" alt="">？</button>`).join('');
  $('zk').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>say(ANI[b.dataset.i][1])); show('zukan'); }

/* ---------- おうちのひと ---------- */
const min = s => s<60?`${s}秒`:`${Math.round(s/60)}分`;
function parent(){
  const ds=Object.values(S.days), sum=k=>ds.reduce((a,d)=>a+(d[k]||0),0), n=sum('n');
  $('nums').innerHTML=[['練習した日',ds.length+'日'],['問題数',n+'問'],['1回で正解',n?Math.round(sum('ok')/n*100)+'%':'—'],['おぼえた字',[...ALL].filter(learned).length+'/46']].map(x=>`<div>${x[0]}<b>${x[1]}</b></div>`).join('');
  const last=Array.from({length:14},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()-13+i); return [d.getDate(),S.days[dkey(d)]?.n||0]; }), mx=Math.max(10,...last.map(x=>x[1]));
  $('bars').innerHTML=last.map(([d,v])=>`<div>${v||''}<i style="height:${v/mx*105}px"></i>${d}</div>`).join('');
  $('grid').innerHTML=ROWS.map(r=>{ const p = r.length===5?[...r]:r==='やゆよ'?['や','','ゆ','','よ']:['わ','','を','','ん']; return p.map(c=>{ if(!c) return '<span></span>'; const a=S.ch[c], k=!a||(!a.t&&!a.ok&&!a.ng)?'':a.m>=3?'bad':learned(c)?'ok':'mid'; return `<button class="${k}" data-c="${c}">${glyph(c)}<span>${a?`○${a.ok}<br>×${a.ng}`:''}</span></button>`; }).join(''); }).join('');
  $('grid').querySelectorAll('button').forEach(b=>b.onclick=()=>{ const c=b.dataset.c,a=S.ch[c]||{t:0,ok:0,ng:0}; say(kata(c),true); $('heard').textContent=`「${c}」 なぞった ${a.t}回／1回で正解 ${a.ok}回／まちがい ${a.ng}回`; });
  $('log').innerHTML=S.log.length?`<table><tr><th>日時</th><th>字</th><th>1回で正解</th><th>時間</th></tr>${S.log.slice(0,10).map(g=>{const d=new Date(+g.at);return `<tr><td>${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}</td><td>${[...String(g.c)].filter(x=>ALL.includes(x)).join('')}</td><td>${+g.ok}/${+g.n}</td><td>${min(+g.s)}</td></tr>`;}).join('')}</table>`:'まだ記録がありません。';
  $('rowtxt').textContent=`今は「${ROWS[S.rows-1][0]}行」まで開いています。行の字をすべて1回なぞり、2回ずつ正解すると、次の行が自動で開きます。`; $('unlock').style.display=S.rows>=ROWS.length?'none':'';
  findVoice(); $('voice').textContent=voice?`日本語の声「${voice.name}」を使っています。`:'この端末では日本語の声が見つかりません。端末の設定で日本語の読み上げの声を追加してください。';
  $('previews').innerHTML=LV.map((_,i)=>`<button data-l="${i+1}">${i+1}</button>`).join(''); $('previews').querySelectorAll('button').forEach(b=>b.onclick=()=>{ $('pvbox').style.display=''; $('pv').src=`img/zoo${b.dataset.l}.jpg`; $('pvl').textContent='レベル '+b.dataset.l; });
  $('bkmsg').textContent=''; show('parent'); }
$('unlock').onclick=()=>{ S.rows=Math.min(ROWS.length,S.rows+1); save(); const y=scrollY; parent(); scrollTo(0,y); };
$('mk').onclick=async()=>{ $('bk').value='HZ1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try{ await navigator.clipboard.writeText($('bk').value); $('bkmsg').textContent='控えをコピーしました。メモアプリなどに貼り付けて保存してください。'; }catch{ $('bk').focus(); $('bk').select(); $('bkmsg').textContent='上の文字をすべて選んでコピーしてください。'; } };
let armed='';
$('rs').onclick=()=>{ const t=$('bk').value.trim(); let j; try{ if(!t.startsWith('HZ1:')) throw 0; j=JSON.parse(decodeURIComponent(escape(atob(t.slice(4))))); if(j.v!==1||!(j.pt>=0)||!(j.rows>=1&&j.rows<=10)||typeof j.ch!=='object'||typeof j.days!=='object'||!Array.isArray(j.log)) throw 0; }catch{ $('bkmsg').textContent='控えとして読めませんでした。「HZ1:」から始まる文字をすべて貼り付けてください。'; return; }
  if(armed!==t){ armed=t; $('bkmsg').textContent=`${j.pt}ポイントの控えです。今の記録（${S.pt}ポイント）は置きかわります。よければ、もう一度「控えから戻す」を押してください。`; return; }
  const num=(o,k)=>Object.fromEntries(k.map(x=>[x,+o?.[x]||0])); armed='';
  S={...fresh(),pt:+j.pt,rows:+j.rows,snd:!!j.snd,ch:Object.fromEntries(Object.entries(j.ch).filter(([c])=>ALL.includes(c)).map(([c,a])=>[c,num(a,['t','ok','ng','m'])])),days:Object.fromEntries(Object.entries(j.days).filter(([d])=>/^\d{4}-\d\d-\d\d$/.test(d)).map(([d,a])=>[d,num(a,['n','ok','t','l','w','s','b'])])),log:j.log.slice(0,60).map(g=>({...num(g,['at','n','ok','s','pt']),c:String(g.c||'')}))};
  save(); parent(); $('bkmsg').textContent='記録を戻しました。'; };

/* ---------- ボタン ---------- */
$('go').onclick=()=>start('mix'); $('again').onclick=()=>start(mode||'mix'); $('toHome').onclick=home; $('zukanBtn').onclick=zukan;
$('quit').onclick=()=>{ alive=++started; home(); };
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>start(b.dataset.mode)); document.querySelectorAll('[data-home]').forEach(b=>b.onclick=home);
$('sndBtn').onclick=()=>{ S.snd=!S.snd; save(); home(); };
let ht; const pb=$('parentBtn'), off=()=>{ clearTimeout(ht); ht=0; }, on=()=>{ off(); $('hold').textContent='そのまま 長押し…'; ht=setTimeout(()=>{ $('hold').textContent=''; parent(); },1500); };
pb.onpointerdown=on; pb.onpointerup=pb.onpointerleave=pb.onpointercancel=()=>{ off(); $('hold').textContent='「おうちのひと」は 1.5秒 長押しで開きます'; }; pb.oncontextmenu=e=>e.preventDefault();
pb.onkeydown=e=>{ if((e.key==='Enter'||e.key===' ')&&!e.repeat) on(); }; pb.onkeyup=off;
home();
}
