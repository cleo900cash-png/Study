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
const ZOO = [['shika','しか',2],['usagi','うさぎ',2],['risu','りす',2],['zou','ぞう',3],['lion','らいおん',3],['kirin','きりん',4],['shima','しまうま',4],['flam','ふらみんご',4],['panda','ぱんだ',5],['pen','ぺんぎん',5],['koala','こあら',6],['shiro','しろくま',6],['kaba','かば',6],['red','れっさーぱんだ',7],['kawa','かわうそ',7],['wolf','おおかみ',8],['sai','さい',8],['chee','ちーたー',8],['ooha','おおはし',8],['gori','ごりら',9],['inko','いんこ',10],['fuku','ふくろう',10],['tora','とら',10]];
const VER = '?v=3';   // 画像を差し替えたら数字を上げる（古い絵が残るのを防ぐ）
// 2つ目からの世界。[名前, 来るレベル] の順番が img/cards_○○.jpg の並び順
const A2 = (id, list) => list.map(([n,l],i) => [id,n,l,i,list.length]);
const PLACES = [
  {id:'zoo', n:'どうぶつえん', lv:[0,50,150,300,500,750,1050,1400,1800,2300], ani:ZOO},
  {id:'aqua', n:'すいぞくかん', lv:[0,60,170,320,510,740,1010,1320,1650,2000], ani:A2('aqua',[['くまのみ',2],['うみがめ',3],['えい',4],['いるか',5],['なんようはぎ',6],['じんべえざめ',7],['くらげ',8],['たつのおとしご',8],['さめ',9],['しろいるか',9],['ぺんぎん',10],['たこ',10]])},
  {id:'sea', n:'うみ', lv:[0,70,190,360,570,820,1110,1440,1800,2200], ani:A2('sea',[['きいろい さかな',2],['くまのみ',3],['うみがめ',4],['いるか',5],['えい',6],['くじら',7],['くらげ',7],['ひとで',8],['まきがい',8],['たからばこ',9],['じんべえざめ',9],['ちんぼつせん',10],['なんようはぎ',10]])},
  {id:'sav', n:'さばんな', lv:[0,70,200,380,610,890,1210,1570,1970,2400], ani:A2('sav',[['しまうま',2],['きりん',3],['ぞう',4],['らいおん',5],['みーあきゃっと',6],['かわせみ',6],['さい',7],['わし',8],['さいちょう',8],['ちーたー',9],['かば',10],['ふらみんご',10]])},
  {id:'mori', n:'もり', lv:[0,80,220,420,670,970,1320,1710,2140,2600], ani:A2('mori',[['りす',2],['きのこ',2],['うさぎ',3],['しか',4],['くま',5],['きつね',6],['ふくろう',7],['ちょうちょ',7],['あらいぐま',8],['おおかみ',8],['はりねずみ',9],['きつつき',9],['いのしし',10]])},
  {id:'sora', n:'うちゅう', lv:[0,90,250,480,770,1120,1520,1970,2470,3000], ani:A2('sora',[['つき',2],['かせい',2],['ちきゅう',3],['うちゅうひこうし',3],['いんせき',4],['もくせい',5],['うちゅう すてーしょん',6],['うちゅうせん',7],['ぎんが',8],['どせい',9],['ながれぼし',9],['ろけっと',10],['じんこうえいせい',10]])}];
