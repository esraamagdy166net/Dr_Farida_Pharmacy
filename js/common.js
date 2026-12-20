/* Dr/Farida Pharmacy — shared: language, header/footer, cart, auth, product cards */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CFG=window.FPCFG,PRODUCTS=window.PRODUCTS||[];
let lang=LS.get('fp-lang','ar');

const T={ar:{
 nav_home:'الرئيسية',nav_products:'المنتجات',nav_new:'وصل حديثاً',login:'تسجيل الدخول',cart:'السلة',your_cart:'سلة مشترياتك',cart_empty:'السلة فاضية',total:'الإجمالي',checkout:'إتمام الطلب',
 langbtn:'English',add:'أضف',new:'جديد',details:'التفاصيل',added:'اتضاف للسلة',login_first:'سجّلي دخولك الأول لإتمام الطلب',
 ticker:h=>`📞 الخط الساخن لهيئة الدواء المصرية ${h} — للاستفسارات الدوائية والشكاوى   •   📍 العنوان: ${CFG.ADDRESS_AR}`,
 f_about:'صيدلية Farida Farmacy — نخدمك على مدار 24 ساعة بأدوية ومنتجات عناية بجودة تثق فيها.',f_links:'روابط سريعة',f_contact:'الخط الساخن لهيئة الدواء المصرية',f_hours:'مواعيد العمل',hours_val:'مفتوح 24 ساعة، 7 أيام في الأسبوع',
 f_note:'المعلومات الموجودة بالموقع لا تغني عن استشارة الصيدلي أو الطبيب. الأسعار استرشادية.',f_data:'مصدر بيانات الأدوية: قاعدة الأدوية المصرية (CC0)',
 mfr:'الشركة المصنعة',route:'طريقة الاستخدام',active:'المادة الفعالة',price_ref:'سعر استرشادي',egp:'ج.م',
 qty:'الكمية',close:'إغلاق',lang_dir:'rtl',
 h_pill:'Farida Farmacy — دمياط الجديدة',h_title:'صحتك أمانة.. ونحن في خدمتك على مدار الساعة',
 h_text:'فريق الصيادلة عندنا بجانبك في أي وقت، ليلاً أو نهاراً. دواؤك واستشارتك وعنايتك اليومية في مكان واحد، وبكل اهتمام.',
 h_cta1:'تصفّح المنتجات',h_cta2:'خط هيئة الدواء 15301',s1a:'24 ساعة',s1b:'نخدمك طوال اليوم',s2a:'تنوع يناسبك',s2b:'من منتجات الصحة والعناية',s3a:'دمياط الجديدة',s3b:'الحي الخامس',
 all_eb:'كل ما تحتاجه',all_t:'تصفّح جميع المنتجات',all_p:'أدوية، فيتامينات، عناية بالبشرة والشعر، منتجات الأطفال والمزيد — كلها في مكان واحد.',all_btn:'شاهد كل المنتجات',by_cat:'تسوّق حسب القسم',prod:'منتج',
 act_eb:'اختيار أسهل',act_t:'تسوّق حسب المادة الفعالة',act_p:'اختاري المادة الفعالة اللي محتاجاها، خصوصاً الفيتامينات والمعادن.',act_g1:'الفيتامينات والمعادن',act_g2:'مواد فعالة أخرى',view_all:'عرض الكل',
 new_eb:'جديدنا',new_t:'وصل حديثاً',new_p:'أحدث المنتجات اللي وصلت الصيدلية.',
 skin_eb:'بشرتك تستاهل',skin_t:'العناية بالبشرة',skin_p:'مرطبات وواقي شمس وسيرومات وعلاجات للبشرة، لروتين يومي بسيط ونتيجة تبان.',skin_btn:'كل منتجات البشرة',
 pg_t:'كل المنتجات',search:'ابحثي عن منتج أو مادة فعالة...',all_cat:'كل التصنيفات',all_act:'كل المواد الفعالة',s_feat:'الأحدث',s_low:'السعر: الأقل أولاً',s_high:'السعر: الأعلى أولاً',s_az:'الاسم (أ-ي)',res:'منتج',load_more:'عرض المزيد',none:'مفيش نتائج مطابقة',
 hi:'أهلاً',acc_t:'حسابي',acc_login:'دخول',acc_reg:'حساب جديد',phone:'رقم الموبايل',pass:'كلمة المرور',name:'الاسم بالكامل',addr:'العنوان',addr_ph:'المحافظة – المدينة – الشارع – رقم العمارة',
 do_login:'دخول',do_reg:'إنشاء الحساب',prof:'بياناتي',orders:'طلباتي',logout:'تسجيل الخروج',save:'حفظ التعديلات',saved:'تم حفظ بياناتك',
 e_phone:'اكتبي رقم موبايل مصري صحيح (01xxxxxxxxx)',e_pass:'كلمة المرور 6 أحرف على الأقل',e_name:'اكتبي الاسم',e_addr:'اكتبي العنوان',e_bad:'الرقم أو كلمة المرور غير صحيحة',e_exist:'الرقم ده مسجّل قبل كده، جرّبي تسجّلي دخول',
 no_orders:'لسه معندكيش طلبات',order:'طلب رقم',status:'قيد المراجعة',items:'منتجات',order_ok:'تم تسجيل طلبك بنجاح',
 acc_side_t:'أهلاً بيكي في عالمك الصحي',acc_side_p:'سجّلي دخولك لمتابعة طلباتك وحفظ بياناتك وعنوانك.',demo:'ملحوظة: الحساب والطلبات محفوظين على متصفحك فقط (نسخة تجريبية).',
 ing:{vitc:'فيتامين سي',vitd:'فيتامين د',vitb:'فيتامين ب',iron:'الحديد',calcium:'الكالسيوم',zinc:'الزنك',magnesium:'المغنيسيوم',omega:'أوميجا 3',multi:'فيتامينات متعددة',para:'باراسيتامول',cet:'مضادات الحساسية',panth:'بانثينول',hyal:'هيالورونيك أسيد',sun:'فلاتر الشمس'}
},en:{
 nav_home:'Home',nav_products:'Products',nav_new:'New arrivals',login:'Sign in',cart:'Cart',your_cart:'Your cart',cart_empty:'Your cart is empty',total:'Total',checkout:'Place order',
 langbtn:'العربية',add:'Add',new:'New',details:'Details',added:'Added to cart',login_first:'Please sign in first to place your order',
 ticker:h=>`📞 Egyptian Drug Authority hotline ${h} — for medicine inquiries and complaints   •   📍 Address: ${CFG.ADDRESS_EN}`,
 f_about:'Farida Farmacy — serving you 24 hours a day with trusted medicines and care products.',f_links:'Quick links',f_contact:'Egyptian Drug Authority hotline',f_hours:'Opening hours',hours_val:'Open 24 hours, 7 days a week',
 f_note:'Website information does not replace advice from your pharmacist or doctor. Prices are for reference.',f_data:'Drug data: Egyptian Drug Database (CC0)',
 mfr:'Manufacturer',route:'Route',active:'Active ingredient',price_ref:'Reference price',egp:'EGP',
 qty:'Qty',close:'Close',lang_dir:'ltr',
 h_pill:'Farida Farmacy — New Damietta',h_title:'Your health matters — and we are here for you, around the clock',
 h_text:'Our pharmacists are beside you any time, day or night. Your medicine, advice and daily care in one place, with real attention.',
 h_cta1:'Browse products',h_cta2:'EDA hotline 15301',s1a:'24 hours',s1b:'Serving you all day',s2a:'Care for every need',s2b:'Health & personal care',s3a:'New Damietta',s3b:'5th District',
 all_eb:'Everything you need',all_t:'Browse all products',all_p:'Medicines, vitamins, skin and hair care, baby products and more — all in one place.',all_btn:'View all products',by_cat:'Shop by category',prod:'products',
 act_eb:'Easier choosing',act_t:'Shop by active ingredient',act_p:'Pick the active ingredient you need — especially vitamins and minerals.',act_g1:'Vitamins & minerals',act_g2:'Other active ingredients',view_all:'View all',
 new_eb:'What’s new',new_t:'New arrivals',new_p:'The latest products to reach our shelves.',
 skin_eb:'Your skin deserves it',skin_t:'Skin care',skin_p:'Moisturizers, sunscreen, serums and treatments for a simple daily routine that shows.',skin_btn:'All skin care',
 pg_t:'All products',search:'Search a product or active ingredient...',all_cat:'All categories',all_act:'All active ingredients',s_feat:'Newest',s_low:'Price: low to high',s_high:'Price: high to low',s_az:'Name (A-Z)',res:'products',load_more:'Load more',none:'No matching results',
 hi:'Hello',acc_t:'My account',acc_login:'Sign in',acc_reg:'Create account',phone:'Mobile number',pass:'Password',name:'Full name',addr:'Address',addr_ph:'Governorate – City – Street – Building',
 do_login:'Sign in',do_reg:'Create account',prof:'My profile',orders:'My orders',logout:'Sign out',save:'Save changes',saved:'Your details were saved',
 e_phone:'Enter a valid Egyptian mobile number (01xxxxxxxxx)',e_pass:'Password must be at least 6 characters',e_name:'Enter your name',e_addr:'Enter your address',e_bad:'Wrong number or password',e_exist:'This number is already registered — try signing in',
 no_orders:'You have no orders yet',order:'Order #',status:'Under review',items:'items',order_ok:'Your order was placed',
 acc_side_t:'Welcome to your health space',acc_side_p:'Sign in to track your orders and save your details and address.',demo:'Note: account and orders are saved in this browser only (demo version).',
 ing:{vitc:'Vitamin C',vitd:'Vitamin D',vitb:'Vitamin B',iron:'Iron',calcium:'Calcium',zinc:'Zinc',magnesium:'Magnesium',omega:'Omega-3',multi:'Multivitamins',para:'Paracetamol',cet:'Antihistamines',panth:'Panthenol',hyal:'Hyaluronic acid',sun:'Sun filters'}
}};
const t=k=>T[lang][k]??k;

