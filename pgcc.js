/* PGCC Islamic Store website extras - v1, merged from Square custom code 2026-11-02 */
/* pgcc-fonts (12 Dec 2026, speed): Square adds its Poppins font list late (about 3 s in) with no font-display, so Poppins text (the top bar on phones) stays blank until it loads. Load the same Poppins files straight away (font-display:block, as Square's own: swap made text reflow and the page jump on slow phones, Lighthouse CLS 0.24-0.37). If a file is missing (Square changed it), that copy is dropped and Square's own is used. */
(function(){try{if(window.__pgFonts||!window.FontFace||!document.fonts)return;window.__pgFonts=1;var U='https://cdn3.editmysite.com/app/website/static/fonts/Poppins/poppins-v20-latin-';[['300','300',0],['400','regular',1],['500','500',1],['600','600',1],['700','700',1],['800','800',1],['900','900',1]].forEach(function(x){var f=new FontFace('Poppins','url('+U+x[1]+'.woff2) format("woff2")',{weight:x[0],display:'block'});document.fonts.add(f);f.loaded.catch(function(){try{document.fonts.delete(f)}catch(e){}});if(x[2])f.load().catch(function(){})})}catch(e){}})();
/* pgcc-every (11 Dec 2026, speed): repeating checks run at their own speed until 20 s after the page has fully loaded or changed, then every 3 s, and pause while the tab is hidden */
(function(){if(window.__pgEvery)return;var T=[],t0=Date.now();function kick(){t0=Date.now();T.forEach(function(x){clearTimeout(x.h);x.h=setTimeout(x.r,60)})}
['pushState','replaceState'].forEach(function(k){var f=history[k];history[k]=function(){var r=f.apply(this,arguments);kick();return r}});window.addEventListener('popstate',kick);document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});window.addEventListener('load',kick);
window.__pgEvery=function(fn,ms){var x={};x.r=function(){if(!document.hidden){try{fn()}catch(e){}}x.h=setTimeout(x.r,(document.readyState!='complete'||Date.now()-t0<20000)?ms:3000)};x.h=setTimeout(x.r,ms);T.push(x)}})();
(function(){if(window.__pgcc)return;window.__pgcc=1;
var R=window.MutationObserver,L=[],q=0,o;function f(){q=0;L.slice().forEach(function(c){try{c()}catch(e){}})}function M(cb){this.c=cb}M.prototype.observe=function(){var s=this;if(!s.on){s.on=1;s.f=function(){s.c([],s)};L.push(s.f)}if(!o){o=new R(function(){if(!q)q=requestAnimationFrame(f)});o.observe(document.documentElement,{childList:true,subtree:true,characterData:true})}};M.prototype.disconnect=function(){var i=L.indexOf(this.f);if(i>-1)L.splice(i,1);this.on=0};M.prototype.takeRecords=function(){return[]};
var B=[
/* block 0 */ function(MutationObserver){
(function(){var s=document.createElement('style');s.textContent=".pg-nlh{display:block}footer .action-button__button{background:#e2bc6a!important;color:#1f3a2e!important;border-color:#e2bc6a!important}footer .recaptcha-terms{font-size:11px!important;line-height:1.5!important}footer .recaptcha-terms{opacity:1!important}footer .recaptcha-terms,footer .recaptcha-terms a{color:#e8e2d4!important}.pg-nls{display:block;font-size:.62em;font-weight:400;opacity:.9;margin-top:6px;letter-spacing:0}.pg-nls b{color:#e9c46a;font-weight:700}@media (max-width:767px){footer .nav__main{gap:4px 22px!important;max-width:320px;margin:0 auto!important}footer .nav__item{font-size:14.5px!important;margin:0!important;margin-right:0!important;padding:0!important}footer .nav__item a{padding:4px 0!important}footer .pg-nl{font-size:20px!important;line-height:1.3!important}footer .pg-nls{font-size:14px}footer .payment-methods{gap:4px!important}footer .supported-payment-method{height:21px!important}}";document.head.appendChild(s);function fix(){var p=[].find.call(document.querySelectorAll('footer p'),function(x){return /Join for new arrivals/.test(x.textContent)&&!x.dataset.pg});if(!p)return;p.dataset.pg=1;p.classList.add('pg-nl');p.innerHTML='<span class="pg-nlh">Join for new arrivals &amp; Eid offers</span><span class="pg-nls">Get 5% off your first online order with code <b>WELCOME5</b>. Not with other offers.</span>'}new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true});fix()})();/* pgcc-pgi (12 Dec 2026, no jump): category intro text. On the first page it comes from the page's own og:description tag; after that from a saved copy of all category texts (refreshed once a day after the page has loaded) or a fetch started when a category link is touched, so it goes in at the same moment as the category title instead of pushing the products down. */(function(){var K='pgcc_pgi',A='/app/store/api/v28/editor/users/138073723/sites/207812685654432512/categories/',c={},busy={},ts=0;try{var sv=JSON.parse(localStorage.getItem(K));if(sv&&sv.m){c=sv.m;ts=sv.t||0}}catch(e){}function save(){try{localStorage.setItem(K,JSON.stringify({t:ts,m:c}))}catch(e){}}function id(u){var m=String(u||'').match(/\/shop\/[^\/?#]+\/([^\/?#]+)/);return m?m[1]:null}function get(i){if(!i||busy[i])return;busy[i]=1;fetch(A+i).then(function(r){return r.json()}).then(function(j){var t=(j&&j.data&&j.data.og_description)||'';if(c[i]!==t){c[i]=t;save();run()}}).catch(function(){busy[i]=0})}try{var i0=id(location.pathname),u=document.querySelector('meta[property="og:url"]');if(i0&&u&&id(u.content)===i0){var d=document.querySelector('meta[property="og:description"]');c[i0]=d?d.content:'';busy[i0]=1}}catch(e){}function run(){var i=id(location.pathname);if(!i)return;get(i);var t=c[i];document.querySelectorAll('.category__title').forEach(function(w){var p=w.querySelector('.pgi');if(!p){p=document.createElement('p');p.className='pgi';p.style.cssText='max-width:68ch;margin:8px 0 4px;line-height:1.6;display:none';w.append(p)}if(t===undefined){if(p.dataset.i!=i){p.dataset.i=i;p.textContent='';p.style.display='none'}return}if(p.dataset.i==i&&p.textContent==t)return;p.dataset.i=i;p.textContent=t;p.style.display=t?'':'none'})}function all(){if(Date.now()-ts<864e5)return;ts=Date.now();var m={};(function pg(n){fetch(A.slice(0,-1)+'?per_page=100&page='+n).then(function(r){return r.json()}).then(function(j){(j.data||[]).forEach(function(x){var t=x.og_description||'';m[x.id]=t;if(x.site_category_id)m[x.site_category_id]=t});var P=j.meta&&j.meta.pagination;if(P&&P.current_page<P.total_pages&&n<5)pg(n+1);else{for(var k in m)c[k]=m[k];save();run()}}).catch(function(){ts=0})})(1)}function later(){setTimeout(function(){'requestIdleCallback' in window?requestIdleCallback(all,{timeout:5000}):all()},4000)}if(document.readyState==='complete')later();else window.addEventListener('load',later);function pre(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="/shop/"]');if(a)get(id(a.getAttribute('href')))}document.addEventListener('pointerdown',pre,{capture:true,passive:true});document.addEventListener('mouseover',pre,{capture:true,passive:true});new window.MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});window.__pgEvery(run,1000);run()})();
},
/* block 1 */ function(MutationObserver){
(function(){var s=document.createElement("style");s.id="pgcc-desc-style";s.textContent=".w-product-description{line-height:1.65!important}.w-product-description p{margin:0 0 14px!important}.w-product-description p:has(> strong:only-child){margin:20px 0 6px!important;font-size:.8em!important;letter-spacing:.12em;text-transform:uppercase;color:#1f3a2e}.w-product-description ul{margin:0 0 6px!important;padding:0!important;list-style:none!important}.w-product-description li{position:relative;margin-left:0!important;padding:9px 0 9px 28px!important;border-bottom:1px solid #e7dcc6;line-height:1.45}.w-product-description li:last-child{border-bottom:0}.w-product-description li::before{content:\"\";position:absolute;left:4px;top:15px;width:12px;height:7px;border-left:2px solid #1f3a2e;border-bottom:2px solid #1f3a2e;transform:rotate(-45deg)}.w-product-description li::marker{content:\"\"}@media (max-width:767px){.w-product-description{font-size:16px!important}}";document.head.appendChild(s);})();(function(){var D=document,s=D.createElement('style');s.textContent='.frame-container:has(>.pgu){height:auto!important}';D.head.append(s);function J(d,q,k){return[].map.call(d.querySelectorAll(q),function(x){return x[k]}).join('')}window.__pgEvery(function(){location.pathname=='/'&&D.querySelectorAll('.frame-container>iframe').forEach(function(f){var d=f.contentDocument;if(f.dataset.u||!d||d.readyState!='complete'||d.querySelector('script')||f.offsetHeight<50)return;f.dataset.u=1;var h=D.createElement('div'),r=h.attachShadow({mode:'open'});h.className='pgu';r.innerHTML=J(d,'link[rel=stylesheet]','outerHTML')+'<style>:host{display:block}'+J(d,'style','textContent').replace(/(^|[,}\s])html\b/g,'$1:host').replace(/(^|[,}\s])body\b/g,'$1.pgb')+'</style><div class=pgb>'+d.body.innerHTML+'</div>';r.querySelectorAll('a[target=_parent],a[target=_top]').forEach(function(a){a.removeAttribute('target')});f.before(h);f.style.display='none'})},800)})();
},
/* block 2 */ function(MutationObserver){
(function(){var c="§>button .form-label{font-weight:600;display:flex;align-items:center;gap:10px}§>button .form-label:before,¤>div>.text-component:first-child:before{content:'';width:20px;height:20px;flex:none;background:url(\"data:image/svg+xml,¶\") center/contain no-repeat}¤{gap:14px!important;margin-top:14px;flex-direction:column!important}¤>div{background:#fbf8f1;border:1px solid ±;border-top:3px solid #a8741a;border-radius:14px;padding:16px 16px 6px}¤>div>.text-component:first-child{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:¥;font-weight:700;margin-bottom:8px}¤>div:last-child>.text-component:first-child:before{background-image:url(\"data:image/svg+xml,¦\")}¤ span>p{font-size:14px;margin:0 0 6px}¤ span>p:first-child{font-size:16px;margin:0 0 4px}¤ ul,¤ li{list-style:none!important;margin:0!important;padding:0!important}¤ li{position:relative;padding:8px 0 8px 24px!important;border-bottom:1px solid ±;font-size:14px}¤ li:last-child{border:0}¤ li:before{content:'';position:absolute;left:4px;top:14px;width:10px;height:5px;border-left:2px solid #a8741a;border-bottom:2px solid #a8741a;transform:rotate(-45deg)}¤ p a{color:¥!important;font-weight:600;text-decoration:none}¤ p:has(>em){font-size:12px;color:#7a705f;border-top:1px dashed ±;padding-top:8px;margin-top:8px}".split("¤").join("§ .display-flex-gap-x2").split("§").join(".store-policy--margin-top").split("¶").join("µ%3Cpath d='M3 7h11v9H3zM14 10h4l3 3v3h-7'/%3E%3Ccircle cx='7' cy='17.5' r='1.6'/%3E%3Ccircle cx='17' cy='17.5' r='1.6'/%3E%3C/svg%3E").split("¦").join("µ%3Cpath d='M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4'/%3E%3C/svg%3E").split("µ").join("%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231f3a2e' stroke-width='2'%3E").split("±").join("#eadfc8").split("¥").join("#1f3a2e");var s=document.createElement('style');s.textContent=c;document.head.appendChild(s);})()
},
/* block 3 */ function(MutationObserver){
(function(){var css="@media(min-width:768px){.w-cell:has(.product-detail-page){overflow:visible!important}.product-gallery__wrapper>div{position:sticky;top:96px}}.pg-trust{display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;margin:16px 0 4px;padding:14px 16px;background:#fbf8f1;border:1px solid #eadfc8;border-radius:12px;font-size:13px;line-height:1.35;color:#3a342a}.pg-trust span{position:relative;padding-left:20px}.pg-trust span:before{content:'';position:absolute;left:3px;top:4px;width:9px;height:5px;border-left:2px solid #a8741a;border-bottom:2px solid #a8741a;transform:rotate(-45deg)}.pg-trust b{font-weight:600}";var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);var T='<span><b>Free shipping</b> $250+</span><span><b>Ships</b> in 1–2 days</span><span><b>14-day</b> returns</span><span><b>Click &amp; Collect</b> Doveton</span>';function run(){var a=document.querySelector('section.add-to-cart__wrapper');if(a&&!document.querySelector('.pg-trust')){var d=document.createElement('div');d.className='pg-trust';d.innerHTML=T;a.parentNode.insertBefore(d,a.nextSibling)}document.querySelectorAll('.featured-products-carousel .fluid-carousel--item').forEach(function(i){var b=i.querySelector('.item-badge');if(b&&/out of stock/i.test(b.textContent))i.style.display='none'});try{var r=document.querySelector('input[type=radio][value=shipping]'),p=document.querySelector('input[type=radio][value=pickup]');if(r&&p){if(!p.pg){p.pg=1;p.addEventListener('click',function(e){if(e.isTrusted)sessionStorage.setItem('pgPick','1')});r.addEventListener('click',function(e){if(e.isTrusted)sessionStorage.removeItem('pgPick')})}if(!sessionStorage.getItem('pgPick')&&p.checked&&!r.checked){var k=held();if(k==='wait'){clearTimeout(t);t=setTimeout(run,300)}else if(!k)r.click()}}}catch(e){}}/* Shipping is picked by default, but not when the cart already holds a pickup-only item: that cart would go to shipping and payment would not open. Waits up to 6 s for the cart to load. */var w0=0;function held(){try{var s=document.querySelector('#app').__vue__.$store.state.shoppingCart;if(!s.isCartReady){w0=w0||Date.now();return Date.now()-w0<6000?'wait':false}w0=0;var o=s.cartModel&&s.cartModel.order;return((o&&o.items)||[]).some(function(x){var f=x.fulfillment_options||[];return f.length>0&&f.indexOf('shipping')<0})}catch(e){return false}}var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,150)}).observe(document.documentElement,{childList:true,subtree:true});run()})();
},
/* block 4 */ function(MutationObserver){
(function(){function run(){document.querySelectorAll('.item-badge span').forEach(function(s){if(s.dataset.pg)return;var t=s.textContent.trim(),m=t.match(/^(\d+)% OFF$/),d=t.match(/^\$(\d+) OFF$/);if(!m&&!d)return;s.dataset.pg=1;s.textContent=t+' IN CART';var h=s.closest('.product__header');if(!h)return;var pe=h.querySelector('.product__price');if(!pe)return;var ps=pe.textContent.match(/[\d,]+\.\d\d/g)||[];if(ps.length!==1)return;var v=parseFloat(ps[0].replace(/,/g,''));var n=m?v*(1-m[1]/100):v-d[1];if(!(n>0))return;var e=document.createElement('div');e.className='pg-cartprice';e.textContent='Only A$'+n.toFixed(2)+' after the discount in your cart';pe.parentNode.insertBefore(e,pe.nextSibling)})}var st=document.createElement('style');st.textContent='.pg-cartprice{color:#f3d98b;font-weight:600;font-size:15px;margin:2px 0 8px}';document.head.appendChild(st);var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,300)}).observe(document.documentElement,{childList:true,subtree:true});run()})();window.__pgEvery(function(){location.pathname=='/'&&document.querySelectorAll('.pgu').forEach(function(h){var e=h.shadowRoot.querySelector('.pmz h2');if(!e)return;var s=getComputedStyle(e),n=document.createElement('h1');n.style.cssText='margin:0;font:'+s.font+';color:'+s.color+';text-wrap:balance';n.textContent='Your local Islamic store in Melbourne, since 2019';e.replaceWith(n)})},1000);
},
/* block 5 */ function(MutationObserver){
(function(){document.head.insertAdjacentHTML('beforeend','<style>.pgn{margin:14px 0;padding:14px;border:1px solid #c9a24a;border-radius:10px;background:#fbf7ec;color:#2b261d;}.pgn b{display:block;margin-bottom:6px}.pgn form{display:flex;gap:6px;flex-wrap:wrap}.pgn input{flex:1;min-width:180px;padding:10px;border:1px solid #c9a24a;border-radius:8px;color:#000;background:#fff}.pgn button{padding:10px 16px;border:0;border-radius:8px;background:#8a5f00;color:#fff;font-weight:700}</style>');function q(x){return document.querySelector(x)}function run(){var w=q('.product-inventory__wrapper'),o=q('.pgn');if(!w||!/out of stock/i.test(w.textContent)){o&&o.remove();return}var s=q('select'),z=s&&s.selectedIndex>0?s.options[s.selectedIndex].text.split(' - ')[0]:'',id=(location.pathname.match(/\/(\w+)\/?$/)||[])[1];if(!id||o&&o.dataset.id==id+z)return;o&&o.remove();var nm=document.title.split(' | ')[0]+(z?' – '+z:''),d=document.createElement('div');d.className='pgn';d.dataset.id=id+z;d.innerHTML='<b>Out of stock? Get notified when back.</b><form><input required placeholder="Your email or WhatsApp number"><button>Notify me</button></form>';w.after(d);d.querySelector('form').onsubmit=function(e){e.preventDefault();var v=this[0].value.trim(),em=/@/.test(v);if(em?!/^\S+@\S+\.\S+$/.test(v):v.replace(/\D/g,'').length<9){alert('Please check and try again.');return}this[1].disabled=1;fetch('https://hook.eu1.make.com/jgchpakjlzgj1l928gkpnxh9blb7a594',{method:'POST',body:new URLSearchParams({contact:v,type:em?'email':'whatsapp',product_id:id,product_name:nm,product_url:location.href.split('?')[0]})}).then(function(){d.innerHTML='<b>JazakAllahu khairan!</b>';d.append('We will '+(em?'email':'WhatsApp')+' you when it is back.')}).catch(function(){d.querySelector('button').disabled=0;alert('Please try again.')})}}new MutationObserver(function(){clearTimeout(q.t);q.t=setTimeout(run,300)}).observe(document.documentElement,{childList:true,subtree:true})})();
},
/* block 6 */ function(MutationObserver){
(function(){function P(c){return(c.match(/[\d.]+/g)||[]).map(Number)}function L(c){var a=c.slice(0,3).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}function B(e){while(e){var w=e.ownerDocument.defaultView,s=w.getComputedStyle(e),b=P(s.backgroundColor);if(b.length&&(b.length<4||b[3]>.5))return b;if(s.backgroundImage!='none'&&!/gradient/.test(s.backgroundImage))return 0;e=e.parentElement||w.frameElement}return[255,255,255]}function F(d){try{d.querySelectorAll('body *').forEach(function(e){if(e.pgc||/^(SCRIPT|STYLE|svg|path)$/.test(e.tagName))return;var t=0;e.childNodes.forEach(function(n){if(n.nodeType==3&&n.textContent.trim())t=1});if(!t||!e.offsetWidth)return;var s=d.defaultView.getComputedStyle(e),c=P(s.color),b=B(e);if(!b)return;var lb=L(b);if(lb>.15)return;if((L(c)+.05)/(lb+.05)>=4.5)return;e.pgc=1;var g=(c[0]>c[2]+40&&c[0]>90)||c[2]>c[0]+60;e.style.setProperty('color',g?'#e9c46a':'#fff','important')});d.querySelectorAll('iframe').forEach(function(f){try{f.contentDocument&&f.contentDocument.body&&F(f.contentDocument)}catch(x){}})}catch(x){}}var q;function R(){clearTimeout(q);q=setTimeout(function(){F(document)},400)}new MutationObserver(R).observe(document.documentElement,{childList:true,subtree:true});var k=0,iv=setInterval(function(){F(document);if(++k>15)clearInterval(iv)},1500)})();window.__pgEvery(function(){document.querySelectorAll('.category__title h3').forEach(function(h){var x=h.parentNode.querySelector('h1'),s;if(!x){s=getComputedStyle(h);x=document.createElement('h1');x.className=h.className;x.style.cssText='margin:0;font:'+s.font+';color:'+s.color+';letter-spacing:'+s.letterSpacing;h.after(x);h.style.display='none'}if(x.textContent!=h.textContent)x.textContent=h.textContent})},500);
},
/* block 7 */ function(MutationObserver){
var s=document.createElement('style');s.textContent='.store-policy--margin-top .display-flex-gap-x2 *{color:#1F3A2E!important}';document.head.append(s)
},
/* block 8 */ function(MutationObserver){
(function(){var css="@media (max-width:767px){footer .w-cell.col-sm-6>.w-container.col{flex-direction:column!important;align-items:center!important;gap:14px!important;text-align:center}footer .w-cell.col-sm-6>.w-container.col>.w-cell.row:first-child{flex:none!important;width:auto!important;max-width:none!important}footer .w-sitelogo,footer .logo__link{width:76px!important;margin:0 auto}footer .nav__main{display:flex!important;flex-wrap:wrap;justify-content:center;gap:2px 20px;padding:0;text-align:center}footer .nav__item{font-size:15px!important}footer form,footer .text-component{text-align:center!important}footer p{text-align:center!important}footer .w-cell.row{justify-content:center!important;text-align:center}footer .payment-methods{justify-content:center!important;flex-wrap:wrap;gap:5px}footer .supported-payment-method{height:24px!important;width:auto!important;margin:0!important}footer .social-icons{justify-content:center!important;width:100%}footer .copyright{width:100%}footer .copyright p{font-size:13px!important;line-height:1.7!important;opacity:.85;text-align:center!important}footer .pgf a{color:inherit;text-decoration:none;font-weight:600}}";var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);function fix(){var p=document.querySelector('footer .copyright p');if(!p||p.dataset.pg)return;var t=p.textContent.split(' · ');if(t.length<3)return;p.dataset.pg=1;p.className+=' pgf';p.innerHTML='';t.forEach(function(x,i){var line=document.createElement('span');line.style.display='block';var m=x.match(/^(.*?)(0\d{3} ?\d{3} ?\d{3})$/);if(i==t.length-1&&m){var a=document.createElement('a');a.href='tel:'+m[2].replace(/ /g,'');a.textContent=m[2];line.append(m[1],a)}else line.textContent=x;p.appendChild(line)})}new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true});fix()})();
},
/* block 9 */ function(MutationObserver){
(function(){var s=document.createElement('style');s.textContent=".pg-share{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:14px 0 6px}.pg-share b{font-size:13px;color:#5c4a2e}.pg-share a,.pg-share button{display:inline-flex;align-items:center;gap:7px;border:0;cursor:pointer;font:600 14px/1 inherit;padding:10px 16px;border-radius:30px;text-decoration:none}.pg-share a{background:#1fa855;color:#fff}.pg-share button{background:#fff;color:#8a5a00;border:1.5px solid #c99a2e}.pg-share svg{width:18px;height:18px;fill:#fff}";document.head.appendChild(s);var I='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/><path fill="#1fa855" d="M9 7c.5 0 .7 1 1 1.8.2.5-.6 1-.5 1.3a6 6 0 0 0 3.4 3.4c.3.1.8-.7 1.3-.5.8.3 1.8.5 1.8 1 0 1-1 1.8-2 1.8A7 7 0 0 1 7 8.9C7 7.9 8 7 9 7z"/></svg>';function a(){var p=location.pathname;if(p.indexOf('/product/')||document.getElementById('pg-share'))return;var w=document.querySelector('section.add-to-cart__wrapper');if(!w)return;var n=document.querySelector('.pg-trust')||w,h=document.querySelector('h1.w-product-title'),t=h?h.textContent.trim():document.title,u=location.origin+p,d=document.createElement('div');d.id='pg-share';d.className='pg-share';d.innerHTML='<b>Share:</b><a target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent('Have a look at this from PGCC Islamic Store: '+t+' '+u)+'">'+I+'WhatsApp</a><button type="button">More</button>';d.querySelector('button').onclick=function(){var b=this;navigator.share?navigator.share({title:t,url:u}).catch(function(){}):navigator.clipboard.writeText(u).then(function(){b.textContent='Link copied'})};n.parentNode.insertBefore(d,n.nextSibling)}var l='';window.__pgEvery(function(){if(location.pathname!=l){l=location.pathname;var o=document.getElementById('pg-share');o&&o.remove()}a()},800)})();
},
];B.forEach(function(b){try{b(M)}catch(e){console.error('PGCC block',e)}});})();