const card = a => a.length===3 ? `<img src="img/${a[0]}.jpg${VER}" alt="">` : `<span class="card" style="background-image:url(img/cards_${a[0]}.jpg${VER});background-size:${a[4]*100}% 100%;background-position:${a[3]/(a[4]-1)*100}% 0"></span>`;
// よむ・ならべる で使う ことば（濁音などを含まないもの）
const MORE = [['いえ','🏠'],['くも','☁️'],['ひこうき','✈️'],['ふうせん','🎈'],['たいこ','🥁'],['かみなり','⚡'],['くつした','🧦'],['はさみ','✂️'],['いす','🪑'],['らいおん','🦁'],['さそり','🦂'],['かたつむり','🐌'],['こうもり','🦇'],['わし','🦅'],['にんにく','🧄'],['あひる','🦆'],['とまと','🍅'],['かい','🐚'],['たいよう','☀️'],['ひまわり','🌻'],['かさ','☂️'],['いるか','🐬'],['てんとうむし','🐞'],['おうさま','🤴'],['ゆうれい','👻']];
const KEY = 'hiragana-zoo-v1', FULL = 20;               // FULL = 1日に満額もらえる問題数
const PT = {t:8,l:10,w:10,w2:15,b:20,r:15};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 記録 ---------- */
const fresh = () => ({v:1,pt:0,st:0,sp:0,rows:1,snd:true,ch:{},days:{},log:[]});
// 前の版の記録: どうぶつえんが完成していれば すいぞくかん から始める
function upgrade(n, old){ if(old.st===undefined){ if(n.pt>=PLACES[0].lv[9]){ n.st=1; n.sp=0; } else { n.st=0; n.sp=n.pt; } } return n; }
let S = fresh();
try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v === 1) S = upgrade({...fresh(), ...j}, j); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const C = c => S.ch[c] ||= {t:0,ok:0,ng:0,m:0};      // t=なぞり回数 ok/ng=1回目で正解/まちがい m=苦手度
const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const P = () => PLACES[S.st];
const level = () => P().lv.filter(x => S.sp >= x).length;
const pic1 = (pl, l) => `img/${pl.id}${l}.jpg${VER}`;
const nLearned = () => [...ALL].filter(learned).length;
const today = () => S.days[dkey()] ||= {n:0,ok:0,t:0,l:0,w:0,s:0};
const left = () => Math.max(0, FULL - (S.days[dkey()]?.f || 0));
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
function nextInfo(txt, bar){ const l = level(), L = P().lv; if(l>=10){ $(txt).textContent='ぜんぶ あつまったよ！'; $(bar).style.width='100%'; return; } $(txt).textContent=`つぎの なかままで あと ${L[l]-S.sp} ポイント`; $(bar).style.width=(S.sp-L[l-1])/(L[l]-L[l-1])*100+'%'; }
function advance(){ if(level()>=10 && S.st<PLACES.length-1){ S.st++; S.sp=0; save(); } }
function home(){
  advance();
  try { speechSynthesis.cancel(); } catch {}
  const l = level(); $('zooimg').src=pic1(P(),l); $('zooimg').alt=P().n; $('lv').textContent='レベル '+l; $('pt').textContent=S.sp+' ポイント'; $('today').textContent=left()?`きょうの ポイントタイム あと ${left()}もん`:'きょうの ポイントタイムは おしまい。れんしゅうは できるよ';
  document.querySelector('[data-mode=r]').disabled=readable().length<4; nextInfo('nexttxt','nextbar');
  $('rows').innerHTML = ROWS.map((r,i)=>`<span class="${i>=S.rows?'lock':i===S.rows-1?'now':''}">${glyph(r[0])}</span>`).join('');
  $('sndBtn').textContent = S.snd?'おと あり':'おと なし'; $('sndBtn').setAttribute('aria-pressed',S.snd); show('home');
}

/* ---------- 出題 ---------- */
let Q=[], qi=0, mode='', gain=0, before=1, started=0, qStart=0, alive=0, secs=0, okN=0;
function weighted(pool, last){ const now = ROWS[S.rows-1]; let list = [...pool].filter(c=>c!==last); if(!list.length) list=[...pool];
  const w = list.map(c => (now.includes(c)?3:1) + Math.min(C(c).m,4)*2 + (learned(c)?0:2)); let r=Math.random()*w.reduce((a,b)=>a+b,0);
  for(let i=0;i<list.length;i++){ r-=w[i]; if(r<0) return list[i]; } return list[0]; }
const words = () => { const o=openChars(), seen=new Set(); return [...Object.values(WORDS).flat(), ...MORE].filter(([w,e])=>[...w].every(x=>o.includes(x)) && !seen.has(w) && seen.add(w)); };
const readable = () => words().filter(([w])=>w.length>1);
const canHide = (w,o=openChars()) => [...w].map((x,i)=>o.includes(x)?i:-1).filter(i=>i>=0);
const twoHole = c => WORDS[c].filter(([w])=>w.length>=3 && canHide(w).length>=2);
const whole = c => words().filter(([w])=>w.length>=3 && w.length<=5 && w.includes(c));
// ことば の難しさ: おぼえた字が増えるほど 1字 → 2字 → ぜんぶ並べる が増える
function wordKind(c){ const n=nLearned(), a=[]; if(n<10 || C(c).ok<2) return 'w';
  if(twoHole(c).length) a.push('w2','w2','w2'); if(n>=15 && whole(c).length) a.push('b','b'); if(!a.length || n<20) a.push('w'); return pick(a); }