/* active-ingredient groups (cat:'vitamins' = counted only inside Vitamins & Supplements) */
const ACTIVES=[
 {k:'vitc',re:/vitamin c|ascorb/i,cat:'vitamins',g:1},{k:'vitd',re:/vitamin d|cholecalc|calcitriol/i,cat:'vitamins',g:1},
 {k:'vitb',re:/vitamin b|cobalamin|thiamin|pyridox|folic|biotin|nicotin|b12|b-complex/i,cat:'vitamins',g:1},
 {k:'iron',re:/iron|ferrous|ferric/i,cat:'vitamins',g:1},{k:'calcium',re:/calcium/i,cat:'vitamins',g:1},{k:'zinc',re:/zinc/i,cat:'vitamins',g:1},
 {k:'magnesium',re:/magnes/i,cat:'vitamins',g:1},{k:'omega',re:/omega|fish oil/i,cat:'vitamins',g:1},{k:'multi',re:/multivit|vitamin a|vitamin e|vitamins|minerals/i,cat:'vitamins',g:1},
 {k:'para',re:/paracetamol/i,g:2},{k:'cet',re:/cetirizine|loratadine|chlorphen/i,g:2},{k:'panth',re:/panthenol/i,g:2},{k:'hyal',re:/hyaluron/i,g:2},{k:'sun',re:/zinc oxide|titanium|avobenzone|octocrylene|spf/i,g:2}
];
const activeOf=k=>ACTIVES.find(a=>a.k===k);
const byActive=k=>{const a=activeOf(k);return a?PRODUCTS.filter(p=>(!a.cat||p.category===a.cat)&&a.re.test(p.active||'')):[]};

