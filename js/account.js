let mode='login',tab=location.hash==='#orders'?'orders':'profile';
const nextUrl=()=>new URLSearchParams(location.search).get('next')==='cart'?'products.html?cart=1':'index.html';
const okPhone=v=>/^01[0125]\d{8}$/.test(v.replace(/\s/g,''));
const fld=(id,label,type='text',extra='')=>`<label class="fld"><span>${label}</span><input id="${id}" type="${type}" ${extra}></label>`;
function authView(){
 return `<div class="authGrid"><div class="authSide"><img src="assets/logo-icon.svg" alt=""><h2>${t('acc_side_t')}</h2><p>${t('acc_side_p')}</p></div>
 <div class="authBox"><div class="seg"><button class="${mode==='login'?'on':''}" data-mode="login">${t('acc_login')}</button><button class="${mode==='reg'?'on':''}" data-mode="reg">${t('acc_reg')}</button></div>
 <form id="authForm" novalidate>${mode==='reg'?fld('fName',t('name'),'text','autocomplete="name"'):''}${fld('fPhone',t('phone'),'tel','inputmode="numeric" dir="ltr" placeholder="01xxxxxxxxx" autocomplete="tel"')}${fld('fPass',t('pass'),'password','autocomplete="'+(mode==='reg'?'new':'current')+'-password"')}
 ${mode==='reg'?`<label class="fld"><span>${t('addr')}</span><textarea id="fAddr" rows="2" placeholder="${t('addr_ph')}"></textarea></label>`:''}
 <p class="err" id="err"></p><button class="btn primary" style="width:100%" type="submit">${mode==='reg'?t('do_reg'):t('do_login')}</button></form><p class="demoNote">${t('demo')}</p></div></div>`;
}
function profileView(u){
 const my=orders().filter(o=>o.phone===u.phone);
 const side=`<aside class="side"><div class="avatar">${esc(u.name.trim().charAt(0).toUpperCase())}</div><h3>${esc(u.name)}</h3><p class="muted">${esc(u.phone)}</p>
  <button class="sideBtn ${tab==='profile'?'on':''}" data-tab="profile">${t('prof')}</button><button class="sideBtn ${tab==='orders'?'on':''}" data-tab="orders">${t('orders')} (${num(my.length)})</button><button class="sideBtn" id="outBtn">${t('logout')}</button></aside>`;
 let panel;
 if(tab==='profile') panel=`<div class="panel"><h2>${t('prof')}</h2><form id="profForm" novalidate><div class="two">${fld('pName',t('name'),'text','value="'+esc(u.name)+'"')}${fld('pPhone',t('phone'),'tel','value="'+esc(u.phone)+'" readonly dir="ltr"')}</div><label class="fld"><span>${t('addr')}</span><textarea id="pAddr" rows="3">${esc(u.address)}</textarea></label><p class="err" id="err"></p><button class="btn primary" type="submit">${t('save')}</button></form></div>`;
 else panel=`<div class="panel"><h2>${t('orders')}</h2>${my.map(o=>`<div class="order"><div class="oHead"><b>${t('order')}${num(o.id)}</b><span class="muted">${new Date(o.date).toLocaleDateString(lang==='ar'?'ar-EG':'en-GB')}</span><span class="st">${t('status')}</span></div>${o.items.map(i=>`<div class="oLine"><span>${esc(lang==='ar'?i.name_ar:i.name_en)} × ${num(i.qty)}</span><span>${money(i.price*i.qty)}</span></div>`).join('')}<div class="oTot"><span>${t('total')}</span><span>${money(o.total)}</span></div><p class="muted" style="margin:8px 0 0">${esc(o.address)}</p></div>`).join('')||`<p class="none">${t('no_orders')}</p>`}</div>`;
 return `<div class="profGrid">${side}${panel}</div>`;
}
function render(){const u=session();$('#accMain').innerHTML=u?profileView(u):authView();document.title=t('acc_t')+' | Farida Farmacy'}
document.addEventListener('click',e=>{
 const m=e.target.closest('[data-mode]');if(m){mode=m.dataset.mode;render();return}
 const tb=e.target.closest('[data-tab]');if(tb){tab=tb.dataset.tab;render();return}
 if(e.target.closest('#outBtn'))logout();
});
document.addEventListener('submit',async e=>{
 e.preventDefault();const err=m=>{$('#err').textContent=m};
 if(e.target.id==='authForm'){
  const phone=$('#fPhone').value.replace(/\s/g,''),pass=$('#fPass').value;
  if(!okPhone(phone))return err(t('e_phone'));if(pass.length<6)return err(t('e_pass'));
  const us=users();
  if(mode==='reg'){const nm=$('#fName').value.trim(),ad=$('#fAddr').value.trim();
   if(!nm)return err(t('e_name'));if(!ad)return err(t('e_addr'));if(us[phone])return err(t('e_exist'));
   us[phone]={name:nm,phone,address:ad,pass:await hashPw(pass)};LS.set('fp-users',us);
  }else{const u=us[phone];if(!u||u.pass!==await hashPw(pass))return err(t('e_bad'))}
  LS.set('fp-session',phone);location.href=nextUrl();
 }
 if(e.target.id==='profForm'){const us=users(),u=session(),nm=$('#pName').value.trim(),ad=$('#pAddr').value.trim();
  if(!nm)return err(t('e_name'));if(!ad)return err(t('e_addr'));
  us[u.phone]={...u,name:nm,address:ad};LS.set('fp-users',us);toast(t('saved'));render();layoutHTML();applyI18n();renderCart();
 }
});
FP.onLang=render;
FP.init('account');