function makeSet(m){
  const open = openChars(), out=[], n=nLearned(), NQ = n>=20?7:5, rd=readable().length>=4;
  if(m==='r'){ const ws=shuffle(readable()).slice(0,NQ); while(ws.length<NQ) ws.push(pick(ws)); return ws.map(x=>({k:'r',c:[...x[0]][0],x})); }
  if(m!=='mix'){ let last=''; for(let i=0;i<NQ;i++){ const c = m==='t' ? ([...open].filter(x=>!C(x).t && !out.some(q=>q.c===x))[0] || weighted(open,last)) : weighted(open,last); out.push({k:m==='w'?wordKind(c):m,c}); last=c; } return out; }
  const fresh2 = [...open].filter(c=>!C(c).t).slice(0,2);
  for(const c of fresh2) out.push({k:'t',c},{k:'l',c});
  const known = [...open].filter(c=>C(c).t || fresh2.includes(c)); let last = out.at(-1)?.c || '';
  if(!fresh2.length){ const c=weighted(open,''); out.push({k:'t',c}); last=c; }
  const cyc = n>=10 && rd ? ['w','r','l','w','r','w'] : ['w','l']; let i=0; const used=new Set();
  while(out.length<NQ){ const k=cyc[i++%cyc.length], c=weighted(known,last);
    if(k==='r'){ const x=pick(readable().filter(y=>!used.has(y[0]))); used.add(x[0]); out.push({k,c:[...x[0]][0],x}); }
    else out.push({k:k==='w'?wordKind(c):k,c}); last=c; }
  return out;
}
const nOpt = c => { const n=nLearned(); return C(c).ok<2||n<10?3:n<25?4:6; };
function others(c,k,ban=[]){ const open=[...openChars()].filter(x=>x!==c&&!ban.includes(x)), near=shuffle(open.filter(x=>(LOOK[c]||'').includes(x)));
  const hard = C(c).ok>=2;                                       // 慣れてきたら 似た字を混ぜる
  return [...(hard?near:[]), ...shuffle(open.filter(x=>!near.includes(x))), ...(hard?[]:near)].slice(0,k); }
const options = (c, n) => shuffle([c, ...others(c, n-1)]);
function start(m){ mode=m; advance(); Q=makeSet(m); qi=0; gain=0; okN=0; secs=0; before=level(); alive=++started; tone([1],.01); show('play'); ask(); }
function ask(){ $('dots').innerHTML=Q.map((_,i)=>`<i class="${i<qi?'done':''}"></i>`).join(''); $('ppt').textContent='+'+gain; qStart=Date.now(); ({t:trace,l:listen,w:word,w2:word,b:word,r:read})[Q[qi].k](Q[qi].c, started); }
function done(miss, text){ const q=Q[qi], a=C(q.c), first=!miss, d=today();
  // 1回で正解=満額 / 2回目=3 / それ以上=1。満額タイムが終わったら 1問1ポイント
  const p = left() ? (first?PT[q.k]:miss===1?3:1) : 1; d.f=(d.f||0)+1; gain+=p; S.pt+=p; S.sp+=p;
  if(first){ okN++; a.m=Math.max(0,a.m-1); }
  if(q.k==='t') a.t++; else if(first) a.ok++; else { a.ng++; a.m+=2; }
  const s=Math.min(90,Math.round((Date.now()-qStart)/1000)); secs+=s;
  const g={w2:'w',b:'w'}[q.k]||q.k; d.n++; d[g]=(d[g]||0)+1; d.s+=s; if(first) d.ok++; save();
  good(); say(text); const me=alive; $('ppt').textContent='+'+gain; $('dots').children[qi].className='done';
  setTimeout(()=>{ if(me!==alive || !$('play').classList.contains('on')) return; qi++; qi<Q.length ? ask() : finish(); }, 2300); }
const SPK='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 22H20L34 10V50L20 38H8Z" fill="#fff"/><path d="M41 21Q48 30 41 39M48 14Q60 30 48 46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';