/* PGCC category menu style */
(function(){if(document.getElementById("pgnav"))return;var s=document.createElement("style");s.id="pgnav";s.textContent=".category__sidebar .sidebar-heading{font-size:13px!important;letter-spacing:.12em;text-transform:uppercase;color:#1F3A2E!important;font-weight:600!important;margin-bottom:10px!important}nav.sidebar__categories>ul{border:1px solid #e6e2d8;border-radius:12px;padding:6px 8px;background:#fbfaf6;margin:0;list-style:none}nav.sidebar__categories>ul>li{border-bottom:1px solid #ece8de;margin:0!important;padding:0!important;font-size:15px!important;line-height:1.35!important}nav.sidebar__categories>ul>li:last-child{border-bottom:0}nav.sidebar__categories>ul>li>a,nav.sidebar__categories>ul>li>span{display:block;padding:9px 10px;color:#222!important;text-decoration:none!important;font-weight:500}nav.sidebar__categories>ul>li>a:after{content:'\\203A';float:right;color:#aaa}nav.sidebar__categories>ul>li>span{color:#1F3A2E!important;font-weight:700}.category-sidebar--sub{margin:0 0 8px 8px;border-left:2px solid #C9A227;padding-left:6px}.category-sidebar--sub ul{list-style:none;padding:0!important;margin:0!important}.category-sidebar--sub li{border:0!important;font-size:13.5px!important;margin:0!important;padding:0!important}.category-sidebar--sub a,.category-sidebar--sub span{display:block;padding:6px 10px;color:#555!important;font-weight:400!important;text-decoration:none!important;border-radius:8px}.category-sidebar--sub span{background:#1F3A2E;color:#fff!important;font-weight:500!important}nav.sidebar__categories a:hover{background:#f1ede2;border-radius:8px}";document.head.appendChild(s)})();


/* PGCC email sign-up pop-up (Brevo form). Computers only since 30 Dec 2026; phones get the small box in the next block. */
!function(){var t="pgcc_signup_popup_seen";function e(){try{localStorage.setItem(t,String(Date.now()))}catch(t){}}(function(){try{var e=parseInt(localStorage.getItem(t)||"0",10);return e&&Date.now()-e<12096e5}catch(t){return!1}})()||/\/(checkout|cart)/i.test(location.pathname)||setTimeout((function(){if(window.innerWidth>=768&&!document.getElementById("pgcc-signup")){var t=document.createElement("div");t.id="pgcc-signup",t.setAttribute("role","dialog"),t.setAttribute("aria-label","Join our mailing list"),t.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;",t.innerHTML='<div style="position:relative;width:100%;max-width:540px;background:#fff;border-top:6px solid #0F3D2E;box-shadow:0 10px 40px rgba(0,0,0,.3);"><button type="button" aria-label="Close" id="pgcc-signup-x" style="position:absolute;top:6px;right:10px;border:0;background:none;font-size:28px;line-height:1;cursor:pointer;color:#555;">&times;</button><iframe src="https://63082bf9.sibforms.com/serve/MUIFAJ9lzuKiVaNHS8KmwOW8Ed5KdUbAN2bflRDMkyHJB-lXQxtNRaSEE5SR5SOuVocxHhgq0qFnO7BiQUrm-iL2iQBqYnYdVH3Xm7dJOgVKdZC-CEQw6WiRFWdzouhLnw1ebzhGhwJYYXIpQT5O_EADeyRtEyKyH58ru00-ifg8TRXUBnYdDzqknCdArcrLYbPEg1Wv12uMHTHCAw==" title="Join our mailing list" style="display:block;width:100%;height:420px;border:0;"></iframe><p style="margin:0;padding:10px 24px 14px;font:13px/1.5 Arial,Helvetica,sans-serif;color:#444;text-align:center;">Your 5% code, WELCOME5, can\u2019t be used with other offers.</p></div>',t.addEventListener("click",(function(e){e.target===t&&n()})),document.body.appendChild(t),document.getElementById("pgcc-signup-x").addEventListener("click",n),document.addEventListener("keydown",(function t(e){"Escape"===e.key&&(n(),document.removeEventListener("keydown",t))})),e()}function n(){e(),t.remove()}}),8e3)}();

/* PGCC small sign-up box on phones (30 Dec 2026): under 768px wide the sign-up is a small card at the bottom instead of a box over the whole screen. Same offer (WELCOME5), same Brevo form and list, same "seen" note (shown once every 14 days; never again after joining). Computers keep the pop-up above. Waits while the cart bar is up or someone is typing, and never shows on the cart. */
(function(){if(window.__pgSmallSign)return;window.__pgSmallSign=1;
var K='pgcc_signup_popup_seen',ID='pgcc-signup',D=document,box,
U='https://63082bf9.sibforms.com/serve/MUIFAJ9lzuKiVaNHS8KmwOW8Ed5KdUbAN2bflRDMkyHJB-lXQxtNRaSEE5SR5SOuVocxHhgq0qFnO7BiQUrm-iL2iQBqYnYdVH3Xm7dJOgVKdZC-CEQw6WiRFWdzouhLnw1ebzhGhwJYYXIpQT5O_EADeyRtEyKyH58ru00-ifg8TRXUBnYdDzqknCdArcrLYbPEg1Wv12uMHTHCAw==?isAjax=1';
function save(t){try{localStorage.setItem(K,String(t))}catch(e){}}
function seen(){try{var t=parseInt(localStorage.getItem(K)||'0',10);return t&&Date.now()-t<14*864e5}catch(e){return false}}
function phone(){return window.innerWidth<768}
function cart(){return /\/(checkout|cart)/i.test(location.pathname)}
if(!phone()||seen())return;
window.__pgSignWait=1; /* the app banner waits for this box, so the two never sit on top of each other */
var s=D.createElement('style');s.id='pgcc-sign-css';
s.textContent='#'+ID+'.pgs{position:fixed;left:10px;right:10px;bottom:calc(var(--pgb,0px) + 10px);z-index:5;box-sizing:border-box;max-width:480px;margin:0 auto;padding:14px 16px 12px;background:#fbf8f1;color:#26312b;border:1px solid #d9c48f;border-top:4px solid #e9c46a;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.3);font-family:Poppins,Arial,Helvetica,sans-serif;text-align:left;opacity:0;transform:translateY(20px);transition:opacity .25s,transform .25s}'
+'#'+ID+'.pgs.on{opacity:1;transform:none}#'+ID+'.pgs b{display:block;padding-right:34px;font-size:16px;line-height:22px;font-weight:700;color:#1f3a2e}#'+ID+'.pgs p{margin:2px 0 10px;font-size:13px;line-height:18px;color:#26312b}#'+ID+'.pgs form{display:flex;gap:8px;margin:0}'
+'#'+ID+'.pgs input{flex:1;min-width:0;box-sizing:border-box;height:44px;padding:0 12px;border:1px solid #8a8f88;border-radius:9px;background:#fff;color:#000;font:16px/20px Poppins,Arial,sans-serif}#'+ID+'.pgs form button{flex:none;height:44px;padding:0 18px;border:0;border-radius:9px;background:#1f3a2e;color:#fff;font:700 15px/20px Poppins,Arial,sans-serif;cursor:pointer}#'+ID+'.pgs form button[disabled]{opacity:.7}'
+'#'+ID+'.pgs small{display:block;margin-top:8px;font-size:12px;line-height:16px;color:#5a5445}#'+ID+'.pgs small.bad{color:#a3261d;font-weight:600}'
+'#'+ID+'.pgs .x{position:absolute;top:2px;right:2px;width:44px;height:44px;padding:0;border:0;background:none;color:#4a4a42;font:26px/44px Arial,sans-serif;cursor:pointer}'
+'@media (prefers-reduced-motion:reduce){#'+ID+'.pgs{transition:none}}';
D.head.appendChild(s);
function close(){save(Math.max(Date.now(),+(box&&box.t)||0));if(box)box.remove();box=null;window.__pgSignWait=0}
function join(e){e.preventDefault();var i=box.querySelector('input'),b=box.querySelector('form button'),n=box.querySelector('small'),m=i.value.trim(),me=box;
function say(t){n.textContent=t;n.className='bad';b.disabled=false;b.textContent='Join'}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)){say('Please check your email address.');i.focus();return}
b.disabled=true;b.textContent='Joining…';
fetch(U,{method:'POST',body:new URLSearchParams({EMAIL:m,email_address_check:'',locale:'en'})}).then(function(r){return r.json().then(function(j){if(r.ok&&j&&j.success!==false){me.t=Date.now()+3650*864e5;save(me.t);
me.querySelector('b').textContent='JazakAllahu khairan!';me.querySelector('p').textContent='Check your inbox for your 5% off code (WELCOME5).';me.querySelector('p').style.marginBottom='0';me.querySelector('form').remove();n.remove()}
else say(j&&j.errors&&j.errors.EMAIL?'Please check your email address.':'Sorry, that didn’t work. Please try again.')})}).catch(function(){say('Sorry, that didn’t work. Please try again.')})}
function open(){if(box||seen())return;var a=D.activeElement;
if(!phone()){window.__pgSignWait=0;return}
if(cart()||D.querySelector('#pgcc-cartbar.on')||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||D.hidden){setTimeout(open,3000);return}
box=D.createElement('div');box.id=ID;box.className='pgs';box.setAttribute('role','region');box.setAttribute('aria-label','Join our mailing list');
box.innerHTML='<button type="button" class="x" aria-label="Close">&times;</button><b>Get 5% off your first online order</b><p>Join our mailing list for offers, new arrivals and Ramadan &amp; Eid gift ideas.</p><form novalidate><input type="email" name="email" autocomplete="email" inputmode="email" placeholder="Your email" aria-label="Your email"><button type="submit">Join</button></form><small role="status">Code WELCOME5. Can’t be used with other offers.</small>';
D.body.appendChild(box);box.querySelector('.x').addEventListener('click',close);box.querySelector('form').addEventListener('submit',join);save(Date.now());
requestAnimationFrame(function(){requestAnimationFrame(function(){if(box)box.classList.add('on')})})}
setTimeout(open,8000);
(window.__pgEvery||setInterval)(function(){if(box&&cart())close()},500);
})();

/* PGCC app banner (phones only): links to app.pgccislamicstore.com.au. Since 1 Jan 2027 it sits above Square's Add to Cart bar on product pages: --pgb is the height of that bar, kept by 'PGCC cart bar on phones' (0 where there is no bar). --pga is the banner's own height, so the back-to-top button stays above it. */
(function () {
  var KEY = 'pgcc_app_banner2';
  var APP = 'https://app.pgccislamicstore.com.au/?src=site';
  var ICON = '/uploads/b/4ae7d650-ceb4-11eb-9077-d1bc653220ff/icon_180x180_ios_ODg2OT.png?width=180';
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  var ua = navigator.userAgent || '';
  var isPhone = /iPhone|iPad|iPod|Android|Mobi/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (!isPhone || standalone) return;
  if (/\/(checkout|cart)/i.test(location.pathname)) return;
  var s = read();
  if (s === 'opened') return;
  if (/^\d+$/.test(s) && Date.now() - parseInt(s, 10) < 30 * 864e5) return;

  var css = '#pgcc-app{position:fixed;left:10px;right:10px;bottom:calc(var(--pgb,0px) + 10px);z-index:99998;background:#0F3D2E;color:#fff;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.35);font-family:Arial,Helvetica,sans-serif;padding:12px;display:flex;align-items:center;gap:12px;transform:translateY(calc(100% + var(--pgb,0px) + 30px));transition:transform .4s ease,bottom .3s ease}' +
    'body:is([style*="overflow: hidden"],.pgcc-dlg) #pgcc-app{bottom:10px}' +
    '#pgcc-app.show{transform:none}#pgcc-app img{width:48px;height:48px;border-radius:11px;flex:none}' +
    '#pgcc-app .t{flex:1;min-width:0}#pgcc-app b{display:block;font-size:15px;color:#D4AF37}#pgcc-app span{display:block;font-size:12.5px;line-height:1.3;opacity:.92}' +
    '#pgcc-app .add{flex:none;background:#D4AF37;color:#0F3D2E;border:0;border-radius:20px;padding:9px 16px;font-weight:bold;font-size:14px;text-decoration:none}' +
    '#pgcc-app .x{flex:none;background:none;border:0;color:#fff;font-size:22px;line-height:1;padding:0 2px;cursor:pointer;opacity:.8}';
  var bar;
  function size() { if (bar && bar.offsetHeight) document.documentElement.style.setProperty('--pga', bar.offsetHeight + 'px'); }
  function hide() { if (bar) { bar.classList.remove('show'); setTimeout(function () { bar && bar.remove(); }, 450); } }
  function show() {
    if (document.getElementById('pgcc-app')) return;
    if (window.__pgSignWait || document.getElementById('pgcc-signup')) { setTimeout(show, 3000); return; }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    bar = document.createElement('div');
    bar.id = 'pgcc-app';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Get the PGCC Islamic Store app');
    bar.innerHTML = '<img src="' + ICON + '" alt=""><div class="t"><b>Get the free PGCC Islamic Store app</b><span>Prayer times, Qibla, tasbih and our latest offers</span></div>' +
      '<a class="add" href="' + APP + '">Get app</a><button type="button" class="x" aria-label="Close">&times;</button>';
    document.body.appendChild(bar);
    size(); window.addEventListener('resize', size);
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.classList.add('show'); }); });
    bar.querySelector('.x').addEventListener('click', function () { store(String(Date.now())); hide(); });
    bar.querySelector('.add').addEventListener('click', function () { store('opened'); });
  }
  setTimeout(show, 5000);
})();

