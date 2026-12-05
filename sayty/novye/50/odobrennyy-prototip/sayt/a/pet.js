// 20 вариантов цвета выбранного питомца (Aida 05.12 22:29). Выбор: ?pet=N или кнопки внизу экрана.
(()=>{const V=[
['Синий Ozon, белый текст','#005BFF','#005BFF','#fff','#fff','#005BFF'],
['Белая, синий счётчик Ozon','#fff','#fff','#022045','#005BFF','#fff'],
['Белая с рамкой Ozon','#fff','#005BFF','#022045','#bbdff2','#022045'],
['Королевский синий','#0b41bd','#41c3fa','#fff','rgba(255,255,255,.22)','#fff'],
['Синяя крышка с голубой рамкой','#2142ab','#41c3fa','#fff','#41c3fa','#022045'],
['Стекло с белой рамкой','rgba(255,255,255,.16)','#fff','#fff','#fff','#022045'],
['Стекло с голубой рамкой','rgba(65,195,250,.16)','#41c3fa','#fff','#41c3fa','#022045'],
['Тёмно-синий с голубой рамкой','#022045','#41c3fa','#fff','#41c3fa','#022045'],
['Бледно-голубая','#bbdff2','#bbdff2','#022045','#fff','#022045'],
['Голубой этикетки','#66c8f2','#66c8f2','#022045','#022045','#fff'],
['Лазурь градиентом','linear-gradient(90deg,#0391e5,#41c3fa)','#41c3fa','#fff','rgba(255,255,255,.3)','#fff'],
['Ozon градиентом','linear-gradient(90deg,#005BFF,#0391e5)','#0391e5','#fff','#fff','#005BFF'],
['Белая, тёмно-синий счётчик','#fff','#fff','#022045','#022045','#fff'],
['Песочная','#e6eaec','#e6eaec','#022045','#005BFF','#fff'],
['Контур Ozon со свечением','rgba(0,91,255,.18)','#005BFF','#fff','#005BFF','#fff','0 0 18px rgba(0,91,255,.7)'],
['Синий Ozon, белое кольцо у фото','#005BFF','#005BFF','#fff','#fff','#005BFF','','#fff'],
['Белая с тенью, лазурный счётчик','#fff','#fff','#022045','#0391e5','#fff','0 8px 22px rgba(0,0,0,.35)'],
['Синий Ozon с белой рамкой','#005BFF','#fff','#fff','#022045','#fff'],
['Лазурь, белый текст','#0391e5','#0391e5','#fff','rgba(255,255,255,.25)','#fff'],
['Тёмно-синий, белый счётчик','#053164','#053164','#fff','#fff','#053164','','#41c3fa']];
let n=1;try{const q=+new URLSearchParams(location.search).get('pet');if(q>=1&&q<=V.length)n=q}catch(e){}
const st=document.createElement('style');document.head.appendChild(st);
const css=i=>{const [,bg,bd,tx,cb,ct,sh,ring]=V[i-1];return `.pet-chip.pet-on{background:${bg}!important;border-color:${bd}!important;color:${tx}!important;${bd==bg?'':'border-width:2px!important;'}${sh?`box-shadow:${sh}!important;`:''}}
.pet-chip.pet-on>button,.pet-chip.pet-on>button *{color:${tx}!important}.pet-chip.pet-on .pet-cnt{background:${cb}!important;color:${ct}!important}.pet-chip.pet-on .pet-cnt *{color:${ct}!important}
${ring?`.pet-chip.pet-on img{box-shadow:0 0 0 2px ${ring}!important}`:''}`};
const panel=document.createElement('div');panel.setAttribute('aria-label','Цвет выбранного питомца');
panel.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom));z-index:9999;display:flex;align-items:center;gap:6px;padding:6px;border-radius:999px;background:#fff;color:#022045;font:700 13px/1.2 Manrope,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);max-width:calc(100vw - 24px)';
const b=t=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.style.cssText='flex:none;width:34px;height:34px;border-radius:50%;border:0;background:#005BFF;color:#fff;font:800 18px/1 system-ui;cursor:pointer';return x};
const prev=b('‹'),next=b('›'),lab=document.createElement('span');lab.style.cssText='min-width:0;padding:0 6px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
panel.append(prev,lab,next);
const set=i=>{n=(i-1+V.length)%V.length+1;st.textContent=css(n);lab.textContent=`Питомцы ${n}/20: ${V[n-1][0]}`;try{const u=new URL(location.href);if(SHOW){u.searchParams.set('pet',n);history.replaceState(null,'',u)}}catch(e){}};
const SHOW=/[?&]pet=/.test(location.search);prev.onclick=()=>set(n-1);next.onclick=()=>set(n+1);set(n);
const add=()=>{if(SHOW)document.body.appendChild(panel)};if(document.body)add();else addEventListener('DOMContentLoaded',add)})();