// まちがえたら 少し待ってから もう一度（当てずっぽうの連打をふせぐ）
function choices(ok, onNo, onYes){ let miss=0, wait=false, over=false; const box=document.querySelector('.opts'); box.querySelectorAll('button').forEach(b=>b.onclick=()=>{ if(over||wait||b.classList.contains('no')) return;
  if(b.dataset.c===ok){ over=true; b.classList.add('yes'); onYes(miss); } else { miss++; b.classList.add('no'); soft(); wait=true; box.classList.add('wait'); setTimeout(()=>{ wait=false; box.classList.remove('wait'); },1100); onNo(); } }); }
const optHtml = c => { const o=options(c,nOpt(c)); return `<div class="opts n${o.length}">${o.map(x=>`<button data-c="${x}">${glyph(x)}</button>`).join('')}</div>`; };
function listen(c){ const [w] = WORDS[c][0];
  $('stage').innerHTML=`<div class="msg">どの じ かな？</div><button class="spk" id="spk" aria-label="もういちど きく">${SPK}</button>${optHtml(c)}`;
  const s=()=>say(kata(c)); $('spk').onclick=s; s();
  choices(c, ()=>setTimeout(s,350), m=>done(m,`${kata(c)}。${w}の、${kata(c)}`)); }
function word(c){ const k=Q[qi].k, [w,e]=pick(k==='w2'?twoHole(c):k==='b'?whole(c):WORDS[c]), L=[...w];
  const at=L.indexOf(c), holes = k==='w'?[at]:k==='b'?L.map((_,i)=>i):[at,pick(canHide(w).filter(i=>i!==at))].sort((a,b)=>a-b);
  const need=holes.map(i=>L[i]), n=k==='w'?nOpt(c)-1:k==='w2'?3:nLearned()>=30?2:1, tiles=shuffle([...need, ...others(c,n,L)]);
  $('stage').innerHTML=`<div class="msg">${k==='w'?'':k==='w2'?'2つ いれてね':'じゅんばんに ならべてね'}</div><div class="pic">${e}</div><div class="word">${L.map((x,i)=>`<span class="${holes.includes(i)?'hole':''}">${holes.includes(i)?'':glyph(x)}</span>`).join('')}</div><button class="spk small" id="spk" aria-label="もういちど きく">${SPK}</button><div class="opts n${tiles.length}">${tiles.map(x=>`<button data-c="${x}">${glyph(x)}</button>`).join('')}</div>`;
  const s=()=>say(w); $('spk').onclick=s; s();
  const cells=document.querySelectorAll('.word span'), box=document.querySelector('.opts'); let h=0, miss=0, wait=false; cells[holes[0]].classList.add('cur');
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{ if(wait||h>=holes.length||b.classList.contains('used')) return; const cell=cells[holes[h]];
    if(b.dataset.c===need[h]){ b.classList.add('used'); cell.innerHTML=glyph(need[h]); cell.classList.remove('cur'); cell.classList.add('fill'); h++; if(h<holes.length){ cells[holes[h]].classList.add('cur'); stroke(); } else done(miss,w); }
    else { miss++; soft(); wait=true; b.classList.add('shake'); box.classList.add('wait'); setTimeout(()=>{ wait=false; b.classList.remove('shake'); box.classList.remove('wait'); },1100); setTimeout(s,350); } }); }
function read(){ const [w,e]=Q[qi].x, rest=shuffle(readable().filter(y=>y[0]!==w&&y[1]!==e)); // 同じ字で始まる ことばを 先に混ぜる
  const near=rest.filter(y=>y[0][0]===w[0]||y[0].at(-1)===w.at(-1)), o=shuffle([[w,e],...[...near.slice(0,2),...rest.filter(y=>!near.slice(0,2).includes(y))].slice(0,3)]);
  $('stage').innerHTML=`<div class="msg">よんで、えを えらんでね</div><div class="word">${[...w].map(x=>`<span class="tile">${glyph(x)}</span>`).join('')}</div><div class="opts pics n4">${o.map(y=>`<button data-c="${y[0]}" aria-label="え">${y[1]}</button>`).join('')}</div>`;
  say('よんでね'); choices(w, ()=>{}, m=>done(m,w)); }

