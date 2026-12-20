let curAct='vitc';
const CATS=['medicines','vitamins','skin','hair','baby','medical','oral','personal'];
const CAT_IMAGES={medicines:'medicines',vitamins:'vitamins',skin:'skin',hair:'hair',baby:'baby',medical:'medical',oral:'oral',personal:'personal'};
function renderHome(){
 $('#catGrid').innerHTML=CATS.map(c=>{const l=PRODUCTS.filter(p=>p.category===c);if(!l.length)return'';return `<a class="catCard" href="products.html?cat=${c}"><img loading="lazy" src="assets/categories/${CAT_IMAGES[c]}.jpg" alt="${esc(catName(l[0]))}"><div><b>${esc(catName(l[0]))}</b><small>${num(l.length)} ${t('prod')}</small></div></a>`}).join('');
 const tab=a=>{const n=byActive(a.k).length;return n?`<button class="tabBtn ${a.k===curAct?'on':''}" data-act="${a.k}"><bdi>${t('ing')[a.k]}</bdi><small>${num(n)}</small></button>`:''};
 $('#tabs1').innerHTML=ACTIVES.filter(a=>a.g===1).map(tab).join('');$('#tabs2').innerHTML=ACTIVES.filter(a=>a.g===2).map(tab).join('');
 const l=byActive(curAct);
 $('#tabTitle').textContent=t('ing')[curAct];$('#tabAll').textContent=`${t('view_all')} (${num(l.length)})`;$('#tabAll').href='products.html?active='+curAct;
 $('#actGrid').innerHTML=l.slice(0,8).map(card).join('');
 $('#newGrid').innerHTML=PRODUCTS.filter(p=>p.new).slice(0,8).map(card).join('');
 const skin=PRODUCTS.filter(p=>p.category==='skin'&&p.image.startsWith('assets/products'));
 $('#skinGrid').innerHTML=skin.filter((_,i)=>i%5===0).slice(0,8).map(card).join('');
 $('#collage').innerHTML=skin.filter((_,i)=>i%11===3).slice(0,3).map(p=>`<div><img src="${p.image}" alt=""></div>`).join('');
 setupReveal();
}
function setupReveal(){
 const items=document.querySelectorAll('.catCard,.pCard,.stat,.allBand,.skinBand,.sh');
 if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('is-visible'));return;}
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}}),{threshold:.12});
 items.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',`${(i%4)*75}ms`);io.observe(el)});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b){curAct=b.dataset.act;renderHome()}});
FP.onLang=renderHome;
FP.init('home');
