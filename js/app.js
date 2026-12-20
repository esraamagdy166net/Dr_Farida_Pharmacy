const qs=new URLSearchParams(location.search);
let visible=24,state={cat:qs.get('cat')||'',act:qs.get('active')||'',sort:'featured',q:qs.get('q')||'',onlyNew:qs.get('new')==='1'};
const CATS=[...new Set(PRODUCTS.map(p=>p.category))];
function fillFilters(){
 $('#categoryFilter').innerHTML=`<option value="">${t('all_cat')}</option>`+CATS.map(c=>`<option value="${c}">${esc(catName(PRODUCTS.find(p=>p.category===c)))}</option>`).join('');
 $('#activeFilter').innerHTML=`<option value="">${t('all_act')}</option>`+ACTIVES.map(a=>`<option value="${a.k}">${t('ing')[a.k]}</option>`).join('');
 $('#sort').innerHTML=[['featured','s_feat'],['low','s_low'],['high','s_high'],['az','s_az']].map(([v,k])=>`<option value="${v}">${t(k)}</option>`).join('');
 $('#categoryFilter').value=state.cat;$('#activeFilter').value=state.act;$('#sort').value=state.sort;$('#search').value=state.q;
}
function render(){
 const q=state.q.trim().toLowerCase(),a=activeOf(state.act);
 let list=PRODUCTS.filter(p=>(!state.cat||p.category===state.cat)&&(!state.onlyNew||p.new)&&(!a||((!a.cat||p.category===a.cat)&&a.re.test(p.active||'')))&&(!q||(p.name_en+' '+p.name_ar+' '+p.brand+' '+p.active).toLowerCase().includes(q)));
 if(state.sort==='low')list.sort((x,y)=>x.price_egp-y.price_egp);if(state.sort==='high')list.sort((x,y)=>y.price_egp-x.price_egp);
 if(state.sort==='az')list.sort((x,y)=>name(x).localeCompare(name(y),lang));
 $('#pgTitle').textContent=state.onlyNew?t('new_t'):t('pg_t');
 $('#resultCount').textContent=`${num(list.length)} ${t('res')}`;
 $('#productGrid').innerHTML=list.slice(0,visible).map(card).join('')||`<p class="none" style="grid-column:1/-1">${t('none')}</p>`;
 $('#loadMore').textContent=t('load_more');$('#loadMore').parentElement.style.display=list.length>visible?'block':'none';
}
$('#search').addEventListener('input',e=>{state.q=e.target.value;visible=24;render()});
$('#categoryFilter').addEventListener('change',e=>{state.cat=e.target.value;state.onlyNew=false;visible=24;render()});
$('#activeFilter').addEventListener('change',e=>{state.act=e.target.value;state.onlyNew=false;visible=24;render()});
$('#sort').addEventListener('change',e=>{state.sort=e.target.value;render()});
$('#loadMore').addEventListener('click',()=>{visible+=24;render()});
FP.onLang=()=>{fillFilters();render()};
FP.init('products');