/* ---------- なぞり ---------- */
function trace(c, id){ const [w,e]=WORDS[c][0], ds=KANA[c], NS='http://www.w3.org/2000/svg', lvl=C(c).t>=5?2:C(c).t>=2?1:0; // 0=手本と動く点 1=手本だけ 2=手本なし
  $('stage').innerHTML=`<div class="msg">${e} ${lvl===2?'おもいだして かいてね':'ゆびで なぞってね'}</div><div class="pad"><svg viewBox="0 0 109 109" id="tr" aria-label="${c}を なぞる"><path d="M54.5 4V105M4 54.5H105" stroke="#dccfae" stroke-width=".6" stroke-dasharray="3 3"/><g id="guide" style="${lvl===2?'visibility:hidden':''}">${ds.map(d=>`<path d="${d}" stroke="#e3d8bd" stroke-width="11"/>`).join('')}</g><g id="ink"></g><path id="arrow" fill="#e4511f"/><circle id="ghost" r="4" fill="#e4511f" opacity=".45"/><circle id="dot" r="6.5" fill="#e4511f" stroke="#fff" stroke-width="1.5"/><text id="num" text-anchor="middle" font-size="8" fill="#fff" stroke="none"></text></svg></div><div class="foot"><button class="spk small" id="spk" aria-label="もういちど きく">${SPK}</button>${lvl===2?'<button class="plain" id="hint">みほん</button>':''}</div>`;
  let helped=0, slips=0; const help=()=>{ if(lvl===2&&!helped){ helped=1; $('guide').style.visibility='visible'; $('hint')?.remove(); } }; if(lvl===2) $('hint').onclick=help;
  const svg=$('tr'), ink=$('ink'), dot=$('dot'), num=$('num'), ghost=$('ghost'), arrow=$('arrow');
  let si=-1, pts=[], pos=0, path, len, down=false, lastP=null, over=false, g0=performance.now();
  $('spk').onclick=()=>say(kata(c)); say(lvl===2?`${kata(c)}。を、かいてね`:`${kata(c)}。なぞってね`);
  const mark=()=>{ const p=pts[pos]; dot.setAttribute('cx',p.x); dot.setAttribute('cy',p.y); num.setAttribute('x',p.x); num.setAttribute('y',p.y+2.9); num.textContent=si+1;
    const q=pts[Math.min(pos+7,pts.length-1)], a=Math.atan2(q.y-p.y,q.x-p.x), P=(r,b)=>`${p.x+Math.cos(a+b)*r} ${p.y+Math.sin(a+b)*r}`; arrow.setAttribute('d',(lvl===0||helped)&&pos<pts.length-8?`M${P(14,0)}L${P(9.5,.5)}L${P(9.5,-.5)}Z`:''); };
  function next(){ si++; if(si>=ds.length){ over=true; [dot,num,ghost,arrow].forEach(x=>x.remove()); ink.querySelectorAll('path').forEach(p=>p.setAttribute('stroke','#2f6b2a')); done(helped,`${kata(c)}。${w}の、${kata(c)}`); return; }
    path=document.createElementNS(NS,'path'); path.setAttribute('d',ds[si]); path.setAttribute('stroke','#e4511f'); path.setAttribute('stroke-width','11'); ink.append(path); len=path.getTotalLength(); const n=Math.max(4,Math.round(len/2));
    pts=Array.from({length:n+1},(_,i)=>path.getPointAtLength(len*i/n)); pos=0; path.setAttribute('stroke-dasharray',`0 ${len+20}`); path.style.visibility='hidden'; g0=performance.now(); mark(); }
  const at=ev=>{ const r=svg.getBoundingClientRect(); return {x:(ev.clientX-r.left)/r.width*109,y:(ev.clientY-r.top)/r.height*109}; };
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function step(p){ // 少し先までしか進めない → とばし書き・逆走は進まない
    let best=pos, bd=14; for(let j=pos;j<=Math.min(pos+9,pts.length-1);j++){ const d=dist(p,pts[j]); if(d<=bd){ bd=d; best=j; } }
    if(best>pos){ pos=best; path.style.visibility='visible'; path.setAttribute('stroke-dasharray',`${len*pos/(pts.length-1)} ${len+20}`); mark(); }
    if(pos>=pts.length-1-(len<30?4:3)){ path.removeAttribute('stroke-dasharray'); down=false; stroke(); next(); } }
  svg.onpointerdown=ev=>{ if(over) return; ev.preventDefault(); const p=at(ev); if(dist(p,pts[pos])>20){ g0=performance.now(); if(++slips>=3) help(); return; } down=true; lastP=p; try{svg.setPointerCapture(ev.pointerId);}catch{} };
  svg.onpointermove=ev=>{ if(!down||over) return; for(const e2 of (ev.getCoalescedEvents?.().length?ev.getCoalescedEvents():[ev])){ const p=at(e2), n=Math.max(1,Math.ceil(dist(p,lastP)/2)), a=lastP; for(let i=1;i<=n&&down;i++) step({x:a.x+(p.x-a.x)*i/n,y:a.y+(p.y-a.y)*i/n}); lastP=p; } };
  svg.onpointerup=svg.onpointercancel=()=>{ if(down&&++slips>=3) help(); down=false; g0=performance.now(); };
  next();
  if(calm||lvl) ghost.remove(); else (function loop(t){ if(over||id!==started||!svg.isConnected) return; const k=((t-g0)/1400)%1.4; ghost.style.display=down||k>1||k<0?'none':''; const q=pts[Math.round(pos+(pts.length-1-pos)*Math.max(0,Math.min(1,k)))]; ghost.setAttribute('cx',q.x); ghost.setAttribute('cy',q.y); requestAnimationFrame(loop); })(performance.now());
}