const name=p=>lang==='ar'?p.name_ar:p.name_en,catName=p=>lang==='ar'?p.category_ar:p.category_en,routeOf=p=>lang==='ar'?p.pack_size_ar:p.pack_size_en;
const money=n=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-EG',{style:'currency',currency:'EGP',maximumFractionDigits:0}).format(n);
const hotline=()=>CFG.HOTLINE;
const tel=()=>'tel:'+CFG.HOTLINE.replace(/\s/g,'');
const addr=()=>lang==='ar'?CFG.ADDRESS_AR:CFG.ADDRESS_EN;
const num=n=>new Intl.NumberFormat(lang==='ar'?'ar-EG':'en').format(n);
const I={
 phone:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
 clock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
 user:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
 bag:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
 search:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>'
};

/* ---------- auth ---------- */
const users=()=>LS.get('fp-users',{}),orders=()=>LS.get('fp-orders',[]);
const session=()=>{const p=LS.get('fp-session',null);return p?users()[p]||null:null};
async function hashPw(s){try{if(crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('fp:'+s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}return btoa(unescape(encodeURIComponent('fp:'+s)))}
function logout(){LS.set('fp-session',null);location.href='index.html'}

/* ---------- cart ---------- */
const getCart=()=>LS.get('fp-cart',[]);
const cartCount=()=>getCart().reduce((s,x)=>s+x.qty,0);
function addCart(id,q=1){const c=getCart(),l=c.find(x=>x.id===id);if(l)l.qty+=q;else c.push({id,qty:q});LS.set('fp-cart',c);renderCart();toast(t('added'))}
function setQty(id,d){let c=getCart();const l=c.find(x=>x.id===id);if(!l)return;l.qty+=d;if(l.qty<=0)c=c.filter(x=>x.id!==id);LS.set('fp-cart',c);renderCart()}
function renderCart(){
 const c=getCart();let total=0;
 const body=$('#cartItems');if(!body)return;
 body.innerHTML=c.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);if(!p)return'';total+=p.price_egp*x.qty;
  return `<div class="cartLine"><img src="${p.image}" alt=""><div class="cl"><b>${esc(name(p))}</b><span>${money(p.price_egp)}</span><div class="qty"><button data-qty="${p.id}:-1">−</button><i>${x.qty}</i><button data-qty="${p.id}:1">+</button></div></div><strong>${money(p.price_egp*x.qty)}</strong></div>`}).join('')||`<p class="muted emptyCart">${t('cart_empty')}</p>`;
 $('#cartTotal').textContent=money(total);
 $$('.cartCount').forEach(e=>{e.textContent=num(cartCount());e.style.display=cartCount()?'grid':'none'});
}
async function checkout(){
 const u=session();if(!u){toast(t('login_first'));setTimeout(()=>location.href='account.html?next=cart',900);return}
 const c=getCart();if(!c.length)return;
 const items=c.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);return{id:p.id,qty:x.qty,price:p.price_egp,name:p.name_ar||p.name_en}});
 const btn=$('#checkout');if(btn){btn.disabled=true;btn.textContent=lang==='ar'?'جاري إرسال الطلب…':'Sending order…'}
 try{
  const response=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({customerName:u.name,phone:u.phone,address:u.address||'',items})});
  const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.message||'تعذر إرسال الطلب. حاولي مرة أخرى.');
  const o=orders();const id=1000+o.length+1;
  o.unshift({id,phone:u.phone,date:new Date().toISOString(),items,total:items.reduce((sum,i)=>sum+i.price*i.qty,0),address:u.address});
  LS.set('fp-orders',o);LS.set('fp-cart',[]);renderCart();toast(t('order_ok'));setTimeout(()=>location.href='account.html#orders',900);
 }catch(err){toast(err.message||'تعذر إرسال الطلب حالياً.');}
 finally{if(btn){btn.disabled=false;btn.textContent=t('checkout')}}
}

