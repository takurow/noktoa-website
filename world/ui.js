// 動きのある画面と動きなしの画面で共通の部品
(()=>{const AB=new URL('a/',document.currentScript.src).href,$=s=>document.querySelector(s),doc=document.documentElement,mn=$('#mn'),hd=$('header'),NKT=window.NKT={go:null};
NKT.shut=()=>{hd.classList.remove('open');mn.setAttribute('aria-expanded','false');mn.textContent='メニュー'};
mn.onclick=()=>{const o=hd.classList.toggle('open');mn.setAttribute('aria-expanded',o);mn.textContent=o?'閉じる':'メニュー'};
addEventListener('keydown',e=>{if(e.key==='Escape'&&hd.classList.contains('open')){NKT.shut();mn.focus()}});
const AT={top:'#t1',vision:'#v1',story:'#q1',services:'#s1',works:'#w1',numbers:'#n0',process:'#p1',members:'#m1',end:'#t2',contact:'#contact'};
// 前のトップの行き先(ほかのページからのリンク)を今の場所へ
const OLD={'service-index':'services',service:'services',home:'top',flow:'process',company:'contact',feature:'works',fx:'story'},od=location.hash.slice(1);if(od in OLD)history.replaceState(null,'','#'+OLD[od]);
if((OLD[od]||od)in AT&&(OLD[od]||od)!=='top')doc.classList.add('dl');
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if(!(id in AT))return;e.preventDefault();history.replaceState(null,'','#'+id);if(gate()){enter(id==='top'?'':id);if(id==='top')return}if(!doc.classList.contains('plain')){NKT.go?NKT.go(id):NKT.shut()}else{NKT.shut();const t=$(AT[id]);scrollTo(0,id==='top'?0:t.getBoundingClientRect().top+scrollY-(id==='contact'?0:20))}});
const th=$('#th'),b=th.firstElementChild,cls=()=>{b.innerHTML='';th.close()};
$('#film').onclick=()=>{b.innerHTML='<iframe title="NOKTOA ブランドムービー" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen src="https://www.youtube-nocookie.com/embed/-uuhnRqTqQA?autoplay=1&rel=0&playsinline=1&hl=ja"></iframe>';th.showModal();th.lastElementChild.focus()};
th.lastElementChild.onclick=cls;th.oncancel=()=>{b.innerHTML=''};th.onclick=e=>{if(e.target===th)cls()};
const tm=$('#tm'),f=()=>{tm.textContent=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit'}).format(new Date())};f();setInterval(f,20000);
// 動きなし 世界を描かず 同じ文章を上から順に読む
NKT.plain=()=>{doc.classList.remove('gl-on','gate','fin','dive');doc.classList.add('plain');const im={w1:[['k1'],'KILL’EM ALLのミュージックビデオ'],w2:[['n1','n2','n3','n4','n5'],'ニートlegendの動画'],w3:[['b1','b2','b3'],'ボートとマリーナの映像'],w4:[['w2'],'NOKTOA Sessionsの映像']};for(const k in im){const s=$('#'+k);if(s.querySelector('.pm'))continue;const d=document.createElement('div');d.className='pm n'+im[k][0].length;im[k][0].forEach((n,q)=>{const i=new Image;i.loading='lazy';i.src=AB+n+'.jpg';i.alt=q?'':im[k][1];d.append(i)});s.prepend(d)}document.querySelectorAll('.st').forEach(e=>e.removeAttribute('style'));const p=$('#pln');p.textContent='動きのある画面で見る';p.href='?motion';const h=location.hash.slice(1);if(h in AT&&h!=='top')requestAnimationFrame(()=>$(AT[h]).scrollIntoView())};
// 最初の画面はボタン1つ 「入る」を押したら 端末の設定に関係なく必ず動き出す(押すこと=動きを見る意思)。同じ訪問の中では2度は出さない
const run=()=>import(doc.dataset.w).catch(()=>NKT.plain()),gate=()=>doc.classList.contains('gate');let ps;NKT.press=new Promise(r=>{ps=r});if(!gate())ps(null);
const enter=id=>{try{sessionStorage.nkIn='1'}catch(e){}doc.classList.remove('gate');if(!id&&!doc.classList.contains('dl'))doc.classList.add('dive');ps(id)};
$('#ent').onclick=()=>enter('');
// 押す前にスクロールしようとしたら ボタンを軽く弾ませて知らせる
const nud=e=>{if(!gate())return;if(e.cancelable)e.preventDefault();const b=$('#ent');if(!b.classList.contains('nd')){b.classList.add('nd');setTimeout(()=>b.classList.remove('nd'),700)}};addEventListener('wheel',nud,{passive:false});addEventListener('touchmove',nud,{passive:false});
if(/[?&]debug/.test(location.search))history.replaceState(null,'',location.pathname+location.hash);
if(doc.classList.contains('plain'))NKT.plain();else run()})();