/* ---------- おわり ---------- */
function finish(){
  const d0=today(); if(!d0.b){ d0.b=1; S.pt+=20; S.sp+=20; gain+=20; }
  let opened=''; while(S.rows<ROWS.length && [...ROWS[S.rows-1]].every(learned)){ S.rows++; opened=ROWS[S.rows-1][0]; }
  S.log.unshift({at:Date.now(),n:Q.length,ok:okN,s:secs,pt:gain,c:[...new Set(Q.map(q=>q.c))].join('')}); S.log.length=Math.min(S.log.length,60); save();
  const l=level(), up=l>before, img=$('endimg'); img.classList.remove('flash'); img.src=pic1(P(),l); if(up){ void img.offsetWidth; img.classList.add('flash'); }
  $('elv').textContent='レベル '+l; $('ept').textContent=S.sp+' ポイント';
  const full=up&&l>=10, nx=PLACES[S.st+1]; const news=P().ani.filter(a=>a[2]>before&&a[2]<=l);
  $('endtitle').innerHTML = full?`${P().n} かんせい！${nx?`<br>つぎは ${nx.n}だよ`:''}`:up&&!news.length?'もっと にぎやかに なったよ！':up?'あたらしい なかまが きたよ！':`よく がんばったね！ +${gain}`;
  if(opened) $('endtitle').innerHTML+=`<br><span style="font-size:22px">「${opened}」の ぎょうが できるように なったよ</span>`;
  $('newani').innerHTML=news.map(a=>`<figure>${card(a)}${a[1]}</figure>`).join('');
  nextInfo('endnext','endbar'); show('end'); fan();
  setTimeout(()=>say(up&&!news.length?'もっと、にぎやかに、なったよ':up?`やったあ。${news.map(a=>a[1]).join('、')}が、きたよ${full?`。${P().n}、かんせい`:''}`:'よく、がんばったね'),700);
}

/* ---------- ずかん ---------- */
function zukan(){ let have=0, all=0; const l=level();
  $('zk').innerHTML=PLACES.slice(0,S.st+1).map((pl,k)=>{ const now=k<S.st?10:l; all+=pl.ani.length; have+=pl.ani.filter(a=>a[2]<=now).length;
    return `<h2>${pl.n}${now>=10?' かんせい！':''}</h2><img class="scene" src="${pic1(pl,now)}" alt="${pl.n}"><div class="zk">`+pl.ani.map(a=>a[2]<=now?`<button data-n="${a[1]}">${card(a)}${a[1]}</button>`:`<button class="q" disabled>${card(a)}？</button>`).join('')+'</div>'; }).reverse().join('');
  $('zc').textContent=`${have} / ${all}`; $('zk').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>say(b.dataset.n)); show('zukan'); }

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
  $('previews').innerHTML=PLACES.map((pl,k)=>`<div class="previews"><span style="width:100%">${pl.n}</span>${pl.lv.map((_,i)=>`<button data-k="${k}" data-l="${i+1}">${i+1}</button>`).join('')}</div>`).join(''); $('previews').querySelectorAll('button').forEach(b=>b.onclick=()=>{ $('pvbox').style.display=''; $('pv').src=pic1(PLACES[b.dataset.k],b.dataset.l); $('pvl').textContent='レベル '+b.dataset.l; });
  $('bkmsg').textContent=''; show('parent'); }