/* ---------- ui bits ---------- */
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2000)}
function card(p){return `<article class="pCard"><button class="pImg" data-detail="${p.id}" aria-label="${esc(name(p))}"><img loading="lazy" src="${p.image}" alt="${esc(name(p))}">${p.new?`<span class="badge">${t('new')}</span>`:''}</button><div class="pInfo"><span class="tag">${esc(catName(p))}</span><h3 data-detail="${p.id}">${esc(name(p))}</h3><div class="muted">${esc(p.brand)}</div><div class="priceRow"><span class="price">${money(p.price_egp)}</span><button class="add" data-add="${p.id}">+ ${t('add')}</button></div></div></article>`}
function showDetail(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;
 $('#modalContent').innerHTML=`<div class="dGrid"><div class="dImg"><img src="${p.image}" alt=""></div><div><span class="tag">${esc(catName(p))}</span><h2>${esc(name(p))}</h2><dl><dt>${t('mfr')}</dt><dd>${esc(p.brand)}</dd><dt>${t('active')}</dt><dd dir="ltr" style="text-align:start">${esc(p.active)}</dd><dt>${t('route')}</dt><dd>${esc(routeOf(p))}</dd></dl><div class="dPrice">${money(p.price_egp)} <small class="muted">${t('price_ref')}</small></div><button class="btn primary" data-add="${p.id}" data-closemodal>${t('add')} +</button></div></div>`;
 $('#modal').classList.add('open')}