/* PGCC footer: link to the PGCC Islamic Store app */
(function(){
  function add(){
    var f=document.querySelector('footer');
    if(!f||document.getElementById('pgcc-footer-app'))return;
    var w=document.createElement('div');w.id='pgcc-footer-app';w.style.cssText='text-align:center;margin:12px 0 6px';
    var a=document.createElement('a');a.href='https://app.pgccislamicstore.com.au/?src=footer';a.textContent='\uD83D\uDCF2 Get the PGCC Islamic Store app';
    a.style.cssText='color:inherit;font-weight:bold;text-decoration:underline';w.appendChild(a);
    var c=[].slice.call(f.querySelectorAll('p,div,span')).filter(function(e){return /0402 301 235/.test(e.textContent)&&e.children.length<3;});
    var t=c[c.length-1];
    if(t&&t.parentNode)t.parentNode.insertBefore(w,t.nextSibling);else f.appendChild(w);
  }
  var n=0;var iv=setInterval(function(){add();if(++n>12)clearInterval(iv);},2500);
  if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add);
})();

/* PGCC product photos on phones: hide green side strips and peeking photos */
(function(){if(document.getElementById('pgcc-gallery-fix'))return;var s=document.createElement('style');s.id='pgcc-gallery-fix';s.textContent='@media (max-width:767px){.product-gallery .carousel__container{clip-path:inset(0 24px)}}';document.head.appendChild(s)})();

/* PGCC no-jump homepage (30 Dec 2026). THE COPY THAT RUNS is the inline Tracking tools code 'PGCC no-jump homepage (inline)' (it runs earlier, in the head, and sets __pgccNoJump so this copy is skipped); keep both the same. The homepage is one Embed code box (id starts fbb560): its height is kept from the start, by screen width, until the PGCC homepage block has moved it into the page. Heights measured 30 Dec 2026. If the homepage gets a lot longer or shorter, measure again and change the numbers in BOTH copies. */
!function(){if(window.__pgccNoJump)return;window.__pgccNoJump=1;var D=document,C=D.documentElement.classList,s=D.createElement("style"),w=innerWidth,h=w<344?3299:w<360?3205:w<400?3169:w<768?3135:w<1200?2650:2130,B='[id^="fbb560"]';C.add("pg-fonts");s.textContent=B+" .container{padding:0!important}@media(max-width:767px){header:has(+ main){min-height:143px!important}}@media(min-width:1024px){header:has(+ main){min-height:140px!important}}"+(/^\/(home)?\/?$/.test(location.pathname)?"main{min-height:100vh}main>*>*>div:first-child{min-height:"+h+"px}"+B+" .frame-container:not(:has(.pgh)),"+B+" .frame-container:not(:has(.pgh))>iframe{height:"+h+"px!important}":"");D.head.append(s)}();
/* PGCC homepage (30 Dec 2026): the homepage is one Square "Embed code" box (#hm, no script in it). This block moves it into the page as soon as Square has built it, then fills in what changes: data-from / data-to = shown only between those times; .g[data-n] = the first n products in stock are shown, with live prices (the rest of the row are spares); data-set + data-off = a bundle's live price; data-s = today's adhan times for Doveton. Wording, products, deals and dates are edited in the Square box, not here. To test a date: ?hmnow=2027-01-05T12:00 */
(function(){if(window.__pgccHome)return;window.__pgccHome=1;
var D=document,A='https://cdn5.editmysite.com/app/store/api/v28/editor/users/138073723/sites/207812685654432512/products',TZ='Australia/Melbourne',P=null,asked=0,q=(location.search.match(/[?&]hmnow=([\dT:-]+)/)||[])[1];
function now(){return q?Date.parse(q+(/T/.test(q)?'':'T12:00')+':00+11:00'):Date.now()}
function each(r,s,f){[].forEach.call(r.querySelectorAll(s),f)}
function home(){return /^\/(home)?\/?$/.test(location.pathname)}
function hoist(){each(D,'main .frame-container>iframe',function(f){if(f.dataset.u)return;var d;try{d=f.contentDocument}catch(e){}
if(!d||d.readyState==='loading'||!d.getElementById('hm'))return;f.dataset.u=1;var h=D.createElement('div'),r=h.attachShadow({mode:'open'}),c='';h.className='pgu pgh';each(d,'style',function(s){c+=s.textContent});
r.innerHTML='<style>:host{display:block}'+c+'</style>'+d.getElementById('hm').outerHTML;each(r,'a[target=_top]',function(a){a.removeAttribute('target');if(a.host!==location.host){a.target='_blank';a.rel='noopener'}});f.before(h);f.style.display='none';fill(r)})}
function dates(r){var n=now();each(r,'[data-from],[data-to]',function(e){var a=e.dataset.from,b=e.dataset.to,x=!!(a&&n<Date.parse(a)||b&&n>=Date.parse(b));if(e.hidden!==x)e.hidden=x})}
function ok(x){var i=x&&x.inventory||{};return !!x&&!i.all_variations_sold_out&&!i.marked_sold_out_at_all_existing_locations&&!(x.badges&&x.badges.out_of_stock)&&x.fulfillable!==false}
function $(v){v=Number(v);return '$'+(v%1?v.toFixed(2):v)}
function prices(r){if(!P)return;each(r,'.g[data-n]',function(g){var n=+g.dataset.n,l=[].slice.call(g.children),s=l.filter(function(a){return ok(P[a.dataset.p])});if(s.length<n)l.forEach(function(a){if(s.length<n&&s.indexOf(a)<0)s.push(a)});s=s.slice(0,n);
l.forEach(function(a){var x=P[a.dataset.p],h=s.indexOf(a)<0,t=!x?'':!ok(x)?'Sold out':(x.price.high!==x.price.low?'from ':'')+$(x.price.low),b=a.querySelector('b');if(a.hidden!==h)a.hidden=h;if(b.textContent!==t)b.textContent=t})});
each(r,'[data-set]',function(e){var t=0,all=e.dataset.set.split(',').every(function(i){if(ok(P[i])){t+=Number(P[i].price.low);return 1}}),u=e.closest('.up'),w=u.nextElementSibling;u.hidden=!all;w.hidden=all;if(all){var h='<s>'+$(t)+'</s>'+$(Math.round(t*(100-e.dataset.off))/100);if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}}})}
function ask(r){if(asked)return;asked=1;var i=[];each(r,'[data-p]',function(a){i.push(a.dataset.p)});each(r,'[data-set]',function(a){i=i.concat(a.dataset.set.split(','))});i=i.filter(function(x,k){return i.indexOf(x)===k});
fetch(A+'?per_page='+i.length+'&ids[]='+i.join('&ids[]=')).then(function(x){return x.json()}).then(function(j){P={};j.data.forEach(function(x){P[x.id]=x});fill(r)}).catch(function(){if(asked<3)setTimeout(function(){var k=asked;asked=0;ask(r);asked=k+1},4000)})}
/* adhan times, worked out in the page: Fajr 18, Isha 17, Asr shadow 2, Maghrib 1 minute after sunset, Doveton */
function salah(d){var p=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(d).split('-').map(Number),R=Math.PI/180,la=-37.9935,ln=145.2366,t0=Date.UTC(p[0],p[1]-1,p[2]),o={};
function sun(t){var n=t/864e5+2440587.5-2451545,g=(357.529+.98560028*n)*R,m=280.459+.98564736*n,L=(m+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-36e-8*n)*R,a=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R,q=((m-a)%360+540)%360-180;return [Math.asin(Math.sin(e)*Math.sin(L)),q*4]}
function at(f,g){var t=t0+g*36e5,k=5;while(k--){var s=sun(t),noon=t0+(720-ln*4-s[1])*6e4;t=noon+f(s[0])}return t}
function ang(a,sg){return function(d){var c=(-Math.sin(a*R)-Math.sin(la*R)*Math.sin(d))/(Math.cos(la*R)*Math.cos(d));return sg*Math.acos(Math.max(-1,Math.min(1,c)))/R*24e4}}
function asr(d){var h=Math.atan(1/(2+Math.tan(Math.abs(la*R-d))));return ang(-h/R,1)(d)}
[['Fajr',ang(18,-1),-6],['Dhuhr',function(){return 0},2],['Asr',asr,6],['Maghrib',ang(.833,1),9],['Isha',ang(17,1),11]].forEach(function(x){o[x[0]]=new Intl.DateTimeFormat('en-US',{timeZone:TZ,hour:'numeric',minute:'2-digit'}).format(new Date(Math.round(at(x[1],x[2])/6e4+(x[0]==='Maghrib'?1:0))*6e4)).replace(/\s?[AP]M/,'')});return o}
window.__pgccSalah=salah;
function times(r){var k=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(new Date(now()));if(r.__k===k)return;r.__k=k;var o=salah(new Date(now()));each(r,'[data-s]',function(b){b.textContent=o[b.dataset.s]||''})}
function fill(r){dates(r);times(r);ask(r);prices(r)}
function run(){if(!home())return;hoist();var h=D.querySelector('.pgh');if(!h)each(D,'main .pgu',function(x){if(x.shadowRoot.getElementById('hm')){x.classList.add('pgh');h=x}});if(h)fill(h.shadowRoot)}
run();new MutationObserver(function(){if(home())hoist()}).observe(D.documentElement,{childList:true,subtree:true});(window.__pgEvery||setInterval)(run,150)})();