$('unlock').onclick=()=>{ S.rows=Math.min(ROWS.length,S.rows+1); save(); const y=scrollY; parent(); scrollTo(0,y); };
$('mk').onclick=async()=>{ $('bk').value='HZ1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try{ await navigator.clipboard.writeText($('bk').value); $('bkmsg').textContent='控えをコピーしました。メモアプリなどに貼り付けて保存してください。'; }catch{ $('bk').focus(); $('bk').select(); $('bkmsg').textContent='上の文字をすべて選んでコピーしてください。'; } };
let armed='';
$('rs').onclick=()=>{ const t=$('bk').value.trim(); let j; try{ if(!t.startsWith('HZ1:')) throw 0; j=JSON.parse(decodeURIComponent(escape(atob(t.slice(4))))); if(j.v!==1||!(j.pt>=0)||!(j.rows>=1&&j.rows<=10)||typeof j.ch!=='object'||typeof j.days!=='object'||!Array.isArray(j.log)) throw 0; }catch{ $('bkmsg').textContent='控えとして読めませんでした。「HZ1:」から始まる文字をすべて貼り付けてください。'; return; }
  if(armed!==t){ armed=t; $('bkmsg').textContent=`${j.pt}ポイントの控えです。今の記録（${S.pt}ポイント）は置きかわります。よければ、もう一度「控えから戻す」を押してください。`; return; }
  const num=(o,k)=>Object.fromEntries(k.map(x=>[x,+o?.[x]||0])); armed='';
  S={...fresh(),pt:+j.pt,...(PLACES[j.st]?{st:+j.st,sp:Math.max(0,+j.sp||0)}:{}),rows:+j.rows,snd:!!j.snd,ch:Object.fromEntries(Object.entries(j.ch).filter(([c])=>ALL.includes(c)).map(([c,a])=>[c,num(a,['t','ok','ng','m'])])),days:Object.fromEntries(Object.entries(j.days).filter(([d])=>/^\d{4}-\d\d-\d\d$/.test(d)).map(([d,a])=>[d,num(a,['n','ok','t','l','w','r','s','b','f'])])),log:j.log.slice(0,60).map(g=>({...num(g,['at','n','ok','s','pt']),c:String(g.c||'')}))}; upgrade(S,j);
  save(); parent(); $('bkmsg').textContent='記録を戻しました。'; };

/* ---------- ボタン ---------- */
$('go').onclick=()=>start('mix'); $('again').onclick=()=>start(mode||'mix'); $('toHome').onclick=home; $('zukanBtn').onclick=zukan;
$('quit').onclick=()=>{ alive=++started; home(); };
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>start(b.dataset.mode)); document.querySelectorAll('[data-home]').forEach(b=>b.onclick=home);
$('sndBtn').onclick=()=>{ S.snd=!S.snd; save(); home(); };
let ht; const pb=$('parentBtn'), off=()=>{ clearTimeout(ht); ht=0; }, on=()=>{ off(); $('hold').textContent='そのまま 長押し…'; ht=setTimeout(()=>{ $('hold').textContent=''; parent(); },1500); };
pb.onpointerdown=on; pb.onpointerup=pb.onpointerleave=pb.onpointercancel=()=>{ off(); $('hold').textContent='「おうちのひと」は 1.5秒 長押しで開きます'; }; pb.oncontextmenu=e=>e.preventDefault();
pb.onkeydown=e=>{ if((e.key==='Enter'||e.key===' ')&&!e.repeat) on(); }; pb.onkeyup=off;
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{ $('fullimg').src=b.parentElement.querySelector('img').src; $('full').showModal(); }); $('full').onclick=()=>$('full').close();
home();
}
