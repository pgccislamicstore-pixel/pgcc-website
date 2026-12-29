/* PGCC computer header (30 Dec 2026): on computers (1024px and wider) the logo sits on the left with Square's own search box open beside it, a WhatsApp button and the cart, and the menu row is set closer together so Hijabs, Women, Men, Prayer and Gifts fit in front of "More". Once the page is scrolled, Square's small green bar shows as before. Phones have their own block ("open search box on phones"). The header space (140px) is kept from the start, so nothing jumps; the inline Tracking tools codes hold the same number. */
(function(){if(window.__pgccHead)return;window.__pgccHead=1;var D=document,T='header .header__top:not(.header__sticky)',N='header .nav--desktop .nav__main',s=D.createElement('style');s.id='pgcc-head';
s.textContent='.nav--desktop a[href*="/shop/barakah-deals/"].nav__link{background:#c9a227!important;color:#1f3a2e!important;font-weight:800!important;padding:5px 14px!important;border-radius:20px!important}@media(min-width:1024px){header:has(+ main){min-height:140px!important}'
+T+'{padding:14px 0 0!important;margin:0!important;align-items:center!important;flex-wrap:nowrap!important;gap:28px}'
+T+' .header__hamburger{display:none!important}'
+T+' .header__logo{flex:0 0 auto!important;width:auto!important;order:0}'+T+' .header__logo img{width:80px!important;height:80px!important;max-width:none!important;max-height:none!important}'
+T+' .search__wrap{position:static!important;visibility:visible!important;opacity:1!important;transform:none!important;order:1;flex:1 1 auto!important;width:auto!important;height:48px!important;padding:0!important;display:flex!important;justify-content:center!important;align-items:center}'
+T+' .search-bar__wrap{visibility:visible!important;opacity:1!important;transform:none!important;width:100%!important;max-width:700px!important;margin:0!important;flex:0 1 700px!important}'
+T+' .search-bar{width:100%!important;max-width:none!important}'+T+' .search-bar input:placeholder-shown~span:last-child{display:none!important}'
+T+' .search-bar__icon--close,'+T+' .header__search{display:none!important}'
+T+' .header__icons{order:2;flex:0 0 auto!important;width:auto!important;visibility:visible!important;opacity:1!important}'
+T+' .header__cart{visibility:visible!important;opacity:1!important;transform:none!important}'
+'.pgcc-wa{display:none;align-items:center;gap:8px;height:44px;padding:0 20px;margin-right:14px;border:1.5px solid #1f3a2e;border-radius:24px;font:600 14px/20px Poppins,Arial,sans-serif;color:#1f3a2e!important;text-decoration:none!important;white-space:nowrap}.pgcc-wa:hover{background:#1f3a2e;color:#fff!important}'
+T+' .pgcc-wa{display:inline-flex}'
+'header .header__top:not(.header__sticky)+.w-cell{margin:0!important;padding:8px 0 10px!important}'
+N+'>li{margin-left:0!important;margin-right:18px!important}'+T+'+.w-cell .nav__main{text-align:center;--s:766px}'+T+'+.w-cell .nav__main>li{margin-right:calc((min(100vw,1371px) - 75px - var(--s))/12 - 9px)!important}'
+N+' a.nav__link{font-size:14.5px!important}'+N+' a.nav__link[href*="/barakah-deals/"]{background:#c9a227!important;color:#1f3a2e!important;font-weight:800!important;padding:5px 14px!important;border-radius:20px!important}'
+'}@media(min-width:1024px) and (max-width:1279px){'+N+' a.nav__link{font-size:13px!important}'+T+'+.w-cell .nav__main{--s:694px}}@media(max-width:1023px){.pgcc-wa{display:none}}';
D.head.appendChild(s);
function run(){if(innerWidth<1024)return;D.querySelectorAll('header .search__wrap input').forEach(function(i){if(i.placeholder==='Search')i.placeholder='Search Qurans, books, gifts'});
var c=D.querySelector('header .header__icons .icons');if(c&&!c.querySelector('.pgcc-wa')){var a=D.createElement('a');a.className='pgcc-wa';a.href='https://wa.me/61402301235';a.target='_blank';a.rel='noopener';a.textContent='WhatsApp us';c.insertBefore(a,c.firstChild)}}
D.addEventListener('click',function(e){if(innerWidth<1024||!e.target.closest)return;var x=e.target.closest(T+' .search-bar input~span:last-child');if(!x)return;var i=x.parentNode.querySelector('input');if(!i)return;e.stopPropagation();e.preventDefault();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,'');i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()},true);
run();(window.__pgEvery||setInterval)(run,300)})();
