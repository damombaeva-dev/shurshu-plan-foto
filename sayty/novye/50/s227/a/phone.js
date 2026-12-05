// 50 цветов рамки телефона в блоке «Цена ниже, доставка та же: Ozon» + реалистичный телефон (Aida 05.12 22:51).
// Выбор: ?ph=N или кнопки внизу экрана. Без кнопок, если в адресе нет ?ph и задан window.PH_FIX.
(()=>{const V=[
['Серебро','#d9dde3'],['Натуральный титан','#c4bdb1'],['Белый титан','#ecebe8'],['Пустынный титан','#cdb79a'],['Чёрный титан','#3b3c40','','#9a9ca3'],
['Графит','#56595f','','#b3b7be'],['Космический серый','#7b7f86'],['Платина','#e4e6e8'],['Золото','#e3c78f'],['Розовое золото','#e8bfae'],
['Шампань','#e6d8bd'],['Медь','#c98a5e'],['Бронза','#a88458'],['Жемчуг','#f1ede6'],['Слоновая кость','#efe6d2'],
['Песок Шуршу','#e6d3b3'],['Тёмный песок','#c9ad84'],['Белый глянец','#f7f7f7','#a9adb4'],['Белая керамика','#fbfbf9','#d6d6d2'],['Полированная сталь','#cfd3d8','#6f757d'],
['Хром','#e6e9ed','#5f656d','#ffffff'],['Тёплый титан','#bdb3a3'],['Матовый алюминий','#c4c7cb','#9ea2a7'],['Тёмный хром','#4a4d52','#1b1c1f','#d0d3d8'],['Оникс','#1d1e21','#060607','#74777e'],
['Матовое золото','#d4b97f','#b29a64'],['Тёмное золото','#b08d4f'],['Латунь','#c9aa6a'],['Розовый титан','#d9b8b0'],['Серебро с голубым отливом','#d5dde6'],
['Голубая этикетка Шуршу','#bbdff2'],['Белый с голубым кантом','#f5f8fb','#9fc9e2','#bbdff2'],['Ледяной','#e3f3fb'],['Розовый','#f3c6d0'],['Жёлтый','#f3e3a0'],
['Мятный','#c4e5d4'],['Бирюзовый','#9fd8d6'],['Лавандовый','#d6cdee'],['Сиреневый','#c7b6e6'],['Оранжевый','#f08a3c'],
['Коралловый','#f2a08b'],['Красный','#c8202f'],['Вишнёвый','#7a1e2c','','#d0707e'],['Изумрудный','#2f6b57','','#8cc4ad'],['Лимонный','#f6ee9a'],
['Персиковый','#f6c9a6'],['Розово-голубой','#f5d0dc','#c9d9f3','#ffffff'],['Перламутр','#f0eef5','#c9d8e4','#ffffff'],['Белый с золотом','#f7f5f0','#cdb27a','#e8cf9c'],['Чёрный с золотом','#1f1f22','#0a0a0b','#d9b878']];
const h2=c=>{c=c.replace('#','');return[0,2,4].map(i=>parseInt(c.substr(i,2),16))},x2=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>x2(h2(a).map((v,i)=>v+(h2(b)[i]-v)*t));
let n=window.PH_FIX||1;try{const q=+new URLSearchParams(location.search).get('ph');if(q>=1&&q<=V.length)n=q}catch(e){}
const css=i=>{const[ ,c1,cd,ch]=V[i-1],c2=cd||mix(c1,'#000000',.38),c3=ch||mix(c1,'#ffffff',.7),c4=mix(c1,'#000000',.18);
return `.dev{--m:.026!important;--c1:${c1}!important;--c2:${c2}!important;
background:linear-gradient(90deg,${c2} 0,${c3} 1.2%,${c1} 2.6%,${c4} 4.5%,${c1} 9%,${c1} 91%,${c4} 95.5%,${c1} 97.4%,${c3} 98.8%,${c2} 100%)!important;
box-shadow:0 70px 100px -40px #000000e6,0 28px 40px -24px #000000b3,0 0 0 1px #00000080,inset 0 0 0 1px #ffffff40,inset 0 1.5px 1px #ffffff80,inset 0 -2px 2px #00000055!important}
.dev::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:1;
background:linear-gradient(180deg,#ffffff59 0,#ffffff00 7%,#ffffff00 93%,#0000004d 100%),
linear-gradient(${c2},${c2}) 0 11%/100% 2px no-repeat,linear-gradient(${c2},${c2}) 0 89%/100% 2px no-repeat;
-webkit-mask:linear-gradient(90deg,#000 0 5%,transparent 5% 95%,#000 95%);mask:linear-gradient(90deg,#000 0 5%,transparent 5% 95%,#000 95%)}
.dev .bz{background:#040506!important;position:relative;z-index:2;box-shadow:inset 0 0 0 1.5px #23262d,0 0 0 1px #00000099}
.dev .sc::after{background:linear-gradient(116deg,#ffffff26 0 16%,#ffffff0a 30%,transparent 42%)!important}
.hb{background:linear-gradient(90deg,${c2},${c3} 45%,${c1} 70%,${c2})!important;box-shadow:0 1px 2px #0006;z-index:0}
.hb.r{background:linear-gradient(90deg,${c2},${c1} 30%,${c3} 55%,${c2})!important}`};
const apply=()=>{const host=document.getElementById('kak-zakazat'),R=host&&host.shadowRoot;if(!R)return false;
let s=R.getElementById('phx');if(!s){s=document.createElement('style');s.id='phx';R.appendChild(s)}s.textContent=css(n);return true};
const tryA=()=>{if(!apply())setTimeout(tryA,150)};tryA();
const show=/[?&]ph=/.test(location.search)||!window.PH_FIX;if(!show)return;
const panel=document.createElement('div');panel.setAttribute('aria-label','Цвет рамки телефона');
panel.style.cssText='position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:8px;background:#fff;color:#022045;border-radius:99px;padding:6px;box-shadow:0 8px 30px #0006;font:600 14px Manrope,Onest,sans-serif;max-width:calc(100vw - 24px)';
const b=t=>{const e=document.createElement('button');e.type='button';e.textContent=t;e.style.cssText='width:38px;height:38px;border-radius:50%;border:0;background:#005BFF;color:#fff;font:700 18px sans-serif;cursor:pointer;flex:none';return e};
const prev=b('‹'),next=b('›'),lab=document.createElement('span');lab.style.cssText='padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
const set=k=>{n=(k+V.length-1)%V.length+1;lab.textContent='Рамка '+n+'/50: '+V[n-1][0];apply();try{const u=new URL(location.href);u.searchParams.set('ph',n);history.replaceState(null,'',u)}catch(e){}};
prev.onclick=()=>set(n-1);next.onclick=()=>set(n+1);panel.append(prev,lab,next);set(n);
const add=()=>document.body.appendChild(panel);if(document.body)add();else addEventListener('DOMContentLoaded',add)})();
