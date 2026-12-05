// Настройка читаемости варианта 123 (Aida 05.12): свечения, мелкий текст, поля, кнопки. Конфиг подставляется при сборке.
(()=>{const C={"glow": "images", "glowS": 0.55, "glowA": ".85", "small": "rgba(255,255,255,A)", "minA": 1, "shadow": "0 1px 2px rgba(2,32,69,.55)", "inp": {"bg": "rgba(255,255,255,.16)", "fg": "#ffffff", "bd": "2px solid rgba(255,255,255,.75)", "ph": "rgba(255,255,255,.85)"}, "btn": {"bg": "#022045", "fg": "#ffffff"}, "dis": {"bg": "#3a5276", "fg": "#ffffff"}, "btnFrom": [31, 185, 243]};
const P=s=>{const m=s&&s.match(/rgba?\([^)]*\)/);if(!m)return null;const n=m[0].match(/[\d.]+/g).map(Number);if(n.length<4)n[3]=1;return n};
const css=`
${C.inp?`input:not([type=checkbox]):not([type=radio]):not(.opacity-0),textarea,select{background:${C.inp.bg}!important;color:${C.inp.fg}!important;border:${C.inp.bd}!important}
input::placeholder,textarea::placeholder{color:${C.inp.ph}!important;opacity:1!important}`:''}
button:disabled{opacity:1!important;cursor:not-allowed}
${C.dis?`button[type=submit]:disabled{background:${C.dis.bg}!important;color:${C.dis.fg}!important}`:''}
${C.shadow?`#top h1,#top h2,#top h3,#top p,#top span,#top li,#top label,#top a{text-shadow:${C.shadow}}`:''}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const isBtnBg=c=>c&&Math.abs(c[0]-C.btnFrom[0])<6&&Math.abs(c[1]-C.btnFrom[1])<6&&Math.abs(c[2]-C.btnFrom[2])<6&&c[3]>.5;
function leafText(e){for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim())return true;return false}
function walk(r,f){r.querySelectorAll('*').forEach(e=>{f(e);if(e.shadowRoot)walk(e.shadowRoot,f)})}
function texts(){const R=[];walk(document,e=>{if(!leafText(e))return;const b=e.getBoundingClientRect();if(b.width&&b.height)R.push([b.left+scrollX,b.top+scrollY,b.right+scrollX,b.bottom+scrollY])});return R}
function glows(){const box=[...document.querySelectorAll('div[aria-hidden].-z-10')][0];if(!box)return;const g=[...box.children];
 if(C.glow==='off'){g.forEach(d=>d.style.display='none');return}
 if(C.glow==='dim'){g.forEach(d=>d.style.opacity=C.glowA||'.35');return}
 if(C.glow==='images'){const T=texts();const mob=innerWidth<768;g.forEach(d=>{if(mob){d.style.display='none';return}
  d.style.display='';d.style.transform='scale('+(C.glowS||.5)+')';d.style.opacity=C.glowA||'.8';const b=d.getBoundingClientRect();
  const x1=b.left+scrollX,y1=b.top+scrollY,x2=b.right+scrollX,y2=b.bottom+scrollY;
  // радиальное пятно заметно примерно в половине своего круга
  const cx=(x1+x2)/2,cy=(y1+y2)/2,rx=(x2-x1)*.35,ry=(y2-y1)*.35;
  const hit=T.some(t=>t[0]<cx+rx&&t[2]>cx-rx&&t[1]<cy+ry&&t[3]>cy-ry);d.style.display=hit?'none':''})}}
function fix(){walk(document,e=>{const s=getComputedStyle(e);
 if(isBtnBg(P(s.backgroundColor))&&(e.tagName==='BUTTON'||e.tagName==='A'||e.tagName==='SPAN')){let pb=null,x=e.parentElement;while(x&&!pb){const c=P(getComputedStyle(x).backgroundColor);if(c&&c[3]>.5)pb=c;x=x.parentElement}
  const onWhite=pb&&(pb[0]+pb[1]+pb[2])/3>225&&C.btn.bg==='#ffffff';   // белая кнопка на белой плашке не видна: там синяя
  e.style.setProperty('background-color',onWhite?'#0b41bd':C.btn.bg,'important');e.style.setProperty('color',onWhite?'#ffffff':C.btn.fg,'important')}
 if(!leafText(e))return;const c=P(s.color);if(!c)return;
 if(c[0]>235&&c[1]>235&&c[2]>235&&c[3]<1&&parseFloat(s.fontSize)<24){e.style.setProperty('color',C.small.replace('A',Math.max(c[3],C.minA)),'important')}})}
let q=0;const run=()=>{if(q)return;q=setTimeout(()=>{q=0;fix();glows()},120)};
new MutationObserver(run).observe(document.documentElement,{subtree:true,childList:true});
addEventListener('load',run);addEventListener('resize',run);setInterval(run,2000);run()})();
