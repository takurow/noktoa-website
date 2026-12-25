// 動きのある画面と動きなしの画面で共通の部品
(()=>{const AB=new URL('a/',document.currentScript.src).href,$=s=>document.querySelector(s),doc=document.documentElement,mn=$('#mn'),hd=$('header'),NKT=window.NKT={go:null};
NKT.shut=()=>{hd.classList.remove('open');mn.setAttribute('aria-expanded','false');mn.textContent='メニュー'};
mn.onclick=()=>{const o=hd.classList.toggle('open');mn.setAttribute('aria-expanded',o);mn.textContent=o?'閉じる':'メニュー'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){NKT.shut();mn.focus()}});
const AT={top:'#t1',vision:'#v1',story:'#q1',services:'#s1',works:'#w1',numbers:'#n0',process:'#p1',members:'#m1',end:'#t2',contact:'#contact'};
// 前のトップの行き先(ほかのページからのリンク)を今の場所へ
const OLD={'service-index':'services',service:'services',home:'top',flow:'process',company:'contact',feature:'works',fx:'story'},od=location.hash.slice(1);if(od in OLD)history.replaceState(null,'','#'+OLD[od]);
if((OLD[od]||od)in AT&&(OLD[od]||od)!=='top')doc.classList.add('dl');
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if(!(id in AT))return;e.preventDefault();if(doc.classList.contains('gate'))NKT.quiet();history.replaceState(null,'','#'+id);if(!doc.classList.contains('plain')){NKT.go?NKT.go(id):NKT.shut()}else{NKT.shut();const t=$(AT[id]);scrollTo(0,id==='top'?0:t.getBoundingClientRect().top+scrollY-(id==='contact'?0:20))}});
const th=$('#th'),b=th.firstElementChild,cls=()=>{b.innerHTML='';th.close()};
$('#film').onclick=()=>{b.innerHTML='<iframe title="NOKTOA ブランドムービー" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen src="https://www.youtube-nocookie.com/embed/-uuhnRqTqQA?autoplay=1&rel=0&playsinline=1&hl=ja"></iframe>';th.showModal();th.lastElementChild.focus()};
th.lastElementChild.onclick=cls;th.oncancel=()=>{b.innerHTML=''};th.onclick=e=>{if(e.target===th)cls()};
const tm=$('#tm'),f=()=>{tm.textContent=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit'}).format(new Date())};f();setInterval(f,20000);
// 動きなし 世界を描かず 同じ文章を上から順に読む
NKT.plain=()=>{doc.classList.remove('gl-on','gate');doc.classList.add('plain');const im={w1:[['k1'],'KILL’EM ALLのミュージックビデオ'],w2:[['n1','n2','n3','n4','n5'],'ニートlegendの動画'],w3:[['b1','b2','b3'],'ボートとマリーナの映像'],w4:[['w2'],'NOKTOA Sessionsの映像']};for(const k in im){const s=$('#'+k);if(s.querySelector('.pm'))continue;const d=document.createElement('div');d.className='pm n'+im[k][0].length;im[k][0].forEach((n,q)=>{const i=new Image;i.loading='lazy';i.src=AB+n+'.jpg';i.alt=q?'':im[k][1];d.append(i)});s.prepend(d)}document.querySelectorAll('.st').forEach(e=>e.removeAttribute('style'));const p=$('#pln');p.textContent='動きのある画面で見る';p.href='?motion';const h=location.hash.slice(1);if(h in AT&&h!=='top')requestAnimationFrame(()=>$(AT[h]).scrollIntoView())};
// 端末の「視差効果を減らす」がオンの人には 最初に入口を出す 「入る」を押したら動きを見る意思とみなして必ず再生し 次からは覚えておく
const keep=v=>{try{localStorage.fxMotion=v}catch(e){}},run=()=>import(doc.dataset.w).catch(()=>NKT.plain());
$('#ent').onclick=()=>{keep('1');doc.classList.remove('gate','plain');run()};
NKT.quiet=()=>{keep('0');doc.classList.remove('gate');NKT.plain()};$('#qt').onclick=NKT.quiet;
$('#pln').addEventListener('click',()=>keep(doc.classList.contains('plain')?'1':'0'));
if(/[?&]debug/.test(location.search)){const x=document.createElement('pre'),er=[];x.style.cssText='position:fixed;left:6px;right:6px;bottom:6px;z-index:99;margin:0;padding:8px 10px;background:rgba(0,0,0,.85);color:#8f8;font:11px/1.5 monospace;white-space:pre-wrap;word-break:break-all;pointer-events:none';document.body.append(x);addEventListener('error',e=>er.push(e.message));addEventListener('unhandledrejection',e=>er.push(String(e.reason)));let n=0;(function f(){n++;requestAnimationFrame(f)})();setInterval(()=>{x.textContent=[doc.className+' / '+doc.dataset.why,innerWidth+'x'+innerHeight+' dpr'+devicePixelRatio+' 毎秒'+n+' scroll'+Math.round(scrollY),'ready '+(window.__ready||0)+' full '+(window.__full||0)+' '+($('#ld')?.textContent||''),navigator.userAgent.slice(0,120),...er].join('\n');n=0},1000)}
if(doc.classList.contains('gate')){}else if(doc.classList.contains('plain'))NKT.plain();else run()})();
