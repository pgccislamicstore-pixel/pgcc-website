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