/* PGCC computer header (30 Dec 2026): on computers (1024px and wider) the logo sits on the left with Square's own search box open beside it, a WhatsApp button and the cart, and the menu row is set closer together so Hijabs, Women, Men, Prayer and Gifts fit in front of "More". Once the page is scrolled, Square's small green bar shows as before. Phones have their own block ("open search box on phones"). The header space (140px) is kept from the start, so nothing jumps; the inline Tracking tools codes hold the same number. */
(function(){if(window.__pgccHead)return;window.__pgccHead=1;var D=document,T='header .header__top:not(.header__sticky)',N='header .nav--desktop .nav__main',s=D.createElement('style');s.id='pgcc-head';
s.textContent='.nav--desktop a[href*="/shop/barakah-deals/"].nav__link{background:#c9a227!important;color:#1f3a2e!important;font-weight:800!important;padding:5px 14px!important;border-radius:20px!important}@media(min-width:1024px){header:has(+ main){min-height:140px!important}'
+T+'{padding:14px 0 0!important;margin:0!important;align-items:center!important;flex-wrap:nowrap!important;gap:28px}'
+T+' .header__hamburger{display:none!important}'
+T+' .header__logo{flex:0 0 auto!important;width:auto!important;min-width:80px;min-height:80px;order:0}'+T+' .header__logo img{width:80px!important;height:80px!important;max-width:none!important;max-height:none!important}'
+T+' .search__wrap{position:static!important;visibility:visible!important;opacity:1!important;transform:none!important;order:1;flex:1 1 auto!important;width:auto!important;height:48px!important;padding:0!important;display:flex!important;justify-content:center!important;align-items:center}'
+T+' .search-bar__wrap{visibility:visible!important;opacity:1!important;transform:none!important;width:100%!important;max-width:700px!important;margin:0!important;flex:0 1 700px!important}'
+T+' .search-bar{width:100%!important;max-width:none!important}'+T+' .search-bar input:placeholder-shown~span:last-child{display:none!important}'
+T+' .search-bar__icon--close,'+T+' .header__search{display:none!important}'
+T+' .header__icons{order:2;flex:0 0 auto!important;width:auto!important;min-width:199px;display:flex;justify-content:flex-end;visibility:visible!important;opacity:1!important}'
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

/* PGCC accessibility: readable text on dark sections, frame titles, pinch zoom (14 Nov 2026) */
(function(){if(window.__pgccA11y)return;window.__pgccA11y=1;var D=document;
function rgb(s){return (s.match(/[\d.]+/g)||[0,0,0]).map(Number)}
function lum(c){var a=c.slice(0,3).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function rat(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function opaque(s){var m=rgb(s.backgroundColor);return s.backgroundColor!=='transparent'&&(m.length<4||m[3]>.9)}
function secBg(el){var p=el;while(p){var s=getComputedStyle(p);if(opaque(s))return rgb(s.backgroundColor);p=p.parentElement}return [255,255,255]}
function fix(root,w,outer){[].forEach.call(root.querySelectorAll('*'),function(el){if(el.dataset.pgc)return;if(![].some.call(el.childNodes,function(t){return t.nodeType===3&&t.textContent.trim()}))return;var cs=w.getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')return;var bg=null,q=el;while(q){var s=w.getComputedStyle(q);if(s.backgroundImage!=='none')return;if(opaque(s)){bg=rgb(s.backgroundColor);break}q=q.parentElement}if(!bg)bg=outer;var c=rgb(cs.color),sz=parseFloat(cs.fontSize),big=sz>=24||(sz>=18.6&&+cs.fontWeight>=700),need=big?3.1:4.6;if(rat(c,bg)>=need)return;var n;if(lum(bg)<.2){n=el.closest('a')?[233,196,106]:[243,235,216]}else{n=c.slice(0,3);for(var i=0;i<20&&rat(n,bg)<need;i++)n=n.map(function(v){return Math.round(v*.85)})}el.style.setProperty('color','rgb('+n.join(',')+')','important');el.dataset.pgc=1})}
function run(){var m=D.querySelector('meta[name=viewport]');if(m&&/maximum-scale|user-scalable/.test(m.content))m.content='width=device-width, initial-scale=1';
D.querySelectorAll('iframe').forEach(function(f){var d;try{d=f.contentDocument}catch(e){}if(!f.title){var h=d&&d.querySelector('h1,h2,h3');f.title=h?h.textContent.trim().slice(0,60):'PGCC Islamic Store'}if(d&&d.body&&f.offsetHeight)fix(d.body,f.contentWindow,secBg(f.parentElement))});
D.querySelectorAll('.pgu').forEach(function(h){if(h.shadowRoot)fix(h.shadowRoot,window,secBg(h.parentElement))})}
[0,1000,2000,3500,5000,7000,10000,14000,20000].forEach(function(d){setTimeout(run,d)})})();

/* PGCC white behind product pictures (27 Nov 2026): pictures with see-through backgrounds (e.g. Purityfic) showed black on dark backgrounds. */
(function(){if(document.getElementById('pgcc-img-white'))return;var st=document.createElement('style');st.id='pgcc-img-white';st.textContent='.figure__image img,.carousel__image img,.product-gallery img{background:#fff}';(document.head||document.documentElement).appendChild(st)})();

/* pgcc-card-titles (27 Nov 2026): product names on product cards at 14px, max 4 lines, so cards line up. */
(function(){if(document.getElementById('pgcc-card-titles'))return;var st=document.createElement('style');st.id='pgcc-card-titles';st.textContent='.product-group__text .w-product-title{font-size:14px!important;line-height:1.3!important;display:-webkit-box!important;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;min-height:5.2em}.product-group__link .badge-row{display:flex!important;flex-direction:column-reverse!important;align-items:flex-start!important;gap:4px}';(document.head||document.documentElement).appendChild(st)})();

/* PGCC bakhoor smoke: curling smoke from electric burners on the Bakhoor Burners category page */
(function(){
 try{
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(window.__pgccSmoke)return;window.__pgccSmoke=1;
 // [product link pattern, x, y] = where the smoke starts, as a share of the picture width/height
 var O=[[/electric-rechargeable-bakhoor-burner-black-gunmetal/,.50,.06],[/electric-rechargeable-bakhoor-burner-silver-gunmetal/,.50,.04],
 [/^(?!.*mini-portable).*portable-rechargeable-electric-bakhoor-burner-black\//,.53,.12],[/portable-rechargeable-electric-bakhoor-burner-green/,.49,.12],
 [/portable-rechargeable-electric-bakhoor-burner-pink/,.49,.32],[/portable-rechargeable-electric-bakhoor-burner-rose-gold/,.49,.33],
 [/with-comb-top-black/,.34,.07],[/comb-top-blush-pink/,.35,.07],[/3-in-1-portable-rechargeable/,.70,.09],
 [/ornate-tower-usb-electric/,.82,.06],[/tower-bakhoor-incense-burner-black-gunmetal/,.53,.08],[/tower-bakhoor-incense-burner-silver-grey/,.50,.10],
 [/rotational-rechargeable/,.66,.40],[/dual-heads/,.50,.21],[/mini-portable-rechargeable/,.745,.38],[/sq-600-car-bakhoor-burner-quran-speaker-app-control/,.75,.31],[/sq-600/,.76,.07],[/sq-209p/,.72,.30]];
 var cards=[];
 function add(wrap){if(wrap.__smoke)return;var a=wrap.querySelector('a[href*="/product/"]')||wrap.closest('a[href*="/product/"]');if(!a)return;
  var o=null;for(var i=0;i<O.length;i++)if(O[i][0].test(a.href)){o=O[i];break}if(!o)return;wrap.__smoke=1;
  var fig=wrap.querySelector('.figure__aspect-ratio')||wrap;if(getComputedStyle(fig).position==='static')fig.style.position='relative';
  var c=document.createElement('canvas');c.className='pgcc-smoke';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2';fig.appendChild(c);
  var s={c:c,x:c.getContext('2d'),vis:false,fig:fig,ox:o[1],oy:o[2],seed:Math.random()*100};cards.push(s);
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){s.vis=e[0].isIntersecting;if(s.vis)go()}).observe(fig);else{s.vis=true;go()}}
 var on=0;function go(){if(!on){on=1;requestAnimationFrame(step)}}
 function scan(){if(!/\/shop\/bakhoor-burners\//.test(location.pathname))return;var w=document.querySelectorAll('.product-image__link-wrapper');for(var i=0;i<w.length;i++)add(w[i])}
 function strand(x,ox,oy,hmax,t,j,seed,w,k){var pts=[],h,i;
  for(h=0;h<hmax;h+=2){var A=w*0.012*(1+h/hmax*3);pts.push([ox+A*Math.sin(0.06*h-t*1.6+j*2.1+seed)+0.5*A*Math.sin(0.13*h-t*2.3+j+seed*2)+(j-1)*h*0.04,oy-h,h])}
  for(i=1;i<pts.length;i++){h=pts[i][2];var al=k*(j==0?0.48:0.28)*Math.min(1,h/10)*Math.pow(1-h/hmax,1.3);
   x.strokeStyle='rgba(115,115,120,'+al+')';x.lineWidth=(0.8+h*0.035)*(k<1?4:1);x.beginPath();x.moveTo(pts[i-1][0],pts[i-1][1]);x.lineTo(pts[i][0],pts[i][1]);x.stroke()}}
 function step(ts){var t=ts/1000,any=0;
  for(var n=0;n<cards.length;n++){var s=cards[n];if(!s.vis||!s.c.isConnected)continue;any=1;
   var w=s.fig.clientWidth,h=s.fig.clientHeight,d=window.devicePixelRatio||1;if(!w||!h)continue;
   if(s.c.width!==Math.round(w*d)){s.c.width=Math.round(w*d);s.c.height=Math.round(h*d)}
   var x=s.x;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.lineCap='round';
   var ox=w*s.ox,oy=h*s.oy,hmax=Math.min(oy+10,h*0.45),j;
   x.filter='blur(5px)';for(j=0;j<3;j++)strand(x,ox+(j-1)*w*0.008,oy,hmax*(j==0?1:0.8),t,j,s.seed,w,0.35);
   x.filter='blur(1.4px)';for(j=0;j<3;j++)strand(x,ox+(j-1)*w*0.008,oy,hmax*(j==0?1:0.8),t,j,s.seed,w,1);
   x.filter='none'}
  if(any)requestAnimationFrame(step);else on=0}
 var sq=0;scan();new MutationObserver(function(){if(!sq)sq=requestAnimationFrame(function(){sq=0;scan()})}).observe(document.body,{childList:true,subtree:true});
 }catch(e){}
})();

/* pgcc-btt: back-to-top button + product card hover lift (Ilyas, 2 Dec 2026) */
(function(){try{if(document.getElementById('pgcc-btt'))return;
var s=document.createElement('style');s.id='pgcc-btt-css';
s.textContent='@media (hover:hover) and (pointer:fine){.content-grid .product-group{transition:transform .2s ease,box-shadow .2s ease;border-radius:10px}.content-grid .product-group:hover{transform:translateY(-5px);box-shadow:0 12px 26px rgba(31,58,46,.16)}}'
+'#pgcc-btt{position:fixed;right:16px;bottom:20px;z-index:99990;width:46px;height:46px;border-radius:50%;border:0;padding:0;background:#1F3A2E;color:#E9C46A;box-shadow:0 4px 14px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .25s,transform .25s,visibility .25s,bottom .3s}'
+'#pgcc-btt.on{opacity:1;visibility:visible;transform:none}#pgcc-btt:hover{background:#2c5241}'
+'body:has(#pgcc-app.show):not(:has(#pgcc-cartbar.on)) #pgcc-btt{bottom:calc(var(--pgb,0px) + var(--pga,80px) + 20px)}'
+'@media (prefers-reduced-motion:reduce){#pgcc-btt,.content-grid .product-group{transition:none}}';
document.head.appendChild(s);
function add(){if(!document.body||document.getElementById('pgcc-btt'))return;
var b=document.createElement('button');b.id='pgcc-btt';b.type='button';b.setAttribute('aria-label','Back to top');b.title='Back to top';
b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l-7 7m7-7l7 7M12 5v14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
b.addEventListener('click',function(){var r=window.matchMedia('(prefers-reduced-motion:reduce)').matches;window.scrollTo({top:0,behavior:r?'auto':'smooth'})});
document.body.appendChild(b);
var t=0;function chk(){t=0;var on=window.scrollY>window.innerHeight*1.2&&!/\/(checkout|cart)/.test(location.pathname);b.classList.toggle('on',on)}
window.addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(chk)},{passive:true});chk()}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add)}catch(e){}})();

/* pgcc-nojump-all (7 Dec 2026): stop page jumps seen in Clarity. Phones: keep 85px for the header on every page (search page header grew 0 > 59 > 85px). Homepage: the 4 'Featured items' rows start ~110px tall and grow to ~470-570px when products load, pushing everything below down; hold them at their smallest measured height (phones 467+, 768px 511+, desktop 525+). Re-measure if homepage featured rows change. */
(function(){if(window.__pgccNJ2)return;window.__pgccNJ2=1;
var s=document.createElement('style');s.id='pgcc-nojump-all';
s.textContent='@media (max-width:480px){header:has(+ main){min-height:85px}}html.pg-home main .featured-products-carousel{min-height:465px}@media (min-width:768px){html.pg-home main .featured-products-carousel{min-height:505px}}@media (min-width:1200px){html.pg-home main .featured-products-carousel{min-height:520px}}';
(document.head||document.documentElement).appendChild(s);
function chk(){var p=location.pathname.replace(/\/+$/,'');document.documentElement.classList.toggle('pg-home',p===''||p==='/home')}
chk();window.__pgEvery(chk,500)})();
;/* pgcc-clarity: Microsoft Clarity analytics (project zomz2n5qsf, added 6 Dec 2026; loads after the page has finished loading since 11 Dec 2026) */
(function(){function go(){(function(c,l,a,r,i,t,y){if(c.__pgccClarity)return;c.__pgccClarity=1;c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zomz2n5qsf");}function later(){'requestIdleCallback' in window?requestIdleCallback(go,{timeout:5000}):setTimeout(go,3000)}if(document.readyState==='complete')later();else window.addEventListener('load',later)})();

/* PGCC footer: WhatsApp, Google Maps, Bing, Apple Maps in the social icons row */
(function(){
  var L=[
   ['wa','Chat with us on WhatsApp','https://wa.me/61402301235','#25D366','#fff','<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2s.2-1.1.1-1.2l-.4-.2z"/>'],
   ['g','Find us on Google Maps','https://maps.google.com/maps?cid=4054521857712241596','#fff','','<path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/>'],
   ['b','Find us on Bing Maps','https://www.bing.com/maps?q=PGCC+Islamic+Store+9-11+Green+St+Doveton+VIC+3177','#0F7CC4','#fff','<path d="M6 2.5l3.6 1.3v13l5.1-3-2.5-1.2-1.6-3.9 8.1 2.8v4.1L9.6 21.5 6 19.5z"/>'],
   ['a','Find us on Apple Maps','https://maps.apple.com/?q=PGCC+Islamic+Store&address=9-11+Green+St,+Doveton+VIC+3177&ll=-37.9984512,145.233078','#000','#fff','<path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5s1.7-.8 3.3-.8 2 .8 3.4.8 2.2-1.2 3-2.5a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.4-4.1zM13.9 5c.7-.8 1.2-2 1-3.2a4.4 4.4 0 0 0-2.9 1.5 4.1 4.1 0 0 0-1 3.1c1.1.1 2.2-.6 2.9-1.4z"/>']
  ];
  function add(){
    var row=document.querySelector('footer .social-icons');
    if(!row||row.querySelector('.pgcc-si'))return;
    var as=[].slice.call(row.querySelectorAll('a'));if(!as.length)return;
    var box=as[0].parentElement;
    var s0=as[0].querySelector('svg');
    var r0=s0&&s0.getBoundingClientRect();if(!r0||r0.width<5)return;
    var sz=Math.round(r0.width);
    var mg=getComputedStyle(s0).margin||'0 4px';
    box.style.cssText+=';display:flex;flex-wrap:wrap;align-items:center;justify-content:center';
    L.forEach(function(x){
      var a=document.createElement('a');a.className='pgcc-si';a.href=x[2];a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',x[1]);a.title=x[1];
      a.style.cssText='display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;width:'+sz+'px;height:'+sz+'px;background:'+x[3]+';color:'+(x[4]||'inherit')+';margin:'+mg;
      var i=Math.round(sz*.62);
      a.innerHTML='<svg viewBox="0 0 24 24" width="'+i+'" height="'+i+'" aria-hidden="true" fill="currentColor">'+x[5]+'</svg>';
      box.appendChild(a);
    });
  }
  var n=0;var iv=setInterval(function(){add();if(++n>12)clearInterval(iv);},2500);
  if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add);
})();

/* PGCC footer sign-up: also joins the Brevo pop-up form, so footer sign-ups get the WELCOME5 welcome email. Square still saves the address as before. */
(function(){
  var U='https://63082bf9.sibforms.com/serve/MUIFAJ9lzuKiVaNHS8KmwOW8Ed5KdUbAN2bflRDMkyHJB-lXQxtNRaSEE5SR5SOuVocxHhgq0qFnO7BiQUrm-iL2iQBqYnYdVH3Xm7dJOgVKdZC-CEQw6WiRFWdzouhLnw1ebzhGhwJYYXIpQT5O_EADeyRtEyKyH58ru00-ifg8TRXUBnYdDzqknCdArcrLYbPEg1Wv12uMHTHCAw==';
  var sent={};
  document.addEventListener('submit',function(e){
    try{
      var f=e.target;if(!f||!f.closest||!f.closest('footer'))return;
      var i=f.querySelector('input[type="email"]');if(!i)return;
      var m=i.value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)||sent[m.toLowerCase()])return;
      sent[m.toLowerCase()]=1;
      fetch(U+'?isAjax=1',{method:'POST',mode:'no-cors',keepalive:true,body:new URLSearchParams({EMAIL:m,email_address_check:'',locale:'en'})}).catch(function(){delete sent[m.toLowerCase()]});
    }catch(x){}
  },true);
})();

/* PGCC January Deals 2027 (24 Dec 2026, shortened 30 Dec): from 12 AM Melbourne time on 1 Jan 2027 "December Deals" (category list, page title, menus) reads "January Deals", and from 1 Feb "Barakah Deals". The homepage's own deal card changes by its data-from / data-to dates in the homepage box. Delete this block once the category is renamed in Square. */
(function(){if(window.__pgccJan)return;window.__pgccJan=1;
var S=Date.parse('2027-01-01T00:00:00+11:00'),E=Date.parse('2027-02-01T00:00:00+11:00'),D=document;
if(Date.now()>E+2592e6)return;
function names(to){if(D.title.indexOf('December Deals')>-1)D.title=D.title.replace('December Deals',to);if(!D.body)return;var w=D.createTreeWalker(D.body,4),t;while(t=w.nextNode())if(t.data.trim()==='December Deals')t.data=t.data.replace('December Deals',to)}
function run(){var n=Date.now();if(n<S)return;names(n<E?'January Deals':'Barakah Deals')}
var k=0,q=setInterval(function(){try{run()}catch(e){}if(++k>150)clearInterval(q)},100);
(window.__pgEvery||setInterval)(run,1000);
})();

/* pgcc-late-1jan (1 Jan 2027): Contact, FAQ and About pages show Friday closing at 10:30 pm for 1 January 2027 only, and the open/closed sign stays open until 10:30 pm. Stops by itself at midnight (Melbourne time); delete afterwards. */
(function(){if(window.__pgccLate1)return;window.__pgccLate1=1;
var S=Date.parse('2027-01-01T00:00:00+11:00'),E=S+864e5,X=S+21.5*36e5,C=S+22.5*36e5;if(Date.now()>=E)return;
function fix(d){if(!d||!d.body)return;var w=d.createTreeWalker(d.body,4),a=[],t,i,n=Date.now();while(t=w.nextNode())if(t.data.trim())a.push(t);
for(i=0;i<a.length-1;i++){if(a[i].data.trim()!=='Friday')continue;var x=a[i+1].data.trim();
if(x==='12pm – 9:30pm')a[i+1].data='12pm – 10:30pm';
else if(x==='12:00 pm'&&a[i+3]&&a[i+2].data.trim()==='-'&&a[i+3].data.trim()==='9:30 pm')a[i+3].data=a[i+3].data.replace('9:30 pm','10:30 pm')}
if(n>=X&&d.getElementById('hrs')){var b=d.getElementById('st'),y=d.getElementById('stt'),o=n<C,m=o?'Open now':'Closed now';if(b&&b.classList.contains('open')!==o)b.classList.toggle('open',o);if(y&&y.textContent!==m)y.textContent=m}}
function run(){var n=Date.now();if(n<S||n>=E||!/^\/(contact-us|faq|about)\/?$/.test(location.pathname))return;fix(document);
document.querySelectorAll('iframe').forEach(function(f){try{fix(f.contentDocument)}catch(e){}})}
run();(window.__pgEvery||setInterval)(run,1000);
})();

/* PGCC cart shipping (26 Dec 2026): Square's cart shows "Estimated shipping $0.00" before the address is known. Shows "From $15" or "Free" instead. Pickup orders have no shipping line, so nothing changes there. If shipping prices change, update LOW and FREE here too. */
(function(){if(window.__pgccCartShip)return;window.__pgccCartShip=1;
var LOW=15,FREE=250,P='data-pg-ship',N='data-pg-shipnote',D=document;
var s=D.createElement('style');s.id='pgcc-cart-ship';
s.textContent='.subtotal-line-item-price['+P+']{font-size:0!important;line-height:0!important}.subtotal-line-item-price['+P+']::after{content:attr('+P+');display:block;font-size:14px;line-height:22px;white-space:nowrap}'
+'.subtotal-line-item['+N+']::after{content:attr('+N+');grid-column:1/-1;margin-top:-6px;font-size:12px;line-height:18px;opacity:.9}';
(D.head||D.documentElement).appendChild(s);
function num(t){t=String(t).replace(/\s/g,'');var m=t.match(/([\d,]+\.\d\d)/);return m?(/^[-\u2212(]/.test(t)?-1:1)*parseFloat(m[1].replace(/,/g,'')):NaN}
function set(e,a,v){if(v==null){if(e.hasAttribute(a))e.removeAttribute(a)}else if(e.getAttribute(a)!==v)e.setAttribute(a,v)}
function run(){if(!/\/cart\/?$/.test(location.pathname))return;
D.querySelectorAll('.order-subtotals').forEach(function(box){var sub=NaN,net=NaN,open=true;
box.querySelectorAll('.subtotal-line-item').forEach(function(r){
var l=r.querySelector('.subtotal-line-item-label'),p=r.querySelector('.subtotal-line-item-price');if(!l||!p)return;
var t=l.textContent.trim(),v=num(p.textContent),show=null,note=null;
if(/^subtotal/i.test(t)){sub=net=v}
else if(/^estimated shipping$/i.test(t)){open=false;
if(v===0&&sub>0){
if(net>=FREE){show='Free';note='Standard shipping. Express Post costs extra.'}
else if(sub>=FREE){show='At checkout';note='Standard shipping is free on orders of $'+FREE+' or more.'}
else{show='From $'+LOW;note='Added at checkout. Spend $'+(FREE-net).toFixed(2).replace(/\.00$/,'')+' more for free shipping.'}}}
else if(open&&v<0)net+=v;
set(p,P,show);set(r,N,note)})})}
var mo;function go(){run();if(!mo&&D.body&&window.MutationObserver&&/\/cart\/?$/.test(location.pathname)){mo=new MutationObserver(run);mo.observe(D.body,{childList:true,subtree:true,characterData:true})}}
go();(window.__pgEvery||setInterval)(go,500);
})();

/* PGCC gold Add to Cart on computers (Dec 2026): full-width, website gold with dark green text. Sold-out buttons and phones stay as they are. */
(function(){if(document.getElementById('pgcc-cart-gold'))return;
var S='section.add-to-cart__wrapper ',W=S+'.add-to-cart-button__wrapper',B=S+'.cart-button:is(:not(:disabled),:has(span.icon))';
var s=document.createElement('style');s.id='pgcc-cart-gold';
s.textContent='@media(min-width:768px){'+W+':has(.cart-button:not(:disabled)),'+W+':has(.cart-button span.icon){width:100%!important}'
+B+'{width:100%!important;--color-main:#e9c46a!important;--color-contrast:#1f3a2e!important;--color-hover:#f1d488!important;--color-active:#d9b050!important;--color-focus:#e9c46a80!important}'
+B+'>span+span{opacity:.85!important}}';
(document.head||document.documentElement).appendChild(s);
})();

/* PGCC search spelling help (Dec 2026): common misspellings and other spellings find the right products. T = words that find nothing by themselves (swapped anywhere in a search). P = whole searches that found the wrong things. V = words used to guess when a search still finds nothing. Customers can always choose "Search for exactly". Test a word on the live search before adding it. */
(function(){if(window.__pgccSpell)return;window.__pgccSpell=1;
var T={},P={},X={},D=document,R,L='',busy='',Z='',W='pgcc-spell';
function add(o,s){s.split(';').forEach(function(g){var a=g.split('=');a[1].split(',').forEach(function(w){o[w]=a[0]})})}
add(T,'quran=qoran,quaran,qurran,quoran,qran,qruan,quarn,alquran,مصحف,قران,القران;tasbih=tasbeh,tesbih,tasbhi,rosary,سبحة,مسبحة;thobe=thaub,toub,thoub,thowb,ثوب;jubbah=jubah;abaya=abayah,abbaya,abaia,عباية;jilbab=jilbaab;niqab=niqaab,nikab;khimar=khimaar;hijab=hijaab,hejab,hijb,hjab,hijap,حجاب;hijab cap=underscarf,bonnet;miswak=sewak,meswak,misvak,sewaak,siwaak,مسواك,سواك;prayer mat=musala,sejadah,sajjada,سجادة;bakhoor=bakhour,bukhour,bakhur,bahoor,bokhoor,bakhor,bukhur,bakoor,بخور;bakhoor burner=mabkhara,mubkhara,mabkhra,مبخرة;oud=ood,aoud,عود;attar=ator,atar,ittr,etr;perfume=purfume,prefume,perfune,perfom,pufume,cologne,عطر,عطور;vanilla=vanila,vannila;lattafa=lataffa,lattaffa,latiffa,lattfa;khamrah=kamrah,kamra,khamarah,kamarah,khumrah;kufi=koofi,kofi;prayer cap=topee,kopiah,taqiyah,skullcap;ihram=ihraam,ehram,ahram,ahraam,احرام;zam zam=zumzum,zamzum,زمزم;henna=hena,heena;kohl=kajal,khol,kohal;shemagh=shmagh,schemagh,shumagh;keffiyeh=keffiyah,kuffiyeh,kufiya,kefiyeh,keffiah,kaffiyeh,kefiyya,kuffiyah;ramadan=ramazan,ramzan,ramdan,raman,ramadaan,ramadam,رمضان;decoration=decoraton,decration,decoraion;azan=azaan,adhaan,adan;clock=clok;black seed=blackseed,kalonji;bukhari=bokhari;tafsir=تفسير;kathir=katheer,kasir,kaseer;surah=surat;juz=juzz;yaseen=yaasin;salah=solat;wudu=wuduh,wudhu,wuzu;khuff=khuffain;umrah=ummrah,omrah,umrha;gelatin=geletin;marshmallow=marshmellow,marshmello;ajwa=ajwah;majdool=medjool,medjoul;dates=تمر;deodorant=deoderant,deodrant;freshener=freshner,fresner,freshnr;keychain=keyring;bracelet=braclet,braselet;palestine=palastine,palestein,falasteen;kaaba=kabba,ka\'bah;madinah=medinah,madeena;makkah=meccah,makah;collagen=colagen,collagin,collegen;ibrahim=ibrihim;baqarah=bakara,baqra,bakarah;musk=مسك;incense=insense,incence,insence;charcoal=charcol;nikah=nikkah;tawheed=tauheed;fiqh=fikh,fiqah;dhikr=thikr,dikr;balloon=baloon;lantern=fanous,fanoos,lanturn;calendar=callendar;dua=duaa,doa;ayatul kursi=ayatalkursi;kursi=qursi;honey=عسل;build=bulid;seed=seef,sead');
add(P,"quran=koran,qur'an,quraan;tasbih=tasbeeh,tasbee,misbaha,subha;prayer mat=musalla,musallah,sajadah,sajada,janamaz,jaynamaz,jai namaz,namaz mat,prayer rug,prayer carpet,pray mat,praying mat,prayer matt,سجادة صلاة;hijab=headscarf,head scarf;miswak=miswaak;attar=itar;prayer cap=topi,hat,mens hat,muslim hat,islamic hat,prayer hat,kufi hat,skull cap,islamic cap,namaz cap;bakhoor=bukhoor;lattafa=latafa;henna=mehendi,mehandi;kohl=surma;ramadan=ramadhan;azan=athan;azan clock=adhan clock,athan clock,mosque clock;ayatul kursi=ayat al kursi,ayat ul kursi,ayat kursi;dua=du'a;hadith=hadeeth,hadees;surah=soorah;salah=salaah,namaz;kaaba=kaba,kabah;quick light charcoal=coal,magic coal,bakhoor coal;two-piece prayer set=prayer dress,prayer garment,prayer gown;marshmallow=marsh mallow;quran stand=حامل مصحف;gelatin=gelatin powder");
var V='abaya activity afnan ajmal ajwa arabic attar ayatul azan bakhoor balloon banner baqarah beard belt black book bracelet bukhari burner calendar candle capsules charcoal chiffon children chocolate clock coffee collagen colour conditioner counter crystal darussalam dates decoration deodorant dhikr digital dua english freshener garland gelatin gift goodword greeting gummies hadith hajj halal haramain hemani henna hijab honey hoodie ibrahim ihram incense iqra islamic jersey jilbab juz kaaba keychain keffiyeh khamrah khimar kids kohl kufi kursi lantern lattafa learning lollies madinah magnet makkah manuka marshmallow miswak modal mosque muhammad musk muslim niqab ornament palestine perfume pillow pleated prayer prophet puzzle qaidah quran ramadan ring sahih salah seed seerah shampoo shemagh soap socks speaker spray sticker stories sunnah surah surrati tafsir tajweed tasbih thobe translation transliteration turmeric umrah vanilla vitamins water wedding women wudu yara yaseen zaafaran zikr'.split(' ');
function norm(q){return String(q||'').toLowerCase().replace(/[\u2018\u2019\u02bc\x60\u00b4]/g,"'").replace(/[\u064b-\u0652]/g,'').replace(/[\u0622\u0623\u0625]/g,'\u0627').replace(/[.,!?"\u201c\u201d]/g,' ').replace(/\s+/g,' ').trim()}
function one(o,w){return o.hasOwnProperty(w)?o[w]:/s$/.test(w)&&o.hasOwnProperty(w.slice(0,-1))?o[w.slice(0,-1)]:''}
function swap(n,f){var a=n.split(' ').map(function(w){return f(w)||w}).join(' ').split(' ');return a.filter(function(w,i){return w!==a[i-1]||w==='zam'}).join(' ')}
function fix(q){var n=norm(q),r=one(P,n)||swap(n,function(w){return one(T,w)});return r===n?'':r}
function dist(a,b){var i,j,p=[],c=[],o;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){o=c;c=[i];for(j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],o[j-2]+1)}var t=p;p=c;c=t}return p[b.length]}
function near(w){if(w.length<4||/[^a-z]/.test(w))return'';var m=w.length>7?2:1,b='',d,k=m+1;V.forEach(function(v){if(Math.abs(v.length-w.length)<=m&&v[0]===w[0]&&(d=dist(w,v))<k&&d){k=d;b=v}});return b}
function nop(){}
function on(r){return/\/s\/search\/?$/.test(r.path)}
function exact(r){return!!(r.query.exact||X[norm(r.query.q)])}
function goto(f,t,g){var q={q:t,typed:f.trim()};if(g)q.guess='1';return{path:'/s/search',query:q}}
function look(r){if(!on(r)||!r.query.q||r.query.typed)return;if(r.query.exact){X[norm(r.query.q)]=1;return}if(exact(r))return;var t=fix(r.query.q);return t&&goto(r.query.q,t)}
/* the drop-down under the search box */
try{var O=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){try{if(typeof u==='string'&&/\/products\?.*[?&]q=/.test(u)){L=u;if(/sort_by=term_position/.test(u)){var z=new URL(u),t=fix(z.searchParams.get('q'));if(t){z.searchParams.set('q',t);arguments[1]=z.href}}}}catch(e){}return O.apply(this,arguments)}}catch(e){}
function count(q){var u=L||(performance.getEntriesByType('resource').map(function(e){return e.name}).filter(function(n){return/\/products\?.*[?&]q=/.test(n)}).pop());if(!u)return Promise.reject();u=new URL(u);u.searchParams.set('q',q);u.searchParams.set('page','1');u.searchParams.set('per_page','1');return fetch(u.href).then(function(r){return r.json()}).then(function(j){return j.meta.pagination.total})}
/* nothing found: try the closest words we sell */
function guess(r){var q=r.query.q,n=norm(q);if(busy===n)return;busy=n;var w=n.split(' ');if(w.length>6)return;
Promise.all(w.map(function(x){return count(x).then(function(c){return one(P,x)||(c?x:near(x)||x)})})).then(function(a){var t=a.join(' ');if(t===n)return;return count(t).then(function(c){var k=R.currentRoute;if(c&&on(k)&&k.query.q===q&&!k.query.exact)R.replace(goto(q,t,1),nop,nop)})}).catch(function(){})}
function note(){var r=R.currentRoute,p=D.getElementById(W);if(!on(r)||!r.query.typed){if(p)p.remove();return}
var h=[].slice.call(D.querySelectorAll('h1,h2')).filter(function(e){return e.offsetParent&&/results (for|were)/i.test(e.textContent)})[0];if(!h)return;
var k=r.query.typed+'|'+r.query.q;if(p&&p.dataset.k===k&&p.previousElementSibling===h)return;if(p)p.remove();
p=D.createElement('p');p.id=W;p.dataset.k=k;p.style.cssText='margin:8px 0 0;font-size:15px;line-height:1.5';
if(r.query.guess)p.textContent='Nothing found for \u201c'+r.query.typed+'\u201d, so here is the closest match.';
else{p.append('You typed \u201c'+r.query.typed+'\u201d. ');var a=D.createElement('a');a.href='/s/search?q='+encodeURIComponent(r.query.typed)+'&exact=1';a.textContent='Search for exactly that';a.style.cssText='color:inherit;text-decoration:underline;font-weight:600';p.appendChild(a)}
h.after(p)}
function run(){if(!R){var a=D.getElementById('app');R=a&&a.__vue__&&a.__vue__.$router;if(!R)return;
R.beforeEach(function(t,f,n){var g;try{g=look(t)}catch(e){}if(g)n(g);else n()});
}
var c=R.currentRoute;if(!on(c)){busy=Z='';note();return}
var g=look(c);if(g&&Z!==c.query.q){Z=c.query.q;R.replace(g,nop,nop);return}
if(c.query.q&&!c.query.typed&&!exact(c)&&[].some.call(D.querySelectorAll('h1,h2'),function(e){return e.offsetParent&&/no results were found/i.test(e.textContent)&&e.textContent.indexOf(c.query.q.trim())>-1}))guess(c);
note()}
run();(window.__pgEvery||setInterval)(run,300);
})();
/* PGCC Ramadan Essentials link: a gold button under the intro on the Ramadan & Eid page only (Square builds a phone and a computer copy of the title, so it goes after each intro). */
(function(){if(window.__pgRam)return;window.__pgRam=1;var D=document,C='pgcc-ram',P='5IIHGBEAZSCGPVLH4H6AAX7P',s=D.createElement('style');
s.textContent='.pgcc-ram{display:flex;align-items:center;justify-content:space-between;gap:14px;max-width:650px;box-sizing:border-box;margin:14px 0 6px;padding:12px 18px;border-radius:12px;background:#e9c46a;color:#1f3a2e!important;text-decoration:none;font-size:14px;line-height:1.35;text-align:left}.pgcc-ram b{display:block;font-size:17px;font-weight:700}.pgcc-ram i{font-style:normal;font-size:26px;line-height:1}.pgcc-ram:hover{background:#f1d488}';
D.head.appendChild(s);
function run(){var on=location.pathname.indexOf('/'+P)>-1;
[].forEach.call(D.querySelectorAll('.'+C),function(a){var p=a.previousElementSibling;if(!on||!p||!p.matches('.pgi[data-i="'+P+'"]'))a.remove()});
if(on)[].forEach.call(D.querySelectorAll('.pgi[data-i="'+P+'"]'),function(p){var n=p.nextElementSibling;if(n&&n.classList.contains(C))return;
var a=D.createElement('a');a.className=C;a.href='/shop/ramadan-essentials/A4PZM6WE33UEM3UMPXPL5RJM';
a.innerHTML='<span><b>Shop Ramadan Essentials</b>Dates, Zam Zam, prayer mats &amp; tasbih</span><i aria-hidden="true">\u203a</i>';p.after(a)})}
new MutationObserver(run).observe(D.documentElement,{childList:true,subtree:true});run()})();
/* PGCC change pickup to shipping (27 Dec 2026): once a cart is set to pickup, Square's cart has no way back to shipping. Adds a "Change to shipping" button under the pickup details, using Square's own switch. Hidden when any item in the cart can't be shipped, and when the cart is already on shipping. The other way round (29 Dec 2026): a cart on shipping that holds a pickup-only item can't go on to payment, so it gets a "Change to pickup" button. */
(function(){if(window.__pgccToShip)return;window.__pgccToShip=1;
var D=document,C='pgcc-toship',busy=false,to='shipping',err='';
var s=D.createElement('style');s.id='pgcc-toship-css';
s.textContent='.'+C+'{margin-top:20px}.'+C+' button{display:block;box-sizing:border-box;width:100%;min-height:48px;padding:10px 16px;border:1px solid currentColor;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:14px;line-height:20px;cursor:pointer}.'+C+' button:hover{background:rgba(255,255,255,.1)}.'+C+' button[disabled]{opacity:.6;cursor:default}.'+C+' p{margin:8px 0 0;font-size:13px;line-height:18px}.'+C+' p:empty{display:none}';
(D.head||D.documentElement).appendChild(s);
function sq(){try{var a=D.querySelector('#app'),v=a&&a.__vue__,f=v&&v.$pinia&&v.$pinia._s.get('site/fulfillment'),m=v&&v.$store&&v.$store.state.shoppingCart.cartModel;
return f&&typeof f.updateFulfillmentSelection=='function'&&m&&m.order?{f:f,v:v,m:m}:null}catch(e){return null}}
function mode(q){return q.v.$store.getters['shoppingCart/cartModelFulfillment']}
/* Square keeps removed items in its cart model until the page reloads, so only count the items the cart still shows (by uid). */
function left(q){var i=q.m.order.items||[],e=D.querySelector('.cart-items'),L=e&&e.__vue__&&e.__vue__.items;
if(!Array.isArray(L)||!L.length||!L.every(function(x){return x&&x.uid}))return i;
var r=L.map(function(x){return i.filter(function(y){return y.uid===x.uid})[0]});return r.every(Boolean)?r:i}
function can(q){var i=left(q);return mode(q)==='pickup'&&!!q.m.shipping_store_location_id&&i.length>0&&i.every(function(x){return(x.fulfillment_options||[]).indexOf('shipping')>-1})}
function stuck(q){return mode(q)==='shipping'&&!!q.m.shipping_store_location_id&&left(q).some(function(x){var f=x.fulfillment_options||[];return f.indexOf('pickup')>-1&&f.indexOf('shipping')<0})}
function want(q){return can(q)?'shipping':stuck(q)?'pickup':''}
function paint(w){var b=w.firstChild,p=w.lastChild,t=(busy?'Changing to ':'Change to ')+to+(busy?'...':''),msg=err||(to==='pickup'?'An item in your cart is pickup only.':'');
if(b.textContent!==t)b.textContent=t;if(b.disabled!==busy)b.disabled=busy;if(p.textContent!==msg)p.textContent=msg}
function go(){var q=sq();if(busy||!q||!want(q))return;to=want(q);busy=true;err='';run();
var end=function(){var n=sq();busy=false;err=n&&mode(n)===to?'':'Sorry, that didn\u2019t work. Please try again.';run()};
var late=setTimeout(function(){if(busy)end()},20000);
Promise.resolve().then(function(){return q.f.updateFulfillmentSelection({selectedLocationId:q.m.shipping_store_location_id,fulfillmentType:to})}).then(function(){clearTimeout(late);end()},function(){clearTimeout(late);end()})}
function run(){if(!/\/cart\/?$/.test(location.pathname))return;
var q=sq(),n=q&&!busy?want(q):'',show=busy||!!n;
if(n&&n!==to){to=n;err=''}
if(!show)err='';
D.querySelectorAll('.cart-fulfillment-container').forEach(function(c){var box=c.parentNode,w=box.querySelector(':scope > .'+C);
if(!show){if(w)w.remove();return}
if(!w){w=D.createElement('div');w.className=C;var b=D.createElement('button'),p=D.createElement('p');b.type='button';b.addEventListener('click',go);p.setAttribute('role','status');w.appendChild(b);w.appendChild(p)}
if(w.parentNode!==box||w.previousElementSibling!==c)c.insertAdjacentElement('afterend',w);
paint(w)})}
var mo;function tick(){run();if(!mo&&D.body&&window.MutationObserver&&/\/cart\/?$/.test(location.pathname)){mo=new MutationObserver(run);mo.observe(D.body,{childList:true,subtree:true})}}
tick();(window.__pgEvery||setInterval)(tick,500);
})();

/* PGCC similar items on sale products (Dec 2026): Square fills "Similar Items" from every category a product is in, so a perfume in the deals category was shown with hijabs. For products in a SALE category this leaves the sale out of Square's own request and asks for items in stock. Same request, same number of items. SALE = sale categories (add the id of any new one here). SOFT = mixed groups and publishers, left out when the product also has a proper category. */
(function(){if(window.__pgSim)return;window.__pgSim=1;
var SALE=['G6Z7PSYIRN7Y6YSCKJDI4VBO','PKB7PYMFXBPM2O37QNUNQLWH'],
SOFT=['A4PZM6WE33UEM3UMPXPL5RJM','TOJY7FNKLPLC7II2DHR6VNDP','XYEJZWN6AP2NR6L5FTAVE57Z','BX4U26JWZTY4UDOQBNO4X4SQ','646NP44CBMBWD7DN45DXKV6Q','AVZKNSNZIXYG5VP5FTFYI6U6','HCYB5QUYX3JRR4WZIIJSM7YR','KJYGHVGJ3F3SUNDSAFQLBVID','TPGYCLHG6W342S7TZERZN47G','2PZTOIXIKPIUVBDE6RXNREO7','HULNIWP2TZ6Y76XLCGORLQ6L'],
S={},O=XMLHttpRequest.prototype.open;
window.__pgMixed=SALE.concat(SOFT); /* also used by the back links block */
function has(a){return function(c){return a.indexOf(c)>-1}}
function not(a){return function(c){return a.indexOf(c)<0}}
function pick(c){if(!c||!c.some(has(SALE)))return;c=c.filter(function(x){return /^[A-Z0-9]{24}$/.test(x)&&SALE.indexOf(x)<0});var h=c.filter(not(SOFT));if(h.length)c=h;return c.length&&c}
XMLHttpRequest.prototype.open=function(m,u){try{if(typeof u==='string'&&u.indexOf('/products')>0){
if(/\/products\/[^\/?]+\?.*category/.test(u))this.addEventListener('load',function(){try{var p=this.response;p=(typeof p==="string"?JSON.parse(p):p).data;S[p.id]=p.categoryIds}catch(e){}});
else{var q=/\/products\?.*similar_to_product_id=([A-Z0-9]+)/.exec(u),c=q&&pick(S[q[1]]);if(c)arguments[1]=u+'&in_stock=1'+c.map(function(x){return '&categories%5B%5D='+x}).join('')}}}catch(e){}return O.apply(this,arguments)};
})();

/* PGCC open search box on phones (Dec 2026): Square's own search box stays open under the logo instead of a small icon (phones only; computers and the cart are unchanged). The header space (143px) is kept from the start, so nothing jumps. The X only clears the box (Square's X opened a list of every product). */
(function(){if(window.__pgccSBox)return;window.__pgccSBox=1;var D=document,B='header .search__wrap',s=D.createElement('style');s.id='pgcc-sbox';
s.textContent='@media (max-width:767px){header:has(+ main){min-height:143px!important}header .header__content-container{padding-bottom:58px!important}'+B+'{visibility:visible!important;top:100%!important;height:48px!important;margin-top:8px;padding:0!important}header .search-bar__wrap{visibility:visible!important;opacity:1!important;transform:none!important;width:100%!important;max-width:none!important;margin:0!important;flex:0 0 100%!important}'+B+' .search-bar{width:100%!important;max-width:none!important}'+B+' .search-bar input{font-size:16px!important}header .search-bar__wrap~*{display:none!important}'+B+' .search-bar input:placeholder-shown~span:last-child{display:none!important}header .header__search{visibility:hidden!important}}';
D.head.appendChild(s);
function ph(){if(innerWidth<768)D.querySelectorAll(B+' input').forEach(function(i){if(i.placeholder==='Search')i.placeholder='Search Qurans, books, gifts'})}
D.addEventListener('click',function(e){if(innerWidth>767||!e.target.closest)return;var x=e.target.closest(B+' .search-bar input~span:last-child');if(!x)return;var i=x.parentNode.querySelector('input');if(!i)return;e.stopPropagation();e.preventDefault();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,'');i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()},true);
ph();(window.__pgEvery||setInterval)(ph,300)})();

/* PGCC Deen Haus pickup note (27 Dec 2026): Square offers both shops for every product, but Deen Haus pickup is only for ASLA Maktab books. Adds one line under Deen Haus in the store list. */
(function(){if(window.__pgDH)return;window.__pgDH=1;var D=document,C='pgcc-dhnote',T='Pickup here is for ASLA Maktab books only.',s=D.createElement('style');
s.textContent='.'+C+'{display:block;margin:6px 0 0!important;font-size:13px!important;line-height:18px!important;font-weight:600;color:inherit}';D.head.appendChild(s);
function is(e){return !e.children.length&&/^deen haus$/i.test(e.textContent.trim())}
function run(){[].forEach.call(D.querySelectorAll('.'+C),function(n){if(![].some.call(n.parentNode.children,is))n.remove()});
[].forEach.call(D.querySelectorAll('[role=dialog] p'),function(e){if(!is(e))return;var b=e.parentNode;if(b.querySelector('.'+C))return;var n=D.createElement('span');n.className=C;n.textContent=T;b.appendChild(n)})}
(window.__pgEvery||setInterval)(run,300)})();

/* PGCC green and cream product page (29 Dec 2026): cream page (#faf6ec) with the breadcrumb, buying box, title bars and Similar Items kept green (#1f3a2e). Product pages only. V = Square's own colour settings, turned dark for the parts that sit on cream. */
(function(){if(document.getElementById('pgcc-product-cream'))return;
var P='.w-block.w-background-dark:has(.product-detail-page)',B=P+' form.product-meta>:not(.pg-trust,.pg-share,.product-description)',T=P+' .product-description button:has(.form-label)',
V='--text-color:#26312b!important;--text-color-10:#e5e2d9!important;--text-color-20:#d0cfc5!important;--text-color-30:#babbb2!important;--text-color-40:#a5a79f!important;--text-color-50:#90948c!important;--text-color-60:#7b8078!important;--text-color-70:#666c65!important;--text-color-80:#505852!important;--text-color-90:#3b453e!important;--text-color-alpha-10:rgba(38,49,43,.1)!important;--maker-color-background:#faf6ec!important;--maker-color-neutral-0:#faf6ec!important;--maker-color-neutral-10:#e1ded5!important;--maker-color-neutral-20:#c5c5bc!important;--maker-color-neutral-80:#5b625b!important;--maker-color-neutral-90:#353f39!important;--maker-color-neutral-100:#26312b!important;--maker-color-body:#26312b!important;--maker-color-heading:#1f3a2e!important;--divider-color:rgba(38,49,43,.18)!important';
var s=document.createElement('style');s.id='pgcc-product-cream';
s.textContent=P+'{background-color:#faf6ec!important}'
+P+' :is(.product-gallery,.pg-share,.product-description){color:#26312b;'+V+'}'
+P+' .product-description :is(.text-component,p,span,strong,b,h2,h3)[style*="color: rgb(255, 255, 255)"]{color:#26312b!important}'
+P+' .product-description :is(h2,h3)[style*=color]{color:#1f3a2e!important}'
+P+' .pg-share>b{color:#8a5a00!important}'
+P+' .pg-trust{background:#fff!important;border-color:#e6dcc4!important}'
+B+'{background:#1f3a2e!important;margin-inline:-24px;padding-inline:24px;width:auto!important;box-shadow:0 1px 0 #1f3a2e}'
+B+':not(:first-child){margin-top:-1px}'
+B+':first-child{padding-top:26px!important;border-radius:20px 20px 0 0}'
+P+' form.product-meta>section.add-to-cart__wrapper{box-shadow:none;padding-bottom:26px!important;border-radius:0 0 20px 20px}'
+P+' .pg-trust{margin-top:18px!important}'
+T+'{background:#1f3a2e!important;border-radius:12px;padding:13px 16px!important;--maker-color-neutral-100:#fff!important;--maker-color-body:#fff!important;--text-color:#fff!important;color:#fff!important}'
+T+' .form-label{color:#fff!important}'
+T+' .icon{color:#e9c46a!important}'
+T+' .form-label::before{filter:brightness(0) invert(1)}'
+'@media(max-width:840px){'+P+' .product-meta__wrapper{padding-bottom:28px}'
+'body:has(.product-detail-page) .featured-products-carousel{padding-top:24px!important}}'
+P+' .product-gallery .carousel__image img,body:has(.product-detail-page) .featured-products-carousel .figure__image img{border-radius:14px}'
+'@media(min-width:1101px){'+P+' form.product-meta.product-meta{margin-left:-48px}}'
+'@media(min-width:841px){'+P+' form.product-meta{margin-left:-24px}'
+P+' .breadcrumb-align{background:#1f3a2e;box-shadow:0 0 0 100vmax #1f3a2e;clip-path:inset(-32px -100vmax -20px)}'
+B+'{margin-inline:0}}';
(document.head||document.documentElement).appendChild(s);
})();
/* PGCC description under the photo (29 Dec 2026): on computers (1000px and wider) Description and Shipping & Returns sit under the product photo, and the buying box stays on the right. CSS only. Phones and narrow tablets unchanged. --pgx = buying box width. */
(function(){if(document.getElementById('pgcc-desc-under'))return;
var P='.w-block.w-background-dark .product-detail-page',M=P+' form.product-meta';
var s=document.createElement('style');s.id='pgcc-desc-under';
s.textContent='@media(min-width:1000px){'
+P+'{display:flow-root!important}'
+P+'>.product-meta__wrapper,'+M+'{display:contents!important}'
+P+'>.product-gallery__wrapper{float:left;min-height:474px;width:calc(100% - var(--pgx,326px) - 24px)!important;max-width:none!important}'
+M+'>:not(.product-description){float:right;clear:right;box-sizing:border-box;width:var(--pgx,326px)!important}'
+M+'>.product-description{display:flow-root;clear:left;box-sizing:border-box;width:calc(100% - var(--pgx,326px) - 48px);padding-top:32px!important}'
+P+' .w-product-description__wrapper{max-width:760px}'
+'}@media(min-width:1101px){'+P+'{--pgx:350px}}';
(document.head||document.documentElement).appendChild(s);
})();

/* PGCC goes well with this (Dec 2026): a small box of up to 3 matching products under Add to Cart. Names, prices, pictures and stock are read live from Square's own product list (in stock only), so nothing needs updating by hand. PAIRS = [name, categories the product must be in, words its name must have, words it must not have, slots]; a slot = [category, name patterns, best first]. Only offers products that can be both shipped and picked up. The box is not shown on sold-out products or when nothing matches. "Add" uses Square's own cart call and keeps the cart's shipping or pickup choice. */
(function(){if(window.__pgWith)return;window.__pgWith=1;
var D=document,C='pgcc-with',A='https://cdn5.editmysite.com/app/store/api/v28/editor/users/138073723/sites/207812685654432512/products',
CAP='NXOOPIWGSWVD4ZL3CAEZ6EII',PIN='KYKUP2JWX6YOAZJSVFFSNZYP',KUFI='ZGDR22BGLP6GASTCHZP773SZ',TASB='ZCYRBE2KES2GNAFQNRS76BUQ',MISW='XX2AWC7PIBFQD5BRWWNUAYIZ',STAND='WKY6VIVE5DYKX5WZUJAE6BDZ',CLIP='MOYEVMRPBZGH43N2Q7CCG4TH',BURN='KGDP5TZY4KFSTYAMZM3KBLI6',BAKH='X5EODHZX4R3RJDJADWINY43T',MAT='2AGRRJ4BCGYGTRZJGX5G63MD',HAJJ='6454UH6YOEVPLHNW4XK2XG64',
beads=[TASB,/^Crystal Tasbih – 33/,/^Elegant Tasbih/,/^Crystal Bead Tasbih/],count=[TASB,/^Digital Finger Counter with LED Light$/,/^Digital Finger Counter/],
under=[CAP,'colour',/^Tube Hijab Cap – Black/,/^Tube Hijab Cap/],magnet=[PIN,/Magnet – Round with Black Crystals/,/Magnet – (Peach Pearl|Round with Clear)/,/^No Snag Hijab Magnet –/],pins=[PIN,/^Hijab Pin Wheel/,/^Hijab Pins/],
PAIRS=[
['Hijabs',['RKYZ7YFLDIN53TKSXNSHKA6P','3TYICIR4M7H537WJGPC75VLF','7QSAML5SM3RCAGE3WBTLU2W2','VGKCLCYKMKCWNZHSJLBFQ6VM','GKERJE3UXAILE3RG3CZ7A2IN'],/./,/undercap/i,[under,magnet,pins]],
['Hijabs that come with an under cap',['GKERJE3UXAILE3RG3CZ7A2IN'],/undercap/i,0,[magnet,pins]],
['Two-loop hijabs (no pins needed)',['FWWVTLDVEN2OE5WVGTJX24T4'],/./,0,[under,[PIN,/^Hijab Crown/]]],
['Thobes',['T7ZXUDR4XQPXUR57IZH24JUE'],/thobe/i,/pants/i,[[KUFI,/^Men’s Prayer Cap – White Mesh/,/^Men’s Prayer Cap/],beads,[MISW,/^Miswak Stick with Holder/,/Miswak/]]],
['Ihram and Hajj clothing',[HAJJ],/ihram|jilbab|abaya/i,/kids|guide|book/i,[[HAJJ,/^Hajj & Umrah Belt/],[HAJJ,/^Hajj & Umrah – Pocket Guide/,/Pocket/],[HAJJ,/^Labbaik Umrah Dua Cards/]]],
['Women’s prayer sets',['2I4EPTLDJ43ILHE352BTZ3D2'],/prayer set|jilbab/i,0,[[MAT,/^Prayer Mat – Black & Gold/,/^Velvet Prayer Mat/],beads,[CAP,/^Tube Hijab Cap – White/,/^Tube Hijab Cap – (Off White|Black)/]]],
['Prayer mats',[MAT,'IXPS4MWYSKWALDTQ4KRL2IUI'],/mat/i,/tasb|kids|boy|my prayer|gift/i,[beads,count,[MISW,/^Miswak Stick with Holder/,/Miswak/]]],
['Qurans',['VSC452MCAISGTRRT6E7TXHXH','DOX7USTBX6OGILVXJ42J7VB5','M2ZJVR7HKHYQCW5D6BXPX7YV','P6AGDIDMUG6BZBZBVLVTKQS5','MIGITY533DOJTMMMGFPVCHHA'],/qur.?an|mushaf/i,/pocket|mini|juz|para |part 30|\bset\b|volume|usb|kids|dictionary|tracing|journal|stand/i,[[STAND,/^Folding Wooden Quran Stand/,/Rehal/],[CLIP,/Clip/],count]],
['Bakhoor',[BAKH],/bakhoor/i,/burner|charcoal|set/i,[[BURN,/^Traditional Bakhoor Incense Burner/,/^Floral Handle/],[BAKH,/Charcoal Discs – 1 Rol/,/Charcoal/],[BURN,/^Ornate Tower USB/,/Rechargeable/]]],
['Bakhoor burners',[BURN],/burner/i,/backflow|quran/i,[[BAKH,/^Ard Al Zaafaran Dirham Gold/,/^Ard Al Zaafaran.*40g/],[BAKH,/^Ard Al Zaafaran Bint Hooran/,/^Ard Al Zaafaran (Pure Musk|Fazza)/],[BAKH,'charcoal']]]
],
/* hijab colour -> under cap colours, best first; the exact same colour always wins */
COL=[[/hot pink|raspberry/,'hot pink'],[/dusty (pink|rose)/,'dusty rose|mauve|light pink'],[/pink|blush/,'light pink|dusty rose'],[/burgundy|maroon|crimson/,'burgundy|sumac maroon|deep maroon|red'],[/rust|orange|terracotta/,'rust'],[/navy/,'navy|charcoal'],[/royal/,'royal blue'],[/blue/,'sky blue|royal blue'],[/lavender/,'mauve|dusty purple'],[/purple/,'purple|dusty purple|plum'],[/platinum|silver/,'silver|light grey'],[/dark grey/,'dark grey|charcoal'],[/grey/,'grey tone 1|light grey|dark grey'],[/khaki/,'khaki'],[/teal|green|olive/,'forest green|khaki'],[/chocolate|coffee|mocha/,'coffee|chocolate|walnut|brownie'],[/gold|mustard/,'mustard|gold'],[/caramel|camel|brown/,'tan|brownie|walnut'],[/latte|nude|beige|cream|sand|peach|apricot/,'nude|beige|tan'],[/white/,'white|off white']],
css=D.createElement('style');css.id='pgcc-with-css';
var X='form.product-meta>.'+C+'.'+C+'.'+C+'.'+C+'.'+C+'.'+C+'.'+C;
css.textContent=X+'{background:#fff!important;color:#26312b;border:1px solid #e6dcc4;border-radius:14px!important;box-shadow:none!important;box-sizing:border-box;margin:18px 0 0!important;padding:14px 14px 4px!important}'
+'.'+C+' h2{margin:0 0 4px!important;font-size:16px!important;line-height:22px!important;font-weight:700!important;color:#1f3a2e!important;text-transform:none!important}'
+'.'+C+' ul{list-style:none;margin:0;padding:0}.'+C+' li{display:flex;align-items:center;gap:12px;height:76px;margin:0;border-top:1px solid #efe8d8}.'+C+' li:first-child{border-top:0}'
+'.'+C+' a{color:inherit!important;text-decoration:none!important}.'+C+' a:hover span{text-decoration:underline}.'+C+' .pw-i{flex:none;width:60px;height:60px;border-radius:8px;overflow:hidden;background:#f6f1e6}.'+C+' img{display:block;width:60px;height:60px;object-fit:contain;background:#fff}'
+'.'+C+' .pw-t{flex:1;min-width:0;font-size:14px;line-height:18px}.'+C+' .pw-t span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.'+C+' .pw-d span{-webkit-line-clamp:1}.'+C+' .pw-t b{display:inline-block;margin-top:2px;font-weight:700;color:#1f3a2e}.'+C+' .pw-t i{margin-left:6px;padding:1px 7px;border-radius:9px;background:#c0342b;color:#fff;font-style:normal;font-size:11px;font-weight:700;white-space:nowrap}'
+'.'+C+' .pw-b{flex:none;box-sizing:border-box;min-width:76px;height:44px;padding:0 14px;border:1.5px solid #e9c46a;border-radius:10px;background:#e9c46a;color:#1f3a2e!important;font-family:inherit!important;font-size:14px!important;font-weight:700!important;line-height:41px!important;text-align:center;cursor:pointer}.'+C+' a.pw-b{background:#fff}.'+C+' .pw-b[disabled]{cursor:default;opacity:.75}.'+C+' .pw-e{margin:0 0 10px;font-size:13px;line-height:18px;color:#a3261d}.'+C+' .pw-e:empty{display:none}';
(D.head||D.documentElement).appendChild(css);
function up(e,ok){while(e&&!e.__vue__)e=e.parentElement;for(var v=e&&e.__vue__;v;v=v.$parent)if(ok(v))return v}
function detail(){var f=D.querySelector('.product-detail-page form.product-meta');return f&&up(f,function(v){return v.$options.name==='ProductDetail'&&v.product&&v.product.id})}
function sold(p){var i=p.inventory||{};return !!(i.all_variations_sold_out||i.marked_sold_out_at_all_existing_locations||(p.badges&&p.badges.out_of_stock))||p.fulfillable===false}
function pair(p){var c=p.categoryIds||[];return PAIRS.filter(function(r){return r[1].some(function(x){return c.indexOf(x)>-1})&&r[2].test(p.name)&&!(r[3]&&r[3].test(p.name))})[0]}
function last(n){return (n.split('–').pop()||'').split(/,| with /)[0].trim().toLowerCase()}
/* everything in stock that fits one slot, best first */
function fits(slot,p,all){var out=[],L=all.filter(function(x){return x.categoryIds.indexOf(slot[0])>-1&&x.id!==p.id&&!sold(x)&&x.thumbnail&&x.thumbnail.data});
function add(t){L.forEach(function(x){if(out.indexOf(x)<0&&t(x))out.push(x)})}
slot.slice(1).forEach(function(r){if(r==='colour'){var h=last(p.name);add(function(x){return last(x.name)===h});COL.some(function(k){if(!k[0].test(h))return;k[1].split('|').forEach(function(w){add(function(x){return last(x.name)===w})});return 1})}
else if(r==='charcoal'){if(!/electric|usb|rechargeable|chargeable/i.test(p.name))add(function(x){return /Charcoal Discs – 1 Rol/.test(x.name)})}
else add(function(x){return r.test(x.name)})});return out.slice(0,3)}
/* the one option to add with a tap, or false when the customer has to choose. "Black" and "Black – Barcoded Packet" are the same cap, so the shop's packet options count as one. */
function single(k){var B=k.filter(function(z){return !/packet$/i.test(z.name)}),a=B[0]||k[0];
return (k.length===1||(B.length===1&&k.every(function(z){return JSON.stringify(z.price)===JSON.stringify(a.price)})))&&(a.sold_out?k.filter(function(z){return !z.sold_out})[0]:a)}
var J={};function get(u){return J[u]||(J[u]=fetch(A+u).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return j.data||[]}).catch(function(){delete J[u];return []}))}
/* matching products for p: one list of the in-stock products, then a second look at the chosen few for stock, options and shipping */
function choose(p,r){var cats=r[4].map(function(s){return s[0]}).filter(function(c,i,a){return a.indexOf(c)===i});
return get('?page=1&per_page=200&in_stock=1&include=discounts'+cats.map(function(c){return '&categories[]='+c}).join('')).then(function(all){
var S=r[4].map(function(s){return fits(s,p,all)}),ids=[];S.forEach(function(l){l.forEach(function(x){if(ids.indexOf(x.id)<0)ids.push(x.id)})});if(!ids.length)return [];
return get('?include=skus,modifiers&ids[]='+ids.join('&ids[]=')).then(function(full){var F={},used=[];full.forEach(function(x){F[x.id]=x});
return similar(p,Date.now()+(r[4].some(function(s){return p.categoryIds.indexOf(s[0])>-1})?2500:0)).then(function(sim){
S.forEach(function(l){var x=l.filter(function(y){var f=F[y.id],k=f&&f.skus&&f.skus.data||[];return k.length&&!sold(f)&&k.some(function(z){return !z.sold_out&&z.fulfillment&&z.fulfillment.methods.shipping&&z.fulfillment.methods.pickup})&&used.indexOf(y)<0&&sim.indexOf(y.id)<0})[0];
if(x){x.one=!((F[x.id].modifiers||{}).data||[]).length&&single(F[x.id].skus.data);used.push(x)}});return used})})})}
function pinia(n){try{return D.querySelector('#app').__vue__.$pinia._s.get(n)}catch(e){}}
function similar(p,end){return new Promise(function(ok){(function look(){var o=[],s=(pinia('site/similarItems')||{}).similarItems||{},k=Object.keys(s).filter(function(x){return x.indexOf(p.id)>-1});k.forEach(function(x){[].concat(s[x]).forEach(function(y){if(y&&y.id)o.push(y.id)})});if(k.length||Date.now()>=end)return ok(o);setTimeout(look,150)})()})}
/* the cart's own shipping or pickup choice; with an empty cart, the choice made on this page */
function how(){var v=D.querySelector('#app').__vue__,m=v.$store.state.shoppingCart.cartModel,i=(m&&m.order&&m.order.items)||[],f=pinia('site/fulfillment'),w=i.length&&v.$store.getters['shoppingCart/cartModelFulfillment'],r=D.querySelector('input[type=radio][value=pickup]');
if(i.some(function(x){var o=x.fulfillment_options||[];return o.length&&o.indexOf('shipping')<0}))w='pickup';
if(w!=='shipping'&&w!=='pickup')w=r&&r.checked?'pickup':'shipping';
return {fulfillment_option:w,store_location_uuid:f.selectedLocationId,square_location_id:f.selectedLocationId,is_no_contact_delivery_enabled:false,set_primary_order:false,delivery_address:null,courier_quote_id:null}}
function money(n){return 'A$'+Number(n).toFixed(2)}
function add(x,b,box){var e=box.querySelector('.pw-e'),d=detail(),m=pinia('miniCart');if(b.disabled)return;b.disabled=true;b.textContent='Adding…';e.textContent='';
Promise.resolve().then(function(){return d.rpcPostCall([x.id,x.one.id,1,{},[],null,how(),{source:'0',should_perform_fulfillment_validation:true},{square_item_id:x.square_id,square_item_variation_id:x.one.square_id}],'Checkout','addItemToCart')}).then(function(r){
if(!r||!r.data||r.data.error||(r.data.result&&r.data.result.success===false))throw 0;return m.loadCart()}).then(function(){return D.querySelector('#app').__vue__.$store.dispatch('shoppingCart/fetchCartModel')}).then(function(){m.openMiniCartWithTimeout(5000);b.textContent='Added';setTimeout(function(){b.disabled=false;b.textContent='Add'},2500)}).catch(function(){b.disabled=false;b.textContent='Add';e.textContent='Sorry, that didn’t work. Tap the product to add it from its own page.'})}
function el(t,c,x){var n=D.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function deal(x){var d=((x.discounts||{}).data||[]).map(function(y){return (/^(\d+%|\$\d+) OFF$/i.exec(y.name)||[])[1]}).filter(Boolean)[0];return d&&d+' off in cart'}
function fill(box,L){var u=box.querySelector('ul');u.textContent='';L.forEach(function(x){var li=el('li'),h='/'+x.site_link,a=el('a','pw-i'),i=el('img'),t=el('a','pw-t'),U=x.thumbnail.data.absolute_urls||{},lo=x.price.low,b;
a.href=t.href=h;a.tabIndex=-1;a.setAttribute('aria-hidden','true');i.src=U['160']||x.thumbnail.data.absolute_url;i.alt='';i.width=i.height=60;a.appendChild(i);
t.appendChild(el('span','',x.name));t.appendChild(el('b','',(x.price.high!==lo?'From ':'')+money(lo)));var o=deal(x);if(o){t.appendChild(el('i','',o));t.className+=' pw-d'}
if(x.one){b=el('button','pw-b','Add');b.type='button';b.setAttribute('aria-label','Add '+x.name+' to cart');b.addEventListener('click',function(){add(x,b,box)})}else{b=el('a','pw-b','Choose');b.href=h;b.setAttribute('aria-label','Choose options for '+x.name)}
li.appendChild(a);li.appendChild(t);li.appendChild(b);u.appendChild(li)})}
function run(){var box=D.querySelector('.'+C),v=/^\/product\//.test(location.pathname)&&detail(),p=v&&v.product,w=p&&D.querySelector('.product-detail-page section.add-to-cart__wrapper'),r=w&&!sold(p)&&pair(p);
if(box&&(!r||box.pid!==p.id)){box.remove();box=null}
if(!r||run.none===p.id)return;
if(box){if(box.previousElementSibling!==w)w.insertAdjacentElement('afterend',box);return}
box=el('section',C);box.pid=p.id;box.setAttribute('aria-label','Goes well with this');box.appendChild(el('h2','','Goes well with this'));var u=el('ul');box.appendChild(u);var e=el('p','pw-e');e.setAttribute('role','status');box.appendChild(e);
r[4].forEach(function(s){if(s[1]==='charcoal'&&/electric|usb|rechargeable/i.test(p.name))return;u.appendChild(el('li'))}); /* holds the space, so the page doesn't move when the products arrive */
w.insertAdjacentElement('afterend',box);
var go=function(){choose(p,r).then(function(L){if(!box.isConnected||box.pid!==p.id)return;if(!L.length){run.none=p.id;box.remove();return}fill(box,L)}).catch(function(){run.none=p.id;box.remove()})};
/* asks Square only when the customer is about a screen away from the box */
if(!window.IntersectionObserver)return go();var io=new IntersectionObserver(function(n){if(n.some(function(z){return z.isIntersecting})){io.disconnect();go()}},{rootMargin:'700px 0px'});io.observe(box)}
run();(window.__pgEvery||setInterval)(run,300);
})();
/* PGCC colour circles (Dec 2026): on hijab and hijab cap pages, a row of round swatches under the price, one for each other colour of the same style that is in stock. Colours, stock, photos and links are read live from Square's own product list, so new colours show up and sold-out ones leave by themselves. A swatch is a small round piece of that colour's own photo. Works from the product name: "Style – Colour, size". STYLES = [Square category id, how the name starts, rows of space to hold, which part of the photo to show: across, down, zoom]. Not for products whose colours are options on one page (girls' slip-ons), or that have only one colour. */
(function(){if(window.__pgCols)return;window.__pgCols=1;
var D=document,C='pgcc-cols',A='https://cdn5.editmysite.com/app/store/api/v28/editor/users/138073723/sites/207812685654432512/products',CAP='NXOOPIWGSWVD4ZL3CAEZ6EII',
STYLES=[
['RKYZ7YFLDIN53TKSXNSHKA6P',/^Jersey Hijab –/,2,'50% 82%/520%'],
['3TYICIR4M7H537WJGPC75VLF',/^Modal Hijab –/,2,'50% 78%/520%'],
['7QSAML5SM3RCAGE3WBTLU2W2',/^Pleated Hijab –/,2,'46% 76%/560%'],
['VGKCLCYKMKCWNZHSJLBFQ6VM',/^Shimmer Hijab –/,2,'50% 72%/520%'],
['FWWVTLDVEN2OE5WVGTJX24T4',/^Instant Two Loop Pinless Hijab –/,2,'56% 71%/580%'],
['GKERJE3UXAILE3RG3CZ7A2IN',/^Keffiyeh Print Chiffon Hijab –/,1,'50% 6%/260%'],
['GHBED77GFSH6BBGXQSZNCIT3',/^Ultra Sports Hijab –/,1,'50% 62%/620%'],
[CAP,/^Tube Hijab Cap –/,2,'56% 22%/620%'],
[CAP,/^Criss Cross Tube Hijab Cap –/,2,'50% 16%/620%']],
/* colour families in the order they are shown; a name that fits none goes last */
FAM=[/black/,/charcoal|grey|gray|silver|platinum/,/white|ivory/,/cream|beige|almond|wheat|nude|latte|apricot|sand/,/brown|camel|tan\b|coffee|mocha|chocolate|walnut|caramel(?! gold)/,/gold|mustard|yellow/,/orange|rust|terracotta/,/\bred|maroon|burgundy|crimson/,/raspberry|pink|rose|peach|magenta/,/purple|lavender|mauve|plum|lilac/,/teal|turquoise/,/blue|navy|denim/,/green|olive|khaki/],
css=D.createElement('style');css.id='pgcc-cols-css';
css.textContent='.'+C+'{box-sizing:border-box;width:100%;--c:44px;margin:0;color:#fff}'
+'.'+C+' p{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0 0 4px!important;height:24px;font-size:15px!important;line-height:24px!important;color:#fff!important}.'+C+' p b{font-weight:700}.'+C+' p>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.'+C+' p>span+span{flex:none;font-size:13px;color:#e9c46a}'
+'.'+C+' ul{display:grid;grid-template-columns:repeat(auto-fill,var(--c));justify-content:space-between;list-style:none;margin:0 -5px;padding:0;min-height:calc(var(--r)*var(--c))}.'+C+' li{margin:0;height:var(--c)}'
+'.'+C+' li>*{display:block;box-sizing:border-box;width:var(--c);height:var(--c);padding:5px;border:0;margin:0;background:none;border-radius:50%;cursor:pointer;-webkit-tap-highlight-color:transparent}'
+'.'+C+' i{display:block;box-sizing:border-box;width:100%;height:100%;border-radius:50%;background-color:#33503f;background-repeat:no-repeat;box-shadow:0 0 0 1.5px rgba(255,255,255,.6)}'
+'.'+C+' a:hover i{box-shadow:0 0 0 2px #fff}.'+C+' [aria-current] i{box-shadow:0 0 0 2px #1f3a2e,0 0 0 4.5px #e9c46a!important}'
+'.'+C+' li>:focus-visible{outline:2px solid #fff;outline-offset:-1px}'
+'.'+C+' button i{background:none;font-family:inherit;font-size:13px;font-weight:700;font-style:normal;line-height:34px;color:#fff;text-align:center}'
+'@media(min-width:841px){.'+C+'{--c:43px}}';
(D.head||D.documentElement).appendChild(css);
function up(e,ok){while(e&&!e.__vue__)e=e.parentElement;for(var v=e&&e.__vue__;v;v=v.$parent)if(ok(v))return v}
function product(){var f=/^\/product\//.test(location.pathname)&&D.querySelector('.product-detail-page form.product-meta'),v=f&&up(f,function(v){return v.$options.name==='ProductDetail'&&v.product&&v.product.id});return v&&v.product}
function sold(p){var i=p.inventory||{};return !!(i.all_variations_sold_out||i.marked_sold_out_at_all_existing_locations||(p.badges&&p.badges.out_of_stock))||p.fulfillable===false}
function style(p){return STYLES.filter(function(s){return (p.categoryIds||[]).indexOf(s[0])>-1&&s[1].test(p.name)})[0]}
/* "Jersey Hijab – Light Grey, 85 × 185 cm" -> colour "Light Grey", size "85x185cm" */
function parts(n){var t=n.slice(n.indexOf(' – ')+3).split(',');return {colour:t[0].trim(),size:t.slice(1).join(',').toLowerCase().replace(/×/g,'x').replace(/\s/g,'')}}
function rank(c){c=c.toLowerCase();var f=-1;FAM.forEach(function(r,i){if(f<0&&r.test(c))f=i});return (f<0?99:f)*10+(/dark|navy|deep|charcoal|forest|army/.test(c)?7:/light|blush|mint|sky|off/.test(c)?2:5)}
var J={};function list(cat){return J[cat]||(J[cat]=fetch(A+'?page=1&per_page=200&in_stock=1&categories[]='+cat).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return j.data||[]}).catch(function(e){delete J[cat];throw e}))}
/* every in-stock colour in the same style and size, plus the one on this page */
function colours(p,s,all){var me=parts(p.name),seen={},o=[];[p].concat(all).forEach(function(x){if(x.id!==p.id&&(sold(x)||!s[1].test(x.name)))return;var q=parts(x.name),k=q.colour.toLowerCase();if(q.size!==me.size||seen[k]||!x.site_link&&x.id!==p.id)return;var t=x.thumbnail&&x.thumbnail.data;if(!t){t=all.filter(function(y){return y.id===x.id&&y.thumbnail})[0];t=t&&t.thumbnail.data}
if(!t&&x.id!==p.id)return;seen[k]=1;o.push({id:x.id,name:q.colour,href:x.site_link?'/'+x.site_link:location.pathname,img:t?(t.absolute_urls||{})['160']||t.absolute_url:mine(p)})});
return o.sort(function(a,b){return rank(a.name)-rank(b.name)||(a.name<b.name?-1:1)})}
function mine(p){var i=D.querySelector('.product-gallery img');return i?i.currentSrc||i.src:''}
function el(t,x){var n=D.createElement(t);if(x!=null)n.textContent=x;return n}
var open='';
function go(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;var r=D.querySelector('#app');r=r&&r.__vue__&&r.__vue__.$router;if(!r)return;e.preventDefault();var h=this.getAttribute('href');if(h!==location.pathname)r.push(h)}
function fill(box,p,s,L){var u=box.querySelector('ul'),nm=box.querySelector('p b'),w=Math.max(1,getComputedStyle(u).gridTemplateColumns.split(' ').length),max=w*s[2],cur=L.filter(function(x){return x.id===p.id})[0];
box.querySelector('p span+span').textContent=L.length+' colours';
var show=L;if(open!==String(s[1])&&L.length>max){show=L.slice(0,max-1);if(show.indexOf(cur)<0)show=show.slice(0,-1).concat(cur)}
u.textContent='';nm.textContent=cur.name;u.style.setProperty('--r',Math.ceil(Math.min(L.length,open===String(s[1])?1e3:max)/w));
show.forEach(function(x){var li=el('li'),a=el('a'),i=el('i');a.href=x.href;a.title=x.name;a.setAttribute('aria-label',x.name);if(x===cur)a.setAttribute('aria-current','true');i.style.background='#33503f url("'+x.img+'") '+s[3]+' no-repeat';a.appendChild(i);
a.addEventListener('click',go);['mouseenter','focus'].forEach(function(n){a.addEventListener(n,function(){nm.textContent=x.name})});['mouseleave','blur'].forEach(function(n){a.addEventListener(n,function(){nm.textContent=cur.name})});li.appendChild(a);u.appendChild(li)});
if(show!==L){var li=el('li'),b=el('button'),n=L.length-show.length;b.type='button';b.setAttribute('aria-label','Show '+n+' more colours');b.appendChild(el('i','+'+n));b.addEventListener('click',function(){open=String(s[1]);fill(box,p,s,L);var f=L.filter(function(x){return show.indexOf(x)<0})[0],a=u.children[L.indexOf(f)];if(a)a.firstChild.focus({preventScroll:true})});li.appendChild(b);u.appendChild(li)}}
var none='';
function run(){var box=D.querySelector('.'+C),p=product(),s=p&&style(p),h=s&&D.querySelector('.product-detail-page form.product-meta>section:first-of-type'),at=h&&h.firstElementChild;
if(box&&(!at||box.pid!==p.id)){if(at&&box.st===s){/* same style, new colour: keep the row, so nothing moves */box.pid=p.id;box.querySelector('p b').textContent=parts(p.name).colour}else{box.remove();box=null}}
if(!at||none===p.id)return;
if(box&&box.previousElementSibling!==at)at.insertAdjacentElement('afterend',box);
if(box&&box.done===p.id)return;
if(!box){box=el('div');box.className=C;box.pid=p.id;box.st=s;box.setAttribute('role','group');box.setAttribute('aria-label','Colours');var t=el('p'),a=el('span','Colour: ');a.appendChild(el('b',parts(p.name).colour));t.appendChild(a);t.appendChild(el('span'));box.appendChild(t);var u=el('ul');u.style.setProperty('--r',s[2]);box.appendChild(u);at.insertAdjacentElement('afterend',box)}
box.done=p.id;list(s[0]).then(function(all){if(!box.isConnected||box.pid!==p.id)return;var L=colours(p,s,all);if(L.length<2){none=p.id;box.remove();return}fill(box,p,s,L)}).catch(function(){none=p.id;box.remove()})}
run();(window.__pgEvery||setInterval)(run,300);
})();
/* PGCC delivery line (Dec 2026): on product pages, beside and under the "Shipping" choice, what delivery costs and about when it arrives. Cost: lowest standard rate, or Free when the item alone reaches FREE. Days, counted from the day of the order = our 1-2 business days to pack and post + Australia Post's 2-4 (VIC) or 3-6 (other states), all from the Shipping page and FAQ. If shipping prices, packing time or delivery times change (e.g. the 3-4 day packing time before Ramadan and Eid), change LOW, FREE and DAYS here too. Sold-out products show the cost but not the days; nothing shows where the item can't be shipped. Replaced the phone-only "Shipping from $15" text (old block 10). */
(function(){if(window.__pgShipLine)return;window.__pgShipLine=1;
var LOW='from $15',FREE=250,DAYS='Usually arrives in 3–6 business days in Victoria, 4–8 in other states.',D=document,C='pgcc-ship';
var s=D.createElement('style');s.id='pgcc-ship-css';
s.textContent='.'+C+'-days[hidden]{display:none!important}.'+C+'{color:#e9c46a;font-weight:600}.'+C+'-days{display:block;margin:2px 0 4px;font-size:13px;line-height:19px;color:#fff;opacity:.85;text-wrap:balance}'
+'@media(max-width:767px){section:has(.'+C+')>header>div:last-child{visibility:hidden}}';
(D.head||D.documentElement).appendChild(s);
function price(){var v=[];D.querySelectorAll('.product-detail-page .product__header .product__price,.product-detail-page .pg-cartprice').forEach(function(e){(e.textContent.match(/[\d,]+\.\d\d/g)||[]).forEach(function(x){v.push(parseFloat(x.replace(/,/g,'')))})});return v.length?Math.min.apply(null,v):0}
function run(){if(!/^\/product\//.test(location.pathname))return;
var r=D.querySelector('.product-detail-page input[type=radio][value=shipping]'),l=r&&r.closest('label'),t=l&&l.lastElementChild;if(!t||t.contains(r))return;
var o=D.querySelector('.product-inventory__wrapper'),out=!!o&&/out of stock/i.test(o.textContent),a=t.querySelector('.'+C),b=t.querySelector('.'+C+'-days');
if(r.disabled){if(a)a.remove();if(b)b.remove();return}
if(!a||!b){if(a)a.remove();if(b)b.remove();a=D.createElement('span');a.className=C;b=D.createElement('span');b.className=C+'-days';b.textContent=DAYS;var n=t.firstChild;while(n&&!(n.nodeType===3&&n.nodeValue.trim()))n=n.nextSibling;t.insertBefore(a,n?n.nextSibling:t.firstChild);t.appendChild(b)}
if(b.hidden!==out)b.hidden=out;var w=' '+(price()>=FREE?'is free':LOW);if(a.textContent!==w)a.textContent=w}
var q;new MutationObserver(function(){if(!q){q=1;Promise.resolve().then(function(){q=0;run()})}}).observe(D.documentElement,{childList:true,subtree:true,characterData:true});run();
})();
/* PGCC back links on phones (Dec 2026): on product pages, a small line above the photo such as "Hijabs > Jersey Hijabs". Square already builds this line and shows it on computers; phones hide it, so this shows and restyles Square's own line (under 840px only, computers unchanged). Its 40px is kept from the start, so nothing jumps. The line leads to the category page the customer came from, otherwise the product's own category. When Square picks a mixed group (sale, Ramadan Essentials, Online Only, a publisher: window.__pgMixed, set in the similar items block; or the PGCC and ASLA Maktab book lists, which also hold prayer caps), the product's proper category is used instead. A product in no category shows no line. */
(function(){if(window.__pgBack)return;window.__pgBack=1;
var D=document,H=D.documentElement,OK='pgcc-back',MIX=(window.__pgMixed||[]).concat(['H4IAGOEBL4KWEYLWSBQ7GQ6Q','RPAXGY7CXW54SLWCFKX3NELJ']),API='https://cdn5.editmysite.com/app/store/api/v28/editor/users/138073723/sites/207812685654432512/categories/',
R='.w-block.w-background-dark .container:has(.product-detail-page)',B=R+' .breadcrumb-align',s=D.createElement('style'),done={};s.id='pgcc-back-css';
s.textContent='@media(max-width:839.98px){'+R+'{padding-top:40px!important}'+R+' .product-meta__wrapper{padding-top:10px!important}'
+B+'{display:block!important;visibility:hidden;position:absolute;top:-40px;left:-4px;right:-4px;height:40px;margin:0!important;padding:0!important}'
+'html.'+OK+' '+B+':has(a.crumb[href^="/shop/"]){visibility:visible}'
+B+'>div{display:flex;height:40px;overflow:hidden;white-space:nowrap}'
+B+' .font--ui{color:#1f3a2e!important;flex:none;display:flex;align-items:center;font-size:14px!important;line-height:40px!important}'
+B+' .font--ui:last-child,'+B+' .font--ui:nth-last-child(2) .delimiter{display:none!important}'
+B+' .font--ui:nth-last-child(2){flex:0 1 auto;min-width:0}'+B+' .font--ui:nth-last-child(2)>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis}'
+B+' a.crumb{padding:12px 8px;color:#1f3a2e!important;font-size:14px!important;font-weight:600!important;text-decoration:underline!important;text-decoration-color:#c9a24a!important;text-underline-offset:4px}'
+B+' .delimiter{color:#8a5a00!important}}';
(D.head||H).appendChild(s);
function detail(){var e=D.querySelector('.product-detail-page form.product-meta');while(e&&!e.__vue__)e=e.parentElement;for(var v=e&&e.__vue__;v;v=v.$parent)if(v.$options.name==='ProductDetail'&&v.product&&v.product.id)return v}
function store(){try{return D.querySelector('#app').__vue__.$pinia._s.get('site/commerce')}catch(e){}}
function mixed(c){return MIX.indexOf(c)>-1}
/* the first proper category that is open to customers and has products in it */
function better(p,ids){if(!ids.length)return Promise.resolve();return fetch(API+ids[0]).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}).then(function(j){var c=j.data;
return c&&c.published&&!c.unpublished_ancestor&&c.ancestors&&(c.product_counts||{}).full_category_subtree>0?c:better(p,ids.slice(1))})}
function run(){var ok=false,v=innerWidth<840&&/^\/product\//.test(location.pathname)&&detail(),p=v&&v.product,t=v&&store(),c=t&&t.category;
if(c&&c.id&&c.ancestors){ok=true;var d=(p.category&&p.category.data)||{},f=(v.$store.state.route||{}).from||{};
if(mixed(c.id)&&c.id===d.id&&f.name!=='category'&&done[p.id]!==2){ok=false;
if(!done[p.id]){done[p.id]=1;better(p,(p.categoryIds||[]).filter(function(x){return /^[A-Z0-9]{24}$/.test(x)&&!mixed(x)})).then(function(b){if(b&&mixed(b.id))b=0;done[p.id]=b?0:2;var n=detail();if(b&&n&&n.product.id===p.id&&t.category===c)t.setCategory(b);run()})}}}
if(H.classList.contains(OK)!==ok)H.classList.toggle(OK,ok)}
run();(window.__pgEvery||setInterval)(run,300);
})();
/* PGCC cart bar on phones (30 Dec 2026): after something goes in the cart, a small bar above Add to Cart says so, with a "View cart" button and how much more is needed for free shipping (the same sum as the cart, see 'PGCC cart shipping'). Pickup carts show the number of items instead. Steps aside while the menu or a pop-up is open. Stays until it is closed or the customer goes to another page. Under 768px wide only: computers have Square's own small cart. Where Square shows its own "View order" bar, ours leaves its button out. If free shipping changes, update FREE here too. Also keeps --pgb (the height of Square's own bottom bar), which the small sign-up box and the app banner use (measured under 840px, as small tablets have that bar too). */
(function(){if(window.__pgCartBar)return;window.__pgCartBar=1;
var FREE=250,ID='pgcc-cartbar',D=document,bar,v,was=null,tap=0,path='',due=0;
var s=D.createElement('style');s.id='pgcc-cartbar-css';
s.textContent='#'+ID+'{position:fixed;left:10px;right:10px;bottom:calc(var(--pgb,0px) + 10px);z-index:5;box-sizing:border-box;max-width:480px;margin:0 auto;padding:10px 4px 10px 14px;display:flex;align-items:center;gap:8px;background:#fbf8f1;color:#26312b;border:1px solid #d9c48f;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.3);font-family:Poppins,Arial,Helvetica,sans-serif;text-align:left;opacity:0;visibility:hidden;transform:translateY(20px);transition:opacity .25s,transform .25s,visibility .25s}'
+'#'+ID+'.on{opacity:1;visibility:visible;transform:none}#'+ID+' div{flex:1;min-width:0}#'+ID+' b{display:block;font-size:14px;line-height:19px;font-weight:700;color:#1f3a2e}#'+ID+' span{display:block;font-size:13px;line-height:17px;color:#26312b}#'+ID+' span:empty{display:none}'
+'#'+ID+' a{flex:none;box-sizing:border-box;height:44px;padding:0 15px;border-radius:9px;background:#1f3a2e;color:#fff!important;font-size:14px;font-weight:700;line-height:44px;text-decoration:none;white-space:nowrap}#'+ID+' button{flex:none;width:36px;height:44px;padding:0;border:0;background:none;color:#4a4a42;font:26px/44px Arial,sans-serif;cursor:pointer}'
+'#'+ID+'.own a{display:none}body:is([style*="overflow: hidden"],.pgcc-dlg) :is(#'+ID+',#pgcc-signup.pgs){visibility:hidden!important}@media (max-width:767px){body:has(#'+ID+'.on) #pgcc-app{display:none}body #pgcc-btt.on{bottom:calc(var(--pgb,0px) + var(--pgc,0px) + 20px)}}@media (min-width:768px){#'+ID+'{display:none}}@media (prefers-reduced-motion:reduce){#'+ID+'{transition:none}}';
(D.head||D.documentElement).appendChild(s);
function phone(){return window.innerWidth<768}
function off(){return !phone()||/\/(checkout|cart)/i.test(location.pathname)}
function state(){return v.$store.state.shoppingCart}
function items(){var m=state().cartModel;return (m&&m.order&&m.order.items)||[]}
function count(){var o={};items().forEach(function(i){if(i&&i.uid)o[i.uid]=Number(i.quantity)||0});return o}
function money(n){return '$'+n.toFixed(2).replace(/\.00$/,'')}
/* the second line, or nothing when it can't be sure */
function note(){try{var I=items(),o=state().cartModel.order,c=v.$pinia._s.get('miniCart').order,n=0;I.forEach(function(i){n+=Number(i.quantity)||0});
var all=n+(n===1?' item':' items')+' in total';
if(v.$store.getters['shoppingCart/cartModelFulfillment']!=='shipping'||I.some(function(i){var f=i.fulfillment_options||[];return f.length&&f.indexOf('shipping')<0}))return all;
/* Square's order_subtotal already has the discounts taken off; now and then a coupon reaches it late, so the lower of Square's two totals is used */
var net=parseFloat(o.order_subtotal),mt=c&&c.total_money?c.total_money.amount/100:0,cut=c&&c.total_discount_money?c.total_discount_money.amount/100:0;
if(!(net>0))return all;if(mt>0&&mt<net)net=mt;
if(net>=FREE)return 'You get free standard shipping';
if(net+cut>=FREE)return all;
return 'Spend '+money(FREE-net)+' more for free shipping'}catch(e){return ''}}
function hide(){if(bar)bar.classList.remove('on')}
function paint(){if(!bar||!bar.classList.contains('on'))return;if(!items().length||off()||location.pathname!==path){hide();return}
var e=bar.querySelector('span'),t=note();if(e.textContent!==t)e.textContent=t}
function show(){if(off()||!items().length)return;var g=D.getElementById('pgcc-signup');
if(g&&g.classList.contains('pgs')){var x=g.querySelector('.x');if(x)x.click()}
if(!bar){bar=D.createElement('div');bar.id=ID;bar.setAttribute('role','region');bar.setAttribute('aria-label','Your cart');
bar.innerHTML='<div role="status"><b></b><span></span></div><a href="/s/cart">View cart</a><button type="button" aria-label="Close">&times;</button>';
bar.querySelector('button').addEventListener('click',hide);
bar.querySelector('a').addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;try{var r=v.$router;if(!r)return;r.push('/s/cart',function(){},function(){});e.preventDefault()}catch(x){}hide()});
D.body.appendChild(bar)}
path=location.pathname;bar.querySelector('b').textContent='Added to your cart';bar.querySelector('span').textContent=note();low();
requestAnimationFrame(function(){requestAnimationFrame(function(){bar.classList.add('on');low()})})}
/* an item is new, or there is more of it than before */
function check(){if(!state().isCartReady)return;var now=count(),k,up=false;
if(was)for(k in now)if(now[k]>(was[k]||0))up=true;
if(!was&&tap&&Date.now()-tap<20000&&items().length)up=true;
was=now;if(up){clearTimeout(due);due=setTimeout(show,500)}else paint()}
/* how much of the bottom Square's own bar takes up */
function low(){var h=0,own=false,a=D.getElementById('app');if(innerWidth<840&&a)[].forEach.call(a.children,function(e){var c=getComputedStyle(e),r;if(c.position!=='fixed'||c.display==='none'||c.visibility==='hidden')return;r=e.getBoundingClientRect();
if(r.height<20||r.height>220||r.width<innerWidth*.6||r.bottom<innerHeight-30||r.top>=innerHeight)return;var t=r.top;[].forEach.call(e.querySelectorAll('button'),function(b,i){var q=b.getBoundingClientRect();if(q.height>20&&/view order/i.test(b.textContent))own=true;if(q.height>20)t=t===r.top?q.top:Math.min(t,q.top)});h=Math.max(h,innerHeight-t)});
if(bar)bar.classList.toggle('own',own);
if(D.body)D.body.classList.toggle('pgcc-dlg',phone()&&[].some.call(D.querySelectorAll('[role=dialog]'),function(e){var r=e.getBoundingClientRect();return e.id.indexOf('pgcc')<0&&r.width>innerWidth*.6&&r.height>200&&r.left<innerWidth*.5&&r.right>innerWidth*.5&&r.top<innerHeight*.8&&getComputedStyle(e).visibility!=='hidden'}));
var z=D.documentElement.style,x=Math.round(h)+'px',y=(bar&&bar.classList.contains('on')?bar.offsetHeight+10:0)+'px';
if(z.getPropertyValue('--pgb')!==x)z.setProperty('--pgb',x);if(z.getPropertyValue('--pgc')!==y)z.setProperty('--pgc',y)}
D.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('button');if(b&&/add to cart/i.test(b.textContent))tap=Date.now()},true);
function sig(){try{var c=v.$pinia._s.get('miniCart').order;return [state().isCartReady,JSON.stringify(count()),state().cartModel&&state().cartModel.order&&state().cartModel.order.order_subtotal,c&&c.total_discount_money&&c.total_discount_money.amount,c&&c.total_money&&c.total_money.amount,v.$store.getters['shoppingCart/cartModelFulfillment']].join('|')}catch(e){return ''}}
function start(){if(v)return;var a=D.querySelector('#app'),x=a&&a.__vue__;if(!x||!x.$store||!x.$store.state.shoppingCart||!x.$pinia||!x.$pinia._s.get('miniCart'))return;v=x;v.$store.watch(sig,function(){try{check()}catch(e){}},{immediate:true})}
(window.__pgEvery||setInterval)(function(){start();if(innerWidth<840){low();if(v&&phone())paint()}},400);
window.addEventListener('resize',function(){low()});
})();
/* PGCC whole photos on phones (Dec 2026): product pages under 840px only, computers unchanged. 1) Square's photo box is taller than wide and "fills" it, so the sides were cut; here the box is square and the whole photo shows. Products with ONE photo were cut by our own 'pgcc-gallery-fix' clip; they get a 24px margin instead. 2) Keeps the photo's place (photo + dots) and, on the first load, the product's place, so the page doesn't jump while it loads. */
(function(){if(window.__pgPhoto)return;window.__pgPhoto=1;
var D=document,H=D.documentElement,K='pgcc-hold',W='.product-detail-page>.product-gallery__wrapper',M='html.'+K+' main .w-container.sticky-content>.w-cell:first-child:not(:has(.product-detail-page))',s=D.createElement('style');s.id='pgcc-phone-photo';
s.textContent='@media(max-width:839.98px){'+W+' .carousel__slide--infinite-sides.aspect-ratio--1_1{padding-top:calc(100% - 48px)!important}'+W+' .carousel__image img{object-fit:contain!important}'
+M+'{min-height:100vh}}'
+'@media(max-width:767.98px){'+W+' .carousel__container:not(:has(.carousel__slide--infinite-sides)){clip-path:none!important;margin:0 24px}}'
+'@media(max-width:599.98px){'+W+'{min-height:calc(100vw - 16px)}}';
(D.head||H).appendChild(s);
if(innerWidth<840&&/^\/product\//.test(location.pathname)){var p=location.pathname,t=Date.now();H.classList.add(K);
var h=setInterval(function(){if(D.querySelector('.product-detail-page')||location.pathname!==p||Date.now()-t>15000){clearInterval(h);H.classList.remove(K)}},300)}
})();
/* PGCC product tags (30 Dec 2026): a small "Best seller" or "New" tag on product photos (category pages, search, Similar Items) and above the name on the product page. Square's own badges can only say Sale, Low stock or Out of stock. BEST = Square ids (and the short number some addresses end with), shown until BEST_END. NEW = date added: ids, each comes off by itself DAYS days later. No tag on anything out of stock. The homepage has its own Best sellers row, so no tags there. To test a date: ?tagnow=2027-02-10 */
(function(){if(window.__pgTags)return;window.__pgTags=1;
var D=document,DAYS=45,BEST_END='2027-04-01',
BEST='XEYP2BGI3WJWXC6URYBBO2IQ 3043 4LBY4OIKYZ365ZKDUEH3HIKF SPTLVAJ4JBAXMRRODSBOQ4YN 649 D4LQIJRF56YTYUOYVGRF6YVN 1167 2AEU5BJIWBB5VHYGSM2H55A2 3272 PL2RH2VT5JZOADSTGBCGFOUB W6ZMIJA72LUNNWXERISKNDZP 983 OG7TRDNU5HJVNLP3FKSKBP7R 1117 NRPS23IKAE7JV2CNMN6IOQQF 1253 WEDMHBB55LWTDGAXB6DR3ZKB 1254 RONMJGDJAV5OX3JHSPRBB3DL LEKPI5VNZUW2MCCYZULSHEEJ 6ZJFK26EGQKARXSYEB7O7TIV CJB6S2B54JUW5QRXNZ6YLGWQ 363 Q23FNWBXRAYFKZRRM7K52HTI 2371 LIXMS2NCTNSJVDRGRLOG2SFT 214 J5JOY62WGQCNOZQYBXP2QSDJ 177 BPIOUQR7Z4BYQ2QWBZA33VG5 3512 TZL7B7CRP27PHN4NS3JLU3TW 3487 22CTCCCHAYVSSWXIGCDJ4X4D 2614 7KIBJN4GEUPBV3OQNDNZ6EQI QQQHUUHIH7LLFEPMS27E4PHB 3034 QX6MED5K6IN4SVPIHEPM2C5Y 1781 GQ3BMCYOR7CJIOOL7XPU7CLT 353 G3ZYN7QBI3EXPQ73L4Y7YHJB 2256 AEJ5XRI6DY4WZ2VVLEJDM4GD 2795 LLQ5LYS3S4GXABKUPQ3ZZPJH LHCCM4VJ7JRECXNPSYMBBHGD S7363FFRNA67SV4CJDVWGNXM 2527 YDUUEBUVKFP2FDH5S7WN34RG 1232 IID4NQGNLIBGHJKSW6W35GFU WUWWXB6HUCJAANCNLE7XRP6H 258',
NEW={'2026-12-23':'FLRLH3GT7E7W25AKFRVZEIV2 ZEVW2LERNPRBU2OGM7FQFD2T',
'2026-12-22':'QVHXA7FHVGIK44W3MTO53U4P',
'2026-12-16':'UC6RHS66GPSOPKNAZXTDZRUC 7V7TBWQEPAMT3NS7DDX7QAD5 7ESFBIMBJN35NR2H4VXZG4XI NKRYZVR3ZUTM7ZBALYA5RYOB L4I37HWSXRIS4XOQRRWQEYPW 2IDNL2SII6E5XJ6PV6YQPBD2 KZA5VDTY5BNINODYGB7VTYOH WLIN44FROQHO3GUAQNTGDIIR',
'2026-12-15':'XNSWSWYDTTCGY4NZBVYEDSDZ ULWS5P3S5I62ZJS5OZD6K5GR 5YXNIZMBRTX2RZ6PQQY53ZJ6 2OAZVJ5ALCC2XV2P3A5AJLMR TROVPQIBQHSYH7NPO4P2RFBE 7U54MX3CBJWIOPLLPBBQSTYR U5GYITCQOVX3M37DFRO2R5RX',
'2026-12-11':'H6OF7OGUNXGI2P564EQZ3RGF',
'2026-12-09':'AIHR3IMRDYZ4RJ63UY3YG4EM KXJTQ6OCPTSVKYH36ANSD2XD YYBCHTXVBKWH7BRCTMOPOMS3 VGWADL46CND3UD6ELGEVUNWV QG73I3HLZZ5PKNW5VG3Y3BT4 KDHHFB3ITPZR6CKECWWZ6B6B J2TO33EJTH375KFQB42K7VDQ JOPX76BBR2FERJK5FTULHEIT RWYSPHDHBKZ5TKUXFIF4RZL4 SYQJAKS37XZBNOJYKC6M3HQD KGBBEDNQ574VZRXFVN3OAXK7 IF3RIN4QQ3J4TRI6AM46I2T6 F34M7OSLTSHI2FBGXINXHXHJ',
'2026-12-08':'H7QXIK2FUEGOSTQ66FZZNT6J 6QMHMAA4Z2KOFPVHDO4COGNK EGKIPBMDKNCD5DIJYGEF5NP5 MP76QITM72OBKMG3Q5NI7QUU SPBJP2RV6JNCLAJ7XWGCLO7C'},
K={},q=(location.search.match(/[?&]tagnow=([\d-]+)/)||[])[1],t=q?Date.parse(q+'T12:00:00+11:00'):Date.now();
for(var d in NEW)if(t<Date.parse(d+'T00:00:00+11:00')+DAYS*864e5)NEW[d].split(' ').forEach(function(i){K[i]='New'});
if(t<Date.parse(BEST_END+'T00:00:00+11:00'))BEST.split(' ').forEach(function(i){K[i]='Best seller'});
if(!Object.keys(K).length)return;
var st=D.createElement('style'),pill='content:attr(data-pgtag);box-sizing:border-box;padding:0 9px;height:22px;border-radius:11px;background:#e9c46a;color:#1f3a2e;font:600 12px/22px Poppins,Arial,sans-serif;letter-spacing:0;white-space:nowrap;text-transform:none;pointer-events:none;',
css='div[data-pgtag]{position:relative}div[data-pgtag]::before{'+pill+'position:absolute;top:8px;left:8px;z-index:2}div[data-pgtag=New]::before{background:#1f3a2e;color:#fff}h1[data-pgtag]::before{'+pill+'display:table;margin:0 0 10px}';
st.id='pgcc-tags-css';st.textContent=css;(D.head||D.documentElement).appendChild(st);
function key(h){var m=/\/product\/[^?#]*\/([^\/?#]+)/.exec(h||'');return m&&m[1]}
function set(e,v){if((e.dataset.pgtag||'')===v)return;if(v)e.dataset.pgtag=v;else delete e.dataset.pgtag}
function out(e){return !!e&&/out of stock|sold out/i.test(e.textContent)}
function run(){[].forEach.call(D.querySelectorAll('.badge-on a.product-image__link'),function(a){var g=a.closest('.product-group,.fluid-carousel--item');if(!g)return;var v=K[key(a.getAttribute('href'))]||'';set(a.closest('.badge-on'),v&&!out(g.querySelector('.badge-row'))?v:'')});
var h=D.querySelector('.product-detail-page h1');if(h){var v=K[key(location.pathname)]||'',f=h.closest('form');set(h,v&&!out(f&&f.querySelector('.product-inventory__wrapper'))?v:'')}}
run();(window.__pgEvery||setInterval)(run,150)})();
