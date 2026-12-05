// Вариант 123 (Aida 05.12 21:38): синий Ozon на плашке OZON и кнопках, как в прототипе; цвет акцентного текста и ползунков по варианту.
(()=>{const C={"big": "#a8e3fb", "small": "#a8e3fb", "slider": "#005BFF"};const OZ='#005BFF';
const P=s=>{const m=s&&s.match(/rgba?\([^)]*\)/);if(!m)return null;const n=m[0].match(/[\d.]+/g).map(Number);if(n.length<4)n[3]=1;return n};
const is=(c,r)=>c&&Math.abs(c[0]-r[0])<6&&Math.abs(c[1]-r[1])<6&&Math.abs(c[2]-r[2])<6;
const AZ2=[31,185,243],AZ3=[65,195,250];
const hex=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
const st=document.createElement('style');st.textContent=`button:disabled{opacity:1!important}`;document.head.appendChild(st);
const SH=`:host{--oz:${OZ}!important;--acc:${C.slider}!important}
.dz h2 em{color:${C.big}!important}.zl,.zl.o,.tx{color:${C.small}!important}.st .sv{color:${C.small}!important}
.fx span{color:#fff!important}.fx svg{color:${C.small}!important}
[data-mk=rail] .st li::before{background:${hex(C.slider,.55)}!important}[data-mk=rail] .st li.oz::before{background:${hex(OZ,.8)}!important}
[data-mk=rail] .oz .mk i{box-shadow:inset 0 0 0 2px ${OZ}!important}`;
function shadow(){document.querySelectorAll('*').forEach(e=>{const R=e.shadowRoot;if(!R||R.querySelector('style[data-t2]'))return;const s=document.createElement('style');s.dataset.t2=1;s.textContent=SH;R.appendChild(s)})}
function fix(){document.querySelectorAll('body *').forEach(e=>{if(e.dataset.t2)return;const s=getComputedStyle(e);const bg=P(s.backgroundColor),c=P(s.color);
 const tag=e.tagName;
 if(is(bg,AZ2)&&bg[3]>.5&&tag!=='INPUT'){ if(tag==='I'){e.style.setProperty('background-color',C.slider,'important')} else {e.style.setProperty('background-color',OZ,'important');e.style.setProperty('color','#fff','important')} e.dataset.t2=1;return}
 if(is(bg,AZ3)&&bg[3]>.5&&tag==='I'){e.style.setProperty('background-color',C.slider,'important');e.dataset.t2=1;return}
 if(is(c,AZ3)||is(c,AZ2)){const big=parseFloat(s.fontSize)>=24;if(e.closest('button'))return;e.style.setProperty('color',big?C.big:C.small,'important');e.dataset.t2=1}})}
let q=0;const run=()=>{if(q)return;q=setTimeout(()=>{q=0;shadow();fix()},100)};
new MutationObserver(run).observe(document.documentElement,{subtree:true,childList:true});addEventListener('load',run);setInterval(run,1500);run()})();