/* ---------- layout ---------- */
let ACTIVE_PAGE='';
function layoutHTML(){
 const u=session(),hot=hotline(),tk=t('ticker')(hot);
 const track=`<div class="tg">${Array(5).fill(`<span>${esc(tk)}</span>`).join('')}</div>`;
 const q0=new URLSearchParams(location.search).get('q')||'';
 $('#siteHeader').innerHTML=`<div class="ticker"><div class="tickerTrack">${track}${track}</div></div>
 <header class="top"><div class="wrap nav"><a class="logo" href="index.html"><img src="assets/logo-icon.svg" alt=""><span class="logoText"><b>Farida</b><small>PHARMACY • صيدلية</small></span></a>
 <button class="menuToggle" type="button" data-menu-toggle aria-label="فتح القائمة" aria-expanded="false" aria-controls="primaryNav"><span></span><span></span><span></span></button>
 <nav id="primaryNav" class="primaryNav"><a href="index.html" class="${ACTIVE_PAGE==='home'?'on':''}">${t('nav_home')}</a><a href="products.html" class="${ACTIVE_PAGE==='products'?'on':''}">${t('nav_products')}</a><a href="products.html?new=1">${t('nav_new')}</a></nav>
 <div class="actions"><button class="ib" data-lang>${t('langbtn')}</button><a class="ib" href="account.html">${I.user}<span class="hideSm">${u?esc(u.name.split(' ')[0]):t('login')}</span></a><button class="ib cartBtn" data-opencart>${I.bag}<span class="hideSm">${t('cart')}</span><b class="cartCount"></b></button></div></div>
 <div class="wrap navSearchWrap"><form class="navSearch" id="navSearchForm" role="search"><span class="navSearchIcon">${I.search}</span><input id="navSearchInput" type="search" value="${esc(q0)}" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}"></form></div></header>`;
 $('#siteFooter').innerHTML=`<footer><div class="wrap fGrid"><div><div class="fLogo"><img src="assets/logo-icon.svg" alt=""><b>Farida Farmacy</b></div><p>${t('f_about')}</p></div>
 <div><h4>${t('f_links')}</h4><a href="index.html">${t('nav_home')}</a><a href="products.html">${t('nav_products')}</a><a href="products.html?new=1">${t('nav_new')}</a><a href="account.html">${t('login')}</a></div>
 <div><h4>${t('f_contact')}</h4><p class="fi">${I.phone}<a href="${tel()}" dir="ltr">${esc(hot)}</a></p><p class="fi">${I.pin}${esc(addr())}</p><p class="fi">${I.clock}${t('hours_val')}</p></div></div>
 <div class="wrap fBot"><span>${t('f_note')}</span><span>${t('f_data')}</span></div></footer>`;
 $('#fab').href=tel();
}
function applyI18n(){document.documentElement.lang=lang;document.documentElement.dir=t('lang_dir');
 $$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));$$('[data-i18n-ph]').forEach(e=>e.placeholder=t(e.dataset.i18nPh));
 $$('[data-hot]').forEach(e=>{e.textContent=hotline()});$$('[data-tel]').forEach(e=>e.href=tel());$$('[data-addr]').forEach(e=>e.textContent=addr())}
