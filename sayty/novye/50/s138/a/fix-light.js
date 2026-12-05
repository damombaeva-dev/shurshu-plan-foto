(()=>{const T='33,66,171';const st=document.createElement('style');st.textContent=':is(input,textarea,select){color:rgb('+T+')!important}:is(input,textarea)::placeholder{color:rgba('+T+',.5)!important}';document.head.appendChild(st);
const P=s=>{const m=s&&s.match(/rgba?\([^)]*\)/);if(!m)return null;const n=m[0].match(/[\d.]+/g).map(Number);if(n.length<4)n[3]=1;return n};
const L=c=>(0.2126*c[0]+0.7152*c[1]+0.0722*c[2])/255;
function bgOf(e){while(e){if(e.nodeType===1){const s=getComputedStyle(e);const c=P(s.backgroundColor);if(c&&c[3]>=0.5)return c;
 if(s.backgroundImage.includes('gradient')){const all=(s.backgroundImage.match(/rgba?\([^)]*\)/g)||[]).map(P).filter(x=>x[3]>=0.5);if(all.length)return all[0]}}
 e=e.parentElement||(e.getRootNode&&e.getRootNode().host)||null}return null}
function fix(r){r.querySelectorAll('*').forEach(e=>{if(e.shadowRoot)fix(e.shadowRoot);if(e.dataset&&e.dataset.pf)return;
 const c=P(getComputedStyle(e).color);if(!c||c[0]<235||c[1]<235||c[2]<235)return;
 let t=false;for(const n of e.childNodes)if((n.nodeType===3&&n.textContent.trim())||n.nodeName==='svg'){t=true;break}if(!t)return;
 const b=bgOf(e);if(!b||L(b)<0.6)return;e.style.setProperty('color','rgba('+T+','+c[3]+')','important');if(e.dataset)e.dataset.pf=1})}
let q=0;const run=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;fix(document)})};
new MutationObserver(run).observe(document.documentElement,{subtree:true,childList:true});
addEventListener('load',run);setInterval(run,1500);run()})();