function refresh(){layoutHTML();applyI18n();renderCart();$('#cartTitle').textContent=t('your_cart');$('#checkout').textContent=t('checkout');$('#totalLbl').textContent=t('total');if(window.FP&&FP.onLang)FP.onLang()}
function initLayout(active){
 ACTIVE_PAGE=active;
 document.body.insertAdjacentHTML('beforeend',`<div id="modal" class="modal"><div class="modalBox"><button class="close" data-closemodal aria-label="close">×</button><div id="modalContent"></div></div></div>
 <aside id="cartPanel" class="cartPanel"><div class="cartHead"><h2 id="cartTitle"></h2><button class="close2" data-closecart>×</button></div><div id="cartItems"></div><div class="cartFoot"><div class="totRow"><span id="totalLbl"></span><strong id="cartTotal"></strong></div><button class="btn primary" id="checkout"></button></div></aside><div id="cartShade" class="shade" data-closecart></div>
 <div id="toast" class="toast"></div><a id="fab" class="fab" aria-label="Egyptian Drug Authority hotline">${I.phone}</a>`);
 document.addEventListener('click',e=>{const g=s=>e.target.closest(s);
  if(g('[data-lang]')){lang=lang==='ar'?'en':'ar';LS.set('fp-lang',lang);refresh();return}
  if(g('[data-menu-toggle]')){const b=g('[data-menu-toggle]'),n=$('#primaryNav'),open=n.classList.toggle('is-open');b.setAttribute('aria-expanded',String(open));return}
  if(g('#primaryNav a')){$('#primaryNav')?.classList.remove('is-open');document.querySelector('[data-menu-toggle]')?.setAttribute('aria-expanded','false')}
  if(g('[data-opencart]')){$('#cartPanel').classList.add('open');$('#cartShade').classList.add('open');return}
  if(g('[data-closecart]')){$('#cartPanel').classList.remove('open');$('#cartShade').classList.remove('open');return}
  const a=g('[data-add]');if(a){addCart(+a.dataset.add);if(a.hasAttribute('data-closemodal'))$('#modal').classList.remove('open');return}
  const q=g('[data-qty]');if(q){const[i,d]=q.dataset.qty.split(':');setQty(+i,+d);return}
  if(g('#checkout')){checkout();return}
  const d=g('[data-detail]');if(d){showDetail(+d.dataset.detail);return}
  if(g('[data-closemodal]')||e.target.id==='modal'){$('#modal').classList.remove('open')}
 });
 document.addEventListener('submit',e=>{
  if(e.target.id==='navSearchForm'){
   e.preventDefault();
   const v=$('#navSearchInput').value.trim();
   location.href='products.html'+(v?'?q='+encodeURIComponent(v):'');
  }
 });
 refresh();
 if(new URLSearchParams(location.search).get('cart')==='1'){$('#cartPanel').classList.add('open');$('#cartShade').classList.add('open')}
}
window.FP={init:initLayout,onLang:null};
