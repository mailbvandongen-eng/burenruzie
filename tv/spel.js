(()=>{window.globalThis=window;window.KORTLONTJE_TV=!0;const i=(e,t,n)=>{e[t]||Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0})};i(Object,"fromEntries",e=>{const t={};for(const[n,r]of e)t[n]=r;return t});i(Object,"hasOwn",(e,t)=>Object.prototype.hasOwnProperty.call(e,t));const P=function(e){return e=Math.trunc(e)||0,this[e<0?this.length+e:e]};for(const e of[Array,String,Float32Array,Uint8Array])i(e.prototype,"at",P);i(Array.prototype,"flat",function(e=1){return this.reduce((t,n)=>t.concat(Array.isArray(n)&&e>1?n.flat(e-1):n),[])});i(Array.prototype,"flatMap",function(e,t){return this.map(e,t).flat()});i(String.prototype,"matchAll",function(e){const t=[];let n;const r=new RegExp(e.source,e.flags);for(;n=r.exec(this);)t.push(n);return t});i(window,"queueMicrotask",e=>Promise.resolve().then(e));i(Element.prototype,"replaceChildren",function(...e){for(;this.firstChild;)this.removeChild(this.firstChild);this.append(...e)});i(CanvasRenderingContext2D.prototype,"roundRect",function(e,t,n,r,o){o=Math.min(o,n/2,r/2),this.moveTo(e+o,t),this.arcTo(e+n,t,e+n,t+r,o),this.arcTo(e+n,t+r,e,t+r,o),this.arcTo(e,t+r,e,t,o),this.arcTo(e,t,e+n,t,o),this.closePath()});window.AbortController||(window.AbortSignal=function(){},window.AbortController=function(){this.signal=void 0,this.abort=()=>{}});AbortSignal.any||(AbortSignal.any=()=>{});{const e=Array.prototype.sort;Array.prototype.sort=function(t){if(!t||this.length<11)return e.call(this,t);const n=this.map((r,o)=>({x:r,i:o}));e.call(n,(r,o)=>t(r.x,o.x)||r.i-o.i);for(let r=0;r<n.length;r++)this[r]=n[r].x;return this}}{const e=Math.hypot;Math.hypot=function(t,n,r){return arguments.length===2?Math.sqrt(t*t+n*n):arguments.length===3?Math.sqrt(t*t+n*n+r*r):e.apply(Math,arguments)}}window.createImageBitmap=void 0;document.body.classList.add("pad");const E=()=>document.documentElement.style.setProperty("--u",innerHeight/540+"px");E();addEventListener("resize",E);const j={38:[12,"ArrowUp"],40:[13,"ArrowDown"],37:[14,"ArrowLeft"],39:[15,"ArrowRight"],13:[0,"Enter"]},T=[10009,461,27],b=[415,19,10252],s={},u={},p={427:12,428:13,33:12,34:13};function A(e,t){if(!t){delete s[e];return}!window.KL||KL.laag()||s[e]||(s[e]={knop:p[e]},u[p[e]]=14,setTimeout(()=>{delete s[e]},1500))}addEventListener("message",e=>{const t=e.data;e.source===window.parent&&t&&p[t.tvToets]&&A(t.tvToets,t.neer)});const w=(e,t)=>window.dispatchEvent(new KeyboardEvent(e,{key:t,bubbles:!0}));addEventListener("keydown",e=>{if(!e.isTrusted||!window.KL)return;const t=e.keyCode,n=j[t];if(p[t])return e.preventDefault(),e.stopImmediatePropagation(),A(t,!0);if(!(!n&&!T.includes(t)&&!b.includes(t))&&(e.preventDefault(),e.stopImmediatePropagation(),document.body.classList.add("pad"),!(e.repeat||s[t]))){if(T.includes(t))return s[t]={niets:1},KL.terug();if(b.includes(t)){s[t]={niets:1},!KL.laag()&&KL.mijn()&&KL.wapens();return}KL.laag()?(s[t]={knop:n[0]},u[n[0]]=2):KL.doel()?(s[t]={knop:t===13?7:void 0,as:t===13?void 0:t},t===13&&(u[7]=2)):(s[t]={key:n[1]},w("keydown",n[1]))}},!0);addEventListener("keyup",e=>{if(!e.isTrusted)return;const t=s[e.keyCode];t&&(delete s[e.keyCode],e.preventDefault(),e.stopImmediatePropagation(),t.key&&w("keyup",t.key))},!0);addEventListener("blur",()=>{for(const e in s)s[e].key&&w("keyup",s[e].key),delete s[e]});const K=navigator.getGamepads?navigator.getGamepads.bind(navigator):()=>[],a=[],k={index:0,id:"tv",connected:!0,mapping:"standard",axes:[0,0,0,0],buttons:a};for(let e=0;e<17;e++)a.push({pressed:!1,value:0});Object.defineProperty(navigator,"getGamepads",{configurable:!0,value:()=>{for(const t of a)t.pressed=!1,t.value=0;const e=k.axes;e[0]=e[1]=e[2]=e[3]=0;try{const t=K();for(let n=0;n<t.length;n++){const r=t[n];if(!(!r||r.connected===!1)){for(let o=0;o<17&&o<r.buttons.length;o++){const h=r.buttons[o];(h.pressed||h.value>.5)&&(a[o].pressed=!0,a[o].value=1)}for(let o=0;o<4;o++)Math.abs(r.axes[o]||0)>Math.abs(e[o])&&(e[o]=r.axes[o])}}}catch(t){}for(const t in s){const n=s[t];if(n.knop!==void 0&&(a[n.knop].pressed=!0,a[n.knop].value=1),n.as){const r=[37,39,38,40].indexOf(n.as),o=r<2?2:3;e[o]=r%2?.8:-.8}}for(const t in u)u[t]>0&&(u[t]--,a[t].pressed=!0,a[t].value=1);return[k]}});const m=[1,.84,.67],S=()=>{try{return Number(localStorage.getItem("kortlontje-tv-trap"))||0}catch(e){return 0}};let d=Math.min(2,Math.max(0,S())),g=0,l=0,c=0,f=0,L=0;const O=/[?&]meet/.test(location.search),y=(e,t)=>{if(!O)return;const n=new XMLHttpRequest;n.open("POST","/meld"),n.setRequestHeader("content-type","application/json"),n.send(JSON.stringify({soort:e,d:t}))};addEventListener("error",e=>y("fout",String(e.message)+" "+e.lineno+":"+e.colno));addEventListener("unhandledrejection",e=>y("fout",String(e.reason&&e.reason.stack||e.reason).slice(0,900)));window.TV_METING=[];window.TV_TRAP=()=>m[d];(function e(t){if(requestAnimationFrame(e),g++,f=Math.max(f,t-L),L=t,t-l<2500)return;const n=Math.round(g*1e3/(t-l)),r=window.__burenruzie,o=window.KL&&KL.laag(),v={scherm:!r||!r.spel?"begin":o?o.id:r.spel.beurt.fase,fps:n,langste:Math.round(f),maat:m[d],opdrachten:r?r.beeld.renderer.opdrachten:0};g=0,f=0;const M=!l;if(l=t,!(M||document.hidden)){if(TV_METING.push(v),TV_METING.length>400&&TV_METING.shift(),y("fps",v),!r||!r.spel||o){c=0;return}if(n<33){if(++c>=3&&d<2){c=0,d++;try{localStorage.setItem("kortlontje-tv-trap",d)}catch(C){}r.beeld.renderer.zetMaat(m[d])}}else c=0}})(0);})();

(()=>{var Nt={LUCHT:0,AARDE:1,STEEN:2},qh=[0,1,.55,0,0];function _n(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Bs=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),ke=84,Qt=170,Ot=[84,180],Zr=66,Li=1254,Ut=[746,1186],nt=[366,640],Ci=1204;function dr(i){let e=_n(i),t=new Uint8Array(1320*1e3),r=new Float32Array(1320),a=Array.from({length:4},(l,h)=>({a:11/(h+1)*(.4+e()),f:(h+2)*(.6+e()*.6)*Math.PI*2/1320,p:e()*9}));for(let l=0;l<1320;l++){let h=Qt,u=Bs(650,676,l)*(1-Bs(716,744,l));for(let c of a)h+=u*.6*c.a*Math.sin(l*c.f+c.p);r[l]=Math.round(h)}for(let l=0;l<1320;l++)for(let h=0;h<r[l];h++)t[h*1320+l]=h<34?Nt.STEEN:Nt.AARDE;cr(t,0,Qt-26,ke+4,26,Nt.STEEN),cr(t,ke+4,Qt-7,364-ke-4,7,Nt.STEEN),cr(t,nt[0],Qt-8,nt[1]-nt[0],8,Nt.STEEN),cr(t,Ut[0],Qt-6,Ut[1]-Ut[0],6,Nt.STEEN),cr(t,Ci,Qt-8,1320-Ci,8,Nt.STEEN);for(let l=0;l<5;l++)Yh(t,120+e()*1080,50+e()*60,20+e()*30,12+e()*14,Nt.STEEN,e()*7,h=>h===Nt.AARDE);let n=(l,h,u,c=34,d=48)=>{let p=[];for(let m=0;p.length<4&&m<4e3;m++){let v=Math.round(l+e()*(h-l)),x=Math.max(18,d-m/12);!u.some(f=>Math.abs(f-v)<c)&&p.every(f=>Math.abs(f-v)>x)&&p.push(v)}return p},s=[n(Ot[1]+26,312,[ke+146],18,36),[Math.round(790+e()*60),...n(nt[1]+20,Li-14,[788,818,848,1036,1112,1226],30,60).slice(0,2)]];s[0].splice(3);let o=[Math.round(Ot[0]+22+e()*44),Math.round(1052+e()*44)];for(let l of[0,1])s[l].splice(1,0,{x:o[l],hoog:!0});return{m:t,zaad:i,plekken:s,huizen:[{team:0,gy:Qt,hoogte:r},{team:1,plein:!0,gy:Qt,hoogte:r}],hoogte:r}}function Yh(i,e,t,r,a,n,s=0,o=null){for(let l=Math.max(0,Math.floor(t-a));l<=Math.min(999,Math.ceil(t+a));l++)for(let h=Math.max(0,Math.floor(e-r));h<=Math.min(1319,Math.ceil(e+r));h++){let u=(h-e)/r,c=(l-t)/a,d=Math.atan2(c,u),p=.8+.12*Math.sin(d*3+s)+.07*Math.sin(d*7+s*2);if(p*=p,u*u+c*c>p)continue;let m=l*1320+h;o&&!o(i[m])||(i[m]=n)}}function cr(i,e,t,r,a,n){for(let s=Math.max(0,Math.round(t));s<Math.min(1e3,Math.round(t+a));s++)for(let o=Math.max(0,Math.round(e));o<Math.min(1320,Math.round(e+r));o++)i[s*1320+o]=n}var dt=(i,e,t)=>(e=Math.round(e),t=Math.round(t),e>=0&&e<1320&&t>=0&&t<1e3&&i[t*1320+e]!==0);function Hs(i,e,t,r){let a=Math.max(0,Math.floor(e-r)),n=Math.min(1319,Math.ceil(e+r)),s=Math.max(0,Math.floor(t-r)),o=Math.min(999,Math.ceil(t+r)),l=0;for(let h=Math.max(34,s);h<=o;h++)for(let u=a;u<=n;u++){let c=h*1320+u,d=i[c];if(!d)continue;let p=r*qh[d];(u-e)**2+(h-t)**2<=p*p&&(i[c]=0,l++)}return{x0:a,y0:s,x1:n,y1:o,weg:l}}function Ii(i,e,t){if(e=Math.round(e),e<0||e>=1320)return-1;for(let r=Math.min(999,Math.round(t));r>=0;r--)if(i[r*1320+e])return r+1;return-1}function xn(i,e){return Ii(i,e,999)}function Gs(i){let e=[],t=i[0],r=0;for(let a=0;a<i.length;a++)i[a]===t&&r<65535?r++:(e.push(t,r),t=i[a],r=1);return e.push(t,r),e.join(",")}function js(i){let e=i.split(",").map(Number),t=new Uint8Array(1320*1e3),r=0;for(let a=0;a<e.length;a+=2)t.fill(e[a],r,r+e[a+1]),r+=e[a+1];return t}var st=2,zt=null,tt=null,ei=null,Pi=null;function Vs(i,e,t){let r=Math.ceil(1320/st),a=Math.floor(e/st),n=r*a,s=[],o=i.el,l=i.weg,h=i.grond,u=new Uint8Array(o.length+1);for(let c=0;c<o.length;c++)u[c+1]=t(o[c].mat)?0:1;zt=zt||new Uint8Array(n),tt=tt||new Uint8Array(n),ei=ei||new Int32Array(n+8),Pi=Pi||new Int32Array(n);for(let c=0;c<2;c++){let d=c?i.hard:i.decor,p=c?2:1;zt.fill(0),tt.fill(0);let m=0,v=0;for(let f of o){if(t(f.mat)||f.staat==="weg")continue;let[g,_,y,S]=i.vak(f);for(let w=_;w<S;w++){let k=(w>>1)*r;for(let A=g,E=w*1320+g;A<y;A++,E++)if(u[d[E]]&&!(l[E]&p)){let R=k+(A>>1);zt[R]||(zt[R]=1,Pi[v++]=R)}}}if(!v)continue;for(let f=0;f<v;f++){let g=Pi[f],_=g%r,y=g/r|0,S=Math.min(1319,_*st+1);for(let w=0;w<5;w++){let k=y*st+1-w;if(k>=0&&h[k*1320+S]){tt[g]=1,ei[m++]=g;break}}}for(;m;){let f=ei[--m],g=f%r,_;g+1<r&&!tt[_=f+1]&&zt[_]&&(tt[_]=1,ei[m++]=_),g>0&&!tt[_=f-1]&&zt[_]&&(tt[_]=1,ei[m++]=_),(_=f+r)<n&&!tt[_]&&zt[_]&&(tt[_]=1,ei[m++]=_),(_=f-r)>=0&&!tt[_]&&zt[_]&&(tt[_]=1,ei[m++]=_)}let x=[];for(let f=0;f<v;f++)tt[Pi[f]]||x.push(Pi[f]);x.sort((f,g)=>f-g);for(let f of x){let g=f%r,_=f/r|0,y=0;for(let S=_*st;S<_*st+st;S++)for(let w=g*st;w<Math.min(1320,g*st+st);w++){let k=S*1320+w;u[d[k]]&&!(l[k]&p)&&(y=d[k],l[k]|=p,p===2&&i.zetPixel(k))}y&&s.push({id:y-1,x:g*st+1,y:_*st+1})}}s.length&&(i.telStaat(new Set(s.map(c=>c.id))),i.op("valt",{n:s.length,stukken:s}))}function Ws(i,e,t,r,a,n,s,o){if(s<5)return 0;let l=new Map,h=i.el,u=i.weg,c=i.decor,d=i.hard,p=0,m=Math.max(0,Math.floor(a-s)),v=Math.min(1319,Math.ceil(a+s)),x=Math.max(0,Math.floor(n-s)),f=Math.min(e-1,Math.ceil(n+s)),g=(s*.7*1.03)**2,_=new Float64Array(h.length+1);for(let S=0;S<h.length;S++)_[S+1]=t(h[S].mat)?0:r[h[S].mat].gat;for(let S=x;S<=f;S++)for(let w=m;w<=v;w++){let k=S*1320+w,A=c[k],E=d[k];if(!A&&!E)continue;let R=w-a,L=S-n,P=R*R+L*L;if(P>g)continue;let j=u[k],F=A&&!(j&1)&&_[A]>0,z=E&&!(j&2)&&_[E]>0;if(!F&&!z)continue;let Z=Math.atan2(L,R),fe=.9+.07*Math.sin(Z*5+a)+.05*Math.sin(Z*11+n);if(F){let ue=s*_[A]*fe;P<=ue*ue&&(u[k]|=1,l.set(A-1,(l.get(A-1)||0)+1),p++)}if(z){let ue=s*_[E]*fe;P<=ue*ue&&(u[k]|=2,i.zetPixel(k),l.set(E-1,(l.get(E-1)||0)+1),p++)}}if(!p)return 0;let y=[];return l.forEach((S,w)=>y.push({id:w,aantal:S})),i.op("hap",{x:a,y:n,r:s,duw:o,delen:y,vak:{x0:m,y0:x,x1:v,y1:f}}),i.los=!0,i.telStaat(l.keys()),p}var ne=420,Ft={latten:{gat:.64,brandt:!0},haag:{gat:.7,brandt:!0},hout:{gat:.6,hard:!0,brandt:!0},baksteen:{gat:.62,hard:!0},pannen:{gat:.7,hard:!0},beton:{gat:.45,hard:!0},los:{sterkte:14,brandt:!0},wagen:{sterkte:85}},Ue=i=>i==="los"||i==="wagen",Xs={trampoline:[61,20,20],bbq:[21,27,14],gasfles:[11,16,10],tuinset:[50,23,14],speelauto:[30,14,18],parkbank:[34,20,24],lantaarn:[22,100,44],boom:[93,144,70],schommel:[140,92,72],draaimolen:[112,76,78],glijbaan:[86,60,60],auto_a:[68,25,55],auto_w:[68,24,55],busje:[84,37,65],zonnepaneel:[30,14,12],ladder:[14,54,30],waterkanon:[150,74,85]},Zh={auto_a:[[2,64,15],[16,38,24]],auto_w:[[2,64,14],[18,40,23]],busje:[[2,80,22],[6,66,36]],waterkanon:[[4,142,34],[40,106,57]]};function Jh(i,e){let t=[],r=(o,l,h,u,c,d,p)=>t.push({soort:c,mat:d,x:o+h/2,y:l+u/2,w:h,h:u,team:i,tex:p}),a=e-1,n=(o,l,h=a)=>{let[u,c,d]=Xs[o];r(l,h,u,c,"buiten","los","s_"+o),t.at(-1).sterkte=d};for(let o=0;o<4;o++)for(let[l,h]of[[2,-93],[0,-62],[1,-31]])r(ke+h,a+o*33,31,33,"muur","baksteen",`gevel_${o}_${l}`);for(let[o,l]of[[0,-98],[0,-62],[1,-26]])r(ke+l,a+132,36,13,"dak","pannen","kopdak_"+o);n("zonnepaneel",2,a+144),n("zonnepaneel",34,a+144),r(ke,a+106,17,13,"airco","beton","airco"),r(Ot[0],a+68,60,11,"overkap","hout","over_dak"),r(Ot[0]+60,a+68,36,11,"overkap","hout","over_balk"),r(Ot[1]-10,a,7,68,"overkap","hout","over_paal");let s=Math.floor((326-ke-42)/22);for(let o=0;o<s;o++)r(ke+o*22,a,22,66,"tuinhek","latten",o===6?"tuin_schep":o%4===2?"tuin_paal":"tuin_"+(o*5+(o>>2))%4);r(ke+s*22,a,326-ke-s*22,72,"tuinhek","latten","tuin_poort");for(let o=0;o<2;o++)r(Ot[1]+14+o*44,a,44,14,"gras","latten",o%2?"s_grasrand_b":"s_grasrand");n("gasfles",ke+4),n("bbq",ke+16),n("tuinset",ke+38),r(Ot[1]+2,a,22,18,"kist","hout","kist"),n("speelauto",Ot[1]+72),n("trampoline",260),r(ke+139,a-1,14,13,"muurtje","baksteen","muurtje_onder"),r(ke+139,a+12,14,13,"muurtje","baksteen","muurtje_boven");for(let[o,l]of[[0,0],[1,18]])r(326+l,a,18,33,"schutting","hout","dwars_1_"+o);return t}function Kh(i,e,t){let r=[],a=(l,h,u,c,d,p,m)=>r.push({soort:d,mat:p,x:l+u/2,y:h+c/2,w:u,h:c,team:i,tex:m}),n=(l,h)=>Math.min(t[Math.round(l)],t[Math.min(1319,Math.round(l+h))],t[Math.round(l+h/2)])-1,s=(l,h,u="los",c=null)=>{let[d,p,m]=Xs[l];a(h,c!=null?c:n(h,d),d,p,"buiten",u,"s_"+l),Object.assign(r.at(-1),{sterkte:m,staan:Zh[l]})};for(let l=0,h=366;h<nt[1]-10;l++,h+=22)a(h,n(h,22),22,56,"tuinhek","latten","straat_"+(l*2+(l>>2))%3);for(let l=0,h=nt[1]+2;h<1320;l++,h+=62)a(h,n(h,Math.min(66,1319-h)),66,40,"haag","haag",l%2?"s_haag_b":"s_haag");s("auto_a",392),s("auto_w",472),s("busje",552),s("lantaarn",nt[1]+6),s("parkbank",694),s("boom",1108),s("schommel",752),s("draaimolen",894);let o=Math.max(n(1030,10),n(1106,10));for(let l of[1030,1106])a(l,o,10,62,"paal","hout","speel_paal");a(1030,o+62,86,10,"plank","hout","speel_plank");for(let l of[1030,1072])a(l,o+72,8,44,"paal","hout","speel_paal");return a(1028,o+116,54,9,"plank","hout","speel_plank"),s("ladder",1086,"los",o+72),s("glijbaan",1111,"los",o+8),a(1136,n(1136,22),22,18,"kist","hout","kist"),s("waterkanon",1168,"wagen"),r}var Jr=class{constructor(e,t,r){this.grond=t,this.water=r,this.n=0,this.los=!1,this.wacht=0,this.el=[];for(let a of e)for(let n of a.plein?Kh(a.team,a.gy,a.hoogte):Jh(a.team,a.gy))n.id=this.el.length,n.staat="vast",n.schade=0,n.a=0,this.el.push(n);this.weg=new Uint8Array(1320*ne),this.decor=new Uint16Array(1320*ne),this.hard=new Uint16Array(1320*ne),this.op=()=>{}}koppelMasker(e){this.m=e}vak(e){return[Math.max(0,Math.round(e.x-e.w/2)),Math.max(0,Math.round(e.y-e.h/2)),Math.min(1320,Math.round(e.x+e.w/2)),Math.min(ne,Math.round(e.y+e.h/2))]}bouwWereld(){this.decor.fill(0),this.hard.fill(0);for(let e of this.el){if(Ue(e.mat)||e.staat==="weg")continue;let t=Ft[e.mat].hard?this.hard:this.decor,[r,a,n,s]=this.vak(e);for(let o=a;o<s;o++)t.fill(e.id+1,o*1320+r,o*1320+n)}for(let e of this.el)e.staan&&e.staat==="vast"&&this.staanVlak(e,t=>{this.hard[t]=e.id+1,this.weg[t]&=1});if(this.m)for(let e=0;e<1320*ne;e++)this.zetPixel(e)}staanVlak(e,t){for(let[r,a,n]of e.staan){let s=Math.round(e.x-e.w/2+r),o=Math.round(e.y-e.h/2);for(let l=o;l<o+n;l++)for(let h=Math.max(0,s);h<Math.min(1320,s+a);h++)t(l*1320+h)}}zetPixel(e){let t=this.grond[e];this.m[e]=t||(this.hard[e]&&!(this.weg[e]&2)?3:0)}grondVeranderd(){}toestand(){let e=[],t=this.weg[0],r=0;for(let a of this.weg)a===t?r++:(e.push(t,r),t=a,r=1);return e.push(t,r),{el:this.el.map(a=>[a.staat,Math.round(a.schade*100)/100]),weg:e.join(","),n:this.n,los:this.los,wacht:this.wacht}}zetToestand(e){e.el.forEach(([r,a],n)=>Object.assign(this.el[n],{staat:r,schade:a}));let t=e.weg.split(",").map(Number);for(let r=0,a=0;r<t.length;r+=2)this.weg.fill(t[r],a,a+t[r+1]),a+=t[r+1];this.n=e.n||0,this.los=!!e.los,this.wacht=e.wacht||0,this.bouwWereld(),this.op("gaten",null)}herstart(e){this.m.set(this.grond),this.zetToestand(e)}rnd(){return this.n=(this.n*1103515245+12345)%2147483648,this.n/2147483648}afstand(e,t,r){return Math.hypot(Math.max(0,Math.abs(t-e.x)-e.w/2),Math.max(0,Math.abs(r-e.y)-e.h/2))}ontplof(e,t,r,a,n){let s=r*1.5+10;for(let o of this.el)if(o.staat==="vast"&&Ue(o.mat)){let l=this.afstand(o,e,t);if(l>s)continue;o.schade+=a*Math.pow(1-l/s,.65),o.schade>=o.sterkte&&this.blaasWeg(o,e,t,n)}this.hap(e,t,Math.min(r,a*1.15),n),this.kijkGrond(e,t,n)}hap(e,t,r,a=200){return Ws(this,ne,Ue,Ft,e,t,r,a)}kijkSteun(){Vs(this,ne,Ue)}telStaat(e){for(let t of e){let r=this.el[t];if(r.staat!=="vast")continue;let a=Ft[r.mat].hard?2:1,[n,s,o,l]=this.vak(r),h=0,u=0;for(let c=s;c<l;c+=2)for(let d=n;d<o;d+=2)h++,this.weg[c*1320+d]&a||u++;u<h*.3&&(r.staat="kapot")}}blaasWeg(e,t,r,a=300){e.staat="kapot",e.staan&&this.staanVlak(e,h=>{this.hard[h]===e.id+1&&(this.hard[h]=0,this.zetPixel(h))});let n=e.x-t,s=e.y-r+14,o=Math.hypot(n,s)||1,l=Math.min(420,140+a*.45);this.op("breek",{id:e.id,x:e.x,y:e.y,mat:e.mat,vx:n/o*l,vy:Math.abs(s/o)*l*.6+170})}kijkGrond(e,t,r){for(let a of this.el){if(a.staat!=="vast"||!Ue(a.mat)||Math.abs(a.x-e)>a.w/2+90)continue;let n=a.tex==="s_ladder"||a.tex==="s_zonnepaneel"?6:a.tex==="s_boom"||a.tex==="s_lantaarn"?5:a.w*.4,s=Math.round(a.y-a.h/2)-(a.tex==="s_glijbaan"?8:0),o=0,l=0;for(let h=a.x-n;h<=a.x+n;h+=2){let u=Math.round(h);if(!(u<0||u>=1320)){o++;for(let c=0;c<9;c++){let d=Math.max(0,s-c)*1320+u;if(this.grond[d]||this.hard[d]&&this.hard[d]!==a.id+1&&!(this.weg[d]&2)){l++;break}}}}o&&l<o*.55&&this.blaasWeg(a,e,t,r)}}brand(e,t,r=.6){let a=null,n=60;for(let s of this.el){if(s.staat!=="vast"||!Ft[s.mat].brandt)continue;let o=this.afstand(s,e,t);o<12?Ue(s.mat)&&(s.schade+=s.sterkte*r,s.schade>=s.sterkte&&this.blaasWeg(s,e,t-12,60)):o<n&&(n=o,a={x:s.x+Math.sign(e-s.x)*Math.min(s.w/3,Math.abs(e-s.x)),y:s.y-s.h/2+4})}return this.hapHout(e,t+6,20*r),a}hapHout(e,t,r){let a=Math.max(0,Math.min(ne-1,Math.round(t)))*1320+Math.max(0,Math.min(1319,Math.round(e))),n=this.hard[a]||this.decor[a];n&&Ft[this.el[n-1].mat].brandt&&this.hap(e,t,r,40)}stap(){this.los&&++this.wacht>=12&&(this.wacht=0,this.los=!1,this.kijkSteun())}delen(){return this.el.filter(e=>e.staat==="vast"||!Ue(e.mat)&&e.staat!=="weg")}};var Kr=640,$h=140,We=1/120,Qh=45,eu=4,ft=28,qs=100,tu=4,iu=75,Ys={vy:330,vx:130},ru=20,Y={cobra:{naam:"Cobra 6",soort:"gooi",v:800,wind:0,zwaarte:1,stuiter:.38,lont:3,straal:46,schade:50,duw:560,beeld:"w_cobra",arm:"gooi"},kaars:{naam:"Romeinse kaars",soort:"straal",bal:"kaarsbal",keer:10,tussen:.42,tijd:4.3,v:560,wind:.5,zwaarte:.62,straal:16,schade:13,duw:170,beeld:"w_kaars1",arm:"kaars1"},kaars3:{naam:"Driedubbele kaars",soort:"straal",bal:"kaarsbal",keer:10,tegelijk:3,tussen:.42,tijd:4.3,v:560,wind:.5,zwaarte:.62,straal:16,schade:13,duw:170,aantal:2,beeld:"w_kaars3",arm:"kaars"},vuurpijl:{naam:"Vuurpijl uit de hand",soort:"schiet",direct:!0,v:630,wind:.25,zwaarte:.5,barst:3.2,straal:38,schade:34,duw:420,na:"bol",aantal:3,beeld:"w_vuurpijl",arm:"houd"},shell:{naam:"Shell",soort:"schiet",top:!0,v:920,wind:.5,zwaarte:1,straal:22,schade:16,duw:200,aantal:4,beeld:"w_knetter",arm:"gooi"},reus:{naam:"Reuzenshell",soort:"gooi",v:560,wind:0,zwaarte:1.1,stuiter:.15,lont:3,straal:60,schade:32,duw:420,na:"waaier",aantal:1,beeld:"w_reus",arm:"houd"},fontein:{naam:"Fontein",soort:"gooi",v:800,wind:0,zwaarte:1,stuiter:.2,vastLont:1.7,ding:"fontein",straal:10,schade:6,duw:60,aantal:2,beeld:"w_fontein",arm:"gooi"},random:{naam:"Random",soort:"gooi",v:830,wind:0,zwaarte:1,stuiter:.3,vastLont:2,straal:30,schade:40,duw:400,beeld:"w_random",arm:"gooi"},keukenmeid:{naam:"Gillende keukenmeid",soort:"schiet",gil:!0,v:640,wind:.2,zwaarte:.35,barst:3.2,straal:34,schade:36,duw:460,na:"vonk",beeld:"w_keukenmeid"},ratelband:{naam:"Ratelband",soort:"gooi",v:830,wind:0,zwaarte:1,stuiter:.25,vastLont:1.5,ding:"rol",straal:10,schade:6,duw:60,beeld:"w_rol"},kerstboom:{naam:"Brandende kerstboom",soort:"schiet",v:880,wind:.4,zwaarte:1,straal:16,schade:10,duw:120,na:"plas",beeld:"w_kerstboom"},melkbus:{naam:"Melkbus",soort:"gooi",v:760,wind:0,zwaarte:1.15,stuiter:.3,vastLont:2.4,straal:56,schade:50,duw:760,na:"vuur",beeld:"w_melkbus"},taart:{naam:"Vuurwerktaart",soort:"gooi",v:700,wind:0,zwaarte:1.1,stuiter:.2,vastLont:2.6,straal:75,schade:66,duw:780,na:"sterren",beeld:"w_taart"},stinkbom:{naam:"Stinkbom",soort:"schiet",v:860,wind:.5,zwaarte:1,straal:14,schade:8,duw:130,na:"mest",aantal:2,beeld:"w_stink",arm:"gooi"},drone:{naam:"Drone",soort:"voertuig",tijd:12,straal:46,schade:48,duw:520,aantal:1,beeld:"w_drone",arm:"houd"},katapult:{naam:"Katapult",soort:"schiet",v:980,wind:.8,zwaarte:1,straal:34,schade:44,duw:430,beeld:"w_katapult",arm:"katapult"},ballon:{naam:"Waterballon",soort:"schiet",v:860,wind:.5,zwaarte:1,straal:46,schade:34,duw:720,na:"nat",beeld:"w_ballon",arm:"gooi"},eieren:{naam:"Eieren",soort:"salvo",bal:"ei",keer:6,tussen:.16,spreiding:.09,v:860,wind:.4,zwaarte:1,straal:15,schade:11,duw:150,beeld:"w_ei",arm:"gooi"},superspuit:{naam:"Superspuit",soort:"straal",nat:!0,tijd:1.8,bereik:150,schade:30,aantal:3,beeld:"w_superspuit",arm:"waterspuit"},traangas:{naam:"Traangas",soort:"schiet",v:940,wind:1,zwaarte:1,straal:30,schade:30,duw:240,na:"gas",beeld:"w_gas",arm:"gas"},rubber:{naam:"Rubberkogels",soort:"schot",schoten:2,bereik:800,straal:9,schade:25,duw:320,beeld:"w_rubber",arm:"gas"},flits:{naam:"Flitsgranaat",soort:"gooi",v:830,wind:0,zwaarte:1,stuiter:.42,lont:3,straal:44,schade:48,duw:520,beeld:"w_flits",arm:"gooi"},waterkanon:{naam:"Waterkanon",soort:"doel",jet:!0,tijd:1.7,schade:40,aantal:3,beeld:"w_waterkanon",arm:"houd"},charge:{naam:"Charge",soort:"leg",ding:"charge",aantal:2,beeld:"w_charge",arm:"knuppel"},politieheli:{naam:"Politiehelikopter",soort:"doel",bommen:4,bom:"gasbus",aantal:1,beeld:"w_heli",arm:"houd"},worst:{naam:"Worst voor DAX",soort:"worst",aantal:2,beeld:"w_worst",arm:"houd"},kaarsbal:{zwaarte:.62,wind:.5,straal:16,schade:13,duw:170,na:"vonk"},goud:{naam:"Shell",soort:"schiet",top:!0,v:920,wind:.5,zwaarte:1,straal:22,schade:16,duw:200,na:"goud",beeld:"w_knetter"},knetter:{naam:"Shell",soort:"schiet",top:!0,v:920,wind:.5,zwaarte:1,straal:22,schade:16,duw:200,na:"knetter",beeld:"w_knetter"},vlinder:{naam:"Shell",soort:"schiet",top:!0,v:920,wind:.5,zwaarte:1,straal:22,schade:16,duw:200,na:"vlinder",beeld:"w_knetter"},palm:{naam:"Shell",soort:"schiet",top:!0,v:920,wind:.5,zwaarte:1,straal:22,schade:16,duw:200,na:"palm",beeld:"w_knetter"},splitter:{naam:"Shell",soort:"schiet",top:!0,v:920,wind:.5,zwaarte:1,straal:22,schade:16,duw:200,na:"splitter",beeld:"w_knetter"},gloei:{zweef:210,val:88,straal:13,schade:9,duw:50,na:"smeul"},knet:{zweef:190,val:100,barst:2.6,straal:24,schade:10,duw:150,na:"vonk"},fladder:{zweef:260,val:66,wiebel:95,straal:18,schade:11,duw:120},palmster:{zwaarte:.42,wind:.8,straal:18,schade:12,duw:130,na:"smeul"},split:{zwaarte:.3,wind:.6,barst:.6,straal:12,schade:6,duw:80,na:"spetter"},bol:{straal:44,schade:14,duw:240,na:"bolsterren"},bolster:{los:.18,zwaarte:.4,wind:.6,straal:14,schade:6,duw:80,na:"smeul"},waaierster:{los:.28,zwaarte:.7,wind:.2,straal:18,schade:5,duw:80,na:"vonk"},eindknal:{straal:44,schade:38,duw:560,na:"vonk"},ei:{zwaarte:1,wind:.4,straal:15,schade:11,duw:150,na:"struif"},gasbus:{zwaarte:1,wind:.3,straal:18,schade:14,duw:160,na:"gas"},ster:{zwaarte:.8,wind:.5,straal:10,schade:7,duw:100,na:"vonk"},rotje:{straal:15,schade:7,duw:210,na:"vonk"},mestknal:{straal:52,schade:44,duw:560,na:"vuur"},autoknal:{straal:60,schade:52,duw:640,na:"vuur"},dronebom:{zwaarte:1,wind:.2,straal:46,schade:48,duw:520},vat:{straal:55,schade:50,duw:600}},$r={familie:["cobra","kaars","kaars3","vuurpijl","shell","reus","fontein","random"],kinderen:["katapult","ballon","eieren","superspuit","stinkbom","drone"],me:["traangas","rubber","flits","waterkanon","charge","politieheli","worst"]},au={familie:["kaars3","vuurpijl","shell","reus","fontein"],kinderen:["superspuit","stinkbom","drone"],me:["waterkanon","charge","politieheli"]},Zs=["keukenmeid","keukenmeid","ratelband","ratelband","fontein","fontein","kerstboom","melkbus","stinkbom","taart","goud","knetter","vlinder","palm","splitter"],Js=["goud","knetter","vlinder","palm","splitter"],Pe={buren:{soort:"familie",naam:"De buren",figuren:["b1","b2","b3","b4"]},grote:{soort:"familie",naam:"De familie",figuren:["f01","f02","f03","f04","f05","f06"]},kleine:{soort:"kinderen",naam:"De kinderen",figuren:["f07","f08","f09","f10","f11"]},me:{soort:"me",naam:"ME",figuren:["m1","m2","m3","m4"]}},Qr={b1:"Truus",b2:"Greet",b3:"Appie",b4:"Sjonnie",f01:"Opa",f02:"Oma",f03:"Pet",f04:"Stekel",f05:"Staart",f06:"Krul",f07:"Bobbie",f08:"Tover",f09:"Vlecht",f10:"Snel",f11:"Kuif",m1:"Brul",m2:"Bibber",m3:"Snor",m4:"Vlecht"},ea=i=>({team:i?"me":"buren",naam:"",leden:Pe[i?"me":"buren"].figuren.slice(0,4).map(e=>({fig:e,naam:Qr[e]}))});function nu(i,e,t,r,a){if(i.t<(e.los||0))return null;let n=i.t<=.3;for(let s=0;s<t.length;s++){let o=t[s],l=o.x-r;if(l<11&&l>-11&&a>o.y-2&&a<o.y+ft&&!(n&&o.id===i.van))return o}return null}var ti=class{constructor(e={},t=null){var s,o;if(this.luisteraars={},this.schoten=[],this.vliegers=[],t){if(t.versie!==14)throw new Error("oud spel");let{grond:l,bouw:h,...u}=t;Object.assign(this,u),this.zones||(this.zones=[]),this.straks||(this.straks=[]),this.luisteraars={},this.schoten=[],this.vliegers=[],this.rust=0,this.maakBouw(dr(this.zaad).huizen,js(l)),this.bouw.zetToestand(h),this.startBeurt(this.beurt.team,!0);return}this.versie=14,this.straks=[],this.zones=[];let r=(s=e.zaad)!=null?s:Math.floor(Math.random()*1e9),a=dr(r);this.zaad=r,this.water=-400,this.maakBouw(a.huizen,a.m),this.bouw.n=r%2147483647,this.bouw.bouwWereld(),this.modus=e.modus||"computer",this.moeilijk=(o=e.moeilijk)!=null?o:2,this.randZaad=r^1540483477;let n=[0,1].map(l=>{var h;return((h=e.gezinnen)==null?void 0:h[l])||ea(l)});this.teams=[0,1].map(l=>({nr:l,naam:n[l].naam||"",ai:this.modus==="computer"&&l===1,beurtIdx:0,soort:Pe[n[l].team].soort,dax:Pe[n[l].team].soort==="kinderen",daxRust:0,munitie:Object.fromEntries($r[Pe[n[l].team].soort].filter(h=>Y[h].aantal).map(h=>[h,Y[h].aantal]))})),this.eenheden=[],this.objecten=[],this.volgId=1;for(let l of[0,1]){let h=a.plekken[l].slice();for(let u=0;u<tu;u++){let c=(p=>p.hoog?this.nieuweEenheid(l,u,p.x,p.hoogte):this.nieuweEenheid(l,u,p))(h.shift()),d=n[l].leden[u];Object.assign(c,{naam:d.naam,fig:d.fig})}}this.wind=Math.round((this.rnd()*1.4-.7)*10)/10,this.beurtNr=0,this.winnaar=null,this.rust=0,this.beurt=null,this.startBeurt(this.modus==="computer"||this.rnd()<.5?0:1)}maakBouw(e,t){this.grond=t,this.m=t.slice(),this.bouw=new Jr(e,t,-400),this.bouw.koppelMasker(this.m),this.bouw.op=(r,a)=>{if(r==="breek"){let n=this.bouw.el[a.id].tex;n==="s_gasfles"?this.straks.push({t:.12,x:a.x,y:a.y,k:"vat"}):/^s_(auto|mebus|waterkanon)/.test(n)?(this.straks.push({t:.9,x:a.x,y:a.y,k:"autoknal"}),this.nieuwVuur(a.x,a.y)):n==="s_bbq"&&this.nieuwVuur(a.x,a.y)}this.zend(r,a)}}op(e,t){var r;((r=this.luisteraars)[e]||(r[e]=[])).push(t)}zend(e,t){for(let r of this.luisteraars[e]||[])r(t)}toestand(){let{luisteraars:e,schoten:t,vliegers:r,m:a,grond:n,bouw:s,momentopname:o,voorAfronden:l,volger:h,...u}=this;return u}bewaar(){return JSON.parse(JSON.stringify({...this.toestand(),grond:Gs(this.grond),bouw:this.bouw.toestand()}))}rnd(){let e=_n(this.randZaad);return this.randZaad=Math.floor(e()*4294967296),e()}nieuweEenheid(e,t,r,a){a!=null||(a=Ii(this.m,r,999));let n={id:this.volgId++,team:e,naam:"",fig:"",x:r,y:a,vx:0,vy:0,hp:qs,max:qs,kijk:r<1320/2?1:-1,dood:!1,vliegt:!1};return this.eenheden.push(n),n}nieuwObject(e,t,r=!1,a=null){let n={id:this.volgId++,soort:e,x:t,y:a!=null?a:Ii(this.m,t,999),vx:0,vy:0,vliegt:!1,weg:!1,gewapend:r,wacht:r?0:2,lont:-1,hp:30};return this.objecten.push(n),n}levend(e){return this.eenheden.filter(t=>!t.dood&&(e===void 0||t.team===e))}actief(){return this.eenheden.find(e=>{var t;return e.id===((t=this.beurt)==null?void 0:t.eenheid)})}opGrond(e,t){let r=Math.min(999,Math.round(t));if(this.vastF(e,r)){let n=0;for(;n++<40&&this.vastF(e,r);)r++;return r}let a=0;for(;a++<1e3&&r>0&&!this.vastF(e,r-1);)r--;return r}nieuwVuur(e,t,r=3){if(e<5||e>1315)return;let a=this.opGrond(e,t+4);if(a<this.water)return;let n=this.zones.find(s=>s.soort!=="mest"&&Math.abs(s.x-e)<8&&Math.abs(s.y-a)<12);if(n){n.soort="vuur",n.leeft=Math.max(n.leeft,r);return}this.zones.filter(s=>s.soort==="vuur").length>=30||(this.zones.push({soort:"vuur",x:Math.round(e),y:a,leeft:r,r:11}),this.zend("vuur",{x:e,y:a}))}spat(e,t,r,a,n,s,o,l){for(let h=0;h<t;h++){let u=h/t*Math.PI*2+this.rnd()*.25,c=n+this.rnd()*s;this.schoten.push({wapen:e,x:r+Math.cos(u)*4,y:a+Math.sin(u)*4,vx:Math.cos(u)*c,vy:Math.sin(u)*c+o,t:0,van:-1,team:-1,stil:!1,stuiter:0,kleur:l!=null?l:h%4,barst:Y[e].barst})}}naKnal(e,t,r){if(e==="plas")for(let a=-4;a<=4;a++)this.nieuwVuur(t+a*11,r+6);else if(e==="vuur")for(let a=-2;a<=2;a++)this.nieuwVuur(t+a*17+(this.rnd()-.5)*10,r+8);else if(e==="vonk")this.rnd()<.3&&this.nieuwVuur(t,r+3,2);else if(e==="mest")this.zones.push({soort:"mest",x:Math.round(t),y:Math.round(r)+14,leeft:4,r:62}),this.zend("mest",{x:t,y:r});else if(e==="goud"||e==="knetter"||e==="vlinder"){let a={goud:"gloei",knetter:"knet",vlinder:"fladder"}[e],n={goud:18,knetter:14,vlinder:11}[e];for(let s=0;s<n;s++){let o=s/n*Math.PI*2+this.rnd()*.3,l=90+this.rnd()*190;this.schoten.push({wapen:a,x:t+Math.cos(o)*4,y:r+Math.sin(o)*4,vx:Math.cos(o)*l,vy:Math.sin(o)*l+70,t:0,van:-1,team:-1,stil:!1,stuiter:0,kleur:s%4,fase:this.rnd()*6.28,barst:a==="knet"?1.1+this.rnd()*2.2:void 0})}}else if(e==="palm")this.spat("palmster",10,t,r,150,120,190);else if(e==="splitter")this.spat("split",7,t,r,210,60,90);else if(e==="spetter")this.spat("ster",5,t,r,110,60,30);else if(e==="bol")this.straks.push({t:.38,x:t,y:r+52,k:"bol"});else if(e==="bolsterren"){let a=Math.floor(this.rnd()*4);this.spat("bolster",26,t,r,250,190,50,a)}else if(e==="waaier")for(let a=0;a<26;a++){let n=a%2?1:-1,s=.12+(a>>1)/13*.85,o=330+this.rnd()*200;this.schoten.push({wapen:"waaierster",x:t,y:r+6,vx:Math.cos(s)*o*n,vy:Math.sin(s)*o+60,t:0,van:-1,team:-1,stil:!1,stuiter:0,kleur:(a>>1)%4})}else if(e==="smeul")this.rnd()<.16&&this.nieuwVuur(t,r+3,1);else if(e==="gas")this.zones.push({soort:"gas",x:Math.round(t),y:Math.round(r)+14,leeft:3,r:58}),this.zend("gas",{x:t,y:r});else if(e==="nat")this.blus(t,r,70),this.zend("nat",{x:t,y:r});else if(e==="struif")this.zend("struif",{x:t,y:r});else if(e==="sterren")for(let a=0;a<12;a++){let n=a/12*Math.PI*2+this.rnd()*.3,s=150+this.rnd()*150;this.schoten.push({wapen:"ster",x:t+Math.cos(n)*4,y:r+Math.sin(n)*4,vx:Math.cos(n)*s,vy:Math.sin(n)*s+60,t:0,van:-1,team:-1,stil:!1,stuiter:0,kleur:a%4})}}stapZones(e){if(!this.zones.length)return;let t=this.zones.filter(r=>r.soort==="vuur");for(let r of this.zones.filter(a=>a.soort==="mest"))!r.aan&&t.some(a=>Math.hypot(a.x-r.x,a.y+6-r.y)<r.r)&&(r.aan=1,this.straks.push({t:.25,x:r.x,y:r.y,k:"mestknal"}),this.zones.splice(this.zones.indexOf(r),1));for(let r of this.levend()){if(r.brandT>0){r.brandT-=e;continue}if(r.hp<=0)continue;let a=t.find(n=>Math.abs(n.x-r.x)<12&&r.y>n.y-8&&r.y<n.y+20);a&&(r.brandT=.7,this.raak(r,9,-1),r.vliegt=!0,r.vy=190,r.vx=(r.x<Zr+22?1:r.x>Li-22?-1:r.x>=a.x?1:-1)*90,r.y+=1,this.zend("verbrand",{eenheid:r}))}}blus(e,t,r){for(let a of this.zones)a.soort==="vuur"&&Math.hypot(a.x-e,a.y-t)<r&&(a.soort="rook",a.leeft=2)}zonesBeurt(){for(let e of[...this.zones]){if(e.soort==="vuur"){let t=this.bouw.brand(e.x,e.y+6);e.leeft>1&&t&&this.rnd()<.55&&this.nieuwVuur(t.x,t.y,e.leeft-1)}if(e.soort==="mest"||e.soort==="gas")for(let t of this.levend())Math.hypot(t.x-e.x,t.y+12-e.y)<e.r&&(this.raak(t,9,-1),this.zend("ziek",{eenheid:t}));--e.leeft<=0&&(e.soort==="vuur"?(e.soort="rook",e.leeft=3):this.zones.splice(this.zones.indexOf(e),1))}for(let e of this.eenheden)!e.dood&&e.hp<=0&&this.sterf(e)}stapStraal(e){let t=this.beurt,r=t==null?void 0:t.straal;if(!r)return;let a=this.actief(),n=Y[r.k];if(r.t-=e,r.tik=(r.tik||0)-e,r.t<=0||!a||a.dood){t.straal=null,!this.volger&&t.fase==="straal"&&this.naSchieten();return}if(a.kijk=Math.cos(r.hoek)>=0?1:-1,n.bal){if(r.tik>0||r.over<=0)return;r.tik=n.tussen,r.over--;let d=n.tegelijk||1;for(let p=0;p<d;p++){let m=r.hoek+(p-(d-1)/2)*.085;this.schoten.push({wapen:n.bal,x:a.x+Math.cos(m)*24,y:a.y+24+Math.sin(m)*24,vx:Math.cos(m)*n.v,vy:Math.sin(m)*n.v,t:0,van:a.id,team:a.team,stil:!1,stuiter:0,kleur:(r.over+p)%4})}a.vorig={hoek:Math.atan2(Math.sin(r.hoek),Math.abs(Math.cos(r.hoek))),kracht:0,k:r.k},this.zend("salvo",{eenheid:a,k:n.bal});return}let s=a.x+Math.cos(r.hoek)*20,o=a.y+20+Math.sin(r.hoek)*20,l=0,h=null;for(;l<n.bereik;l+=3){let d=s+Math.cos(r.hoek)*l,p=o+Math.sin(r.hoek)*l;if(h=this.levend().find(m=>m!==a&&Math.abs(m.x-d)<11&&p>m.y&&p<m.y+ft+6),h||dt(this.m,d,p))break}if(r.ver=l,r.tik>0)return;r.tik=.2;let u=s+Math.cos(r.hoek)*l,c=o+Math.sin(r.hoek)*l;if(h&&(this.raak(h,n.schade*.2,a.team),h.vliegt=!0,h.y+=1,h.vx+=Math.cos(r.hoek)*70,h.vy=Math.max(h.vy,60),h.brandT=.5),n.nat){this.blus(u,c,30),this.zend("nat",{x:u,y:c,klein:!0}),h&&(h.vx+=Math.cos(r.hoek)*60);return}this.bouw.brand(u,c,.35),(h||l<n.bereik)&&this.nieuwVuur(u,c,2)}kanBewegen(){var t;let e=(t=this.beurt)==null?void 0:t.fase;return(e==="actie"||e==="terug")&&this.winnaar===null}inActie(){var e;return((e=this.beurt)==null?void 0:e.fase)==="actie"&&this.winnaar===null}heeft(e){return this.heeftVoor(this.beurt.team,e)}kanon(){return this.bouw.el.find(e=>e.tex==="s_waterkanon"&&e.staat==="vast")}startBeurt(e,t=!1){if(!t){if(this.zonesBeurt(),this.beurtNr++,this.waai(),this.pakketje(),this.kijkWinnaar())return;if(this.beurtNr>ru*2){this.eindeOpLeven();return}}this.levend(e).length||(e=1-e);let r=this.teams[e],a=this.eenheden.filter(o=>o.team===e),n=this.beurt,s=t&&n?a.find(o=>o.id===n.eenheid&&!o.dood):null;if(!s){let o=r.beurtIdx%a.length;for(;a[o].dood;)o=(o+1)%a.length;s=a[o],r.beurtIdx=o+1}this.beurt={team:e,eenheid:s.id,fase:"wacht",tijd:Qh,wapen:t&&(n!=null&&n.wapen)&&this.heeftVoor(e,n.wapen)?n.wapen:this.arsenaal(e)[0],lont:3,dax:!1,schoten:0,doel:null,klaar:!1,schade:0,doden:0,euro:0,terug:0,naTijd:0},this.zend("beurt",{team:e,eenheid:s,hervat:t})}waai(){this.wind=Math.round(Math.max(-1,Math.min(1,this.wind+(this.rnd()*2-1)*.35))*10)/10}pakketje(){if(!(this.beurtNr<3||this.objecten.filter(e=>e.soort==="pakket"&&!e.weg).length>=2||this.rnd()>.34))for(let e=0;e<12;e++){let t=Math.round(ke+24+this.rnd()*(Li-ke-40));if(Math.abs(t-326-18)<60||this.eenheden.some(n=>!n.dood&&Math.abs(n.x-t)<45))continue;let r=this.rnd()<.4?"levens":"wapen",a=this.nieuwObject("pakket",t,!1,Math.min(920,xn(this.m,t)+330));Object.assign(a,{inhoud:r,vliegt:!0,parachute:!0,sinds:this.beurtNr}),this.zend("pakket",a);return}}pakOp(e,t){if(e.weg=!0,this.zend("weg",e),e.inhoud==="levens")t.hp=Math.min(t.max,t.hp+35);else{let r=au[this.teams[t.team].soort],a=r[Math.floor(this.rnd()*r.length)],n=this.teams[t.team].munitie;n[a]=(n[a]||0)+1,e.inhoud=a}this.zend("gepakt",{eenheid:t,inhoud:e.inhoud,x:e.x,y:e.y})}arsenaal(e){return $r[this.teams[e].soort]}heeftVoor(e,t){let r=Y[t].aantal;return!this.arsenaal(e).includes(t)||t==="waterkanon"&&!this.kanon()||t==="worst"&&!this.teams[1-e].dax?!1:!r||this.teams[e].munitie[t]>0}begin(){let e=this.beurt;return(e==null?void 0:e.fase)!=="wacht"?!1:(e.fase="actie",this.zend("start",{eenheid:this.actief()}),!0)}kiesWapen(e){var r;let t=this.beurt;return!this.inActie()||!((r=Y[e])!=null&&r.soort)||!this.heeft(e)||t.schoten>0?!1:(t.wapen=e,t.doel=null,this.zend("wapen",e),!0)}zetLont(e){this.inActie()&&(this.beurt.lont=Math.max(1,Math.min(5,Math.round(e))),this.zend("lont",this.beurt.lont))}zetDoel(e,t){return!this.inActie()||!Y[this.beurt.wapen].doel&&Y[this.beurt.wapen].soort!=="doel"?!1:(this.beurt.doel={x:Math.max(30,Math.min(1290,e)),y:t},this.zend("doel",this.beurt.doel),!0)}naSchieten(){let e=this.beurt;e.fase="terug",e.terug=eu,this.zend("terug",{})}stopBeurt(){let e=this.beurt;e&&(e.fase==="actie"||e.fase==="terug"||e.fase==="rijden"||e.fase==="straal")&&(e.fase="na",e.straal=null,this.zend("tijdOp",{}))}stapNaast(e,t,r,a=iu){let n=e.x+t*a*r;if(e.team!==void 0&&(n<Zr||n>Li)||n<4||n>1316)return!1;let s=null;for(let o=7;o>=-3;o--)if(this.vastF(n,e.y+o-1)&&!this.vastF(n,e.y+o)){s=e.y+o;break}if(s===null)return!this.vastF(n,e.y)&&!this.vastF(n,e.y-1)?(e.x=n,e.vliegt=!0,e.vx=t*30,e.vy=0,!0):!1;for(let o=4;o<ft;o+=4)if(this.vastF(n,s+o))return!1;return e.x=n,e.y=s,!0}loop(e,t){let r=this.actief();return!this.kanBewegen()||!r||r.vliegt?!1:(r.kijk=e,!!this.stapNaast(r,e,t))}draai(e){let t=this.actief();t&&this.kanBewegen()&&!t.vliegt&&(t.kijk=e)}spring(e=!1){let t=this.actief();return!this.kanBewegen()||!t||t.vliegt?!1:(t.vliegt=t.springt=!0,t.vy=Ys.vy*(e?1.3:1),t.vx=t.kijk*(e?-50:Ys.vx),t.y+=1,this.zend("sprong",t),!0)}vuur(e={}){var u,c;let t=this.actief(),r=this.beurt;if(!this.inActie()||!t)return!1;let a=r.wapen,n=Y[a];if(!this.heeft(a)||n.doel&&!r.doel||n.soort==="doel"&&!(e.x!==void 0||r.doel))return!1;r.schoten===0&&(r.schade=0,r.doden=0,r.euro=0),this.momentopname=this.maakMomentopname(e),this.bouw.zetToestand(this.momentopname.bouw),r.gevuurd=!0;let s=a,o=n;a==="random"?(s=Zs[Math.floor(this.rnd()*Zs.length)],o=Y[s],this.zend("random",{eenheid:t,k:s})):a==="shell"&&(s=Js[Math.floor(this.rnd()*Js.length)],o=Y[s]),n.aantal&&this.teams[r.team].munitie[a]--;let l=(u=e.hoek)!=null?u:t.kijk>0?.3:Math.PI-.3,h=Math.max(.05,Math.min(1,(c=e.kracht)!=null?c:1));if(Math.cos(l)!==0&&(t.kijk=Math.cos(l)>=0?1:-1),n.soort==="schiet"||n.soort==="gooi"){let d=this.lanceer(t.x,t.y+16,l,h,s,t.id,t.team);o.barst&&(d.barst=o.barst),o.soort==="gooi"&&(d.lont=o.vastLont||r.lont),n.doel&&(d.doelX=r.doel.x,d.doelY=r.doel.y),this.naSchieten()}else if(n.soort==="salvo")this.salvo={k:n.bal,n:n.keer,t:0,tussen:n.tussen,sp:n.spreiding,v:n.v,hoek:l,kracht:h,van:t.id,team:t.team},this.naSchieten();else if(n.soort==="worst"){let d=this.teams[1-r.team];d.daxRust=this.beurtNr+4,this.zend("worst",{eenheid:t}),this.naSchieten(),r.fase="na"}else if(n.jet){let d=e.x!==void 0?{x:e.x,y:e.y}:r.doel,p=this.kanon();this.jet={x0:p.x-40,y0:p.y+36,x:d.x,y:d.y,t:n.tijd,tik:0,wacht:.5},this.naSchieten(),r.fase="na"}else if(n.soort==="schot")r.schoten++,this.hagel(t,l,n),r.schoten>=n.schoten?this.naSchieten():this.zend("nogEens",{});else if(n.soort==="leg"){if(n.ding){let d=this.nieuwObject(n.ding,Math.round(t.x+t.kijk*16),!1,t.y+4);Object.assign(d,{vliegt:!0,kijk:t.kijk,lont:1,t:n.ding==="charge"?5:.7,n:14,van:t.id,team:t.team})}else{let d=this.lanceer(t.x+t.kijk*6,t.y+6,t.kijk>0?.3:Math.PI-.3,.05,a,t.id,t.team);d.lont=n.lont,d.stuiter=0}this.naSchieten()}else if(n.soort==="straal")r.straal={k:a,t:n.tijd,hoek:l,n:0,over:n.keer||0},r.fase="straal",this.momentopname=null;else if(n.soort==="doel"){let d=e.x!==void 0?{x:e.x,y:e.y}:r.doel,p=t.kijk>0?-1:1;this.vliegers.push({soort:"vliegtuig",x:d.x+p*900,y:Math.min(940,Math.max(d.y+300,620)),richting:-p,v:420,doelX:d.x,wapen:a,gedropt:0,team:r.team,wacht:.8}),this.naSchieten(),r.fase="na"}else if(n.soort==="voertuig"){let d=t.y+60;for(let p=-30;p<=30;p+=6)for(let m=34;m<=170;m+=6)this.pixel(t.x+p,t.y+m)&&(d=Math.max(d,Math.min(940,xn(this.m,Math.round(t.x+p))+45)));this.vliegers.push({soort:"drone",x:t.x,y:d,vx:0,vy:0,kijk:t.kijk,draai:t.kijk,kantel:0,tijd:n.tijd,bom:!0,team:r.team,van:t.id}),r.fase="rijden",this.zend("instappen",{})}return["schiet","gooi","schot","salvo"].includes(n.soort)&&(t.vorig={hoek:Math.atan2(Math.sin(l),Math.abs(Math.cos(l))),kracht:n.soort==="schot"?0:h,k:a}),this.zend("schot",{eenheid:t,wapen:a,hoek:l,kracht:h}),!0}lanceer(e,t,r,a,n,s,o){var u;let l=Y[n],h={wapen:n,x:e+Math.cos(r)*18,y:t+Math.sin(r)*18,vx:Math.cos(r)*(l.v||0)*a,vy:Math.sin(r)*(l.v||0)*a,t:0,van:s,team:o,stil:!1,stuiter:(u=l.stuiter)!=null?u:0};return this.schoten.push(h),h}hagel(e,t,r){let a=e.x+Math.cos(t)*14,n=e.y+16+Math.sin(t)*14,s=Math.cos(t),o=Math.sin(t),l=a,h=n,u=null;for(let c=0;c<r.bereik&&(l=a+s*c,h=n+o*c,!(h<this.water||l<0||l>1320||(u=this.levend().find(p=>p!==e&&Math.abs(p.x-l)<10&&h>p.y&&h<p.y+ft),u)||dt(this.m,l,h)));c+=2){let d=this.objecten.find(p=>!p.weg&&Math.abs(p.x-l)<10&&Math.abs(p.y+8-h)<12);if(d){this.raakObject(d,40);break}}this.zend("hagel",{x0:a,y0:n,x1:l,y1:h}),u&&(this.raak(u,r.schade,e.team),u.vliegt=!0,u.vx+=s*r.duw,u.vy+=Math.max(80,o*r.duw+120),u.y+=1),this.ontplof(l,h,"rubber",null,{team:e.team},!u)}raak(e,t,r){if(e.dood||t<=0)return;t=Math.round(t);let a=e.hp;e.hp=Math.max(0,e.hp-t),this.beurt&&e.team!==this.beurt.team?this.beurt.schade+=a-e.hp:this.beurt&&(this.beurt.eigen=(this.beurt.eigen||0)+a-e.hp),!this.eersteBloed&&a>e.hp&&(this.eersteBloed=!0,this.zend("eersteBloed",e)),this.zend("geraakt",{eenheid:e,d:a-e.hp})}sterf(e){e.dood||(e.dood=!0,this.beurt&&e.team!==this.beurt.team&&this.beurt.doden++,this.zend("dood",{eenheid:e}))}gedekt(e,t,r){let a=r.x,n=r.y+12,s=Math.ceil(Math.hypot(a-e,n-t)/3),o=0;for(let l=1;l<s;l++){let h=this.pixel(e+(a-e)*l/s,t+(n-t)*l/s);(h===3||h===1||h===2)&&o++}return o>=3}dekking(e){if(e.dood||e.vliegt)return 0;let t=e.team?-1:1;for(let r of[t,-t])for(let a=7;a<=20;a+=3)if(this.pixel(e.x+r*a,e.y+10)===3&&this.pixel(e.x+r*a,e.y+18)===3)return r;return 0}ontplof(e,t,r,a,n,s=!1){let o=Y[r],l=new Set(this.levend().filter(c=>c!==a&&this.gedekt(e,t,c))),h=Hs(this.grond,e,t,o.straal<20?0:o.straal*.6);if(h.weg)for(let c=h.y0;c<=h.y1;c++)for(let d=h.x0;d<=h.x1;d++)this.bouw.zetPixel(c*1320+d);if(this.zend("ontploffing",{x:e,y:t,wapen:r,straal:o.straal}),h.weg&&this.zend("veld",h),this.bouw.ontplof(e,t,o.straal,o.schade,o.duw),s&&r==="rubber")return;o.na&&this.naKnal(o.na,e,t);let u=o.straal*1.5+10;if(r!=="stinkbom"&&o.na!=="nat"&&r!=="traangas"&&r!=="gasbus")for(let c of[...this.zones])c.soort==="mest"&&Math.hypot(c.x-e,c.y-t)<c.r+o.straal&&(this.zones.splice(this.zones.indexOf(c),1),this.straks.push({t:.2,x:c.x,y:c.y,k:"mestknal"}));for(let c of this.levend()){let d=c.x,p=c.y+ft/2,m=Math.hypot(d-e,p-t),v=c===a?o.schade*1.1:m<u?o.schade*Math.pow(1-m/u,.65)*(l.has(c)?.35:1):0;if(v<1)continue;this.raak(c,v,n==null?void 0:n.team);let x=(d-e)/(m||1),f=(p-t)/(m||1)+.6,g=Math.hypot(x,f)||1,_=o.duw*Math.min(1,v/o.schade+.2);c.vliegt=!0,c.springt=!1,c.vx+=x/g*_,c.vy+=Math.max(90,f/g*_),c.y+=1}for(let c of this.objecten){if(c.weg)continue;let d=Math.hypot(c.x-e,c.y+8-t);d<u&&(this.raakObject(c,o.schade*(1-d/u)*1.5),c.vliegt=!0,c.vx+=(c.x-e)/(d||1)*o.duw*.6,c.vy+=200*(1-d/u),c.y+=1)}}vastF(e,t){let r=this.pixel(e,t);return r!==0&&r!==5}pixel(e,t){return e=Math.round(e),t=Math.round(t),e>=0&&e<1320&&t>=0&&t<1e3?this.m[t*1320+e]:0}raakObject(e,t){!["vat","pakket"].includes(e.soort)||e.weg||(e.parachute&&t>8&&(e.parachute=!1),e.hp-=t,e.hp<=0&&(e.weg=!0,this.zend("weg",e),this.ontplof(e.x,e.y+10,"vat",null,{})))}stap(e=We){if(this.winnaar!==null){this.stapEenheden(e);return}for(let r of[...this.schoten])this.stapSchot(r,e);if(this.stapVliegers(e),this.stapSalvo(e),this.stapJet(e),this.stapObjecten(e),this.straks.length)for(let r of[...this.straks])(r.t-=e)<=0&&(this.straks.splice(this.straks.indexOf(r),1),this.ontplof(r.x,r.y,r.k||"vat",null,{}));this.stapZones(e),this.stapStraal(e),this.bouw.stap(),this.stapEenheden(e);let t=this.beurt;if(t){if(this.volger){t.fase==="actie"||t.fase==="rijden"?t.tijd=Math.max(0,t.tijd-e):t.fase==="terug"&&(t.terug=Math.max(0,t.terug-e));return}if(this.rust>0&&(this.rust-=e),t.fase==="actie"||t.fase==="rijden"){t.tijd-=e;let r=this.actief();(t.tijd<=0||!r||r.dood)&&this.stopBeurt()}else if(t.fase==="terug"){!this.salvo&&!this.schoten.some(a=>!a.lont)&&(t.terug-=e),t.tijd-=e;let r=this.actief();(t.terug<=0||!r||r.dood)&&(t.fase="na")}else if(t.fase==="na"){t.naTijd+=e;let r=t.naTijd>20||!this.salvo&&!this.jet&&!this.straks.length&&!this.schoten.length&&!this.vliegers.length&&this.eenheden.every(a=>!a.vliegt||a.dood)&&this.objecten.every(a=>a.weg||!a.vliegt&&a.lont<0);if(!t.klaar&&r&&this.rust<=0){if(this.voorAfronden&&this.voorAfronden())return;t.klaar=!0;let a=this.levend().length;this.afronden(),this.rust=this.levend().length<a?4:.8,this.zend("klaar",t)}else t.klaar&&this.rust<=0&&this.winnaar===null&&this.startBeurt(this.levend(1-t.team).length?1-t.team:t.team)}}}beweeg(e,t,r,a){var h;let n=Y[e.wapen];if(e.t+=t,e.lont&&e.t>=e.lont||e.barst&&e.t>=e.barst||n.top&&e.t>.35&&e.vy<-45)return{soort:"knal",x:e.x,y:e.y};if(e.stil)if(!dt(this.m,e.x,e.y-2))e.stil=!1;else return null;if(e.doelX!==void 0&&e.t>.45){let u=Math.atan2(e.doelY-e.y,e.doelX-e.x),c=Math.atan2(e.vy,e.vx),d=u-c;for(;d>Math.PI;)d-=2*Math.PI;for(;d<-Math.PI;)d+=2*Math.PI;let p=c+Math.max(-3*t,Math.min(3*t,d)),m=Math.min(650,Math.hypot(e.vx,e.vy)+500*t);e.vx=Math.cos(p)*m,e.vy=Math.sin(p)*m}else if(n.zweef)e.vx+=(this.wind*n.zweef+(n.wiebel?Math.sin(e.t*3.4+(e.fase||0))*n.wiebel:0)-e.vx)*Math.min(1,t*1.7),e.vy+=(-n.val-e.vy)*Math.min(1,t*1.9);else if(e.vx+=this.wind*$h*(n.wind||0)*t,e.vy-=Kr*((h=n.zwaarte)!=null?h:1)*t,n.gil){let u=Math.hypot(e.vx,e.vy),c=Math.atan2(e.vy,e.vx)+(Math.sin(e.t*5.1)*4.2+Math.sin(e.t*11.3)*3)*t;e.vx=Math.cos(c)*Math.max(330,u),e.vy=Math.sin(c)*Math.max(330,u)}let s=e.x+e.vx*t,o=e.y+e.vy*t,l=Math.max(1,Math.ceil(Math.hypot(s-e.x,o-e.y)/2));for(let u=1;u<=l;u++){let c=e.x+(s-e.x)*u/l,d=e.y+(o-e.y)*u/l;if(c<-400||c>1720||d>1e3*3)return{soort:"weg",x:c,y:d};if(d<this.water-6)return{soort:"plons",x:c,y:this.water};let p=e.lont?null:nu(e,n,r,c,d);if(p)return{soort:"knal",x:c,y:d,eenheid:p};if(dt(this.m,c,d)){if(!e.lont)return{soort:"knal",x:c,y:d};let m=0,v=0;for(let _=0;_<8;_++){let y=_*Math.PI/4;dt(this.m,c+Math.cos(y)*4,d+Math.sin(y)*4)||(m+=Math.cos(y),v+=Math.sin(y))}let x=Math.hypot(m,v);x?(m/=x,v/=x):(m=0,v=1);let f=e.vx*m+e.vy*v,g=e.stuiter||0;return f<0&&(e.vx=(e.vx-2*f*m)*g,e.vy=(e.vy-2*f*v)*g),e.x=e.x+(s-e.x)*(u-1)/l+m,e.y=e.y+(o-e.y)*(u-1)/l+v,Math.hypot(e.vx,e.vy)<40&&(e.stil=!0,e.vx=e.vy=0),a&&Math.abs(f)>110&&this.zend("stuiter",e),null}}return e.x=s,e.y=o,null}stapSchot(e,t){let r=this.beweeg(e,t,this.levend(),!0);if(r)if(this.schoten.splice(this.schoten.indexOf(e),1),r.soort==="plons")this.zend("plons",r);else if(r.soort==="knal"&&Y[e.wapen].ding){let a=this.nieuwObject(Y[e.wapen].ding,r.x,!1,r.y+2);Object.assign(a,{vliegt:!0,lont:1,t:a.soort==="rol"?.2:5,n:14,kijk:e.vx<0?-1:1,van:e.van,team:e.team,kleur:Math.floor(this.rnd()*3),knettert:this.rnd()<.5,eind:this.rnd()<.4}),this.zend("ding",a)}else r.soort==="knal"&&this.ontplof(r.x,r.y,e.wapen,r.eenheid,e)}stapVliegers(e){var t;for(let r of[...this.vliegers])if(r.soort==="vliegtuig"){if(r.wacht>0){r.wacht-=e;continue}r.x+=r.richting*r.v*e;let a=Y[r.wapen],n=(Math.sqrt(1600+1280*Math.max(20,r.y-10-this.opGrond(r.doelX,r.y-60)))-40)/640;for((t=r.start)!=null||(r.start=r.doelX-r.richting*((a.bommen-1)*15+r.v*.35*n));r.gedropt<a.bommen&&(r.x-(r.start+r.richting*r.gedropt*30))*r.richting>=0;)this.schoten.push({wapen:a.bom,x:r.x,y:r.y-10,vx:r.richting*r.v*.35,vy:-40,t:0,van:-1,team:r.team,stil:!1}),r.gedropt++,this.zend("bomLos",{x:r.x,y:r.y});(r.x-r.doelX)*r.richting>1100&&this.vliegers.splice(this.vliegers.indexOf(r),1)}else if(r.soort==="drone"){r.tijd-=e;let a=r.stuur||{x:0,y:0};r.vx+=(a.x*320-r.vx*1.6)*e,r.vy+=(a.y*260-r.vy*2.2)*e,a.x&&(r.kijk=a.x>0?1:-1),r.draai+=(r.kijk-r.draai)*Math.min(1,e*5),r.kantel+=(-(r.vx/320)*.35-r.kantel)*Math.min(1,e*6);let n=r.x+r.vx*e,s=r.y+r.vy*e;if(dt(this.m,n,s-8)||dt(this.m,n+22*r.kijk,s)||s<this.water||n<10||n>1310||r.tijd<=0){let o=r.tijd<=0?"tijd":s<this.water?"water":n<10||n>1310?"rand":dt(this.m,n,s-8)?"onder:"+this.pixel(n,s-8):"voor:"+this.pixel(n+22*r.kijk,s);this.zend("neergestort",{x:r.x,y:r.y,reden:o}),this.vliegers.splice(this.vliegers.indexOf(r),1),this.ontplof(r.x,r.y,"dronebom",null,{team:r.team}),this.beurt.fase="na";continue}r.x=n,r.y=Math.min(960,s)}}stapSalvo(e){let t=this.salvo;if(!t||(t.t-=e)>0)return;let r=this.eenheden.find(s=>s.id===t.van);if(!r||r.dood){this.salvo=null;return}let a=t.hoek+(this.rnd()*2-1)*t.sp,n=t.kracht*(1+(this.rnd()*2-1)*t.sp*.8);this.schoten.push({wapen:t.k,x:r.x+Math.cos(a)*20,y:r.y+18+Math.sin(a)*20,vx:Math.cos(a)*t.v*n,vy:Math.sin(a)*t.v*n,t:0,van:r.id,team:r.team,stil:!1,stuiter:0,kleur:t.n%4}),this.zend("salvo",{eenheid:r,k:t.k}),t.t=t.tussen,--t.n<=0&&(this.salvo=null)}stapJet(e){let t=this.jet;if(!t)return;if(t.wacht>0){t.wacht-=e;return}if(t.t-=e,t.tik-=e,t.t<=0){this.jet=null;return}if(t.tik>0)return;t.tik=.17;let r=this.opGrond(t.x,t.y+6)+10,a=Math.sign(t.x-t.x0)||-1;this.blus(t.x,r,60),this.zend("nat",{x:t.x,y:r});for(let n of this.levend()){let s=Math.hypot(n.x-t.x,n.y+12-r);s>40||(this.raak(n,6*(1-s/60),-1),n.vliegt=!0,n.springt=!1,n.y+=1,n.vx=a*(150+90*(1-s/40)),n.vy=Math.max(n.vy,120))}this.bouw.hap(t.x+a*4,r-12,20,120)}daxKan(){let e=this.beurt,t=this.teams[e==null?void 0:e.team];return!!(t!=null&&t.dax)&&!e.dax&&this.inActie()&&this.beurtNr>=t.daxRust}laatDax(){if(!this.daxKan())return!1;let e=this.actief(),t=this.nieuwObject("dax",Math.round(e.x),!1,e.y+2),r=this.levend(1-e.team).sort((a,n)=>Math.abs(a.x-e.x)-Math.abs(n.x-e.x))[0];return Object.assign(t,{vliegt:!0,kijk:r?Math.sign(r.x-e.x)||1:e.kijk,lont:1,t:9,van:e.id,team:e.team}),this.beurt.dax=!0,this.zend("dax",{eenheid:e}),!0}stuur(e,t){let r=this.vliegers.find(a=>a.soort==="drone");r&&(r.stuur={x:e,y:t})}bomLos(){let e=this.vliegers.find(t=>t.soort==="drone");return!e||!e.bom?!1:(e.bom=!1,this.schoten.push({wapen:"dronebom",x:e.x,y:e.y-14,vx:e.vx*.8,vy:e.vy*.5-30,t:0,van:-1,team:e.team,stil:!1}),this.zend("bomLos",{x:e.x,y:e.y}),e.tijd=Math.min(e.tijd,1.2),!0)}stapObjecten(e){for(let t of this.objecten)if(!t.weg){if(!t.vliegt&&!this.vastF(t.x,t.y-1)&&(t.vliegt=!0,t.vx=0,t.vy=0),t.vliegt){t.parachute?(t.vy=-95,t.vx=this.wind*12):t.vy-=Kr*e;let r=t.x+t.vx*e,a=t.y+t.vy*e;if(a<this.water-4){t.weg=!0,this.zend("plons",{x:t.x,y:this.water});continue}if((t.soort==="dax"||t.soort==="charge")&&t.vy>-60&&this.vastF(r,a))t.y=this.vastF(t.x,a)?t.y:a;else if(this.vastF(r,a)){t.vliegt=t.parachute=!1,t.vx=0,t.vy=0;let n=0;for(;n<10&&this.vastF(r,a+n);)n++;t.x=r,t.y=a+n}else t.x=Math.max(2,Math.min(1318,r)),t.y=a}if(!(!t.vliegt&&(t.soort==="charge"||t.soort==="dax")&&(this.ren(t,e),t.weg))){if(t.soort==="fontein"&&!t.vliegt){if(t.t-=e,(t.tik=(t.tik||0)-e)<=0){t.tik=.25;for(let r of this.levend())Math.abs(r.x-t.x)<46&&r.y>t.y-20&&r.y<t.y+80&&(this.raak(r,7,-1),r.vliegt=!0,r.springt=!1,r.y+=1,r.vx=(Math.sign(r.x-t.x)||t.kijk)*120,r.vy=170);t.knettert&&this.rnd()<.5&&this.ontplof(t.x+(this.rnd()-.5)*90,t.y+30+this.rnd()*50,"rotje",null,{})}t.t<=0&&(t.weg=!0,this.zend("weg",t),t.eind&&this.ontplof(t.x,t.y+10,"eindknal",null,{}));continue}if(t.soort==="rol"&&!t.vliegt&&(t.t-=e)<=0){if(t.t=.16+this.rnd()*.08,this.ontplof(t.x+(this.rnd()-.5)*34,t.y+5+this.rnd()*12,"rotje",null,{}),--t.n<=0){t.weg=!0,this.zend("weg",t);continue}t.vliegt=!0,t.vx=(this.rnd()-.35)*190*t.kijk,t.vy=90+this.rnd()*80,t.y+=1}if(t.soort==="pakket"){let r=this.levend().find(a=>a.hp>0&&Math.abs(a.x-t.x)<20&&a.y<t.y+22&&a.y+ft>t.y-4);r&&this.pakOp(t,r);continue}}}}ren(e,t){e.t-=t;let r=e.soort==="dax",a=r?190:150,n=e.x+e.kijk*a*t;if(n<6||n>1314||e.t<=0)return this.klaarRennen(e,null);let s=this.levend().find(l=>l.team!==e.team&&l.hp>0&&Math.abs(l.x-e.x)<19&&Math.abs(l.y-e.y)<30);if(s)return this.raak(s,r?16:26,e.team),s.vliegt=!0,s.springt=!1,s.y+=2,s.vx=e.kijk*(r?190:260),s.vy=r?230:280,this.klaarRennen(e,s);let o=null;for(let l=10;l>=-8;l--)if(this.vastF(n,e.y+l-1)&&!this.vastF(n,e.y+l)){o=e.y+l;break}if(o!==null){e.x=n,e.y=o,e.sprong=0;return}if(this.vastF(n,e.y+6)){let l=0;for(;l<100&&this.vastF(n,e.y+l);)l++;if(l>(r?74:30)||(e.sprong=(e.sprong||0)+1)>2)return this.klaarRennen(e,null);e.vliegt=!0,e.vy=Math.sqrt(2*Kr*(l+14)),e.vx=e.kijk*95,e.y+=1;return}e.x=n,e.vliegt=!0,e.vx=e.kijk*a*.8,e.vy=0}klaarRennen(e,t){e.weg=!0,this.zend("uitgerend",{x:e.x,y:e.y,soort:e.soort,kijk:e.kijk,eenheid:t})}stapEenheden(e){for(let t of this.eenheden){if(t.dood)continue;if(!t.vliegt)if(!this.vastF(t.x,t.y-1)&&!this.vastF(t.x,t.y-2))t.vliegt=!0,t.vy=0,t.vx=0;else continue;if(t.vy=Math.max(-1100,t.vy-Kr*e),this.vastF(t.x,t.y+2)&&this.vastF(t.x,t.y+8)&&this.vastF(t.x,t.y+16)){let u=1;for(;u<80&&this.vastF(t.x,t.y+2+u);)u++;t.y+=u+1,t.vx=0,t.vy=Math.max(0,t.vy);continue}let r=t.x+t.vx*e,a=t.y+t.vy*e,n=Math.max(1,Math.ceil(Math.hypot(r-t.x,a-t.y)/1.5)),s=t.x,o=t.y,l=!1,h=!1;for(let u=1;u<=n;u++){let c=h?s:t.x+(r-t.x)*u/n,d=t.y+(a-t.y)*u/n;if(!h&&c!==s&&(this.vastF(c,o+8)||this.vastF(c,o+18))&&!(this.vastF(s,o+8)||this.vastF(s,o+18))&&(h=!0,(!t.springt||t.vy<-200)&&(t.vx=-t.vx*.3),c=s),t.vy>0&&this.vastF(c,d+ft)){t.vy=0,s=c;break}if(this.vastF(c,d)){let p=0;for(;p<8&&this.vastF(c,d+p);)p++;if(s=c,o=d+p,t.springt&&t.vy>0&&p<8)break;l=!0;break}s=c,o=d}if(Math.abs(s-t.x)+Math.abs(o-t.y)<.6?t.stil=(t.stil||0)+e:t.stil=0,t.x=Math.max(Zr,Math.min(Li,s)),t.x!==s&&(t.vx*=-.3),t.y=o,t.stil>1.5){t.vliegt=t.springt=!1,t.vx=0,t.vy=0,t.stil=0;continue}if(t.y<this.water-4){this.verdrink(t);continue}if(l){let u=-t.vy;t.springt=!1,u>440&&this.raak(t,(u-440)/7),u>260&&Math.abs(t.vx)>60?(t.vy=u*.22,t.vx*=.45,t.y+=1):(t.vliegt=!1,t.vx=0,t.vy=0,this.zend("geland",{eenheid:t,v:u}))}}}verdrink(e){e.hp=0,e.vliegt=!1,e.verdronken=!0,this.zend("plons",{x:e.x,y:this.water,groot:!0}),this.sterf(e)}afronden(){for(let e of this.eenheden)!e.dood&&e.hp<=0&&this.sterf(e);this.kijkWinnaar()}leven(e){let t=0,r=0;for(let a of this.eenheden)a.team===e&&(r+=a.max,a.dood||(t+=Math.max(0,a.hp)));return r?Math.ceil(100*t/r):0}eindeOpLeven(){let e=this.leven(0),t=this.leven(1);this.winnaar=e===t?-1:e>t?0:1,this.zend("einde",{winnaar:this.winnaar,opLeven:!0})}kijkWinnaar(){let e=this.teams.filter(t=>!this.levend(t.nr).length);return e.length?(this.winnaar=e.length===2?-1:1-e[0].nr,this.zend("einde",{winnaar:this.winnaar}),!0):!1}maakMomentopname(e){return{s:JSON.stringify(this.toestand()),grond:this.grond.slice(),bouw:this.bouw.toestand(),arg:e}}terugNaar(e){let t=JSON.parse(e.s),r=new Map(this.eenheden.map(s=>[s.id,s]));this.grond.set(e.grond),this.bouw.herstart(e.bouw),this.zend("veld",{x0:0,y0:0,x1:1319,y1:999}),this.schoten=[],this.vliegers=[];let{eenheden:a,...n}=t;Object.assign(this,n),this.eenheden=a.map(s=>Object.assign(r.get(s.id)||{},s)),this.zend("terug",{})}baan(e,t,r,a,n,s=6,o=-1,l={}){var d,p,m;let h=Y[n],u={wapen:n,x:e+Math.cos(r)*18,y:t+Math.sin(r)*18,vx:Math.cos(r)*(h.v||0)*a,vy:Math.sin(r)*(h.v||0)*a,t:0,van:o,stil:!1,stuiter:(d=h.stuiter)!=null?d:0,barst:h.barst,lont:l.lont,doelX:l.doelX,doelY:l.doelY},c=this.levend();for(let v=0;v<s;v+=We){let x=this.beweeg(u,We,c,!1);if(x)return{x:(p=x.x)!=null?p:u.x,y:(m=x.y)!=null?m:u.y,eenheid:x.eenheid,water:x.soort==="plons"||x.soort==="weg",t:v}}return{x:u.x,y:u.y,lucht:!u.lont,t:s}}};var fr={1:{hoek:.42,kracht:.32,fout:.45,dekking:.3,gril:40,leert:.08,denk:[1600,2400],plekken:[0,-50,50],sterk:.25},2:{hoek:.14,kracht:.11,fout:.2,dekking:.75,gril:16,leert:.25,denk:[1200,1800],plekken:[0,-60,60],sterk:.6},3:{hoek:.035,kracht:.03,fout:.08,dekking:1,gril:12,leert:.3,denk:[900,1400],plekken:[0,-60,60,-130,130],sterk:1}};var su={stinkbom:{schade:38,straal:36},traangas:{schade:40,straal:40},eieren:{schade:40,straal:18},kaars:{schade:46,straal:22},kaars3:{schade:80,straal:26},vuurpijl:{schade:62,straal:44},shell:{schade:34,straal:38},reus:{schade:70,straal:80},fontein:{schade:46,straal:34},random:{schade:34,straal:34}},ta={familie:["cobra","kaars","random"],kinderen:["katapult","ballon","eieren"],me:["traangas","rubber","flits"]};function Ks(i,e,t,r,a,n){let s=su[t]||Y[t];if(!r||r.water||r.lucht)return-5;let o=0,l=1e9,h=s.straal*1.5+10;for(let u of i.levend()){let c=u===a.e?a.x:u.x,d=u===a.e?a.y:u.y,p=Math.hypot(c-r.x,d+ft/2-r.y),m=u===r.eenheid?s.schade*1.1:p<h?s.schade*Math.pow(1-p/h,.65):0;u.team!==e&&(l=Math.min(l,p)),!(m<1)&&(m=Math.min(m,u.hp),u.team===e?o-=n?0:m*2+(m>=u.hp?60:0):o+=m+(m>=u.hp?40:0)+(d<i.water+60?m*.4:0))}return o+Math.max(0,9-l/20)}var ia=class{constructor(e,t=null){this.spel=e,this.plan=null,this.eigen=t,this.vorige=[],this.inschiet={}}get n(){return this.eigen||fr[this.spel.moeilijk]||fr[2]}besteSchot(...e){return $s(this.zoekSchot(...e))}*zoekSchot(e,t,r,a,n=null){let s=this.spel,o=Y[t],l={e,x:r,y:a},h=this.fout==="roekeloos",u=null,c=0,d=(m,v,x={})=>{let f,g=e.x,_=e.y,y=s.wind;if(e.x=r,e.y=a,this.fout==="wind"&&(s.wind=0),o.soort==="schot")f=this.lijn(e,m,o.bereik);else if(o.top){if(f=s.baan(r,a+16,m,v,t,6,e.id,x),f&&!f.water&&!f.lucht){let w=0,k=f.x,A=s.opGrond(Math.max(3,Math.min(1317,f.x)),f.y);for(let E=0;E<(f.y-A)/88;E+=.1)w+=(s.wind*210-w)*.17,k+=w*.1;f={x:k,y:A+12}}}else f=s.baan(r,a+16,m,v,t,6,e.id,x);e.x=g,e.y=_,s.wind=y;let S=Ks(s,e.team,t,f,l,h)*(o.soort==="schot"?1.6:1);return(!u||S>u.v)&&(u={v:S,hoek:m,kracht:v,k:t,...x}),++c%12===0},p=function*(){let m={...u};for(let v=-.06;v<=.061;v+=.015)for(let x=-.05;x<=.051;x+=.0125){let f=m.kracht+x;f>.1&&f<=1&&d(m.hoek+v,f,m.lont?{lont:m.lont}:{})&&(yield)}};if(n&&o.soort!=="schot"&&!o.doel)return d(n.hoek,n.kracht,n.lont?{lont:n.lont}:{}),yield*p(),u;if(o.direct||o.bal&&o.soort==="straal"){for(let m=-.4;m<Math.PI+.4;m+=.03)d(m,1)&&(yield);return u}if(o.soort==="schot")for(let m=-1.4;m<=Math.PI+1.4;m+=.025)d(m,1)&&(yield);else if(o.soort==="gooi")for(let m of[2,3,4])for(let v=-.3;v<Math.PI+.3;v+=.14)for(let x=.25;x<=1.001;x+=.125)d(v,x,{lont:m})&&(yield);else if(o.doel){let m=this.doelwit(e);if(m)for(let v=.6;v<Math.PI-.6;v+=.3)d(v,.6,{doelX:m.x,doelY:m.y+14})&&(yield)}else for(let m=-.3;m<Math.PI+.3;m+=.07)for(let v=.25;v<=1.001;v+=.075)d(m,v)&&(yield);return u&&u.v>0&&o.soort!=="schot"&&!o.doel&&(yield*p()),u}lijn(e,t,r){let a=this.spel,n=e.x+Math.cos(t)*14,s=e.y+16+Math.sin(t)*14;for(let o=0;o<r;o+=3){let l=n+Math.cos(t)*o,h=s+Math.sin(t)*o;if(h<a.water)return{water:!0};let u=a.levend().find(c=>c!==e&&Math.abs(c.x-l)<10&&h>c.y&&h<c.y+ft);if(u)return{x:l,y:h,eenheid:u};if(dt(a.m,l,h))return{x:l,y:h}}return{lucht:!0}}doelwit(e){return this.spel.levend(1-e.team).sort((t,r)=>t.hp-r.hp||Math.abs(t.x-e.x)-Math.abs(r.x-e.x))[0]}bedenk(){return $s(this.denk())}*denk(){var v;let e=this.spel,t=e.actief(),r=this.n,a=null,n=x=>e.heeft(x),s=x=>x.map(f=>[Math.random(),f]).sort((f,g)=>f[0]-g[0]).map(f=>f[1]);this.fout=Math.random()<r.fout?["wind","roekeloos","kort","ver","blijf"][Math.floor(Math.random()*5)]:null;let o=e.teams[t.team].soort,l=e.arsenaal(t.team).filter(x=>!ta[o].includes(x)&&n(x)),h=(...x)=>l.filter(f=>x.includes(Y[f].soort)),u=[...s(ta[o]).slice(0,r.sterk===1?3:2),...s(h("schiet","gooi").filter(x=>!Y[x].doel)).slice(0,2),...h("leg","straal"),...s(h("doel")).slice(0,1)];Math.random()<r.sterk*.6&&u.push(...l.filter(x=>Y[x].doel));let c={};this.vorige.forEach((x,f)=>{c[x]=(c[x]||0)+(f?16:26)*(r.sterk===1?.7:1)});let d={};for(let x of u)d[x]=Math.random()*r.gril;let p=this.fout==="blijf"?[0]:[...r.plekken];if(this.fout!=="blijf"&&r.dekking>.6)for(let x of this.muurtjes(t,170).slice(0,2))p.push(x-t.x);let m=e.objecten.filter(x=>x.soort==="pakket"&&!x.weg&&!x.vliegt);if(this.fout!=="blijf")for(let x of m)Math.abs(x.x-t.x)<230&&p.push(x.x-t.x);for(let x of p){let f=Math.round(t.x+x);if(f<20||f>1300)continue;let g=x?this.aankomst(t,f):t.y;if(g===null||x&&this.gevaar(f,g))continue;let _=(this.dekkingOp(f,g,t.team)?8*r.dekking:0)+(m.some(y=>Math.abs(y.x-f)<14)?30:0);for(let y of u){let S=Y[y],w=null;if(S.soort==="doel"){let k=e.levend(1-t.team).map(A=>({u:A,open:Ii(e.m,A.x,999)-A.y<6})).filter(A=>A.open).sort((A,E)=>A.u.hp-E.u.hp)[0];k&&(w={v:S.jet?44+Math.random()*12:45,k:y,doel:{x:k.u.x,y:k.u.y}})}else if(y==="charge"){let k=t.team?-1:1,A=R=>{let L=g;for(let P=f;Math.abs(P-R.x)>16;P+=k*8){let j=0;for(;j<40&&e.vastF(P,L+j);)j++;if(j>28)return!1}return!0},E=e.levend(1-t.team).filter(R=>(R.x-f)*k>50&&(R.x-f)*k<560&&Math.abs(R.y-g)<45&&A(R)).sort((R,L)=>Math.abs(R.x-f)-Math.abs(L.x-f))[0];E&&!e.levend(t.team).some(R=>R!==t&&(R.x-f)*k>0&&(R.x-f)*k<(E.x-f)*k+40)&&(w={v:40,k:y,kijk:k})}else if(S.soort==="straal"&&!S.bal){let k=e.levend(1-t.team).map(A=>({u:A,a:Math.hypot(A.x-f,A.y-g)})).filter(A=>A.a<S.bereik+5).sort((A,E)=>A.a-E.a)[0];k&&(w={v:52,k:y,hoek:Math.atan2(k.u.y+14-g-20,k.u.x-f),kracht:1})}else S.soort==="leg"?e.levend(1-t.team).find(A=>Math.abs(A.x-f)<30&&Math.abs(A.y-g)<20)&&!e.levend(t.team).some(A=>A!==t&&Math.abs(A.x-f)<90)&&(w={v:y==="rol"?42:55,k:y}):w=yield*this.zoekSchot(t,y,f,g);yield,w&&S.na&&w.v>5&&(w.v+={plas:9,sterren:8,vuur:5,mest:10,gas:6,nat:3}[S.na]||0),w&&(w.puur=w.v,w.v-=Math.abs(x)*.04+(S.aantal?6:0)+(w.v>0?(c[y]||0)-d[y]-_:0),(!a||w.v>a.v)&&(a={...w,x:f}))}}if(!a||a.puur<4){let x=t.team?-1:1;for(let f of[200,140,80]){let g=this.aankomst(t,t.x+x*f);if(g===null||this.gevaar(t.x+x*f,g))continue;let _=yield*this.zoekSchot(t,ta[e.teams[t.team].soort][0],t.x+x*f,g);_&&_.v>((v=a==null?void 0:a.puur)!=null?v:0)&&(a={..._,puur:_.v,x:t.x+x*f});break}}return(!a||a.puur<=0)&&(a={k:ta[e.teams[t.team].soort][0],x:t.x,hoek:t.kijk>0?.7:Math.PI-.7,kracht:.7,v:0}),this.vorige=[a.k,...this.vorige].slice(0,2),this.loopNaar(a.x,a)}loopNaar(e,t={}){let r=this.spel.actief();return this.plan={...t,x:e,gesprongen:0,vastTijd:0,vorigeX:r.x}}dekkingOp(e,t,r){let a=r?-1:1,n=(s,o)=>this.spel.pixel(e+a*s,t+o)===3;for(let s=7;s<=20;s+=3)if(n(s,10)&&n(s,18))return!0;return!1}muurtjes(e,t){let r=e.team?1:-1;return this.spel.bouw.el.filter(a=>a.tex==="muurtje_boven"&&a.staat==="vast").map(a=>a.x+r*13).filter(a=>Math.abs(a-e.x)<t).sort((a,n)=>Math.abs(a-e.x)-Math.abs(n-e.x))}gevaar(e,t){let r=this.spel;return r.zones.some(a=>a.soort!=="rook"&&Math.hypot(a.x-e,a.y-t)<(a.r||16)+14)||r.objecten.some(a=>!a.weg&&a.soort==="mijn"&&Math.hypot(a.x-e,a.y-t)<40)}terugtrekken(){let e=this.spel.actief();if(!e)return;let t={s:this.gevaar(e.x,e.y)?-60:this.dekkingOp(e.x,e.y,e.team)?30:0,x:e.x};if(Math.random()<this.n.dekking||t.s<0){let r=e.team?1:-1;for(let a of[...this.muurtjes(e,200),...[-180,-150,-120,-90,-60,-30,30,60,90,120,150,180].map(n=>e.x+n)]){if(a<130||a>1190)continue;let n=this.aankomst(e,a);if(n===null||this.gevaar(a,n))continue;let s=(this.dekkingOp(a,n,e.team)?30:0)+(a-e.x)*r*.05-Math.abs(a-e.x)*.02-(this.spel.levend(e.team).some(o=>o!==e&&Math.abs(o.x-a)<24)?12:0);s>t.s&&(t={s,x:a})}}return this.loopNaar(t.x)}aankomst(e,t){let r=this.spel,a=Math.sign(t-e.x),n=e.y,s=0,o=(l,h)=>{for(let u=Math.round(h);u>=0;u--)if(r.vastF(l,u))return u+1;return-1};for(let l=e.x;Math.abs(l-t)>2;l+=a*2){let h=o(l,n+8);if(h<0)return null;if(this.spel.vastF(l,n+8)||this.spel.vastF(l,n+20)){if(h=o(l,n+50),h-n>48||++s>1)return null}else if(n-h>60)return null;if(this.spel.vastF(l,h+ft-2)||h<this.spel.water+10)return null;n=h}return n}lopen(e){let t=this.spel,r=t.actief(),a=this.plan;if(!a||!r||Math.abs(a.x-r.x)<3)return 0;if((a.duur=(a.duur||0)+e)>7)return a.x=r.x,0;if(!r.vliegt&&Math.abs(r.x-a.vorigeX)<.05?a.vastTijd+=e:a.vastTijd=0,a.vorigeX=r.x,a.vastTijd>.25)if(a.gesprongen<1)t.spring(),a.gesprongen++,a.vastTijd=0;else return a.x=r.x,0;return Math.sign(a.x-r.x)}mik(){let e=this.spel,t=e.actief(),r=this.plan,a=Y[r.k],n=this.n,s=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;if(a.soort==="doel")return{k:r.k,doel:r.doel?{x:r.doel.x+s()*n.hoek*400,y:r.doel.y}:null};if(r.kijk&&(t.kijk=r.kijk),a.soort==="leg"||a.soort==="voertuig")return{k:r.k};if(a.direct||a.bal&&a.soort==="straal"){let v=this.besteSchot(t,r.k,t.x,t.y)||r;return{k:r.k,hoek:v.hoek+s()*n.hoek*.7,kracht:1}}if(a.soort==="straal")return{k:r.k,hoek:r.hoek+s()*n.hoek*.6,kracht:1};let o=this.besteSchot(t,r.k,t.x,t.y,r.hoek!==void 0&&Math.abs(r.x-t.x)<4&&e.beurt.schoten===0?r:null)||r,l=this.doelwit(t),h=t.id+":"+(l?Math.round(l.x/60):0),u=this.inschiet[h]||0;this.inschiet[h]=u+1;let c=Math.max(.5,1.15-u*n.leert),d=this.fout==="kort"?.82:this.fout==="ver"?1.15:1,p=()=>({k:r.k,hoek:o.hoek+s()*n.hoek*c,kracht:Math.min(1,Math.max(.1,o.kracht*d+s()*n.kracht*c)),lont:o.lont,doel:o.doelX!==void 0?{x:o.doelX+s()*n.hoek*300,y:o.doelY}:null}),m=p();if(a.soort==="schot"||a.doel)return m;for(let v=0;v<4&&this.fout!=="roekeloos";v++){let x=e.baan(t.x,t.y+16,m.hoek,m.kracht,r.k,6,t.id,m.lont?{lont:m.lont}:{});if(Ks(e,t.team,r.k,x,{e:t,x:t.x,y:t.y})>-8)break;m=p()}return m}};function $s(i){let e;do e=i.next();while(!e.done);return e.value}var Wo="187";var ou=1;var lu=3,Xo=0,hu=1;var qo=1;var uu=100;var cu=204,du=205;var Qs=0,eo=1,to=2,Zn=3,io=4,ro=5,ao=6,no=7,Yo=0,pu=1,fu=2;var Zo=1,Jo=2,Ko=3,$o=4,Qo=5,el=6,tl=7;var il=300,rl=301,mu=302;var wr=1e3,Ji=1001,so=1002,lt=1003;var wi=1006;var rs=1008;var gu=1009;var al=1014,Da=1015;var Na=1023,Jn=1026,vu=1027,Ua=1028;var nl=1030;var La=2300,Kn=2301,yn=2302,oo=2303,lo=2400,ho=2401,uo=2402;var sl="",ze="srgb",co="srgb-linear",po="linear",Mn="srgb";var bn=7680;var _u=519;var xu=35044;var si=2e3,$n=2001;function yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var fo={},Ia=null;function ol(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=ol(i);let e="THREE."+i.shift();if(Ia)Ia("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ye(...i){i=ol(i);let e="THREE."+i.shift();if(Ia)Ia("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Sn(...i){let e=i.join(" ");e in fo||(fo[e]=!0,Le(...i))}var s0={[Qs]:Qs,[to]:ao,[io]:io,[Zn]:ro,[eo]:eo,[ao]:to,[no]:no,[ro]:Zn},Cr=class{addEventListener(i,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[i]===void 0&&(t[i]=[]),t[i].indexOf(e)===-1&&t[i].push(e)}hasEventListener(i,e){let t=this._listeners;return t===void 0?!1:t[i]!==void 0&&t[i].indexOf(e)!==-1}removeEventListener(i,e){let t=this._listeners;if(t===void 0)return;let r=t[i];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(i){let e=this._listeners;if(e===void 0)return;let t=e[i.type];if(t!==void 0){i.target=this;let r=t.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,i);i.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bu=Math.PI/180,o0=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[e&255]+He[e>>8&255]+"-"+He[e>>16&15|64]+He[e>>24&255]+"-"+He[t&63|128]+He[t>>8&255]+"-"+He[t>>16&255]+He[t>>24&255]+He[r&255]+He[r>>8&255]+He[r>>16&255]+He[r>>24&255]).toLowerCase()}function te(i,e,t){return Math.max(e,Math.min(t,i))}function Su(i,e){return(i%e+e)%e}function wn(i,e,t){return(1-t)*i+t*e}function as(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(i,e){if(e.constructor===Float32Array)return i;let t=as(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Eu(i,e){if(e.constructor===Float32Array)return i;let t=as(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $i,D=($i=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(te(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),a=Math.sin(t),n=this.x-e.x,s=this.y-e.y;return this.x=n*r-s*a+e.x,this.y=n*a+s*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$i.prototype.isVector2=!0,$i),Tt=class{constructor(i=0,e=0,t=0,r=1){this.isQuaternion=!0,this._x=i,this._y=e,this._z=t,this._w=r}static slerpFlat(i,e,t,r,a,n,s){let o=t[r+0],l=t[r+1],h=t[r+2],u=t[r+3],c=a[n+0],d=a[n+1],p=a[n+2],m=a[n+3];if(u!==m||o!==c||l!==d||h!==p){let v=o*c+l*d+h*p+u*m;v<0&&(c=-c,d=-d,p=-p,m=-m,v=-v);let x=1-s;if(v<.9995){let f=Math.acos(v),g=Math.sin(f);x=Math.sin(x*f)/g,s=Math.sin(s*f)/g,o=o*x+c*s,l=l*x+d*s,h=h*x+p*s,u=u*x+m*s}else{o=o*x+c*s,l=l*x+d*s,h=h*x+p*s,u=u*x+m*s;let f=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=f,l*=f,h*=f,u*=f}}i[e]=o,i[e+1]=l,i[e+2]=h,i[e+3]=u}static multiplyQuaternionsFlat(i,e,t,r,a,n){let s=t[r],o=t[r+1],l=t[r+2],h=t[r+3],u=a[n],c=a[n+1],d=a[n+2],p=a[n+3];return i[e]=s*p+h*u+o*d-l*c,i[e+1]=o*p+h*c+l*u-s*d,i[e+2]=l*p+h*d+s*c-o*u,i[e+3]=h*p-s*u-o*c-l*d,i}get x(){return this._x}set x(i){this._x=i,this._onChangeCallback()}get y(){return this._y}set y(i){this._y=i,this._onChangeCallback()}get z(){return this._z}set z(i){this._z=i,this._onChangeCallback()}get w(){return this._w}set w(i){this._w=i,this._onChangeCallback()}set(i,e,t,r){return this._x=i,this._y=e,this._z=t,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(i){return this._x=i.x,this._y=i.y,this._z=i.z,this._w=i.w,this._onChangeCallback(),this}setFromEuler(i,e=!0){let t=i._x,r=i._y,a=i._z,n=i._order,s=Math.cos,o=Math.sin,l=s(t/2),h=s(r/2),u=s(a/2),c=o(t/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=c*h*u+l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u-c*d*p;break;case"YXZ":this._x=c*h*u+l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u+c*d*p;break;case"ZXY":this._x=c*h*u-l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u-c*d*p;break;case"ZYX":this._x=c*h*u-l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u+c*d*p;break;case"YZX":this._x=c*h*u+l*d*p,this._y=l*d*u+c*h*p,this._z=l*h*p-c*d*u,this._w=l*h*u-c*d*p;break;case"XZY":this._x=c*h*u-l*d*p,this._y=l*d*u-c*h*p,this._z=l*h*p+c*d*u,this._w=l*h*u+c*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(i,e){let t=e/2,r=Math.sin(t);return this._x=i.x*r,this._y=i.y*r,this._z=i.z*r,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(i){let e=i.elements,t=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],h=e[6],u=e[10],c=t+s+u;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(t>s&&t>u){let d=2*Math.sqrt(1+t-s-u);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>u){let d=2*Math.sqrt(1+s-t-u);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-t-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(i,e){let t=i.dot(e)+1;return t<1e-8?(t=0,Math.abs(i.x)>Math.abs(i.z)?(this._x=-i.y,this._y=i.x,this._z=0,this._w=t):(this._x=0,this._y=-i.z,this._z=i.y,this._w=t)):(this._x=i.y*e.z-i.z*e.y,this._y=i.z*e.x-i.x*e.z,this._z=i.x*e.y-i.y*e.x,this._w=t),this.normalize()}angleTo(i){return 2*Math.acos(Math.abs(te(this.dot(i),-1,1)))}rotateTowards(i,e){let t=this.angleTo(i);if(t===0)return this;let r=Math.min(1,e/t);return this.slerp(i,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(i){return this._x*i._x+this._y*i._y+this._z*i._z+this._w*i._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let i=this.length();return i===0?(this._x=0,this._y=0,this._z=0,this._w=1):(i=1/i,this._x=this._x*i,this._y=this._y*i,this._z=this._z*i,this._w=this._w*i),this._onChangeCallback(),this}multiply(i){return this.multiplyQuaternions(this,i)}premultiply(i){return this.multiplyQuaternions(i,this)}multiplyQuaternions(i,e){let t=i._x,r=i._y,a=i._z,n=i._w,s=e._x,o=e._y,l=e._z,h=e._w;return this._x=t*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-t*l,this._z=a*h+n*l+t*o-r*s,this._w=n*h-t*s-r*o-a*l,this._onChangeCallback(),this}slerp(i,e){let t=i._x,r=i._y,a=i._z,n=i._w,s=this.dot(i);s<0&&(t=-t,r=-r,a=-a,n=-n,s=-s);let o=1-e;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,e=Math.sin(e*l)/h,this._x=this._x*o+t*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this._onChangeCallback()}else this._x=this._x*o+t*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this.normalize();return this}slerpQuaternions(i,e,t){return this.copy(i).slerp(e,t)}random(){let i=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),r=Math.sqrt(1-t),a=Math.sqrt(t);return this.set(r*Math.sin(i),r*Math.cos(i),a*Math.sin(e),a*Math.cos(e))}equals(i){return i._x===this._x&&i._y===this._y&&i._z===this._z&&i._w===this._w}fromArray(i,e=0){return this._x=i[e],this._y=i[e+1],this._z=i[e+2],this._w=i[e+3],this._onChangeCallback(),this}toArray(i=[],e=0){return i[e]=this._x,i[e+1]=this._y,i[e+2]=this._z,i[e+3]=this._w,i}fromBufferAttribute(i,e){return this._x=i.getX(e),this._y=i.getY(e),this._z=i.getZ(e),this._w=i.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(i){return this._onChangeCallback=i,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qi,b=(Qi=class{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*t+n[3]*r+n[6]*a,this.y=n[1]*t+n[4]*r+n[7]*a,this.z=n[2]*t+n[5]*r+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,a=this.z,n=e.elements,s=1/(n[3]*t+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*t+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*t+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*t+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(e){let t=this.x,r=this.y,a=this.z,n=e.x,s=e.y,o=e.z,l=e.w,h=2*(s*a-o*r),u=2*(o*t-n*a),c=2*(n*r-s*t);return this.x=t+l*h+s*c-o*u,this.y=r+l*u+o*h-n*c,this.z=a+l*c+n*u-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*t+n[4]*r+n[8]*a,this.y=n[1]*t+n[5]*r+n[9]*a,this.z=n[2]*t+n[6]*r+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this.z=te(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this.z=te(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(te(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,a=e.y,n=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return En.copy(this).projectOnVector(e),this.sub(En)}reflect(e){return this.sub(En.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qi.prototype.isVector3=!0,Qi),En=new b,mo=new Tt,er,K=(er=class{constructor(e,t,r,a,n,s,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,n,s,o,l,h)}set(e,t,r,a,n,s,o,l,h){let u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=n,u[5]=l,u[6]=r,u[7]=s,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,a=t.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],u=r[4],c=r[7],d=r[2],p=r[5],m=r[8],v=a[0],x=a[3],f=a[6],g=a[1],_=a[4],y=a[7],S=a[2],w=a[5],k=a[8];return n[0]=s*v+o*g+l*S,n[3]=s*x+o*_+l*w,n[6]=s*f+o*y+l*k,n[1]=h*v+u*g+c*S,n[4]=h*x+u*_+c*w,n[7]=h*f+u*y+c*k,n[2]=d*v+p*g+m*S,n[5]=d*x+p*_+m*w,n[8]=d*f+p*y+m*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*s*u-t*o*h-r*n*u+r*o*l+a*n*h-a*s*l}invert(){let e=this.elements,t=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*s-o*h,d=o*l-u*n,p=h*n-s*l,m=t*c+r*d+a*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=c*v,e[1]=(a*h-u*r)*v,e[2]=(o*r-a*s)*v,e[3]=d*v,e[4]=(u*t-a*l)*v,e[5]=(a*n-o*t)*v,e[6]=p*v,e[7]=(r*l-h*t)*v,e[8]=(s*t-r*n)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+e,-a*h,a*l,-a*(-h*s+l*o)+o+t,0,0,1),this}scale(e,t){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tn.makeScale(e,t)),this}rotate(e){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tn.makeRotation(-e)),this}translate(e,t){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},er.prototype.isMatrix3=!0,er),Tn=new K,go=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vo=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tu(){let i={enabled:!0,workingColorSpace:co,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Mn&&(a.r=Wt(a.r),a.g=Wt(a.g),a.b=Wt(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Mn&&(a.r=Ki(a.r),a.g=Ki(a.g),a.b=Ki(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===sl?po:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[co]:{primaries:e,whitePoint:r,transfer:po,toXYZ:go,fromXYZ:vo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:e,whitePoint:r,transfer:Mn,toXYZ:go,fromXYZ:vo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var mt=Tu();function Wt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,Au=class{static getDataURL(i,e="image/png"){if(/^data:/i.test(i.src)||typeof HTMLCanvasElement>"u")return i.src;let t;if(i instanceof HTMLCanvasElement)t=i;else{Di===void 0&&(Di=Qn("canvas")),Di.width=i.width,Di.height=i.height;let r=Di.getContext("2d");i instanceof ImageData?r.putImageData(i,0,0):r.drawImage(i,0,0,i.width,i.height),t=Di}return t.toDataURL(e)}static sRGBToLinear(i){if(typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap){let e=Qn("canvas");e.width=i.width,e.height=i.height;let t=e.getContext("2d");t.drawImage(i,0,0,i.width,i.height);let r=t.getImageData(0,0,i.width,i.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Wt(a[n]/255)*255;return t.putImageData(r,0,0),e}else if(i.data){let e=i.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(Wt(e[t]/255)*255):e[t]=Wt(e[t]);return{data:e,width:i.width,height:i.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),i}},Ru=0,ll=class{constructor(i=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ar(),this.data=i,this.dataReady=!0,this.version=0}getSize(i){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?i.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?i.set(e.displayWidth,e.displayHeight,0):e!==null?i.set(e.width||0,e.height||0,e.depth||0):i.set(0,0,0),i}set needsUpdate(i){i===!0&&this.version++}toJSON(i){let e=i===void 0||typeof i=="string";if(!e&&i.images[this.uuid]!==void 0)return i.images[this.uuid];let t={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(An(r[n].image)):a.push(An(r[n]))}else a=An(r);t.url=a}return e||(i.images[this.uuid]=t),t}};function An(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var ku=0,Rn=new b,xt=class ka extends Cr{constructor(e=ka.DEFAULT_IMAGE,t=ka.DEFAULT_MAPPING,r=Ji,a=Ji,n=wi,s=rs,o=Na,l=gu,h=ka.DEFAULT_ANISOTROPY,u=sl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ar(),this.name="",this.source=new ll(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new D(0,0),this.repeat=new D(1,1),this.center=new D(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rn).x}get height(){return this.source.getSize(Rn).y}get depth(){return this.source.getSize(Rn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=il;xt.DEFAULT_ANISOTROPY=1;var tr,oi=(tr=class{constructor(e=0,t=0,r=0,a=1){this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,a=this.z,n=this.w,s=e.elements;return this.x=s[0]*t+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*t+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*t+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*t+s[7]*r+s[11]*a+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,n,s=e.elements,o=s[0],l=s[4],h=s[8],u=s[1],c=s[5],d=s[9],p=s[2],m=s[6],v=s[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+m)<.1&&Math.abs(o+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(o+1)/2,g=(c+1)/2,_=(v+1)/2,y=(l+u)/4,S=(h+p)/4,w=(d+m)/4;return f>g&&f>_?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=y/r,n=S/r):g>_?g<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(g),r=y/a,n=w/a):_<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),r=S/n,a=w/n),this.set(r,a,n,t),this}let x=Math.sqrt((m-d)*(m-d)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(x)<.001&&(x=1),this.x=(m-d)/x,this.y=(h-p)/x,this.z=(u-l)/x,this.w=Math.acos((o+c+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=te(this.x,e.x,t.x),this.y=te(this.y,e.y,t.y),this.z=te(this.z,e.z,t.z),this.w=te(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=te(this.x,e,t),this.y=te(this.y,e,t),this.z=te(this.z,e,t),this.w=te(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(te(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr.prototype.isVector4=!0,tr);var Cu=class extends xt{constructor(i=null,e=1,t=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:i,width:e,height:t,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(i){return super.copy(i),this.wrapR=i.wrapR,this}addLayerUpdate(i){this.layerUpdates.add(i)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lu=class extends xt{constructor(i=null,e=1,t=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:i,width:e,height:t,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(i){return super.copy(i),this.wrapR=i.wrapR,this}};var bi,ie=(bi=class{constructor(e,t,r,a,n,s,o,l,h,u,c,d,p,m,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,n,s,o,l,h,u,c,d,p,m,v,x)}set(e,t,r,a,n,s,o,l,h,u,c,d,p,m,v,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=u,f[10]=c,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bi().fromArray(this.elements)}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){let t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,r=e.elements,a=1/Ni.setFromMatrixColumn(e,0).length(),n=1/Ni.setFromMatrixColumn(e,1).length(),s=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*n,t[5]=r[5]*n,t[6]=r[6]*n,t[7]=0,t[8]=r[8]*s,t[9]=r[9]*s,t[10]=r[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,r=e.x,a=e.y,n=e.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),c=Math.sin(n);if(e.order==="XYZ"){let d=s*u,p=s*c,m=o*u,v=o*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=p+m*h,t[5]=d-v*h,t[9]=-o*l,t[2]=v-d*h,t[6]=m+p*h,t[10]=s*l}else if(e.order==="YXZ"){let d=l*u,p=l*c,m=h*u,v=h*c;t[0]=d+v*o,t[4]=m*o-p,t[8]=s*h,t[1]=s*c,t[5]=s*u,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*u,p=l*c,m=h*u,v=h*c;t[0]=d-v*o,t[4]=-s*c,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*u,t[9]=v-d*o,t[2]=-s*h,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*u,p=s*c,m=o*u,v=o*c;t[0]=l*u,t[4]=m*h-p,t[8]=d*h+v,t[1]=l*c,t[5]=v*h+d,t[9]=p*h-m,t[2]=-h,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*h,m=o*l,v=o*h;t[0]=l*u,t[4]=v-d*c,t[8]=m*c+p,t[1]=c,t[5]=s*u,t[9]=-o*u,t[2]=-h*u,t[6]=p*c+m,t[10]=d-v*c}else if(e.order==="XZY"){let d=s*l,p=s*h,m=o*l,v=o*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+v,t[5]=s*u,t[9]=p*c-m,t[2]=m*c-p,t[6]=o*u,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iu,e,Pu)}lookAt(e,t,r){let a=this.elements;return it.subVectors(e,t),it.lengthSq()===0&&(it.z=1),it.normalize(),ii.crossVectors(r,it),ii.lengthSq()===0&&(Math.abs(r.z)===1?it.x+=1e-4:it.z+=1e-4,it.normalize(),ii.crossVectors(r,it)),ii.normalize(),ra.crossVectors(it,ii),a[0]=ii.x,a[4]=ra.x,a[8]=it.x,a[1]=ii.y,a[5]=ra.y,a[9]=it.y,a[2]=ii.z,a[6]=ra.z,a[10]=it.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,a=t.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],u=r[1],c=r[5],d=r[9],p=r[13],m=r[2],v=r[6],x=r[10],f=r[14],g=r[3],_=r[7],y=r[11],S=r[15],w=a[0],k=a[4],A=a[8],E=a[12],R=a[1],L=a[5],P=a[9],j=a[13],F=a[2],z=a[6],Z=a[10],fe=a[14],ue=a[3],ce=a[7],$=a[11],oe=a[15];return n[0]=s*w+o*R+l*F+h*ue,n[4]=s*k+o*L+l*z+h*ce,n[8]=s*A+o*P+l*Z+h*$,n[12]=s*E+o*j+l*fe+h*oe,n[1]=u*w+c*R+d*F+p*ue,n[5]=u*k+c*L+d*z+p*ce,n[9]=u*A+c*P+d*Z+p*$,n[13]=u*E+c*j+d*fe+p*oe,n[2]=m*w+v*R+x*F+f*ue,n[6]=m*k+v*L+x*z+f*ce,n[10]=m*A+v*P+x*Z+f*$,n[14]=m*E+v*j+x*fe+f*oe,n[3]=g*w+_*R+y*F+S*ue,n[7]=g*k+_*L+y*z+S*ce,n[11]=g*A+_*P+y*Z+S*$,n[15]=g*E+_*j+y*fe+S*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[4],a=e[8],n=e[12],s=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],p=e[14],m=e[3],v=e[7],x=e[11],f=e[15],g=l*p-h*d,_=o*p-h*c,y=o*d-l*c,S=s*p-h*u,w=s*d-l*u,k=s*c-o*u;return t*(v*g-x*_+f*y)-r*(m*g-x*S+f*w)+a*(m*_-v*S+f*k)-n*(m*y-v*w+x*k)}determinantAffine(){let e=this.elements,t=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return t*(s*u-o*h)-r*(n*u-o*l)+a*(n*h-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){let e=this.elements,t=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],p=e[11],m=e[12],v=e[13],x=e[14],f=e[15],g=t*o-r*s,_=t*l-a*s,y=t*h-n*s,S=r*l-a*o,w=r*h-n*o,k=a*h-n*l,A=u*v-c*m,E=u*x-d*m,R=u*f-p*m,L=c*x-d*v,P=c*f-p*v,j=d*f-p*x,F=g*j-_*P+y*L+S*R-w*E+k*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(o*j-l*P+h*L)*z,e[1]=(a*P-r*j-n*L)*z,e[2]=(v*k-x*w+f*S)*z,e[3]=(d*w-c*k-p*S)*z,e[4]=(l*R-s*j-h*E)*z,e[5]=(t*j-a*R+n*E)*z,e[6]=(x*y-m*k-f*_)*z,e[7]=(u*k-d*y+p*_)*z,e[8]=(s*P-o*R+h*A)*z,e[9]=(r*R-t*P-n*A)*z,e[10]=(m*w-v*y+f*g)*z,e[11]=(c*y-u*w-p*g)*z,e[12]=(o*E-s*L-l*A)*z,e[13]=(t*L-r*E+a*A)*z,e[14]=(v*_-m*S-x*g)*z,e[15]=(u*S-c*_+d*g)*z,this}scale(e){let t=this.elements,r=e.x,a=e.y,n=e.z;return t[0]*=r,t[4]*=a,t[8]*=n,t[1]*=r,t[5]*=a,t[9]*=n,t[2]*=r,t[6]*=a,t[10]*=n,t[3]*=r,t[7]*=a,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let r=Math.cos(t),a=Math.sin(t),n=1-r,s=e.x,o=e.y,l=e.z,h=n*s,u=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+r,u*l-a*s,0,h*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,n,s){return this.set(1,r,n,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){let a=this.elements,n=t._x,s=t._y,o=t._z,l=t._w,h=n+n,u=s+s,c=o+o,d=n*h,p=n*u,m=n*c,v=s*u,x=s*c,f=o*c,g=l*h,_=l*u,y=l*c,S=r.x,w=r.y,k=r.z;return a[0]=(1-(v+f))*S,a[1]=(p+y)*S,a[2]=(m-_)*S,a[3]=0,a[4]=(p-y)*w,a[5]=(1-(d+f))*w,a[6]=(x+g)*w,a[7]=0,a[8]=(m+_)*k,a[9]=(x-g)*k,a[10]=(1-(d+v))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),t.identity(),this;let s=Ni.set(a[0],a[1],a[2]).length(),o=Ni.set(a[4],a[5],a[6]).length(),l=Ni.set(a[8],a[9],a[10]).length();n<0&&(s=-s),gt.copy(this);let h=1/s,u=1/o,c=1/l;return gt.elements[0]*=h,gt.elements[1]*=h,gt.elements[2]*=h,gt.elements[4]*=u,gt.elements[5]*=u,gt.elements[6]*=u,gt.elements[8]*=c,gt.elements[9]*=c,gt.elements[10]*=c,t.setFromRotationMatrix(gt),r.x=s,r.y=o,r.z=l,this}makePerspective(e,t,r,a,n,s,o=si,l=!1){let h=this.elements,u=2*n/(t-e),c=2*n/(r-a),d=(t+e)/(t-e),p=(r+a)/(r-a),m,v;if(l)m=n/(s-n),v=s*n/(s-n);else if(o===si)m=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===$n)m=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,a,n,s,o=si,l=!1){let h=this.elements,u=2/(t-e),c=2/(r-a),d=-(t+e)/(t-e),p=-(r+a)/(r-a),m,v;if(l)m=1/(s-n),v=s/(s-n);else if(o===si)m=-2/(s-n),v=-(s+n)/(s-n);else if(o===$n)m=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}},bi.prototype.isMatrix4=!0,bi),Ni=new b,gt=new ie,Iu=new b(0,0,0),Pu=new b(1,1,1),ii=new b,ra=new b,it=new b,_o=new ie,xo=new Tt,Er=class hl{constructor(e=0,t=0,r=0,a=hl.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let a=e.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],c=a[2],d=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,n),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-te(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return _o.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_o,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xo.setFromEuler(this),this.setFromQuaternion(xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER="XYZ";var Du=class{constructor(){this.mask=1}set(i){this.mask=(1<<i|0)>>>0}enable(i){this.mask|=1<<i|0}enableAll(){this.mask=-1}toggle(i){this.mask^=1<<i|0}disable(i){this.mask&=~(1<<i|0)}disableAll(){this.mask=0}test(i){return(this.mask&i.mask)!==0}isEnabled(i){return(this.mask&(1<<i|0))!==0}},Nu=0,yo=new b,Ui=new Tt,Bt=new ie,aa=new b,mr=new b,Uu=new b,Ou=new Tt,Mo=new b(1,0,0),bo=new b(0,1,0),So=new b(0,0,1),wo={type:"added"},zu={type:"removed"},Oi={type:"childadded",child:null},kn={type:"childremoved",child:null},Ze=class Ca extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ca.DEFAULT_UP.clone();let e=new b,t=new Er,r=new Tt,a=new b(1,1,1);function n(){r.setFromEuler(t,!1)}function s(){t.setFromQuaternion(r,void 0,!1)}t._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ie},normalMatrix:{value:new K}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Ca.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ca.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Mo,e)}rotateY(e){return this.rotateOnAxis(bo,e)}rotateZ(e){return this.rotateOnAxis(So,e)}translateOnAxis(e,t){return yo.copy(e).applyQuaternion(this.quaternion),this.position.add(yo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mo,e)}translateY(e){return this.translateOnAxis(bo,e)}translateZ(e){return this.translateOnAxis(So,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bt.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?aa.copy(e):aa.set(e,t,r);let a=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bt.lookAt(mr,aa,this.up):Bt.lookAt(aa,mr,this.up),this.quaternion.setFromRotationMatrix(Bt),a&&(Bt.extractRotation(a.matrixWorld),Ui.setFromRotationMatrix(Bt),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wo),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zu),kn.child=e,this.dispatchEvent(kn),kn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wo),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,Uu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,r=e.y,a=e.z,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*r-n[8]*a,n[13]+=r-n[1]*t-n[5]*r-n[9]*a,n[14]+=a-n[2]*t-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];n(e.shapes,c)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(e.materials,this.material[l]));a.material=o}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),h=s(e.textures),u=s(e.images),c=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),u.length>0&&(r.images=u),c.length>0&&(r.shapes=c),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),m.length>0&&(r.nodes=m)}return r.object=a,r;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let a=e.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new b(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},na={h:0,s:0,l:0};function Cn(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var me=class{constructor(i,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(i,e,t)}set(i,e,t){if(e===void 0&&t===void 0){let r=i;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(i,e,t);return this}setScalar(i){return this.r=i,this.g=i,this.b=i,this}setHex(i,e=ze){return i=Math.floor(i),this.r=(i>>16&255)/255,this.g=(i>>8&255)/255,this.b=(i&255)/255,mt.colorSpaceToWorking(this,e),this}setRGB(i,e,t,r=mt.workingColorSpace){return this.r=i,this.g=e,this.b=t,mt.colorSpaceToWorking(this,r),this}setHSL(i,e,t,r=mt.workingColorSpace){if(i=Su(i,1),e=te(e,0,1),t=te(t,0,1),e===0)this.r=this.g=this.b=t;else{let a=t<=.5?t*(1+e):t+e-t*e,n=2*t-a;this.r=Cn(n,a,i+1/3),this.g=Cn(n,a,i),this.b=Cn(n,a,i-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(i,e=ze){function t(a){a!==void 0&&parseFloat(a)<1&&Le("Color: Alpha component of "+i+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(i)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return t(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return t(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return t(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Le("Color: Unknown color model "+i)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(i)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(a,16),e);Le("Color: Invalid hex color "+i)}else if(i&&i.length>0)return this.setColorName(i,e);return this}setColorName(i,e=ze){let t=ul[i.toLowerCase()];return t!==void 0?this.setHex(t,e):Le("Color: Unknown color "+i),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(i){return this.r=i.r,this.g=i.g,this.b=i.b,this}copySRGBToLinear(i){return this.r=Wt(i.r),this.g=Wt(i.g),this.b=Wt(i.b),this}copyLinearToSRGB(i){return this.r=Ki(i.r),this.g=Ki(i.g),this.b=Ki(i.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(i=ze){return mt.workingToColorSpace(Ge.copy(this),i),Math.round(te(Ge.r*255,0,255))*65536+Math.round(te(Ge.g*255,0,255))*256+Math.round(te(Ge.b*255,0,255))}getHexString(i=ze){return("000000"+this.getHex(i).toString(16)).slice(-6)}getHSL(i,e=mt.workingColorSpace){mt.workingToColorSpace(Ge.copy(this),e);let t=Ge.r,r=Ge.g,a=Ge.b,n=Math.max(t,r,a),s=Math.min(t,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=h<=.5?u/(n+s):u/(2-n-s),n){case t:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-t)/u+2;break;case a:o=(t-r)/u+4;break}o/=6}return i.h=o,i.s=l,i.l=h,i}getRGB(i,e=mt.workingColorSpace){return mt.workingToColorSpace(Ge.copy(this),e),i.r=Ge.r,i.g=Ge.g,i.b=Ge.b,i}getStyle(i=ze){mt.workingToColorSpace(Ge.copy(this),i);let e=Ge.r,t=Ge.g,r=Ge.b;return i!==ze?`color(${i} ${e.toFixed(3)} ${t.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(r*255)})`}offsetHSL(i,e,t){return this.getHSL(ri),this.setHSL(ri.h+i,ri.s+e,ri.l+t)}add(i){return this.r+=i.r,this.g+=i.g,this.b+=i.b,this}addColors(i,e){return this.r=i.r+e.r,this.g=i.g+e.g,this.b=i.b+e.b,this}addScalar(i){return this.r+=i,this.g+=i,this.b+=i,this}sub(i){return this.r=Math.max(0,this.r-i.r),this.g=Math.max(0,this.g-i.g),this.b=Math.max(0,this.b-i.b),this}multiply(i){return this.r*=i.r,this.g*=i.g,this.b*=i.b,this}multiplyScalar(i){return this.r*=i,this.g*=i,this.b*=i,this}lerp(i,e){return this.r+=(i.r-this.r)*e,this.g+=(i.g-this.g)*e,this.b+=(i.b-this.b)*e,this}lerpColors(i,e,t){return this.r=i.r+(e.r-i.r)*t,this.g=i.g+(e.g-i.g)*t,this.b=i.b+(e.b-i.b)*t,this}lerpHSL(i,e){this.getHSL(ri),i.getHSL(na);let t=wn(ri.h,na.h,e),r=wn(ri.s,na.s,e),a=wn(ri.l,na.l,e);return this.setHSL(t,r,a),this}setFromVector3(i){return this.r=i.x,this.g=i.y,this.b=i.z,this}applyMatrix3(i){let e=this.r,t=this.g,r=this.b,a=i.elements;return this.r=a[0]*e+a[3]*t+a[6]*r,this.g=a[1]*e+a[4]*t+a[7]*r,this.b=a[2]*e+a[5]*t+a[8]*r,this}equals(i){return i.r===this.r&&i.g===this.g&&i.b===this.b}fromArray(i,e=0){return this.r=i[e],this.g=i[e+1],this.b=i[e+2],this}toArray(i=[],e=0){return i[e]=this.r,i[e+1]=this.g,i[e+2]=this.b,i}fromBufferAttribute(i,e){return this.r=i.getX(e),this.g=i.getY(e),this.b=i.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new me;me.NAMES=ul;var cl=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(i,e){return super.copy(i,e),this.background=i.background!==null?i.background.clone():null,this.environment=i.environment!==null?i.environment.clone():null,this.fog=i.fog!==null?i.fog.clone():null,this.backgroundBlurriness=i.backgroundBlurriness,this.backgroundIntensity=i.backgroundIntensity,this.backgroundRotation.copy(i.backgroundRotation),this.environmentIntensity=i.environmentIntensity,this.environmentRotation.copy(i.environmentRotation),this.overrideMaterial=i.overrideMaterial!==null?i.overrideMaterial.clone():null,this.matrixAutoUpdate=i.matrixAutoUpdate,this}toJSON(i){let e=super.toJSON(i);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vt=new b,Ht=new b,Ln=new b,Gt=new b,zi=new b,Fi=new b,Eo=new b,In=new b,Pn=new b,Dn=new b,Nn=new oi,Un=new oi,On=new oi,qi=class Yi{constructor(e=new b,t=new b,r=new b){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),vt.subVectors(e,t),a.cross(vt);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,t,r,a,n){vt.subVectors(a,t),Ht.subVectors(r,t),Ln.subVectors(e,t);let s=vt.dot(vt),o=vt.dot(Ht),l=vt.dot(Ln),h=Ht.dot(Ht),u=Ht.dot(Ln),c=s*h-o*o;if(c===0)return n.set(0,0,0),null;let d=1/c,p=(h*l-o*u)*d,m=(s*u-o*l)*d;return n.set(1-p-m,m,p)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Gt)===null?!1:Gt.x>=0&&Gt.y>=0&&Gt.x+Gt.y<=1}static getInterpolation(e,t,r,a,n,s,o,l){return this.getBarycoord(e,t,r,a,Gt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Gt.x),l.addScaledVector(s,Gt.y),l.addScaledVector(o,Gt.z),l)}static getInterpolatedAttribute(e,t,r,a,n,s){return Nn.setScalar(0),Un.setScalar(0),On.setScalar(0),Nn.fromBufferAttribute(e,t),Un.fromBufferAttribute(e,r),On.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Nn,n.x),s.addScaledVector(Un,n.y),s.addScaledVector(On,n.z),s}static isFrontFacing(e,t,r,a){return vt.subVectors(r,t),Ht.subVectors(e,t),vt.cross(Ht).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vt.subVectors(this.c,this.b),Ht.subVectors(this.a,this.b),vt.cross(Ht).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,n){return Yi.getInterpolation(e,this.a,this.b,this.c,t,r,a,n)}containsPoint(e){return Yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,a=this.b,n=this.c,s,o;zi.subVectors(a,r),Fi.subVectors(n,r),In.subVectors(e,r);let l=zi.dot(In),h=Fi.dot(In);if(l<=0&&h<=0)return t.copy(r);Pn.subVectors(e,a);let u=zi.dot(Pn),c=Fi.dot(Pn);if(u>=0&&c<=u)return t.copy(a);let d=l*c-u*h;if(d<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(r).addScaledVector(zi,s);Dn.subVectors(e,n);let p=zi.dot(Dn),m=Fi.dot(Dn);if(m>=0&&p<=m)return t.copy(n);let v=p*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(r).addScaledVector(Fi,o);let x=u*m-p*c;if(x<=0&&c-u>=0&&p-m>=0)return Eo.subVectors(n,a),o=(c-u)/(c-u+(p-m)),t.copy(a).addScaledVector(Eo,o);let f=1/(x+v+d);return s=v*f,o=d*f,t.copy(r).addScaledVector(zi,s).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xt=class{constructor(i=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=i,this.max=e}set(i,e){return this.min.copy(i),this.max.copy(e),this}setFromArray(i){this.makeEmpty();for(let e=0,t=i.length;e<t;e+=3)this.expandByPoint(_t.fromArray(i,e));return this}setFromBufferAttribute(i){this.makeEmpty();for(let e=0,t=i.count;e<t;e++)this.expandByPoint(_t.fromBufferAttribute(i,e));return this}setFromPoints(i){this.makeEmpty();for(let e=0,t=i.length;e<t;e++)this.expandByPoint(i[e]);return this}setFromCenterAndSize(i,e){let t=_t.copy(e).multiplyScalar(.5);return this.min.copy(i).sub(t),this.max.copy(i).add(t),this}setFromObject(i,e=!1){return this.makeEmpty(),this.expandByObject(i,e)}clone(){return new this.constructor().copy(this)}copy(i){return this.min.copy(i.min),this.max.copy(i.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(i){return this.isEmpty()?i.set(0,0,0):i.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(i){return this.isEmpty()?i.set(0,0,0):i.subVectors(this.max,this.min)}expandByPoint(i){return this.min.min(i),this.max.max(i),this}expandByVector(i){return this.min.sub(i),this.max.add(i),this}expandByScalar(i){return this.min.addScalar(-i),this.max.addScalar(i),this}expandByObject(i,e=!1){i.updateWorldMatrix(!1,!1);let t=i.geometry;if(t!==void 0){let a=t.getAttribute("position");if(e===!0&&a!==void 0&&i.isInstancedMesh!==!0&&i.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)i.isMesh===!0?i.getVertexPosition(n,_t):_t.fromBufferAttribute(a,n),_t.applyMatrix4(i.matrixWorld),this.expandByPoint(_t);else i.boundingBox!==void 0?(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)),sa.applyMatrix4(i.matrixWorld),this.union(sa)}let r=i.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],e);return this}containsPoint(i){return i.x>=this.min.x&&i.x<=this.max.x&&i.y>=this.min.y&&i.y<=this.max.y&&i.z>=this.min.z&&i.z<=this.max.z}containsBox(i){return this.min.x<=i.min.x&&i.max.x<=this.max.x&&this.min.y<=i.min.y&&i.max.y<=this.max.y&&this.min.z<=i.min.z&&i.max.z<=this.max.z}getParameter(i,e){return e.set((i.x-this.min.x)/(this.max.x-this.min.x),(i.y-this.min.y)/(this.max.y-this.min.y),(i.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(i){return i.max.x>=this.min.x&&i.min.x<=this.max.x&&i.max.y>=this.min.y&&i.min.y<=this.max.y&&i.max.z>=this.min.z&&i.min.z<=this.max.z}intersectsSphere(i){return this.clampPoint(i.center,_t),_t.distanceToSquared(i.center)<=i.radius*i.radius}intersectsPlane(i){let e,t;return i.normal.x>0?(e=i.normal.x*this.min.x,t=i.normal.x*this.max.x):(e=i.normal.x*this.max.x,t=i.normal.x*this.min.x),i.normal.y>0?(e+=i.normal.y*this.min.y,t+=i.normal.y*this.max.y):(e+=i.normal.y*this.max.y,t+=i.normal.y*this.min.y),i.normal.z>0?(e+=i.normal.z*this.min.z,t+=i.normal.z*this.max.z):(e+=i.normal.z*this.max.z,t+=i.normal.z*this.min.z),e<=-i.constant&&t>=-i.constant}intersectsTriangle(i){if(this.isEmpty())return!1;this.getCenter(gr),oa.subVectors(this.max,gr),Bi.subVectors(i.a,gr),Hi.subVectors(i.b,gr),Gi.subVectors(i.c,gr),ai.subVectors(Hi,Bi),ni.subVectors(Gi,Hi),mi.subVectors(Bi,Gi);let e=[0,-ai.z,ai.y,0,-ni.z,ni.y,0,-mi.z,mi.y,ai.z,0,-ai.x,ni.z,0,-ni.x,mi.z,0,-mi.x,-ai.y,ai.x,0,-ni.y,ni.x,0,-mi.y,mi.x,0];return!zn(e,Bi,Hi,Gi,oa)||(e=[1,0,0,0,1,0,0,0,1],!zn(e,Bi,Hi,Gi,oa))?!1:(la.crossVectors(ai,ni),e=[la.x,la.y,la.z],zn(e,Bi,Hi,Gi,oa))}clampPoint(i,e){return e.copy(i).clamp(this.min,this.max)}distanceToPoint(i){return this.clampPoint(i,_t).distanceTo(i)}getBoundingSphere(i){return this.isEmpty()?i.makeEmpty():(this.getCenter(i.center),i.radius=this.getSize(_t).length()*.5),i}intersect(i){return this.min.max(i.min),this.max.min(i.max),this.isEmpty()&&this.makeEmpty(),this}union(i){return this.min.min(i.min),this.max.max(i.max),this}applyMatrix4(i){return this.isEmpty()?this:(jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(i),jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(i),jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(i),jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(i),jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(i),jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(i),jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(i),jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(i),this.setFromPoints(jt),this)}translate(i){return this.min.add(i),this.max.add(i),this}equals(i){return i.min.equals(this.min)&&i.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(i){return this.min.fromArray(i.min),this.max.fromArray(i.max),this}},jt=[new b,new b,new b,new b,new b,new b,new b,new b],_t=new b,sa=new Xt,Bi=new b,Hi=new b,Gi=new b,ai=new b,ni=new b,mi=new b,gr=new b,oa=new b,la=new b,gi=new b;function zn(i,e,t,r,a){for(let n=0,s=i.length-3;n<=s;n+=3){gi.fromArray(i,n);let o=a.x*Math.abs(gi.x)+a.y*Math.abs(gi.y)+a.z*Math.abs(gi.z),l=e.dot(gi),h=t.dot(gi),u=r.dot(gi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var l0=Fu();function Fu(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;!(h&8388608);)h<<=1,u-=8388608;h&=-8388609,u+=947912704,n[l]=h|u}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}var Ce=new b,ha=new D,Bu=0,Mi=class extends Cr{constructor(i,e,t=!1){if(super(),Array.isArray(i))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bu++}),this.name="",this.array=i,this.itemSize=e,this.count=i!==void 0?i.length/e:0,this.normalized=t,this.usage=xu,this.updateRanges=[],this.gpuType=Da,this.version=0,this._normalizationScale=i!==void 0?as(i):void 0}onUploadCallback(){}set needsUpdate(i){i===!0&&this.version++}setUsage(i){return this.usage=i,this}addUpdateRange(i,e){this.updateRanges.push({start:i,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(i){return this.name=i.name,this.array=new i.array.constructor(i.array),this.itemSize=i.itemSize,this.count=i.count,this.normalized=i.normalized,this.usage=i.usage,this.gpuType=i.gpuType,this._normalizationScale=i._normalizationScale,this}copyAt(i,e,t){i*=this.itemSize,t*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[i+r]=e.array[t+r];return this}copyArray(i){return this.array.set(i),this}applyMatrix3(i){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(i),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(i),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(i){for(let e=0,t=this.count;e<t;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(i),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(i){for(let e=0,t=this.count;e<t;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(i),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(i){for(let e=0,t=this.count;e<t;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(i),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(i,e=0){return this.array.set(i,e),this}getComponent(i,e){let t=this.array[i*this.itemSize+e];return this.normalized&&(t=this._denormalize(t)),t}setComponent(i,e,t){return this.normalized&&(t=this._normalize(t)),this.array[i*this.itemSize+e]=t,this}getX(i){let e=this.array[i*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(i,e){return this.normalized&&(e=this._normalize(e)),this.array[i*this.itemSize]=e,this}getY(i){let e=this.array[i*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(i,e){return this.normalized&&(e=this._normalize(e)),this.array[i*this.itemSize+1]=e,this}getZ(i){let e=this.array[i*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(i,e){return this.normalized&&(e=this._normalize(e)),this.array[i*this.itemSize+2]=e,this}getW(i){let e=this.array[i*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(i,e){return this.normalized&&(e=this._normalize(e)),this.array[i*this.itemSize+3]=e,this}setXY(i,e,t){return i*=this.itemSize,this.normalized&&(e=this._normalize(e),t=this._normalize(t)),this.array[i+0]=e,this.array[i+1]=t,this}setXYZ(i,e,t,r){return i*=this.itemSize,this.normalized&&(e=this._normalize(e),t=this._normalize(t),r=this._normalize(r)),this.array[i+0]=e,this.array[i+1]=t,this.array[i+2]=r,this}setXYZW(i,e,t,r,a){return i*=this.itemSize,this.normalized&&(e=this._normalize(e),t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.array[i+0]=e,this.array[i+1]=t,this.array[i+2]=r,this.array[i+3]=a,this}onUpload(i){return this.onUploadCallback=i,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let i={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return i.name=this.name,i.usage=this.usage,i.gpuType=this.gpuType,i}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(i){let e=this._normalizationScale;return e!==void 0?Math.max(i/e,-1):wu(i,this.array)}_normalize(i){let e=this._normalizationScale;return e!==void 0?Math.round(i*e):Eu(i,this.array)}};var Hu=class extends Mi{constructor(i,e,t){super(new Uint16Array(i),e,t)}};var Gu=class extends Mi{constructor(i,e,t){super(new Uint32Array(i),e,t)}};var q=class extends Mi{constructor(i,e,t){super(new Float32Array(i),e,t)}},ju=new Xt,vr=new b,Fn=new b,qt=class{constructor(i=new b,e=-1){this.isSphere=!0,this.center=i,this.radius=e}set(i,e){return this.center.copy(i),this.radius=e,this}setFromPoints(i,e){let t=this.center;e!==void 0?t.copy(e):ju.setFromPoints(i).getCenter(t);let r=0;for(let a=0,n=i.length;a<n;a++)r=Math.max(r,t.distanceToSquared(i[a]));return this.radius=Math.sqrt(r),this}copy(i){return this.center.copy(i.center),this.radius=i.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(i){return i.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(i){return i.distanceTo(this.center)-this.radius}intersectsSphere(i){let e=this.radius+i.radius;return i.center.distanceToSquared(this.center)<=e*e}intersectsBox(i){return i.intersectsSphere(this)}intersectsPlane(i){return Math.abs(i.distanceToPoint(this.center))<=this.radius}clampPoint(i,e){let t=this.center.distanceToSquared(i);return e.copy(i),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(i){return this.isEmpty()?(i.makeEmpty(),i):(i.set(this.center,this.center),i.expandByScalar(this.radius),i)}applyMatrix4(i){return this.center.applyMatrix4(i),this.radius=this.radius*i.getMaxScaleOnAxis(),this}translate(i){return this.center.add(i),this}expandByPoint(i){if(this.isEmpty())return this.center.copy(i),this.radius=0,this;vr.subVectors(i,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),r=(t-this.radius)*.5;this.center.addScaledVector(vr,r/t),this.radius+=r}return this}union(i){return i.isEmpty()?this:this.isEmpty()?(this.copy(i),this):(this.center.equals(i.center)===!0?this.radius=Math.max(this.radius,i.radius):(Fn.subVectors(i.center,this.center).setLength(i.radius),this.expandByPoint(vr.copy(i.center).add(Fn)),this.expandByPoint(vr.copy(i.center).sub(Fn))),this)}equals(i){return i.center.equals(this.center)&&i.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(i){return this.radius=i.radius,this.center.fromArray(i.center),this}},Vu=0,ot=new ie,Bn=new Ze,ji=new b,rt=new Xt,_r=new Xt,Oe=new b,Ae=class dl extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?Gu:Hu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new K().getNormalMatrix(e);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ot.makeRotationFromQuaternion(e),this.applyMatrix4(ot),this}rotateX(e){return ot.makeRotationX(e),this.applyMatrix4(ot),this}rotateY(e){return ot.makeRotationY(e),this.applyMatrix4(ot),this}rotateZ(e){return ot.makeRotationZ(e),this.applyMatrix4(ot),this}translate(e,t,r){return ot.makeTranslation(e,t,r),this.applyMatrix4(ot),this}scale(e,t,r){return ot.makeScale(e,t,r),this.applyMatrix4(ot),this}lookAt(e){return Bn.lookAt(e),Bn.updateMatrix(),this.applyMatrix4(Bn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let a=0,n=e.length;a<n;a++){let s=e[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new q(r,3))}else{let r=Math.min(e.length,t.count);for(let a=0;a<r;a++){let n=e[a];t.setXYZ(a,n.x,n.y,n.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let n=t[r];rt.setFromBufferAttribute(n),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,rt.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,rt.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(rt.min),this.boundingBox.expandByPoint(rt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){let r=this.boundingSphere.center;if(rt.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(rt.min,_r.min),rt.expandByPoint(Oe),Oe.addVectors(rt.max,_r.max),rt.expandByPoint(Oe)):(rt.expandByPoint(_r.min),rt.expandByPoint(_r.max))}rt.getCenter(r);let a=0;for(let n=0,s=e.count;n<s;n++)Oe.fromBufferAttribute(e,n),a=Math.max(a,r.distanceToSquared(Oe));if(t)for(let n=0,s=t.length;n<s;n++){let o=t[n],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Oe.fromBufferAttribute(o,h),l&&(ji.fromBufferAttribute(e,h),Oe.add(ji)),a=Math.max(a,r.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,a=t.normal,n=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Mi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let E=0;E<r.count;E++)o[E]=new b,l[E]=new b;let u=new b,c=new b,d=new b,p=new D,m=new D,v=new D,x=new b,f=new b;function g(E,R,L){h[E]=h[R]=h[L]=1,u.fromBufferAttribute(r,E),c.fromBufferAttribute(r,R),d.fromBufferAttribute(r,L),p.fromBufferAttribute(n,E),m.fromBufferAttribute(n,R),v.fromBufferAttribute(n,L),c.sub(u),d.sub(u),m.sub(p),v.sub(p);let P=1/(m.x*v.y-v.x*m.y);isFinite(P)&&(x.copy(c).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(P),f.copy(d).multiplyScalar(m.x).addScaledVector(c,-v.x).multiplyScalar(P),o[E].add(x),o[R].add(x),o[L].add(x),l[E].add(f),l[R].add(f),l[L].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,R=_.length;E<R;++E){let L=_[E],P=L.start,j=L.count;for(let F=P,z=P+j;F<z;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new b,S=new b,w=new b,k=new b;function A(E){w.fromBufferAttribute(a,E),k.copy(w);let R=o[E];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),S.crossVectors(k,R);let L=S.dot(l[E])<0?-1:1;s.setXYZW(E,y.x,y.y,y.z,L)}for(let E=0,R=r.count;E<R;++E)h[E]&&A(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new b,n=new b,s=new b,o=new b,l=new b,h=new b,u=new b,c=new b;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);a.fromBufferAttribute(t,m),n.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),u.subVectors(s,n),c.subVectors(a,n),u.cross(c),o.fromBufferAttribute(r,m),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,x),o.add(u),l.add(u),h.add(u),r.setXYZ(m,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(x,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)a.fromBufferAttribute(t,d+0),n.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,n),c.subVectors(a,n),u.cross(c),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Oe.fromBufferAttribute(e,t),Oe.normalize(),e.setXYZ(t,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u),p=0,m=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let f=0;f<u;f++)d[m++]=h[p++]}return new Mi(d,u,c)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new dl,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=e(l,r);t.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let u=0,c=h.length;u<c;u++){let d=h[u],p=e(d,r);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let l in r){let h=r[l];e.data.attributes[l]=h.toJSON(e.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){let p=h[c];u.push(p.toJSON(e.data))}u.length>0&&(a[l]=u,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let a=e.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(t))}let n=e.morphAttributes;for(let h in n){let u=[],c=n[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let h=0,u=s.length;h<u;h++){let c=s[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var h0=new b;var Hn=new b,Wu=new b,Xu=new K,xi=class{constructor(i=new b(1,0,0),e=0){this.isPlane=!0,this.normal=i,this.constant=e}set(i,e){return this.normal.copy(i),this.constant=e,this}setComponents(i,e,t,r){return this.normal.set(i,e,t),this.constant=r,this}setFromNormalAndCoplanarPoint(i,e){return this.normal.copy(i),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(i,e,t){let r=Hn.subVectors(t,e).cross(Wu.subVectors(i,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,i),this}copy(i){return this.normal.copy(i.normal),this.constant=i.constant,this}normalize(){let i=1/this.normal.length();return this.normal.multiplyScalar(i),this.constant*=i,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(i){return this.normal.dot(i)+this.constant}distanceToSphere(i){return this.distanceToPoint(i.center)-i.radius}projectPoint(i,e){return e.copy(i).addScaledVector(this.normal,-this.distanceToPoint(i))}intersectLine(i,e,t=!0){let r=i.delta(Hn),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(i.start)===0?e.copy(i.start):null;let n=-(i.start.dot(this.normal)+this.constant)/a;return t===!0&&(n<0||n>1)?null:e.copy(i.start).addScaledVector(r,n)}intersectsLine(i){let e=this.distanceToPoint(i.start),t=this.distanceToPoint(i.end);return e<0&&t>0||t<0&&e>0}intersectsBox(i){return i.intersectsPlane(this)}intersectsSphere(i){return i.intersectsPlane(this)}coplanarPoint(i){return i.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(i,e){let t=e||Xu.getNormalMatrix(i),r=this.coplanarPoint(Hn).applyMatrix4(i),a=this.normal.applyMatrix3(t).normalize();return this.constant=-r.dot(a),this}translate(i){return this.constant-=i.dot(this.normal),this}equals(i){return i.normal.equals(this.normal)&&i.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(i){return this.normal.fromArray(i.normal),this.constant=i.constant,this}},qu=0,pl=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=qo,this.side=Xo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=du,this.blendEquation=uu,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bn,this.stencilZFail=bn,this.stencilZPass=bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(i){this._alphaTest>0!=i>0&&this.version++,this._alphaTest=i}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(i){if(i!==void 0)for(let e in i){let t=i[e];if(t===void 0){Le(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(t):r&&r.isVector2&&t&&t.isVector2||r&&r.isEuler&&t&&t.isEuler||r&&r.isVector3&&t&&t.isVector3?r.copy(t):this[e]=t}}toJSON(i){let e=i===void 0||typeof i=="string";e&&(i={textures:{},images:{}});let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,t.blending=this.blending,t.side=this.side,t.shadowSide=this.shadowSide,t.vertexColors=this.vertexColors,t.opacity=this.opacity,t.transparent=this.transparent,t.blendSrc=this.blendSrc,t.blendDst=this.blendDst,t.blendEquation=this.blendEquation,t.blendSrcAlpha=this.blendSrcAlpha,t.blendDstAlpha=this.blendDstAlpha,t.blendEquationAlpha=this.blendEquationAlpha,t.blendColor=this.blendColor.getHex(),t.blendAlpha=this.blendAlpha,t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.clipIntersection=this.clipIntersection,t.clipShadows=this.clipShadows,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,t.stencilWrite=this.stencilWrite,t.polygonOffset=this.polygonOffset,t.polygonOffsetFactor=this.polygonOffsetFactor,t.polygonOffsetUnits=this.polygonOffsetUnits,t.dithering=this.dithering,t.alphaTest=this.alphaTest,t.alphaHash=this.alphaHash,t.alphaToCoverage=this.alphaToCoverage,t.premultipliedAlpha=this.premultipliedAlpha,t.forceSinglePass=this.forceSinglePass,t.allowOverride=this.allowOverride,t.visible=this.visible,t.toneMapped=this.toneMapped,t.name=this.name,this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(t.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(t.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(i).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(i).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(i).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(i).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(t.sheenColorMap=this.sheenColorMap.toJSON(i).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(i).uuid),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(t.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(i).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(i).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(i).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(i).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(i).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(i).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(i).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(i).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(i).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(i).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(i).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(i).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(i).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(i).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(i).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(i).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(i).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(i).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(i).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(i).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(i).uuid),this.attenuationDistance!==void 0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(t.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(t.rotation=this.rotation),this.depthPacking!==void 0&&(t.depthPacking=this.depthPacking),this.linewidth!==void 0&&(t.linewidth=this.linewidth),this.linecap!==void 0&&(t.linecap=this.linecap),this.linejoin!==void 0&&(t.linejoin=this.linejoin),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.wireframe!==void 0&&(t.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(t.flatShading=this.flatShading),this.fog!==void 0&&(t.fog=this.fog),Object.keys(this.userData).length>0&&(t.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(e){let a=r(i.textures),n=r(i.images);a.length>0&&(t.textures=a),n.length>0&&(t.images=n)}return t}fromJSON(i,e){if(i.uuid!==void 0&&(this.uuid=i.uuid),i.name!==void 0&&(this.name=i.name),i.color!==void 0&&this.color!==void 0&&this.color.setHex(i.color),i.roughness!==void 0&&(this.roughness=i.roughness),i.metalness!==void 0&&(this.metalness=i.metalness),i.sheen!==void 0&&(this.sheen=i.sheen),i.sheenColor!==void 0&&(this.sheenColor=new me().setHex(i.sheenColor)),i.sheenRoughness!==void 0&&(this.sheenRoughness=i.sheenRoughness),i.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(i.emissive),i.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(i.specular),i.specularIntensity!==void 0&&(this.specularIntensity=i.specularIntensity),i.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(i.specularColor),i.shininess!==void 0&&(this.shininess=i.shininess),i.clearcoat!==void 0&&(this.clearcoat=i.clearcoat),i.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=i.clearcoatRoughness),i.diffuseRoughness!==void 0&&(this.diffuseRoughness=i.diffuseRoughness),i.dispersion!==void 0&&(this.dispersion=i.dispersion),i.retroreflectivity!==void 0&&(this.retroreflectivity=i.retroreflectivity),i.iridescence!==void 0&&(this.iridescence=i.iridescence),i.iridescenceIOR!==void 0&&(this.iridescenceIOR=i.iridescenceIOR),i.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=i.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=i.iridescenceThicknessRange[1]),i.transmission!==void 0&&(this.transmission=i.transmission),i.thickness!==void 0&&(this.thickness=i.thickness),i.attenuationDistance!==void 0&&(this.attenuationDistance=i.attenuationDistance),i.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(i.attenuationColor),i.anisotropy!==void 0&&(this.anisotropy=i.anisotropy),i.anisotropyRotation!==void 0&&(this.anisotropyRotation=i.anisotropyRotation),i.fog!==void 0&&(this.fog=i.fog),i.flatShading!==void 0&&(this.flatShading=i.flatShading),i.blending!==void 0&&(this.blending=i.blending),i.combine!==void 0&&(this.combine=i.combine),i.side!==void 0&&(this.side=i.side),i.shadowSide!==void 0&&(this.shadowSide=i.shadowSide),i.opacity!==void 0&&(this.opacity=i.opacity),i.transparent!==void 0&&(this.transparent=i.transparent),i.alphaTest!==void 0&&(this.alphaTest=i.alphaTest),i.alphaHash!==void 0&&(this.alphaHash=i.alphaHash),i.depthFunc!==void 0&&(this.depthFunc=i.depthFunc),i.depthTest!==void 0&&(this.depthTest=i.depthTest),i.depthWrite!==void 0&&(this.depthWrite=i.depthWrite),i.colorWrite!==void 0&&(this.colorWrite=i.colorWrite),i.clippingPlanes!==void 0&&(this.clippingPlanes=i.clippingPlanes.map(t=>new xi().fromJSON(t))),i.clipIntersection!==void 0&&(this.clipIntersection=i.clipIntersection),i.clipShadows!==void 0&&(this.clipShadows=i.clipShadows),i.depthPacking!==void 0&&(this.depthPacking=i.depthPacking),i.blendSrc!==void 0&&(this.blendSrc=i.blendSrc),i.blendDst!==void 0&&(this.blendDst=i.blendDst),i.blendEquation!==void 0&&(this.blendEquation=i.blendEquation),i.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=i.blendSrcAlpha),i.blendDstAlpha!==void 0&&(this.blendDstAlpha=i.blendDstAlpha),i.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=i.blendEquationAlpha),i.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(i.blendColor),i.blendAlpha!==void 0&&(this.blendAlpha=i.blendAlpha),i.stencilWriteMask!==void 0&&(this.stencilWriteMask=i.stencilWriteMask),i.stencilFunc!==void 0&&(this.stencilFunc=i.stencilFunc),i.stencilRef!==void 0&&(this.stencilRef=i.stencilRef),i.stencilFuncMask!==void 0&&(this.stencilFuncMask=i.stencilFuncMask),i.stencilFail!==void 0&&(this.stencilFail=i.stencilFail),i.stencilZFail!==void 0&&(this.stencilZFail=i.stencilZFail),i.stencilZPass!==void 0&&(this.stencilZPass=i.stencilZPass),i.stencilWrite!==void 0&&(this.stencilWrite=i.stencilWrite),i.wireframe!==void 0&&(this.wireframe=i.wireframe),i.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=i.wireframeLinewidth),i.wireframeLinecap!==void 0&&(this.wireframeLinecap=i.wireframeLinecap),i.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=i.wireframeLinejoin),i.rotation!==void 0&&(this.rotation=i.rotation),i.linewidth!==void 0&&(this.linewidth=i.linewidth),i.linecap!==void 0&&(this.linecap=i.linecap),i.linejoin!==void 0&&(this.linejoin=i.linejoin),i.dashSize!==void 0&&(this.dashSize=i.dashSize),i.gapSize!==void 0&&(this.gapSize=i.gapSize),i.scale!==void 0&&(this.scale=i.scale),i.polygonOffset!==void 0&&(this.polygonOffset=i.polygonOffset),i.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=i.polygonOffsetFactor),i.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=i.polygonOffsetUnits),i.dithering!==void 0&&(this.dithering=i.dithering),i.alphaToCoverage!==void 0&&(this.alphaToCoverage=i.alphaToCoverage),i.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=i.premultipliedAlpha),i.forceSinglePass!==void 0&&(this.forceSinglePass=i.forceSinglePass),i.allowOverride!==void 0&&(this.allowOverride=i.allowOverride),i.visible!==void 0&&(this.visible=i.visible),i.toneMapped!==void 0&&(this.toneMapped=i.toneMapped),i.userData!==void 0&&(this.userData=i.userData),i.vertexColors!==void 0&&(typeof i.vertexColors=="number"?this.vertexColors=i.vertexColors>0:this.vertexColors=i.vertexColors),i.size!==void 0&&(this.size=i.size),i.sizeAttenuation!==void 0&&(this.sizeAttenuation=i.sizeAttenuation),i.map!==void 0&&(this.map=e[i.map]||null),i.matcap!==void 0&&(this.matcap=e[i.matcap]||null),i.alphaMap!==void 0&&(this.alphaMap=e[i.alphaMap]||null),i.bumpMap!==void 0&&(this.bumpMap=e[i.bumpMap]||null),i.bumpScale!==void 0&&(this.bumpScale=i.bumpScale),i.normalMap!==void 0&&(this.normalMap=e[i.normalMap]||null),i.normalMapType!==void 0&&(this.normalMapType=i.normalMapType),i.normalScale!==void 0){let t=i.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new D().fromArray(t)}return i.displacementMap!==void 0&&(this.displacementMap=e[i.displacementMap]||null),i.displacementScale!==void 0&&(this.displacementScale=i.displacementScale),i.displacementBias!==void 0&&(this.displacementBias=i.displacementBias),i.roughnessMap!==void 0&&(this.roughnessMap=e[i.roughnessMap]||null),i.metalnessMap!==void 0&&(this.metalnessMap=e[i.metalnessMap]||null),i.emissiveMap!==void 0&&(this.emissiveMap=e[i.emissiveMap]||null),i.emissiveIntensity!==void 0&&(this.emissiveIntensity=i.emissiveIntensity),i.specularMap!==void 0&&(this.specularMap=e[i.specularMap]||null),i.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[i.specularIntensityMap]||null),i.specularColorMap!==void 0&&(this.specularColorMap=e[i.specularColorMap]||null),i.envMap!==void 0&&(this.envMap=e[i.envMap]||null),i.envMapRotation!==void 0&&this.envMapRotation.fromArray(i.envMapRotation),i.envMapIntensity!==void 0&&(this.envMapIntensity=i.envMapIntensity),i.reflectivity!==void 0&&(this.reflectivity=i.reflectivity),i.refractionRatio!==void 0&&(this.refractionRatio=i.refractionRatio),i.lightMap!==void 0&&(this.lightMap=e[i.lightMap]||null),i.lightMapIntensity!==void 0&&(this.lightMapIntensity=i.lightMapIntensity),i.aoMap!==void 0&&(this.aoMap=e[i.aoMap]||null),i.aoMapIntensity!==void 0&&(this.aoMapIntensity=i.aoMapIntensity),i.gradientMap!==void 0&&(this.gradientMap=e[i.gradientMap]||null),i.clearcoatMap!==void 0&&(this.clearcoatMap=e[i.clearcoatMap]||null),i.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[i.clearcoatRoughnessMap]||null),i.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[i.clearcoatNormalMap]||null),i.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new D().fromArray(i.clearcoatNormalScale)),i.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[i.diffuseRoughnessMap]||null),i.iridescenceMap!==void 0&&(this.iridescenceMap=e[i.iridescenceMap]||null),i.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[i.iridescenceThicknessMap]||null),i.transmissionMap!==void 0&&(this.transmissionMap=e[i.transmissionMap]||null),i.thicknessMap!==void 0&&(this.thicknessMap=e[i.thicknessMap]||null),i.anisotropyMap!==void 0&&(this.anisotropyMap=e[i.anisotropyMap]||null),i.sheenColorMap!==void 0&&(this.sheenColorMap=e[i.sheenColorMap]||null),i.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[i.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(i){this.name=i.name,this.blending=i.blending,this.side=i.side,this.vertexColors=i.vertexColors,this.opacity=i.opacity,this.transparent=i.transparent,this.blendSrc=i.blendSrc,this.blendDst=i.blendDst,this.blendEquation=i.blendEquation,this.blendSrcAlpha=i.blendSrcAlpha,this.blendDstAlpha=i.blendDstAlpha,this.blendEquationAlpha=i.blendEquationAlpha,this.blendColor.copy(i.blendColor),this.blendAlpha=i.blendAlpha,this.depthFunc=i.depthFunc,this.depthTest=i.depthTest,this.depthWrite=i.depthWrite,this.stencilWriteMask=i.stencilWriteMask,this.stencilFunc=i.stencilFunc,this.stencilRef=i.stencilRef,this.stencilFuncMask=i.stencilFuncMask,this.stencilFail=i.stencilFail,this.stencilZFail=i.stencilZFail,this.stencilZPass=i.stencilZPass,this.stencilWrite=i.stencilWrite;let e=i.clippingPlanes,t=null;if(e!==null){let r=e.length;t=new Array(r);for(let a=0;a!==r;++a)t[a]=e[a].clone()}return this.clippingPlanes=t,this.clipIntersection=i.clipIntersection,this.clipShadows=i.clipShadows,this.shadowSide=i.shadowSide,this.colorWrite=i.colorWrite,this.precision=i.precision,this.polygonOffset=i.polygonOffset,this.polygonOffsetFactor=i.polygonOffsetFactor,this.polygonOffsetUnits=i.polygonOffsetUnits,this.dithering=i.dithering,this.alphaTest=i.alphaTest,this.alphaHash=i.alphaHash,this.alphaToCoverage=i.alphaToCoverage,this.premultipliedAlpha=i.premultipliedAlpha,this.forceSinglePass=i.forceSinglePass,this.allowOverride=i.allowOverride,this.visible=i.visible,this.toneMapped=i.toneMapped,this.userData=JSON.parse(JSON.stringify(i.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(i){i===!0&&this.version++}};var u0=new b,c0=new b,d0=new b,p0=new D,f0=new D,m0=new ie,g0=new b,v0=new b,_0=new b,x0=new D,y0=new D,M0=new D;var b0=new b,S0=new b;var Vt=new b,Gn=new b,ua=new b,ca=new b,Oa=class{constructor(i=new b,e=new b(0,0,-1)){this.origin=i,this.direction=e}set(i,e){return this.origin.copy(i),this.direction.copy(e),this}copy(i){return this.origin.copy(i.origin),this.direction.copy(i.direction),this}at(i,e){return e.copy(this.origin).addScaledVector(this.direction,i)}lookAt(i){return this.direction.copy(i).sub(this.origin).normalize(),this}recast(i){return this.origin.copy(this.at(i,Vt)),this}closestPointToPoint(i,e){e.subVectors(i,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(i){return Math.sqrt(this.distanceSqToPoint(i))}distanceSqToPoint(i){let e=Vt.subVectors(i,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(i):(Vt.copy(this.origin).addScaledVector(this.direction,e),Vt.distanceToSquared(i))}distanceSqToSegment(i,e,t,r){Gn.copy(i).add(e).multiplyScalar(.5),ua.copy(e).sub(i).normalize(),ca.copy(this.origin).sub(Gn);let a=i.distanceTo(e)*.5,n=-this.direction.dot(ua),s=ca.dot(this.direction),o=-ca.dot(ua),l=ca.lengthSq(),h=Math.abs(1-n*n),u,c,d,p;if(h>0)if(u=n*o-s,c=n*s-o,p=a*h,u>=0)if(c>=-p)if(c<=p){let m=1/h;u*=m,c*=m,d=u*(u+n*c+2*s)+c*(n*u+c+2*o)+l}else c=a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;else c=-a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;else c<=-p?(u=Math.max(0,-(-n*a+s)),c=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l):c<=p?(u=0,c=Math.min(Math.max(-a,-o),a),d=c*(c+2*o)+l):(u=Math.max(0,-(n*a+s)),c=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l);else c=n>0?-a:a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;return t&&t.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Gn).addScaledVector(ua,c),d}intersectSphere(i,e){if(i.radius<0)return null;Vt.subVectors(i.center,this.origin);let t=Vt.dot(this.direction),r=Vt.dot(Vt)-t*t,a=i.radius*i.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=t-n,o=t+n;return o<0?null:s<0?this.at(o,e):this.at(s,e)}intersectsSphere(i){return i.radius<0?!1:this.distanceSqToPoint(i.center)<=i.radius*i.radius}distanceToPlane(i){let e=i.normal.dot(this.direction);if(e===0)return i.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(i.normal)+i.constant)/e;return t>=0?t:null}intersectPlane(i,e){let t=this.distanceToPlane(i);return t===null?null:this.at(t,e)}intersectsPlane(i){let e=i.distanceToPoint(this.origin);return e===0||i.normal.dot(this.direction)*e<0}intersectBox(i,e){let t,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,c=this.origin;return l>=0?(t=(i.min.x-c.x)*l,r=(i.max.x-c.x)*l):(t=(i.max.x-c.x)*l,r=(i.min.x-c.x)*l),h>=0?(a=(i.min.y-c.y)*h,n=(i.max.y-c.y)*h):(a=(i.max.y-c.y)*h,n=(i.min.y-c.y)*h),t>n||a>r||((a>t||isNaN(t))&&(t=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(i.min.z-c.z)*u,o=(i.max.z-c.z)*u):(s=(i.max.z-c.z)*u,o=(i.min.z-c.z)*u),t>o||s>r)||((s>t||t!==t)&&(t=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(t>=0?t:r,e)}intersectsBox(i){return this.intersectBox(i,Vt)!==null}intersectTriangle(i,e,t,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,u=i.x-n.x,c=i.y-n.y,d=i.z-n.z,p=e.x-n.x,m=e.y-n.y,v=e.z-n.z,x=t.x-n.x,f=t.y-n.y,g=t.z-n.z,_=Math.abs(o),y=Math.abs(l),S=Math.abs(h),w,k,A,E,R,L,P,j,F,z,Z,fe;if(_>=y&&_>=S?(A=o,L=u,F=p,fe=x,o>=0?(w=l,k=h,E=c,R=d,P=m,j=v,z=f,Z=g):(w=h,k=l,E=d,R=c,P=v,j=m,z=g,Z=f)):y>=S?(A=l,L=c,F=m,fe=f,l>=0?(w=h,k=o,E=d,R=u,P=v,j=p,z=g,Z=x):(w=o,k=h,E=u,R=d,P=p,j=v,z=x,Z=g)):(A=h,L=d,F=v,fe=g,h>=0?(w=o,k=l,E=u,R=c,P=p,j=m,z=x,Z=f):(w=l,k=o,E=c,R=u,P=m,j=p,z=f,Z=x)),A===0)return null;let ue=w/A,ce=k/A,$=1/A,oe=E-ue*L,_e=R-ce*L,qe=P-ue*F,re=j-ce*F,Pt=z-ue*fe,Yr=Z-ce*fe,$t=Pt*re-Yr*qe,Ve=oe*Yr-_e*Pt,wt=qe*_e-re*oe;if(r){if($t<0||Ve<0||wt<0)return null}else if(($t<0||Ve<0||wt<0)&&($t>0||Ve>0||wt>0))return null;let hr=$t+Ve+wt;if(hr===0)return null;let Qe=$*($t*L+Ve*F+wt*fe);return(hr>0?Qe<0:Qe>0)?null:this.at(Qe/hr,a)}applyMatrix4(i){return this.origin.applyMatrix4(i),this.direction.transformDirection(i),this}equals(i){return i.origin.equals(this.origin)&&i.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends pl{constructor(i){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(i)}copy(i){return super.copy(i),this.color.copy(i.color),this.map=i.map,this.lightMap=i.lightMap,this.lightMapIntensity=i.lightMapIntensity,this.aoMap=i.aoMap,this.aoMapIntensity=i.aoMapIntensity,this.specularMap=i.specularMap,this.alphaMap=i.alphaMap,this.envMap=i.envMap,this.envMapRotation.copy(i.envMapRotation),this.combine=i.combine,this.reflectivity=i.reflectivity,this.refractionRatio=i.refractionRatio,this.wireframe=i.wireframe,this.wireframeLinewidth=i.wireframeLinewidth,this.wireframeLinecap=i.wireframeLinecap,this.wireframeLinejoin=i.wireframeLinejoin,this.fog=i.fog,this}},To=new ie,vi=new Oa,da=new qt,Ao=new b,pa=new b,fa=new b,ma=new b,jn=new b,ga=new b,Ro=new b,va=new b,pe=class extends Ze{constructor(i=new Ae,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=i,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(i,e){return super.copy(i,e),i.morphTargetInfluences!==void 0?this.morphTargetInfluences=i.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,i.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},i.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(i.material)?i.material.slice():i.material,this.geometry=i.geometry,this}updateMorphTargets(){let i=this.geometry.morphAttributes,e=Object.keys(i);if(e.length>0){let t=i[e[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=t.length;r<a;r++){let n=t[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(i,e){let t=this.geometry,r=t.attributes.position,a=t.morphAttributes.position,n=t.morphTargetsRelative;e.fromBufferAttribute(r,i);let s=this.morphTargetInfluences;if(a&&s){ga.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],u=a[o];h!==0&&(jn.fromBufferAttribute(u,i),n?ga.addScaledVector(jn,h):ga.addScaledVector(jn.sub(e),h))}e.add(ga)}return e}intersectsFrustum(i){return i.intersectsObject(this)}raycast(i,e){let t=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),da.copy(t.boundingSphere),da.applyMatrix4(a),vi.copy(i.ray).recast(i.near),!(da.containsPoint(vi.origin)===!1&&(vi.intersectSphere(da,Ao)===null||vi.origin.distanceToSquared(Ao)>(i.far-i.near)**2))&&(To.copy(a).invert(),vi.copy(i.ray).applyMatrix4(To),!(t.boundingBox!==null&&vi.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(i,e,vi)))}_computeIntersections(i,e,t){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,c=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,m=c.length;p<m;p++){let v=c[p],x=n[v.materialIndex],f=Math.max(v.start,d.start),g=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let _=f,y=g;_<y;_+=3){let S=s.getX(_),w=s.getX(_+1),k=s.getX(_+2);r=_a(this,x,i,t,l,h,u,S,w,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(s.count,d.start+d.count);for(let v=p,x=m;v<x;v+=3){let f=s.getX(v),g=s.getX(v+1),_=s.getX(v+2);r=_a(this,n,i,t,l,h,u,f,g,_),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,m=c.length;p<m;p++){let v=c[p],x=n[v.materialIndex],f=Math.max(v.start,d.start),g=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let _=f,y=g;_<y;_+=3){let S=_,w=_+1,k=_+2;r=_a(this,x,i,t,l,h,u,S,w,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,x=m;v<x;v+=3){let f=v,g=v+1,_=v+2;r=_a(this,n,i,t,l,h,u,f,g,_),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function Yu(i,e,t,r,a,n,s,o){let l;if(e.side===hu?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,e.side===Xo,o),l===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(va);return h<t.near||h>t.far?null:{distance:h,point:va.clone(),object:i}}function _a(i,e,t,r,a,n,s,o,l,h){i.getVertexPosition(o,pa),i.getVertexPosition(l,fa),i.getVertexPosition(h,ma);let u=Yu(i,e,t,r,pa,fa,ma,Ro);if(u){let c=new b;qi.getBarycoord(Ro,pa,fa,ma,c),a&&(u.uv=qi.getInterpolatedAttribute(a,o,l,h,c,new D)),n&&(u.uv1=qi.getInterpolatedAttribute(n,o,l,h,c,new D)),s&&(u.normal=qi.getInterpolatedAttribute(s,o,l,h,c,new b),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new b,materialIndex:0};qi.getNormal(pa,fa,ma,d.normal),u.face=d,u.barycoord=c}return u}var w0=new oi,E0=new oi,T0=new oi,A0=new oi,R0=new ie,k0=new b,C0=new qt,L0=new ie,I0=new Oa;var hi=class extends xt{constructor(i=null,e=1,t=1,r,a,n,s,o,l=lt,h=lt,u,c){super(null,n,s,o,l,h,r,a,u,c),this.isDataTexture=!0,this.image={data:i,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},P0=new ie,D0=new ie;var Tr=class extends Mi{constructor(i,e,t,r=1){super(i,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(i){return super.copy(i),this.meshPerAttribute=i.meshPerAttribute,this}toJSON(){let i=super.toJSON();return i.meshPerAttribute=this.meshPerAttribute,i.isInstancedBufferAttribute=!0,i}},Vi=new ie,ko=new ie,xa=[],Co=new Xt,Zu=new ie,xr=new pe,yr=new qt,za=class extends pe{constructor(i,e,t){super(i,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<t;r++)this.setMatrixAt(r,Zu)}computeBoundingBox(){let i=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),i.boundingBox===null&&i.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Vi),Co.copy(i.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Co)}computeBoundingSphere(){let i=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),i.boundingSphere===null&&i.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Vi),yr.copy(i.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(yr)}copy(i,e){return super.copy(i,e),this.instanceMatrix.copy(i.instanceMatrix),this.morphTexture=i.morphTexture!==null?i.morphTexture.clone():null,this.instanceColor=i.instanceColor!==null?i.instanceColor.clone():null,this.count=i.count,this.boundingBox=i.boundingBox!==null?i.boundingBox.clone():null,this.boundingSphere=i.boundingSphere!==null?i.boundingSphere.clone():null,this}getColorAt(i,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,i*3)}getMatrixAt(i,e){return e.fromArray(this.instanceMatrix.array,i*16)}getMorphAt(i,e){let t=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=t.length+1,n=i*a+1;for(let s=0;s<t.length;s++)t[s]=r[n+s]}raycast(i,e){let t=this.matrixWorld,r=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(t),i.ray.intersectsSphere(yr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Vi),ko.multiplyMatrices(t,Vi),xr.matrixWorld=ko,xr.raycast(i,xa);for(let n=0,s=xa.length;n<s;n++){let o=xa[n];o.instanceId=a,o.object=this,e.push(o)}xa.length=0}}setColorAt(i,e){return this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,i*3),this}setMatrixAt(i,e){return e.toArray(this.instanceMatrix.array,i*16),this}setMorphAt(i,e){let t=e.morphTargetInfluences,r=t.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,Ua,Da));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<t.length;l++)n+=t[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*i;return a[o]=s,a.set(t,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_i=new qt,Ju=new D(.5,.5),ya=new b,es=class{constructor(i=new xi,e=new xi,t=new xi,r=new xi,a=new xi,n=new xi){this.planes=[i,e,t,r,a,n]}set(i,e,t,r,a,n){let s=this.planes;return s[0].copy(i),s[1].copy(e),s[2].copy(t),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(i){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(i.planes[t]);return this}setFromProjectionMatrix(i,e=si,t=!1){let r=this.planes,a=i.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],u=a[5],c=a[6],d=a[7],p=a[8],m=a[9],v=a[10],x=a[11],f=a[12],g=a[13],_=a[14],y=a[15];if(r[0].setComponents(l-n,d-h,x-p,y-f).normalize(),r[1].setComponents(l+n,d+h,x+p,y+f).normalize(),r[2].setComponents(l+s,d+u,x+m,y+g).normalize(),r[3].setComponents(l-s,d-u,x-m,y-g).normalize(),t)r[4].setComponents(o,c,v,_).normalize(),r[5].setComponents(l-o,d-c,x-v,y-_).normalize();else if(r[4].setComponents(l-o,d-c,x-v,y-_).normalize(),e===si)r[5].setComponents(l+o,d+c,x+v,y+_).normalize();else if(e===$n)r[5].setComponents(o,c,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(i){if(i.boundingSphere!==void 0)i.boundingSphere===null&&i.computeBoundingSphere(),_i.copy(i.boundingSphere).applyMatrix4(i.matrixWorld);else{let e=i.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(i.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(i){_i.center.set(0,0,0);let e=Ju.distanceTo(i.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(i.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(i){let e=this.planes,t=i.center,r=-i.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<r)return!1;return!0}intersectsBox(i){let e=this.planes;for(let t=0;t<6;t++){let r=e[t];if(ya.x=r.normal.x>0?i.max.x:i.min.x,ya.y=r.normal.y>0?i.max.y:i.min.y,ya.z=r.normal.z>0?i.max.z:i.min.z,r.distanceToPoint(ya)<0)return!1}return!0}containsPoint(i){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(i)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lo=new ie,Ku=class fl{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,r=this._frustums;for(let a=0;a<t.length;a++){let n=t[a];Lo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new es),r[a].setFromProjectionMatrix(Lo,n.coordinateSystem,n.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,r=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new es),t[a].copy(r[a]);return this._count=e._count,this}clone(){return new fl().copy(this)}};var $u=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(i,e,t,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=i,s.count=e,s.z=t,s.index=r}reset(){this.list.length=0,this.index=0}},N0=new ie,U0=new me(1,1,1),O0=new es,z0=new Ku,F0=new Xt,B0=new qt,H0=new b,G0=new b,j0=new b,V0=new b,W0=new $u,X0=new pe;var q0=new b,Y0=new b,Z0=new ie,J0=new Oa,K0=new qt,$0=new b,Q0=new b;var eg=new b,tg=new b;var ig=new ie,rg=new Oa,ag=new qt,ng=new b;var Qu=class extends xt{constructor(i=[],e=rl,t,r,a,n,s,o,l,h){super(i,e,t,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(i){this.image=i}},Lr=class extends xt{constructor(i,e,t,r,a,n,s,o,l){super(i,e,t,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ml=class extends xt{constructor(i,e,t=al,r,a,n,s=lt,o=lt,l,h=Jn,u=1){if(h!==Jn&&h!==vu)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:i,height:e,depth:u};super(c,r,a,n,s,o,h,t,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(i){return super.copy(i),this.source=new ll(Object.assign({},i.image)),this.compareFunction=i.compareFunction,this}toJSON(i){let e=super.toJSON(i);return e.compareFunction=this.compareFunction,e}},ec=class extends ml{constructor(i,e=al,t=rl,r,a,n=lt,s=lt,o,l=Jn){let h={width:i,height:i,depth:1},u=[h,h,h,h,h,h];super(i,i,e,t,r,a,n,s,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(i){this.image=i}};var tc=class gl extends Ae{constructor(e=1,t=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],c=[],d=0,p=0;m("z","y","x",-1,-1,r,t,e,s,n,0),m("z","y","x",1,-1,r,t,-e,s,n,1),m("x","z","y",1,1,e,r,t,a,s,2),m("x","z","y",1,-1,e,r,-t,a,s,3),m("x","y","z",1,-1,e,t,r,a,n,4),m("x","y","z",-1,-1,e,t,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new q(h,3)),this.setAttribute("normal",new q(u,3)),this.setAttribute("uv",new q(c,2));function m(v,x,f,g,_,y,S,w,k,A,E){let R=y/k,L=S/A,P=y/2,j=S/2,F=w/2,z=k+1,Z=A+1,fe=0,ue=0,ce=new b;for(let $=0;$<Z;$++){let oe=$*L-j;for(let _e=0;_e<z;_e++){let qe=_e*R-P;ce[v]=qe*g,ce[x]=oe*_,ce[f]=F,h.push(ce.x,ce.y,ce.z),ce[v]=0,ce[x]=0,ce[f]=w>0?1:-1,u.push(ce.x,ce.y,ce.z),c.push(_e/k),c.push(1-$/A),fe+=1}}for(let $=0;$<A;$++)for(let oe=0;oe<k;oe++){let _e=d+oe+z*$,qe=d+oe+z*($+1),re=d+(oe+1)+z*($+1),Pt=d+(oe+1)+z*$;l.push(_e,qe,Pt),l.push(qe,re,Pt),ue+=6}o.addGroup(p,ue,E),p+=ue,d+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ic=class vl extends Ae{constructor(e=1,t=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:r,radialSegments:a,heightSegments:n},t=Math.max(0,t),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],u=t/2,c=Math.PI/2*e,d=t,p=2*c+d,m=r*2+n,v=a+1,x=new b,f=new b;for(let g=0;g<=m;g++){let _=0,y=0,S=0,w=0;if(g<=r){let E=g/r,R=E*Math.PI/2;y=-u-e*Math.cos(R),S=e*Math.sin(R),w=-e*Math.cos(R),_=E*c}else if(g<=r+n){let E=(g-r)/n;y=-u+E*t,S=e,w=0,_=c+E*d}else{let E=(g-r-n)/r,R=E*Math.PI/2;y=u+e*Math.sin(R),S=e*Math.cos(R),w=e*Math.sin(R),_=c+d+E*c}let k=Math.max(0,Math.min(1,_/p)),A=0;g===0?A=.5/a:g===m&&(A=-.5/a);for(let E=0;E<=a;E++){let R=E/a,L=R*Math.PI*2,P=Math.sin(L),j=Math.cos(L);f.x=-S*j,f.y=y,f.z=S*P,o.push(f.x,f.y,f.z),x.set(-S*j,w,S*P),x.normalize(),l.push(x.x,x.y,x.z),h.push(R+A,k)}if(g>0){let E=(g-1)*v;for(let R=0;R<a;R++){let L=E+R,P=E+R+1,j=g*v+R,F=g*v+R+1;s.push(L,P,j),s.push(P,F,j)}}}this.setIndex(s),this.setAttribute("position",new q(o,3)),this.setAttribute("normal",new q(l,3)),this.setAttribute("uv",new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},nr=class _l extends Ae{constructor(e=1,t=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:a},t=Math.max(3,t);let n=[],s=[],o=[],l=[],h=new b,u=new D;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){let p=r+c/t*a;h.x=e*Math.cos(p),h.y=e*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(s[d]/e+1)/2,u.y=(s[d+1]/e+1)/2,l.push(u.x,u.y)}for(let c=1;c<=t;c++)n.push(c,c+1,0);this.setIndex(n),this.setAttribute("position",new q(s,3)),this.setAttribute("normal",new q(o,3)),this.setAttribute("uv",new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _l(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xl=class yl extends Ae{constructor(e=1,t=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],c=[],d=[],p=[],m=0,v=[],x=r/2,f=0;g(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new q(c,3)),this.setAttribute("normal",new q(d,3)),this.setAttribute("uv",new q(p,2));function g(){let y=new b,S=new b,w=0,k=(t-e)/r;for(let A=0;A<=n;A++){let E=[],R=A/n,L=R*(t-e)+e;for(let P=0;P<=a;P++){let j=P/a,F=j*l+o,z=Math.sin(F),Z=Math.cos(F);S.x=L*z,S.y=-R*r+x,S.z=L*Z,c.push(S.x,S.y,S.z),y.set(z,k,Z).normalize(),d.push(y.x,y.y,y.z),p.push(j,1-R),E.push(m++)}v.push(E)}for(let A=0;A<a;A++)for(let E=0;E<n;E++){let R=v[E][A],L=v[E+1][A],P=v[E+1][A+1],j=v[E][A+1];(e>0||E!==0)&&(u.push(R,L,j),w+=3),(t>0||E!==n-1)&&(u.push(L,P,j),w+=3)}h.addGroup(f,w,0),f+=w}function _(y){let S=m,w=new D,k=new b,A=0,E=y===!0?e:t,R=y===!0?1:-1;for(let P=1;P<=a;P++)c.push(0,x*R,0),d.push(0,R,0),p.push(.5,.5),m++;let L=m;for(let P=0;P<=a;P++){let j=P/a*l+o,F=Math.cos(j),z=Math.sin(j);k.x=E*z,k.y=x*R,k.z=E*F,c.push(k.x,k.y,k.z),d.push(0,R,0),w.x=F*.5+.5,w.y=z*.5*R+.5,p.push(w.x,w.y),m++}for(let P=0;P<a;P++){let j=S+P,F=L+P;y===!0?u.push(F,F+1,j):u.push(F+1,F,j),A+=3}h.addGroup(f,A,y===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rc=class Ml extends xl{constructor(e=1,t=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,e,t,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(e){return new Ml(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ir=class bl extends Ae{constructor(e=[],t=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:a};let n=[],s=[];o(a),h(r),u(),this.setAttribute("position",new q(n,3)),this.setAttribute("normal",new q(n.slice(),3)),this.setAttribute("uv",new q(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let _=new b,y=new b,S=new b;for(let w=0;w<t.length;w+=3)p(t[w+0],_),p(t[w+1],y),p(t[w+2],S),l(_,y,S,g)}function l(g,_,y,S){let w=S+1,k=[];for(let A=0;A<=w;A++){k[A]=[];let E=g.clone().lerp(y,A/w),R=_.clone().lerp(y,A/w),L=w-A;for(let P=0;P<=L;P++)P===0&&A===w?k[A][P]=E:k[A][P]=E.clone().lerp(R,P/L)}for(let A=0;A<w;A++)for(let E=0;E<2*(w-A)-1;E++){let R=Math.floor(E/2);E%2===0?(d(k[A][R+1]),d(k[A+1][R]),d(k[A][R])):(d(k[A][R+1]),d(k[A+1][R+1]),d(k[A+1][R]))}}function h(g){let _=new b;for(let y=0;y<n.length;y+=3)_.x=n[y+0],_.y=n[y+1],_.z=n[y+2],_.normalize().multiplyScalar(g),n[y+0]=_.x,n[y+1]=_.y,n[y+2]=_.z}function u(){let g=new b;for(let _=0;_<n.length;_+=3){g.x=n[_+0],g.y=n[_+1],g.z=n[_+2];let y=x(g)/2/Math.PI+.5,S=f(g)/Math.PI+.5;s.push(y,1-S)}m(),c()}function c(){for(let g=0;g<s.length;g+=6){let _=s[g+0],y=s[g+2],S=s[g+4],w=Math.max(_,y,S),k=Math.min(_,y,S);w>.9&&k<.1&&(_<.2&&(s[g+0]+=1),y<.2&&(s[g+2]+=1),S<.2&&(s[g+4]+=1))}}function d(g){n.push(g.x,g.y,g.z)}function p(g,_){let y=g*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let g=new b,_=new b,y=new b,S=new b,w=new D,k=new D,A=new D;for(let E=0,R=0;E<n.length;E+=9,R+=6){g.set(n[E+0],n[E+1],n[E+2]),_.set(n[E+3],n[E+4],n[E+5]),y.set(n[E+6],n[E+7],n[E+8]),w.set(s[R+0],s[R+1]),k.set(s[R+2],s[R+3]),A.set(s[R+4],s[R+5]),S.copy(g).add(_).add(y).divideScalar(3);let L=x(S);v(w,R+0,g,L),v(k,R+2,_,L),v(A,R+4,y,L)}}function v(g,_,y,S){S<0&&g.x===1&&(s[_]=g.x-1),y.x===0&&y.z===0&&(s[_]=S/2/Math.PI+.5)}function x(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.vertices,e.indices,e.radius,e.detail)}},ac=class Sl extends Ir{constructor(e=1,t=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sl(e.radius,e.detail)}},Ma=new b,ba=new b,Vn=new b,Sa=new qi,nc=class extends Ae{constructor(i=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:i,thresholdAngle:e},i!==null){let t=Math.pow(10,4),r=Math.cos(bu*e),a=i.getIndex(),n=i.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),u=new Map,c=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:m,c:v}=Sa;if(p.fromBufferAttribute(n,o[0]),m.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),Sa.getNormal(Vn),h[0]=`${Math.round(p.x*t)},${Math.round(p.y*t)},${Math.round(p.z*t)}`,h[1]=`${Math.round(m.x*t)},${Math.round(m.y*t)},${Math.round(m.z*t)}`,h[2]=`${Math.round(v.x*t)},${Math.round(v.y*t)},${Math.round(v.z*t)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let f=(x+1)%3,g=h[x],_=h[f],y=Sa[l[x]],S=Sa[l[f]],w=`${g}_${_}`,k=`${_}_${g}`,A=u.get(k);A?(Vn.dot(A.normal)<=r&&(c.push(y.x,y.y,y.z),c.push(S.x,S.y,S.z)),u.set(k,null)):u.has(w)||u.set(w,{index0:o[x],index1:o[f],normal:Vn.clone()})}}for(let d of u.values())if(d){let{index0:p,index1:m}=d;Ma.fromBufferAttribute(n,p),ba.fromBufferAttribute(n,m),c.push(Ma.x,Ma.y,Ma.z),c.push(ba.x,ba.y,ba.z)}this.setAttribute("position",new q(c,3))}}copy(i){return super.copy(i),this.parameters=Object.assign({},i.parameters),this}},At=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(i,e){let t=this.getUtoTmapping(i);return this.getPoint(t,e)}getPoints(i=5){let e=[];for(let t=0;t<=i;t++)e.push(this.getPoint(t/i));return e}getSpacedPoints(i=5){let e=[];for(let t=0;t<=i;t++)e.push(this.getPointAt(t/i));return e}getLength(){let i=this.getLengths();return i[i.length-1]}getLengths(i=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===i+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,r=this.getPoint(0),a=0;e.push(0);for(let n=1;n<=i;n++)t=this.getPoint(n/i),a+=t.distanceTo(r),e.push(a),r=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(i,e=null){let t=this.getLengths(),r=0,a=t.length,n;e?n=e:n=i*t[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=t[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,t[r]===n)return r/(a-1);let h=t[r],u=t[r+1]-h,c=(n-h)/u;return(r+c)/(a-1)}getTangent(i,e){let t=i-1e-4,r=i+1e-4;t<0&&(t=0),r>1&&(r=1);let a=this.getPoint(t),n=this.getPoint(r),s=e||(a.isVector2?new D:new b);return s.copy(n).sub(a).normalize(),s}getTangentAt(i,e){let t=this.getUtoTmapping(i);return this.getTangent(t,e)}computeFrenetFrames(i,e=!1){let t=new b,r=[],a=[],n=[],s=new b,o=new ie;for(let d=0;d<=i;d++){let p=d/i;r[d]=this.getTangentAt(p,new b)}a[0]=new b,n[0]=new b;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),c=Math.abs(r[0].z);h<=l&&(l=h,t.set(1,0,0)),u<=l&&(l=u,t.set(0,1,0)),c<=l&&t.set(0,0,1),s.crossVectors(r[0],t).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=i;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(te(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(e===!0){let d=Math.acos(te(a[0].dot(a[i]),-1,1));d/=i,r[0].dot(s.crossVectors(a[0],a[i]))>0&&(d=-d);for(let p=1;p<=i;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(i){return this.arcLengthDivisions=i.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let i={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return i.arcLengthDivisions=this.arcLengthDivisions,i.type=this.type,i}fromJSON(i){return this.arcLengthDivisions=i.arcLengthDivisions,this.cacheArcLengths=null,this}},ns=class extends At{constructor(i=0,e=0,t=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=i,this.aY=e,this.xRadius=t,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(i,e=new D){let t=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+i*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=o-this.aX,d=l-this.aY;o=c*h-d*u+this.aX,l=c*u+d*h+this.aY}return t.set(o,l)}copy(i){return super.copy(i),this.aX=i.aX,this.aY=i.aY,this.xRadius=i.xRadius,this.yRadius=i.yRadius,this.aStartAngle=i.aStartAngle,this.aEndAngle=i.aEndAngle,this.aClockwise=i.aClockwise,this.aRotation=i.aRotation,this}toJSON(){let i=super.toJSON();return i.aX=this.aX,i.aY=this.aY,i.xRadius=this.xRadius,i.yRadius=this.yRadius,i.aStartAngle=this.aStartAngle,i.aEndAngle=this.aEndAngle,i.aClockwise=this.aClockwise,i.aRotation=this.aRotation,i}fromJSON(i){return super.fromJSON(i),this.aX=i.aX,this.aY=i.aY,this.xRadius=i.xRadius,this.yRadius=i.yRadius,this.aStartAngle=i.aStartAngle,this.aEndAngle=i.aEndAngle,this.aClockwise=i.aClockwise,this.aRotation=i.aRotation,this}},sc=class extends ns{constructor(i,e,t,r,a,n){super(i,e,t,t,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function ss(){let i=0,e=0,t=0,r=0;function a(n,s,o,l){i=n,e=o,t=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,u,c){let d=(s-n)/h-(o-n)/(h+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+c)+(l-o)/c;d*=u,p*=u,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return i+e*n+t*s+r*o}}}var Io=new b,Po=new b,Wn=new ss,Xn=new ss,qn=new ss,oc=class extends At{constructor(i=[],e=!1,t="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=i,this.closed=e,this.curveType=t,this.tension=r}getPoint(i,e=new b){let t=e,r=this.points,a=r.length,n=(a-(this.closed?0:1))*i,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Po.subVectors(r[0],r[1]).add(r[0]),l=Po);let u=r[s%a],c=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Io.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Io),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),v<1e-4&&(v=m),Wn.initNonuniformCatmullRom(l.x,u.x,c.x,h.x,p,m,v),Xn.initNonuniformCatmullRom(l.y,u.y,c.y,h.y,p,m,v),qn.initNonuniformCatmullRom(l.z,u.z,c.z,h.z,p,m,v)}else this.curveType==="catmullrom"&&(Wn.initCatmullRom(l.x,u.x,c.x,h.x,this.tension),Xn.initCatmullRom(l.y,u.y,c.y,h.y,this.tension),qn.initCatmullRom(l.z,u.z,c.z,h.z,this.tension));return t.set(Wn.calc(o),Xn.calc(o),qn.calc(o)),t}copy(i){super.copy(i),this.points=[];for(let e=0,t=i.points.length;e<t;e++){let r=i.points[e];this.points.push(r.clone())}return this.closed=i.closed,this.curveType=i.curveType,this.tension=i.tension,this}toJSON(){let i=super.toJSON();i.points=[];for(let e=0,t=this.points.length;e<t;e++){let r=this.points[e];i.points.push(r.toArray())}return i.closed=this.closed,i.curveType=this.curveType,i.tension=this.tension,i}fromJSON(i){super.fromJSON(i),this.points=[];for(let e=0,t=i.points.length;e<t;e++){let r=i.points[e];this.points.push(new b().fromArray(r))}return this.closed=i.closed,this.curveType=i.curveType,this.tension=i.tension,this}};function Do(i,e,t,r,a){let n=(r-e)*.5,s=(a-t)*.5,o=i*i,l=i*o;return(2*t-2*r+n+s)*l+(-3*t+3*r-2*n-s)*o+n*i+t}function lc(i,e){let t=1-i;return t*t*e}function hc(i,e){return 2*(1-i)*i*e}function uc(i,e){return i*i*e}function br(i,e,t,r){return lc(i,e)+hc(i,t)+uc(i,r)}function cc(i,e){let t=1-i;return t*t*t*e}function dc(i,e){let t=1-i;return 3*t*t*i*e}function pc(i,e){return 3*(1-i)*i*i*e}function fc(i,e){return i*i*i*e}function Sr(i,e,t,r,a){return cc(i,e)+dc(i,t)+pc(i,r)+fc(i,a)}var wl=class extends At{constructor(i=new D,e=new D,t=new D,r=new D){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=i,this.v1=e,this.v2=t,this.v3=r}getPoint(i,e=new D){let t=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return t.set(Sr(i,r.x,a.x,n.x,s.x),Sr(i,r.y,a.y,n.y,s.y)),t}copy(i){return super.copy(i),this.v0.copy(i.v0),this.v1.copy(i.v1),this.v2.copy(i.v2),this.v3.copy(i.v3),this}toJSON(){let i=super.toJSON();return i.v0=this.v0.toArray(),i.v1=this.v1.toArray(),i.v2=this.v2.toArray(),i.v3=this.v3.toArray(),i}fromJSON(i){return super.fromJSON(i),this.v0.fromArray(i.v0),this.v1.fromArray(i.v1),this.v2.fromArray(i.v2),this.v3.fromArray(i.v3),this}},mc=class extends At{constructor(i=new b,e=new b,t=new b,r=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=i,this.v1=e,this.v2=t,this.v3=r}getPoint(i,e=new b){let t=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return t.set(Sr(i,r.x,a.x,n.x,s.x),Sr(i,r.y,a.y,n.y,s.y),Sr(i,r.z,a.z,n.z,s.z)),t}copy(i){return super.copy(i),this.v0.copy(i.v0),this.v1.copy(i.v1),this.v2.copy(i.v2),this.v3.copy(i.v3),this}toJSON(){let i=super.toJSON();return i.v0=this.v0.toArray(),i.v1=this.v1.toArray(),i.v2=this.v2.toArray(),i.v3=this.v3.toArray(),i}fromJSON(i){return super.fromJSON(i),this.v0.fromArray(i.v0),this.v1.fromArray(i.v1),this.v2.fromArray(i.v2),this.v3.fromArray(i.v3),this}},El=class extends At{constructor(i=new D,e=new D){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=i,this.v2=e}getPoint(i,e=new D){let t=e;return i===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(i).add(this.v1)),t}getPointAt(i,e){return this.getPoint(i,e)}getTangent(i,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(i,e){return this.getTangent(i,e)}copy(i){return super.copy(i),this.v1.copy(i.v1),this.v2.copy(i.v2),this}toJSON(){let i=super.toJSON();return i.v1=this.v1.toArray(),i.v2=this.v2.toArray(),i}fromJSON(i){return super.fromJSON(i),this.v1.fromArray(i.v1),this.v2.fromArray(i.v2),this}},gc=class extends At{constructor(i=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=i,this.v2=e}getPoint(i,e=new b){let t=e;return i===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(i).add(this.v1)),t}getPointAt(i,e){return this.getPoint(i,e)}getTangent(i,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(i,e){return this.getTangent(i,e)}copy(i){return super.copy(i),this.v1.copy(i.v1),this.v2.copy(i.v2),this}toJSON(){let i=super.toJSON();return i.v1=this.v1.toArray(),i.v2=this.v2.toArray(),i}fromJSON(i){return super.fromJSON(i),this.v1.fromArray(i.v1),this.v2.fromArray(i.v2),this}},Tl=class extends At{constructor(i=new D,e=new D,t=new D){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=i,this.v1=e,this.v2=t}getPoint(i,e=new D){let t=e,r=this.v0,a=this.v1,n=this.v2;return t.set(br(i,r.x,a.x,n.x),br(i,r.y,a.y,n.y)),t}copy(i){return super.copy(i),this.v0.copy(i.v0),this.v1.copy(i.v1),this.v2.copy(i.v2),this}toJSON(){let i=super.toJSON();return i.v0=this.v0.toArray(),i.v1=this.v1.toArray(),i.v2=this.v2.toArray(),i}fromJSON(i){return super.fromJSON(i),this.v0.fromArray(i.v0),this.v1.fromArray(i.v1),this.v2.fromArray(i.v2),this}},Al=class extends At{constructor(i=new b,e=new b,t=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=i,this.v1=e,this.v2=t}getPoint(i,e=new b){let t=e,r=this.v0,a=this.v1,n=this.v2;return t.set(br(i,r.x,a.x,n.x),br(i,r.y,a.y,n.y),br(i,r.z,a.z,n.z)),t}copy(i){return super.copy(i),this.v0.copy(i.v0),this.v1.copy(i.v1),this.v2.copy(i.v2),this}toJSON(){let i=super.toJSON();return i.v0=this.v0.toArray(),i.v1=this.v1.toArray(),i.v2=this.v2.toArray(),i}fromJSON(i){return super.fromJSON(i),this.v0.fromArray(i.v0),this.v1.fromArray(i.v1),this.v2.fromArray(i.v2),this}},Rl=class extends At{constructor(i=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=i}getPoint(i,e=new D){let t=e,r=this.points,a=(r.length-1)*i,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],u=r[n>r.length-3?r.length-1:n+2];return t.set(Do(s,o.x,l.x,h.x,u.x),Do(s,o.y,l.y,h.y,u.y)),t}copy(i){super.copy(i),this.points=[];for(let e=0,t=i.points.length;e<t;e++){let r=i.points[e];this.points.push(r.clone())}return this}toJSON(){let i=super.toJSON();i.points=[];for(let e=0,t=this.points.length;e<t;e++){let r=this.points[e];i.points.push(r.toArray())}return i}fromJSON(i){super.fromJSON(i),this.points=[];for(let e=0,t=i.points.length;e<t;e++){let r=i.points[e];this.points.push(new D().fromArray(r))}return this}},Pa=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:oc,CubicBezierCurve:wl,CubicBezierCurve3:mc,EllipseCurve:ns,LineCurve:El,LineCurve3:gc,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:Al,SplineCurve:Rl}),vc=class extends At{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(i){this.curves.push(i)}closePath(){let i=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!i.equals(e)){let t=i.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[t](e,i))}return this}getPoint(i,e){let t=i*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=t){let n=r[a]-t,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,e)}a++}return null}getLength(){let i=this.getCurveLengths();return i[i.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let i=[],e=0;for(let t=0,r=this.curves.length;t<r;t++)e+=this.curves[t].getLength(),i.push(e);return this.cacheLengths=i,i}getSpacedPoints(i=40){let e=[];for(let t=0;t<=i;t++)e.push(this.getPoint(t/i));return this.autoClose&&e.push(e[0]),e}getPoints(i=12){let e=[],t;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?i*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?i*n.points.length:i,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];t&&t.equals(h)||(e.push(h),t=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(i){super.copy(i),this.curves=[];for(let e=0,t=i.curves.length;e<t;e++){let r=i.curves[e];this.curves.push(r.clone())}return this.autoClose=i.autoClose,this.cacheLengths=null,this}toJSON(){let i=super.toJSON();i.autoClose=this.autoClose,i.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let r=this.curves[e];i.curves.push(r.toJSON())}return i}fromJSON(i){super.fromJSON(i),this.autoClose=i.autoClose,this.curves=[];for(let e=0,t=i.curves.length;e<t;e++){let r=i.curves[e];this.curves.push(new Pa[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},No=class extends vc{constructor(i){super(),this.type="Path",this.currentPoint=new D,i&&this.setFromPoints(i)}setFromPoints(i){this.moveTo(i[0].x,i[0].y);for(let e=1,t=i.length;e<t;e++)this.lineTo(i[e].x,i[e].y);return this}moveTo(i,e){return this.currentPoint.set(i,e),this}lineTo(i,e){let t=new El(this.currentPoint.clone(),new D(i,e));return this.curves.push(t),this.currentPoint.set(i,e),this}quadraticCurveTo(i,e,t,r){let a=new Tl(this.currentPoint.clone(),new D(i,e),new D(t,r));return this.curves.push(a),this.currentPoint.set(t,r),this}bezierCurveTo(i,e,t,r,a,n){let s=new wl(this.currentPoint.clone(),new D(i,e),new D(t,r),new D(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(i){let e=[this.currentPoint.clone()].concat(i),t=new Rl(e);return this.curves.push(t),this.currentPoint.copy(i[i.length-1]),this}arc(i,e,t,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(i+s,e+o,t,r,a,n),this}absarc(i,e,t,r,a,n){return this.absellipse(i,e,t,t,r,a,n),this}ellipse(i,e,t,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(i+l,e+h,t,r,a,n,s,o),this}absellipse(i,e,t,r,a,n,s,o){let l=new ns(i,e,t,r,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(i){return super.copy(i),this.currentPoint.copy(i.currentPoint),this}toJSON(){let i=super.toJSON();return i.currentPoint=this.currentPoint.toArray(),i}fromJSON(i){return super.fromJSON(i),this.currentPoint.fromArray(i.currentPoint),this}},kl=class extends No{constructor(i){super(i),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(i){let e=[];for(let t=0,r=this.holes.length;t<r;t++)e[t]=this.holes[t].getPoints(i);return e}extractPoints(i){return{shape:this.getPoints(i),holes:this.getPointsHoles(i)}}copy(i){super.copy(i),this.holes=[];for(let e=0,t=i.holes.length;e<t;e++){let r=i.holes[e];this.holes.push(r.clone())}return this}toJSON(){let i=super.toJSON();i.uuid=this.uuid,i.holes=[];for(let e=0,t=this.holes.length;e<t;e++){let r=this.holes[e];i.holes.push(r.toJSON())}return i}fromJSON(i){super.fromJSON(i),this.uuid=i.uuid,this.holes=[];for(let e=0,t=i.holes.length;e<t;e++){let r=i.holes[e];this.holes.push(new No().fromJSON(r))}return this}};function _c(i,e,t=2){let r=e&&e.length,a=r?e[0]*t:i.length,n=Cl(i,0,a,t,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=Sc(i,e,n,t)),i.length>80*t){o=i[0],l=i[1];let u=o,c=l;for(let d=t;d<a;d+=t){let p=i[d],m=i[d+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>c&&(c=m)}h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return Ar(n,s,t,o,l,h,0),s}function Cl(i,e,t,r,a){let n;if(a===Dc(i,e,t,r)>0)for(let s=e;s<t;s+=r)n=Uo(s/r|0,i[s],i[s+1],n);else for(let s=t-r;s>=e;s-=r)n=Uo(s/r|0,i[s],i[s+1],n);return n&&rr(n,n.next)&&(kr(n),n=n.next),n}function Si(i,e){if(!i)return i;e||(e=i);let t=i,r;do if(r=!1,!t.steiner&&(rr(t,t.next)||Me(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Ar(i,e,t,r,a,n,s){if(!i)return;!s&&n&&Rc(i,r,a,n);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(n?yc(i,r,a,n):xc(i)){e.push(l.i,i.i,h.i),kr(i),i=h.next,o=h.next;continue}if(i=h,i===o){s?s===1?(i=Mc(Si(i),e),Ar(i,e,t,r,a,n,2)):s===2&&bc(i,e,t,r,a,n):Ar(Si(i),e,t,r,a,n,1);break}}}function xc(i){let e=i.prev,t=i,r=i.next;if(Me(e,t,r)>=0)return!1;let a=e.x,n=t.x,s=r.x,o=e.y,l=t.y,h=r.y,u=Math.min(a,n,s),c=Math.min(o,l,h),d=Math.max(a,n,s),p=Math.max(o,l,h),m=r.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=c&&m.y<=p&&Mr(a,o,n,l,s,h,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yc(i,e,t,r){let a=i.prev,n=i,s=i.next;if(Me(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,u=a.y,c=n.y,d=s.y,p=Math.min(o,l,h),m=Math.min(u,c,d),v=Math.max(o,l,h),x=Math.max(u,c,d),f=ts(p,m,e,t,r),g=ts(v,x,e,t,r),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=f&&y&&y.z<=g;){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=x&&_!==a&&_!==s&&Mr(o,u,l,c,h,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=m&&y.y<=x&&y!==a&&y!==s&&Mr(o,u,l,c,h,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=x&&_!==a&&_!==s&&Mr(o,u,l,c,h,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=x&&y!==a&&y!==s&&Mr(o,u,l,c,h,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mc(i,e){let t=i;do{let r=t.prev,a=t.next.next;!rr(r,a)&&Il(r,t,t.next,a)&&Rr(r,a)&&Rr(a,r)&&(e.push(r.i,t.i,a.i),kr(t),kr(t.next),t=i=a),t=t.next}while(t!==i);return Si(t)}function bc(i,e,t,r,a,n){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Lc(s,o)){let l=Pl(s,o);s=Si(s,s.next),l=Si(l,l.next),Ar(s,e,t,r,a,n,0),Ar(l,e,t,r,a,n,0);return}o=o.next}s=s.next}while(s!==i)}function Sc(i,e,t,r){let a=[];for(let n=0,s=e.length;n<s;n++){let o=e[n]*r,l=n<s-1?e[n+1]*r:i.length,h=Cl(i,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(Cc(h))}a.sort(wc);for(let n=0;n<a.length;n++)t=Ec(a[n],t);return t}function wc(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let r=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=r-a}return t}function Ec(i,e){let t=Tc(i,e);if(!t)return e;let r=Pl(t,i);return Si(r,r.next),Si(t,t.next)}function Tc(i,e){let t=e,r=i.x,a=i.y,n=-1/0,s;if(rr(i,t))return t;do{if(rr(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let c=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=r&&c>n&&(n=c,s=t.x<t.next.x?t:t.next,c===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,h=s.y,u=1/0;t=s;do{if(r>=t.x&&t.x>=l&&r!==t.x&&Ll(a<h?r:n,a,l,h,a<h?n:r,a,t.x,t.y)){let c=Math.abs(a-t.y)/(r-t.x);Rr(t,i)&&(c<u||c===u&&(t.x>s.x||t.x===s.x&&Ac(s,t)))&&(s=t,u=c)}t=t.next}while(t!==o);return s}function Ac(i,e){return Me(i.prev,i,e.prev)<0&&Me(e.next,i,i.next)<0}function Rc(i,e,t,r){let a=i;do a.z===0&&(a.z=ts(a.x,a.y,e,t,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,kc(a)}function kc(i){let e,t=1;do{let r=i,a;i=null;let n=null;for(e=0;r;){e++;let s=r,o=0;for(let h=0;h<t&&(o++,s=s.nextZ,!!s);h++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:i=a,a.prevZ=n,n=a;r=s}n.nextZ=null,t*=2}while(e>1);return i}function ts(i,e,t,r,a){return i=(i-t)*a|0,e=(e-r)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Cc(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ll(i,e,t,r,a,n,s,o){return(a-s)*(e-o)>=(i-s)*(n-o)&&(i-s)*(r-o)>=(t-s)*(e-o)&&(t-s)*(n-o)>=(a-s)*(r-o)}function Mr(i,e,t,r,a,n,s,o){return!(i===s&&e===o)&&Ll(i,e,t,r,a,n,s,o)}function Lc(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ic(i,e)&&(Rr(i,e)&&Rr(e,i)&&Pc(i,e)&&(Me(i.prev,i,e.prev)||Me(i,e.prev,e))||rr(i,e)&&Me(i.prev,i,i.next)>0&&Me(e.prev,e,e.next)>0)}function Me(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rr(i,e){return i.x===e.x&&i.y===e.y}function Il(i,e,t,r){let a=Ea(Me(i,e,t)),n=Ea(Me(i,e,r)),s=Ea(Me(t,r,i)),o=Ea(Me(t,r,e));return!!(a!==n&&s!==o||a===0&&wa(i,t,e)||n===0&&wa(i,r,e)||s===0&&wa(t,i,r)||o===0&&wa(t,e,r))}function wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function Ic(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Il(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return Me(i.prev,i,i.next)<0?Me(i,e,i.next)>=0&&Me(i,i.prev,e)>=0:Me(i,e,i.prev)<0||Me(i,i.next,e)<0}function Pc(i,e){let t=i,r=!1,a=(i.x+e.x)/2,n=(i.y+e.y)/2;do t.y>n!=t.next.y>n&&t.next.y!==t.y&&a<(t.next.x-t.x)*(n-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==i);return r}function Pl(i,e){let t=is(i.i,i.x,i.y),r=is(e.i,e.x,e.y),a=i.next,n=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,r.next=t,t.prev=r,n.next=r,r.prev=n,r}function Uo(i,e,t,r){let a=is(i,e,t);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function is(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dc(i,e,t,r){let a=0;for(let n=e,s=t-r;n<t;n+=r)a+=(i[s]-i[n])*(i[n+1]+i[s+1]),s=n;return a}var Nc=class{static triangulate(i,e,t=2){return _c(i,e,t)}},yi=class Dl{static area(e){let t=e.length,r=0;for(let a=t-1,n=0;n<t;a=n++)r+=e[a].x*e[n].y-e[n].x*e[a].y;return r*.5}static isClockWise(e){return Dl.area(e)<0}static triangulateShape(e,t){let r=[],a=[],n=[];Oo(e),zo(r,e);let s=e.length;t.forEach(Oo);for(let l=0;l<t.length;l++)a.push(s),s+=t[l].length,zo(r,t[l]);let o=Nc.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Oo(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zo(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Uc=class Nl extends Ae{constructor(e=new kl([new D(.5,.5),new D(-.5,.5),new D(-.5,-.5),new D(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let r=this,a=[],n=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];s(h)}this.setAttribute("position",new q(a,3)),this.setAttribute("uv",new q(n,2)),this.computeVertexNormals();function s(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Oc,_,y=!1,S,w,k,A;if(f){_=f.getSpacedPoints(u),y=!0,d=!1;let U=f.isCatmullRomCurve3?f.closed:!1;S=f.computeFrenetFrames(u,U),w=new b,k=new b,A=new b}d||(x=0,p=0,m=0,v=0);let E=o.extractPoints(h),R=E.shape,L=E.holes;if(!yi.isClockWise(R)){R=R.reverse();for(let U=0,H=L.length;U<H;U++){let B=L[U];yi.isClockWise(B)&&(L[U]=B.reverse())}}function P(U){let H=10000000000000001e-36,B=U[0];for(let X=1;X<=U.length;X++){let W=X%U.length,le=U[W],ae=le.x-B.x,xe=le.y-B.y,we=ae*ae+xe*xe,Re=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(B.x),Math.abs(B.y)),at=H*Re*Re;if(we<=at){U.splice(W,1),X--;continue}B=le}}P(R),L.forEach(P);let j=L.length,F=R;for(let U=0;U<j;U++){let H=L[U];R=R.concat(H)}function z(U,H,B){return H||ye("ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(H,B)}let Z=R.length;function fe(U,H,B){let X,W,le,ae=U.x-H.x,xe=U.y-H.y,we=B.x-U.x,Re=B.y-U.y,at=ae*ae+xe*xe,ur=ae*Re-xe*we;if(Math.abs(ur)>Number.EPSILON){let et=Math.sqrt(at),Ns=Math.sqrt(we*we+Re*Re),Us=H.x-xe/et,Os=H.y+ae/et,Wh=B.x-Re/Ns,Xh=B.y+we/Ns,zs=((Wh-Us)*Re-(Xh-Os)*we)/(ae*Re-xe*we);X=Us+ae*zs-U.x,W=Os+xe*zs-U.y;let Fs=X*X+W*W;if(Fs<=2)return new D(X,W);le=Math.sqrt(Fs/2)}else{let et=!1;ae>Number.EPSILON?we>Number.EPSILON&&(et=!0):ae<-Number.EPSILON?we<-Number.EPSILON&&(et=!0):Math.sign(xe)===Math.sign(Re)&&(et=!0),et?(X=-xe,W=ae,le=Math.sqrt(at)):(X=ae,W=xe,le=Math.sqrt(at/2))}return new D(X/le,W/le)}let ue=[];for(let U=0,H=F.length,B=H-1,X=U+1;U<H;U++,B++,X++)B===H&&(B=0),X===H&&(X=0),ue[U]=fe(F[U],F[B],F[X]);let ce=[],$,oe=ue.concat();for(let U=0,H=j;U<H;U++){let B=L[U];$=[];for(let X=0,W=B.length,le=W-1,ae=X+1;X<W;X++,le++,ae++)le===W&&(le=0),ae===W&&(ae=0),$[X]=fe(B[X],B[le],B[ae]);ce.push($),oe=oe.concat($)}let _e;if(x===0)_e=yi.triangulateShape(F,L);else{let U=[],H=[];for(let B=0;B<x;B++){let X=B/x,W=p*Math.cos(X*Math.PI/2),le=m*Math.sin(X*Math.PI/2)+v;for(let ae=0,xe=F.length;ae<xe;ae++){let we=z(F[ae],ue[ae],le);Ve(we.x,we.y,-W),X===0&&U.push(we)}for(let ae=0,xe=j;ae<xe;ae++){let we=L[ae];$=ce[ae];let Re=[];for(let at=0,ur=we.length;at<ur;at++){let et=z(we[at],$[at],le);Ve(et.x,et.y,-W),X===0&&Re.push(et)}X===0&&H.push(Re)}}_e=yi.triangulateShape(U,H)}let qe=_e.length,re=m+v;for(let U=0;U<Z;U++){let H=d?z(R[U],oe[U],re):R[U];y?(k.copy(S.normals[0]).multiplyScalar(H.x),w.copy(S.binormals[0]).multiplyScalar(H.y),A.copy(_[0]).add(k).add(w),Ve(A.x,A.y,A.z)):Ve(H.x,H.y,0)}for(let U=1;U<=u;U++)for(let H=0;H<Z;H++){let B=d?z(R[H],oe[H],re):R[H];y?(k.copy(S.normals[U]).multiplyScalar(B.x),w.copy(S.binormals[U]).multiplyScalar(B.y),A.copy(_[U]).add(k).add(w),Ve(A.x,A.y,A.z)):Ve(B.x,B.y,c/u*U)}for(let U=x-1;U>=0;U--){let H=U/x,B=p*Math.cos(H*Math.PI/2),X=m*Math.sin(H*Math.PI/2)+v;for(let W=0,le=F.length;W<le;W++){let ae=z(F[W],ue[W],X);Ve(ae.x,ae.y,c+B)}for(let W=0,le=L.length;W<le;W++){let ae=L[W];$=ce[W];for(let xe=0,we=ae.length;xe<we;xe++){let Re=z(ae[xe],$[xe],X);y?Ve(Re.x,Re.y+_[u-1].y,_[u-1].x+B):Ve(Re.x,Re.y,c+B)}}}Pt(),Yr();function Pt(){let U=a.length/3;if(d){let H=0,B=Z*H;for(let X=0;X<qe;X++){let W=_e[X];wt(W[2]+B,W[1]+B,W[0]+B)}H=u+x*2,B=Z*H;for(let X=0;X<qe;X++){let W=_e[X];wt(W[0]+B,W[1]+B,W[2]+B)}}else{for(let H=0;H<qe;H++){let B=_e[H];wt(B[2],B[1],B[0])}for(let H=0;H<qe;H++){let B=_e[H];wt(B[0]+Z*u,B[1]+Z*u,B[2]+Z*u)}}r.addGroup(U,a.length/3-U,0)}function Yr(){let U=a.length/3,H=0;$t(F,H),H+=F.length;for(let B=0,X=L.length;B<X;B++){let W=L[B];$t(W,H),H+=W.length}r.addGroup(U,a.length/3-U,1)}function $t(U,H){let B=U.length;for(;--B>=0;){let X=B,W=B-1;W<0&&(W=U.length-1);for(let le=0,ae=u+x*2;le<ae;le++){let xe=Z*le,we=Z*(le+1),Re=H+X+xe,at=H+W+xe,ur=H+W+we,et=H+X+we;hr(Re,at,ur,et)}}}function Ve(U,H,B){l.push(U),l.push(H),l.push(B)}function wt(U,H,B){Qe(U),Qe(H),Qe(B);let X=a.length/3,W=g.generateTopUV(r,a,X-3,X-2,X-1);Dt(W[0]),Dt(W[1]),Dt(W[2])}function hr(U,H,B,X){Qe(U),Qe(H),Qe(X),Qe(H),Qe(B),Qe(X);let W=a.length/3,le=g.generateSideWallUV(r,a,W-6,W-3,W-2,W-1);Dt(le[0]),Dt(le[1]),Dt(le[3]),Dt(le[1]),Dt(le[2]),Dt(le[3])}function Qe(U){a.push(l[U*3+0]),a.push(l[U*3+1]),a.push(l[U*3+2])}function Dt(U){n.push(U.x),n.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return zc(t,r,e)}static fromJSON(e,t){let r=[];for(let n=0,s=e.shapes.length;n<s;n++){let o=t[e.shapes[n]];r.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Pa[a.type]().fromJSON(a)),new Nl(r,e.options)}},Oc={generateTopUV:function(i,e,t,r,a){let n=e[t*3],s=e[t*3+1],o=e[r*3],l=e[r*3+1],h=e[a*3],u=e[a*3+1];return[new D(n,s),new D(o,l),new D(h,u)]},generateSideWallUV:function(i,e,t,r,a,n){let s=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[r*3],u=e[r*3+1],c=e[r*3+2],d=e[a*3],p=e[a*3+1],m=e[a*3+2],v=e[n*3],x=e[n*3+1],f=e[n*3+2];return Math.abs(o-u)<Math.abs(s-h)?[new D(s,1-l),new D(h,1-c),new D(d,1-m),new D(v,1-f)]:[new D(o,1-l),new D(u,1-c),new D(p,1-m),new D(x,1-f)]}};function zc(i,e,t){if(t.shapes=[],Array.isArray(i))for(let r=0,a=i.length;r<a;r++){let n=i[r];t.shapes.push(n.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fc=class Ul extends Ir{constructor(e=1,t=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ul(e.radius,e.detail)}},Bc=class Ol extends Ae{constructor(e=[new D(0,-.5),new D(.5,0),new D(0,.5)],t=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:a},t=Math.floor(t),a=te(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],u=1/t,c=new b,d=new D,p=new b,m=new b,v=new b,x=0,f=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:x=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,p.x=f*1,p.y=-x,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:x=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,p.x=f*1,p.y=-x,p.z=f*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let g=0;g<=t;g++){let _=r+g*u*a,y=Math.sin(_),S=Math.cos(_);for(let w=0;w<=e.length-1;w++){c.x=e[w].x*y,c.y=e[w].y,c.z=e[w].x*S,s.push(c.x,c.y,c.z),d.x=g/t,d.y=w/(e.length-1),o.push(d.x,d.y);let k=l[3*w+0]*y,A=l[3*w+1],E=l[3*w+0]*S;h.push(k,A,E)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let y=_+g*e.length,S=y,w=y+e.length,k=y+e.length+1,A=y+1;n.push(S,w,A),n.push(k,A,w)}this.setIndex(n),this.setAttribute("position",new q(s,3)),this.setAttribute("uv",new q(o,2)),this.setAttribute("normal",new q(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.points,e.segments,e.phiStart,e.phiLength)}},Hc=class zl extends Ir{constructor(e=1,t=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zl(e.radius,e.detail)}},Rt=class Fl extends Ae{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};let n=e/2,s=t/2,o=Math.floor(r),l=Math.floor(a),h=o+1,u=l+1,c=e/o,d=t/l,p=[],m=[],v=[],x=[];for(let f=0;f<u;f++){let g=f*d-s;for(let _=0;_<h;_++){let y=_*c-n;m.push(y,-g,0),v.push(0,0,1),x.push(_/o),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<o;g++){let _=g+h*f,y=g+h*(f+1),S=g+1+h*(f+1),w=g+1+h*f;p.push(_,y,w),p.push(y,S,w)}this.setIndex(p),this.setAttribute("position",new q(m,3)),this.setAttribute("normal",new q(v,3)),this.setAttribute("uv",new q(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.width,e.height,e.widthSegments,e.heightSegments)}},Yt=class Bl extends Ae{constructor(e=.5,t=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],u=[],c=e,d=(t-e)/a,p=new b,m=new D;for(let v=0;v<=a;v++){for(let x=0;x<=r;x++){let f=n+x/r*s;p.x=c*Math.cos(f),p.y=c*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}c+=d}for(let v=0;v<a;v++){let x=v*(r+1);for(let f=0;f<r;f++){let g=f+x,_=g,y=g+r+1,S=g+r+2,w=g+1;o.push(_,y,w),o.push(y,S,w)}}this.setIndex(o),this.setAttribute("position",new q(l,3)),this.setAttribute("normal",new q(h,3)),this.setAttribute("uv",new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gc=class Hl extends Ae{constructor(e=new kl([new D(0,.5),new D(-.5,-.5),new D(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let u=0;u<e.length;u++)h(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new q(a,3)),this.setAttribute("normal",new q(n,3)),this.setAttribute("uv",new q(s,2));function h(u){let c=a.length/3,d=u.extractPoints(t),p=d.shape,m=d.holes;yi.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,f=m.length;x<f;x++){let g=m[x];yi.isClockWise(g)===!0&&(m[x]=g.reverse())}let v=yi.triangulateShape(p,m);for(let x=0,f=m.length;x<f;x++){let g=m[x];p=p.concat(g)}for(let x=0,f=p.length;x<f;x++){let g=p[x];a.push(g.x,g.y,0),n.push(0,0,1),s.push(g.x,g.y)}for(let x=0,f=v.length;x<f;x++){let g=v[x],_=g[0]+c,y=g[1]+c,S=g[2]+c;r.push(_,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jc(t,e)}static fromJSON(e,t){let r=[];for(let a=0,n=e.shapes.length;a<n;a++){let s=t[e.shapes[a]];r.push(s)}return new Hl(r,e.curveSegments)}};function jc(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,r=i.length;t<r;t++){let a=i[t];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e}var Vc=class Gl extends Ae{constructor(e=1,t=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,u=[],c=new b,d=new b,p=[],m=[],v=[],x=[];for(let f=0;f<=r;f++){let g=[],_=f/r,y=s+_*o,S=e*Math.cos(y),w=Math.sqrt(e*e-S*S),k=0;f===0&&s===0?k=.5/t:f===r&&l===Math.PI&&(k=-.5/t);for(let A=0;A<=t;A++){let E=A/t,R=a+E*n;c.x=-w*Math.cos(R),c.y=S,c.z=w*Math.sin(R),m.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),x.push(E+k,1-_),g.push(h++)}u.push(g)}for(let f=0;f<r;f++)for(let g=0;g<t;g++){let _=u[f][g+1],y=u[f][g],S=u[f+1][g],w=u[f+1][g+1];(f!==0||s>0)&&p.push(_,y,w),(f!==r-1||l<Math.PI)&&p.push(y,S,w)}this.setIndex(p),this.setAttribute("position",new q(m,3)),this.setAttribute("normal",new q(v,3)),this.setAttribute("uv",new q(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Wc=class jl extends Ir{constructor(e=1,t=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jl(e.radius,e.detail)}},Xc=class Vl extends Ae{constructor(e=1,t=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],d=new b,p=new b,m=new b;for(let v=0;v<=r;v++){let x=s+v/r*o;for(let f=0;f<=a;f++){let g=f/a*n;p.x=(e+t*Math.cos(x))*Math.cos(g),p.y=(e+t*Math.cos(x))*Math.sin(g),p.z=t*Math.sin(x),h.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),m.subVectors(p,d).normalize(),u.push(m.x,m.y,m.z),c.push(f/a),c.push(v/r)}}for(let v=1;v<=r;v++)for(let x=1;x<=a;x++){let f=(a+1)*v+x-1,g=(a+1)*(v-1)+x-1,_=(a+1)*(v-1)+x,y=(a+1)*v+x;l.push(f,g,y),l.push(g,_,y)}this.setIndex(l),this.setAttribute("position",new q(h,3)),this.setAttribute("normal",new q(u,3)),this.setAttribute("uv",new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},qc=class Wl extends Ae{constructor(e=1,t=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],u=[],c=new b,d=new b,p=new b,m=new b,v=new b,x=new b,f=new b;for(let _=0;_<=r;++_){let y=_/r*n*Math.PI*2;g(y,n,s,e,p),g(y+.01,n,s,e,m),x.subVectors(m,p),f.addVectors(m,p),v.crossVectors(x,f),f.crossVectors(v,x),v.normalize(),f.normalize();for(let S=0;S<=a;++S){let w=S/a*Math.PI*2,k=-t*Math.cos(w),A=t*Math.sin(w);c.x=p.x+(k*f.x+A*v.x),c.y=p.y+(k*f.y+A*v.y),c.z=p.z+(k*f.z+A*v.z),l.push(c.x,c.y,c.z),d.subVectors(c,p).normalize(),h.push(d.x,d.y,d.z),u.push(_/r),u.push(S/a)}}for(let _=1;_<=r;_++)for(let y=1;y<=a;y++){let S=(a+1)*(_-1)+(y-1),w=(a+1)*_+(y-1),k=(a+1)*_+y,A=(a+1)*(_-1)+y;o.push(S,w,A),o.push(w,k,A)}this.setIndex(o),this.setAttribute("position",new q(l,3)),this.setAttribute("normal",new q(h,3)),this.setAttribute("uv",new q(u,2));function g(_,y,S,w,k){let A=Math.cos(_),E=Math.sin(_),R=S/y*_,L=Math.cos(R);k.x=w*(2+L)*.5*A,k.y=w*(2+L)*E*.5,k.z=w*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yc=class Xl extends Ae{constructor(e=new Al(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:n};let s=e.computeFrenetFrames(t,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new b,l=new b,h=new D,u=new b,c=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new q(c,3)),this.setAttribute("normal",new q(d,3)),this.setAttribute("uv",new q(p,2));function v(){for(let _=0;_<t;_++)x(_);x(n===!1?t:0),g(),f()}function x(_){u=e.getPointAt(_/t,u);let y=s.normals[_],S=s.binormals[_];for(let w=0;w<=a;w++){let k=w/a*Math.PI*2,A=Math.sin(k),E=-Math.cos(k);l.x=E*y.x+A*S.x,l.y=E*y.y+A*S.y,l.z=E*y.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+r*l.x,o.y=u.y+r*l.y,o.z=u.z+r*l.z,c.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=a;y++){let S=(a+1)*(_-1)+(y-1),w=(a+1)*_+(y-1),k=(a+1)*_+y,A=(a+1)*(_-1)+y;m.push(S,w,A),m.push(w,k,A)}}function g(){for(let _=0;_<=t;_++)for(let y=0;y<=a;y++)h.x=_/t,h.y=y/a,p.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xl(new Pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zc=class extends Ae{constructor(i=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:i},i!==null){let e=[],t=new Set,r=new b,a=new b;if(i.index!==null){let n=i.attributes.position,s=i.index,o=i.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let u=o[l],c=u.start,d=u.count;for(let p=c,m=c+d;p<m;p+=3)for(let v=0;v<3;v++){let x=s.getX(p+v),f=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,f),Fo(r,a,t)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}}else{let n=i.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,u=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,u),Fo(r,a,t)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}this.setAttribute("position",new q(e,3))}}copy(i){return super.copy(i),this.parameters=Object.assign({},i.parameters),this}};function Fo(i,e,t){let r=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(r)===!0||t.has(a)===!0?!1:(t.add(r),t.add(a),!0)}var sg=Object.freeze({__proto__:null,BoxGeometry:tc,CapsuleGeometry:ic,CircleGeometry:nr,ConeGeometry:rc,CylinderGeometry:xl,DodecahedronGeometry:ac,EdgesGeometry:nc,ExtrudeGeometry:Uc,IcosahedronGeometry:Fc,LatheGeometry:Bc,OctahedronGeometry:Hc,PlaneGeometry:Rt,PolyhedronGeometry:Ir,RingGeometry:Yt,ShapeGeometry:Gc,SphereGeometry:Vc,TetrahedronGeometry:Wc,TorusGeometry:Xc,TorusKnotGeometry:qc,TubeGeometry:Yc,WireframeGeometry:Zc});function ql(i){let e={};for(let t in i){e[t]={};for(let r in i[t]){let a=i[t][r];if(Bo(a))a.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone();else if(Array.isArray(a))if(Bo(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();e[t][r]=n}else e[t][r]=a.slice();else e[t][r]=a}}return e}function Ye(i){let e={};for(let t=0;t<i.length;t++){let r=ql(i[t]);for(let a in r)e[a]=r[a]}return e}function Bo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}var Kc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$c=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pr=class extends pl{constructor(i){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kc,this.fragmentShader=$c,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,i!==void 0&&this.setValues(i)}copy(i){return super.copy(i),this.fragmentShader=i.fragmentShader,this.vertexShader=i.vertexShader,this.uniforms=ql(i.uniforms),this.uniformsGroups=Jc(i.uniformsGroups),this.defines=Object.assign({},i.defines),this.wireframe=i.wireframe,this.wireframeLinewidth=i.wireframeLinewidth,this.fog=i.fog,this.lights=i.lights,this.clipping=i.clipping,this.extensions=Object.assign({},i.extensions),this.glslVersion=i.glslVersion,this.defaultAttributeValues=Object.assign({},i.defaultAttributeValues),this.index0AttributeName=i.index0AttributeName,this.uniformsNeedUpdate=i.uniformsNeedUpdate,this}toJSON(i){let e=super.toJSON(i);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(i).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let r in this.extensions)this.extensions[r]===!0&&(t[r]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}fromJSON(i,e){if(super.fromJSON(i,e),i.uniforms!==void 0)for(let t in i.uniforms){let r=i.uniforms[t];switch(this.uniforms[t]={},r.type){case"t":this.uniforms[t].value=e[r.value]||null;break;case"c":this.uniforms[t].value=new me().setHex(r.value);break;case"v2":this.uniforms[t].value=new D().fromArray(r.value);break;case"v3":this.uniforms[t].value=new b().fromArray(r.value);break;case"v4":this.uniforms[t].value=new oi().fromArray(r.value);break;case"m3":this.uniforms[t].value=new K().fromArray(r.value);break;case"m4":this.uniforms[t].value=new ie().fromArray(r.value);break;default:this.uniforms[t].value=r.value}}if(i.defines!==void 0&&(this.defines=i.defines),i.vertexShader!==void 0&&(this.vertexShader=i.vertexShader),i.fragmentShader!==void 0&&(this.fragmentShader=i.fragmentShader),i.glslVersion!==void 0&&(this.glslVersion=i.glslVersion),i.extensions!==void 0)for(let t in i.extensions)this.extensions[t]=i.extensions[t];return i.lights!==void 0&&(this.lights=i.lights),i.clipping!==void 0&&(this.clipping=i.clipping),this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Dr=class{constructor(i,e,t,r){this.parameterPositions=i,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(i){let e=this.parameterPositions,t=this._cachedIndex,r=e[t],a=e[t-1];i:{e:{let n;t:{r:if(!(i<r)){for(let s=t+2;;){if(r===void 0){if(i<a)break r;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===s)break;if(a=r,r=e[++t],i<r)break e}n=e.length;break t}if(!(i>=a)){let s=e[1];i<s&&(t=2,a=s);for(let o=t-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===o)break;if(r=a,a=e[--t-1],i>=a)break e}n=t,t=0;break t}break i}for(;t<n;){let s=t+n>>>1;i<e[s]?n=s:t=s+1}if(r=e[t],a=e[t-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,a,r)}return this.interpolate_(t,a,i,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(i){let e=this.resultBuffer,t=this.sampleValues,r=this.valueSize,a=i*r;for(let n=0;n!==r;++n)e[n]=t[a+n];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends Dr{constructor(i,e,t,r){super(i,e,t,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lo,endingEnd:lo}}intervalChanged_(i,e,t){let r=this.parameterPositions,a=i-2,n=i+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ho:a=i,s=2*e-t;break;case uo:a=r.length-2,s=e+r[a]-r[a+1];break;default:a=i,s=t}if(o===void 0)switch(this.getSettings_().endingEnd){case ho:n=i,o=2*t-e;break;case uo:n=1,o=t+r[1]-r[0];break;default:n=i-1,o=e}let l=(t-e)*.5,h=this.valueSize;this._weightPrev=l/(e-s),this._weightNext=l/(o-t),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(i,e,t,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=i*s,l=o-s,h=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,d=this._weightNext,p=(t-e)/(r-e),m=p*p,v=m*p,x=-c*v+2*c*m-c*p,f=(1+c)*v+(-1.5-2*c)*m+(-.5+c)*p+1,g=(-1-d)*v+(1.5+d)*m+.5*p,_=d*v-d*m;for(let y=0;y!==s;++y)a[y]=x*n[h+y]+f*n[l+y]+g*n[o+y]+_*n[u+y];return a}},ed=class extends Dr{constructor(i,e,t,r){super(i,e,t,r)}interpolate_(i,e,t,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=i*s,l=o-s,h=(t-e)/(r-e),u=1-h;for(let c=0;c!==s;++c)a[c]=n[l+c]*u+n[o+c]*h;return a}},td=class extends Dr{constructor(i,e,t,r){super(i,e,t,r)}interpolate_(i){return this.copySampleValue_(i-1)}},id=class extends Dr{interpolate_(i,e,t,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=i*s,l=o-s,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(t-e)/(r-e),m=1-p;for(let v=0;v!==s;++v)a[v]=n[l+v]*m+n[o+v]*p;return a}let c=s*2,d=i-1;for(let p=0;p!==s;++p){let m=n[l+p],v=n[o+p],x=d*c+p*2,f=u[x],g=u[x+1],_=i*c+p*2,y=h[_],S=h[_+1],w=ad(t,e,f,y,r);a[p]=Yl(w,m,g,S,v)}return a}};function Yl(i,e,t,r,a){let n=1-i;return n*n*n*e+3*n*n*i*t+3*n*i*i*r+i*i*i*a}function rd(i,e,t,r,a){let n=1-i;return 3*n*n*(t-e)+6*n*i*(r-t)+3*i*i*(a-r)}function ad(i,e,t,r,a){let n=(i-e)/(a-e);for(let s=0;s<8;s++){let o=Yl(n,e,t,r,a)-i;if(Math.abs(o)<1e-10)break;let l=rd(n,e,t,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var kt=class{constructor(i,e,t,r){if(i===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+i);this.name=i,this.times=Wi(e,this.TimeBufferType),this.values=Wi(t,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(i){let e=i.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(i);else{t={name:i.name,times:Wi(i.times,Array),values:Wi(i.values,Array)};let r=i.getInterpolation();r!==i.DefaultInterpolation&&(t.interpolation=r),Ta(i.settings)&&(t.settings={inTangents:Wi(i.settings.inTangents,Array),outTangents:Wi(i.settings.outTangents,Array)})}return t.type=i.ValueTypeName,t}InterpolantFactoryMethodDiscrete(i){return new td(this.times,this.values,this.getValueSize(),i)}InterpolantFactoryMethodLinear(i){return new ed(this.times,this.values,this.getValueSize(),i)}InterpolantFactoryMethodSmooth(i){return new Qc(this.times,this.values,this.getValueSize(),i)}InterpolantFactoryMethodBezier(i){let e=new id(this.times,this.values,this.getValueSize(),i);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(i){let e;switch(i){case La:e=this.InterpolantFactoryMethodDiscrete;break;case Kn:e=this.InterpolantFactoryMethodLinear;break;case yn:e=this.InterpolantFactoryMethodSmooth;break;case oo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(i!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return Le("KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Kn;case this.InterpolantFactoryMethodSmooth:return yn;case this.InterpolantFactoryMethodBezier:return oo}}getValueSize(){return this.values.length/this.times.length}shift(i){if(i!==0){let e=this.times;for(let t=0,r=e.length;t!==r;++t)e[t]+=i;Ta(this.settings)&&(Ho(this.settings.inTangents,i),Ho(this.settings.outTangents,i))}return this}scale(i){if(i!==1){let e=this.times;for(let t=0,r=e.length;t!==r;++t)e[t]*=i;Ta(this.settings)&&(Go(this.settings.inTangents,i),Go(this.settings.outTangents,i))}return this}trim(i,e){let t=this.times,r=t.length,a=0,n=r-1;for(;a!==r&&t[a]<i;)++a;for(;n!==-1&&t[n]>e;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=t.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let i=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),i=!1);let t=this.times,r=this.values,a=t.length;a===0&&(ye("KeyframeTrack: Track is empty.",this),i=!1);let n=null;for(let s=0;s!==a;s++){let o=t[s];if(typeof o=="number"&&isNaN(o)){ye("KeyframeTrack: Time is not a valid number.",this,s,o),i=!1;break}if(n!==null&&n>o){ye("KeyframeTrack: Out of order keys.",this,s,o,n),i=!1;break}n=o}if(r!==void 0&&Mu(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){ye("KeyframeTrack: Value is not a valid number.",this,s,l),i=!1;break}}return i}optimize(){let i=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),r=this.getInterpolation()===yn,a=i.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=i[s],h=i[s+1];if(l!==h&&(s!==1||l!==i[0]))if(r)o=!0;else{let u=s*t,c=u-t,d=u+t;for(let p=0;p!==t;++p){let m=e[u+p];if(m!==e[c+p]||m!==e[d+p]){o=!0;break}}}if(o){if(s!==n){i[n]=i[s];let u=s*t,c=n*t;for(let d=0;d!==t;++d)e[c+d]=e[u+d]}++n}}if(a>0){i[n]=i[a];for(let s=a*t,o=n*t,l=0;l!==t;++l)e[o+l]=e[s+l];++n}return n!==i.length?(this.times=i.slice(0,n),this.values=e.slice(0,n*t)):(this.times=i,this.values=e),this}clone(){let i=this.times.slice(),e=this.values.slice(),t=this.constructor,r=new t(this.name,i,e);return r.createInterpolant=this.createInterpolant,Ta(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ho(i,e){for(let t=0,r=i.length;t!==r;t+=2)i[t]+=e}function Go(i,e){for(let t=0,r=i.length;t!==r;t+=2)i[t]*=e}kt.prototype.ValueTypeName="";kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=Kn;var Nr=class extends kt{constructor(i,e,t){super(i,e,t)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=La;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends kt{constructor(i,e,t,r){super(i,e,t,r)}};nd.prototype.ValueTypeName="color";var sd=class extends kt{constructor(i,e,t,r){super(i,e,t,r)}};sd.prototype.ValueTypeName="number";var od=class extends Dr{constructor(i,e,t,r){super(i,e,t,r)}interpolate_(i,e,t,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(t-e)/(r-e),l=i*s;for(let h=l+s;l!==h;l+=4)Tt.slerpFlat(a,0,n,l-s,n,l,o);return a}},Zl=class extends kt{constructor(i,e,t,r){super(i,e,t,r)}InterpolantFactoryMethodLinear(i){return new od(this.times,this.values,this.getValueSize(),i)}};Zl.prototype.ValueTypeName="quaternion";Zl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends kt{constructor(i,e,t){super(i,e,t)}};Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=La;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends kt{constructor(i,e,t,r){super(i,e,t,r)}};ld.prototype.ValueTypeName="vector";var Yn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jo(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jo(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jo(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}var hd=class{constructor(i,e,t){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=i,this.onProgress=e,this.onError=t,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,c=l.length;u<c;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new hd,os=class{constructor(i){this.manager=i!==void 0?i:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(i,e){let t=this;return new Promise(function(r,a){t.load(i,r,e,a)})}parse(){}setCrossOrigin(i){return this.crossOrigin=i,this}setWithCredentials(i){return this.withCredentials=i,this}setPath(i){return this.path=i,this}setResourcePath(i){return this.resourcePath=i,this}setRequestHeader(i){return this.requestHeader=i,this}setPriority(i){return this.priority=i,this}setCache(i){return this.cache=i,this}abort(){return this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=new WeakMap,cd=class extends os{constructor(i){super(i)}load(i,e,t,r){this.path!==void 0&&(i=this.path+i),i=this.manager.resolveURL(i);let a=this,n=Yn.get(`image:${i}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(i),setTimeout(function(){e&&e(n),a.manager.itemEnd(i)},0);else{let u=Xi.get(n);u===void 0&&(u=[],Xi.set(n,u)),u.push({onLoad:e,onError:r})}return n}let s=Qn("img");function o(){h(),e&&e(this);let u=Xi.get(this)||[];for(let c=0;c<u.length;c++){let d=u[c];d.onLoad&&d.onLoad(this)}Xi.delete(this),a.manager.itemEnd(i)}function l(u){h(),r&&r(u),Yn.remove(`image:${i}`);let c=Xi.get(this)||[];for(let d=0;d<c.length;d++){let p=c[d];p.onError&&p.onError(u)}Xi.delete(this),a.manager.itemError(i),a.manager.itemEnd(i)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),i.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Yn.add(`image:${i}`,s),a.manager.itemStart(i),s.fetchPriority=this.priority,s.src=i,s}};var Fa=class extends os{constructor(i){super(i)}load(i,e,t,r){let a=new xt,n=new cd(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(i,function(s){a.image=s,a.needsUpdate=!0,e!==void 0&&e(a)},t,r),a}};var og=new ie,lg=new b,hg=new b;var Aa=new b,Ra=new Tt,Et=new b,Jl=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(i,e){return super.copy(i,e),this.matrixWorldInverse.copy(i.matrixWorldInverse),this.projectionMatrix.copy(i.projectionMatrix),this.projectionMatrixInverse.copy(i.projectionMatrixInverse),this.coordinateSystem=i.coordinateSystem,this}getWorldDirection(i){return super.getWorldDirection(i).negate()}updateMatrixWorld(i){super.updateMatrixWorld(i),this.matrixWorld.decompose(Aa,Ra,Et),Et.x===1&&Et.y===1&&Et.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Et.set(1,1,1)).invert()}updateWorldMatrix(i,e,t=!1){super.updateWorldMatrix(i,e,t),this.matrixWorld.decompose(Aa,Ra,Et),Et.x===1&&Et.y===1&&Et.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Et.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ug=new b,cg=new D,dg=new D;var Kl=class extends Jl{constructor(i=-1,e=1,t=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=i,this.right=e,this.top=t,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(i,e){return super.copy(i,e),this.left=i.left,this.right=i.right,this.top=i.top,this.bottom=i.bottom,this.near=i.near,this.far=i.far,this.zoom=i.zoom,this.view=i.view===null?null:Object.assign({},i.view),this}setViewOffset(i,e,t,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=i,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let i=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=t-i,n=t+i,s=r+e,o=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(i){let e=super.toJSON(i);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pg=new ie,fg=new ie,mg=new ie;var gg=new b,vg=new Tt,_g=new b,xg=new b,yg=new b;var Mg=new b,bg=new Tt,Sg=new b,wg=new b;var ls="\\[\\]\\.:\\/",dd=new RegExp("["+ls+"]","g"),hs="[^"+ls+"]",pd="[^"+ls.replace("\\.","")+"]",fd=/((?:WC+[\/:])*)/.source.replace("WC",hs),md=/(WCOD+)?/.source.replace("WCOD",pd),gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hs),vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hs),_d=new RegExp("^"+fd+md+gd+vd+"$"),xd=["material","materials","bones","map"],yd=class{constructor(i,e,t){let r=t||Ee.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,r)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,r=this._bindings[t];r!==void 0&&r.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=t.length;r!==a;++r)t[r].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Ee=class Zi{constructor(e,t,r){this.path=t,this.parsedPath=r||Zi.parseTrackName(t),this.node=Zi.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,r){return e&&e.isAnimationObjectGroup?new Zi.Composite(e,t,r):new Zi(e,t,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dd,"")}static parseTrackName(e){let t=_d.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);xd.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(t);if(r!==void 0)return r}if(e.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===t||o.uuid===t)return o;let l=r(o.children);if(l)return l}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)e[t++]=r[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,r=t.objectName,a=t.propertyName,n=t.propertyIndex;if(e||(e=Zi.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=t.objectIndex;switch(r){case"materials":if(!e.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(h!==void 0){if(e[h]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let s=e[a];if(s===void 0){let h=t.nodeName;ye("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=yd;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eg=new Float32Array(1);var Tg=new ie;var ir,Ag=(ir=class{constructor(e,t,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,a){let n=this.elements;return n[0]=e,n[2]=t,n[1]=r,n[3]=a,this}},ir.prototype.isMatrix2=!0,ir),Rg=new D;var kg=new b,Cg=new b,Lg=new b,Ig=new b,Pg=new b,Dg=new b,Ng=new b;var Ug=new b;var Og=new b,zg=new ie,Fg=new ie;var Bg=new b,Hg=new me,Gg=new me;var jg=new b,Vg=new b,Wg=new b;var Xg=new b,qg=new Jl;var Yg=new Xt;var Zg=new b;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);var Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Nd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_p=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ff=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Df=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Uf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Of=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ff=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$f=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Md,alphahash_pars_fragment:bd,alphamap_fragment:Sd,alphamap_pars_fragment:wd,alphatest_fragment:Ed,alphatest_pars_fragment:Td,aomap_fragment:Ad,aomap_pars_fragment:Rd,batching_pars_vertex:kd,batching_vertex:Cd,begin_vertex:Ld,beginnormal_vertex:Id,bsdfs:Pd,iridescence_fragment:Dd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Fd,color_fragment:Bd,color_pars_fragment:Hd,color_pars_vertex:Gd,color_vertex:jd,common:Vd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:Jd,colorspace_pars_fragment:Kd,envmap_fragment:$d,envmap_common_pars_fragment:Qd,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:dp,envmap_vertex:ip,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:np,fog_pars_fragment:sp,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:cp,lights_toon_fragment:pp,lights_toon_pars_fragment:fp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:vp,lights_physical_pars_fragment:_p,lights_fragment_begin:xp,lights_fragment_maps:yp,lights_fragment_end:Mp,lightprobes_pars_fragment:bp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Tp,map_fragment:Ap,map_pars_fragment:Rp,map_particle_fragment:kp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Pp,morphcolor_vertex:Dp,morphnormal_vertex:Np,morphtarget_pars_vertex:Up,morphtarget_vertex:Op,normal_fragment_begin:zp,normal_fragment_maps:Fp,normal_pars_fragment:Bp,normal_pars_vertex:Hp,normal_vertex:Gp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:qp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Kp,dithering_fragment:$p,dithering_pars_fragment:Qp,roughnessmap_fragment:ef,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:rf,shadowmap_pars_vertex:af,shadowmap_vertex:nf,shadowmask_pars_fragment:sf,skinbase_vertex:of,skinning_pars_vertex:lf,skinning_vertex:hf,skinnormal_vertex:uf,specularmap_fragment:cf,specularmap_pars_fragment:df,tonemapping_fragment:pf,tonemapping_pars_fragment:ff,transmission_fragment:mf,transmission_pars_fragment:gf,uv_pars_fragment:vf,uv_pars_vertex:_f,uv_vertex:xf,worldpos_vertex:yf,background_vert:Mf,background_frag:bf,backgroundCube_vert:Sf,backgroundCube_frag:wf,cube_vert:Ef,cube_frag:Tf,depth_vert:Af,depth_frag:Rf,distance_vert:kf,distance_frag:Cf,equirect_vert:Lf,equirect_frag:If,linedashed_vert:Pf,linedashed_frag:Df,meshbasic_vert:Nf,meshbasic_frag:Uf,meshlambert_vert:Of,meshlambert_frag:zf,meshmatcap_vert:Ff,meshmatcap_frag:Bf,meshnormal_vert:Hf,meshnormal_frag:Gf,meshphong_vert:jf,meshphong_frag:Vf,meshphysical_vert:Wf,meshphysical_frag:Xf,meshtoon_vert:qf,meshtoon_frag:Yf,points_vert:Zf,points_frag:Jf,shadow_vert:Kf,shadow_frag:$f,sprite_vert:Qf,sprite_frag:em},O={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new D(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new D(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Vo={basic:{uniforms:Ye([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ye([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ye([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ye([O.common,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.roughnessmap,O.metalnessmap,O.fog,O.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ye([O.common,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.gradientmap,O.fog,O.lights,{emissive:{value:new me(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ye([O.common,O.bumpmap,O.normalmap,O.displacementmap,O.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ye([O.points,O.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ye([O.common,O.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ye([O.common,O.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ye([O.common,O.bumpmap,O.normalmap,O.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ye([O.sprite,O.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Ye([O.common,O.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Ye([O.lights,O.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Vo.physical={uniforms:Ye([Vo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new D(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new D},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new D},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Jg=new ie,tm=new K;tm.set(-1,0,0,0,1,0,0,0,1);var Kg=new b,$g=new me;var Qg={[Zo]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[Ko]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[el]:"AGX_TONE_MAPPING",[tl]:"NEUTRAL_TONE_MAPPING",[Qo]:"CUSTOM_TONE_MAPPING"};var e1=new xt,t1=new ml(1,1),i1=new ec(1),r1=new Cu,a1=new Lu,n1=new Qu;var s1=new Float32Array(16),o1=new Float32Array(9),l1=new Float32Array(4);var h1=new K;var u1={[Zo]:"Linear",[Jo]:"Reinhard",[Ko]:"Cineon",[$o]:"ACESFilmic",[el]:"AgX",[tl]:"Neutral",[Qo]:"Custom"};var c1=new b;var d1={[ou]:"SHADOWMAP_TYPE_PCF",[lu]:"SHADOWMAP_TYPE_VSM"};var p1={[mu]:"ENVMAP_MODE_REFRACTION"};var f1={[Yo]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};var m1=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],g1=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],v1=new ie,_1=new b,x1=new b;var y1=new ie,im=new K;im.set(-1,0,0,0,1,0,0,0,1);var M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var zr=[{versie:"8.5.0",datum:"31 december 2026",tekst:["Het veld is nagebouwd vanuit de lucht: achter de tuin de parkeerplaats, dan gras, de speeltuin en het pad waar de ME staat.","Meer hoogte. Je kunt op de overkapping, het huisdak, de auto's, het busje en het klimtoestel staan. Spring via de kist en de airco omhoog.","Er begint altijd iemand op de overkapping. Bij de ME staat er altijd iemand op het klimtoestel en iemand bij de schommel.","De schutting voor je neus is half zo hoog. Je gooit eroverheen en duikt erachter weg."]},{versie:"8.4.0",datum:"31 december 2026",tekst:["Wie is uitgeschakeld, krijgt engelvleugels en fladdert omhoog de nacht in. Het beeld kijkt even mee.","Niemand staat meer achter de uitsparing van je iPhone. Daar zit nu de muur van het huis."]},{versie:"8.3.1",datum:"31 december 2026",tekst:["Controller: richten met de rechterstick gaat nu vloeiend. Een klein duwtje is langzaam, ver duwen is snel. Laat je los, dan blijft je richting staan."]},{versie:"8.3.0",datum:"31 december 2026",tekst:["Vuurwerk slaat nu ronde, geblakerde gaten in de schutting, de haag en de muur van het huis. Wat eromheen zit, blijft staan.","Losse spullen, zoals de barbecue, de auto en de schommel, vliegen met een klap weg en zijn dan verdwenen.","Er blijft geen puin meer liggen of zweven.","Het veld is een kwart korter. Helemaal uitgezoomd zie je precies het hele veld en geen lege grond ernaast."]},{versie:"8.2.0",datum:"30 december 2026",tekst:["Je vecht nu vanuit de achtertuin. Van het huis zie je alleen nog de buitenmuur.","Langs de hele tuin staat een houten schutting met een poort. Vuurwerk slaat er gaten in.","Achter de schutting: een grasveld met een boom, een speelplek op groene rubbertegels, en de parkeerplaats waar de ME staat.","Het beeld stopt bij de muur van het huis, dus geen lege straat meer."]},{versie:"8.1.0",datum:"30 december 2026",tekst:["Het spel heet nu Kort Lontje. Je teams en je stand blijven gewoon staan, en oude links blijven werken.","Nieuw vuurwerk. Je begint met een Cobra 6. De Romeinse kaars hou je vast: tien ballen, en je stuurt ze bij terwijl hij schiet. Er is ook een driedubbele.","Een vuurpijl uit je hand: aansteken en richten. Eerst een vuurstaart die gilt, dan de klap, dan een grote bol die uiteenspat.","Shells barsten in de lucht en dwarrelen omlaag met de wind. Welk effect erin zit, weet je pas als hij knalt. Let op je eigen huis.","Een reuzenshell die op de grond ontploft en breed uitwaaiert, en een fontein in drie kleuren. Soms zit er een eindknal in.","De doos met het vraagteken gooit iets willekeurigs. Zelf tapen is eruit.","Schuiven met één vinger is nu altijd rondkijken. Richten doe je met de nieuwe knop met de vuurpijl, of door het kruis te verslepen.","Twee keer tikken zoomt in of uit. De gezichtjes aan de rand laten zien waar de ME staat; tik erop om daar te kijken.","De straat is korter en je zit er dichter op. Zoom je uit, dan worden de figuren groter getekend.","De speeltuin is groter: schommels die zwaaien, een draaimolen, een klimtoren met glijbaan, een zandbak en een wipkip.","De herhaling blijft strak op de ontploffing staan.","De computer mist op elk niveau wat vaker."]},{versie:"8.0.0",datum:"30 december 2026",tekst:["Een heel nieuw spel: oudejaarsavond in de straat, alles van klei. Je staat in de achtertuin, de ME staat in de speeltuin. Hoe langer het potje duurt, hoe later het wordt.","Drie teams om mee te spelen: de buren, de familie en de kinderen. Tik op het naambord om te kiezen en namen te geven.","De buren en de familie hebben illegaal vuurwerk: Romeinse kaarsen, een melkbus, een brandende kerstboom en meer.","Zelf tapen: maak in één beurt een geweer van drie zware potten. Word je geraakt terwijl je hem vasthoudt, dan gaat hij af in je eigen handen.","De kinderen hebben een katapult, waterballonnen, eieren en DAX. Die mag elke beurt één keer los, naast je gewone schot.","De ME heeft traangas, rubberkogels, flitsgranaten, een waterkanon, een charge en een helikopter. En een worst voor DAX.","De levensbalk is nu een brandende lont. Wie is uitgeschakeld, druipt af met een witte vlag.","Speel je online, werk dan allebei bij. Een opgeslagen spel van een oudere versie kun je niet verder spelen."]},{versie:"7.6.0",datum:"30 december 2026",tekst:["Een sloot tussen de tuinen, met een bruggetje dat kapot kan. Wie erin valt, is weg.","Pakketjes aan een parachute: in de kist zit een extra wapen, de verbandkoffer geeft 35 levens. Loop ertegenaan om hem te pakken. Raak je hem met een schot, dan ontploft hij.","Je vorige schot blijft staan: de gele cirkel en de gele streep op de vuurknop laten zien hoe dit figuur de vorige keer schoot. De wind verandert nu rustig.","Vuur is sterker: brandbom, mestbom en napalm doen meer pijn. De gasfles heeft een iets kleinere klap.","Nieuw eindscherm: het winnende gezin juicht, je ziet de stand en kunt meteen revanche nemen, ook online.","De figuren staan nu met hun voeten op de grond. Eerst zweefden ze een stukje.","Speel je online, werk dan allebei bij. Een opgeslagen spel van een oudere versie kun je niet verder spelen."]},{versie:"7.5.1",datum:"30 december 2026",tekst:["De herhaling verandert de uitslag niet meer. Eerst telde een helikopterbom soms niet mee, en stond je na het weglopen weer op je oude plek.",'Iedereen komt netjes om de beurt, ook als er iemand weg is. Online en na "Verder spelen" is altijd de juiste figuur aan de beurt.',"Je springt nu over je tuinmuurtje, ook als je er vlak voor staat.","Open je het menu, dan staat de klok stil (niet online)."]},{versie:"7.5.0",datum:"29 december 2026",tekst:["Stel je eigen gezin samen: kies vier figuren, geef ze een naam en geef je gezin een naam. De buren kun je ook aanpassen.",'Speel tegen elkaar met een code van vijf letters en cijfers. Stuur hem via WhatsApp, de ander vult hem in bij "Online met vrienden".',"Online neem je je eigen gezin mee. In de wachtkamer kies je zelf of je Blauw of Rood bent, ook met drie of vier spelers.","Namen zijn goed te lezen: groter, bij elke zoom, en nooit meer over elkaar."]},{versie:"7.4.0",datum:"26 december 2026",tekst:["Geen euro's meer. Elk gezin heeft één balk die van 100 naar 0 gaat.","Alleen die balk telt. Een kapot huis kost niets, maar geeft de buren wel minder dekking.","Je speelt door tot een balk op 0 staat. Duurt het 20 rondes, dan wint de volste balk."]},{versie:"7.3.2",datum:"26 december 2026",tekst:["Smalle telefoon rechtop: de wapenknop ligt niet meer over de knop om naar rechts te lopen.","Het bedrag bovenin past weer in het vakje, en de zoekraket is goed te zien in het wapenmenu."]},{versie:"7.3.1",datum:"26 december 2026",tekst:["Pak je binnen de helikopter, dan begint hij boven het dak. Eerst vloog hij meteen tegen het plafond."]},{versie:"7.3.0",datum:"26 december 2026",tekst:["De computer is een leukere tegenstander: hij wisselt van wapen, komt dichterbij als hij niets kan raken en duikt na zijn schot weg achter een muurtje.","Hij maakt ook fouten: soms vergeet hij de wind, gooit hij te kort of doet hij iets roekeloos.","Makkelijk, normaal en moeilijk verschillen nu echt. Moeilijk is lastig, maar niet meer onverslaanbaar.","Handgranaat, brandbom, mestbom, vuurwerk en gasfles komen verder. Eerst haalden ze de buren vaak niet.","Het beeld hapert niet meer als de computer nadenkt."]},{versie:"7.2.0",datum:"26 december 2026",tekst:["Acht nieuwe wapens vol vuur en knallen: vuurwerk, brandbom, onkruidbrander, gasfles, knalmat, napalm, grasmaaier en mestbom.","Echt vuur: het brandt een paar beurten, slaat over op meubels en schuttingen, en rookt daarna na.","Kettingreacties: een geraakte auto vliegt in brand en ontploft, en een stankwolk knalt zodra er vuur bij komt.","Onkruidbrander: blijf richten terwijl de vlam eruit komt.","Grotere klappen met een schokgolf.","Richten: de lijn wijst nu altijd recht waar jij wijst, en wordt langer als je meer kracht geeft.","Tijdens de herhaling staan de knoppen niet meer half achter de zwarte strook, en achter het eiland ligt nu water met een oever.","De luchtaanval valt nu netjes in een rij op je doel. Naar links vlogen alle bommen op één plek."]},{versie:"7.1.0",datum:"26 december 2026",tekst:["De gezinnen houden hun wapen nu echt vast: bazooka op de schouder, shotgun in beide handen, granaat klaar om te gooien, voor elke richting een eigen houding.","Rustiger tekenfilmstijl. De straat achter je tuin is kleiner en vager, zodat je beter ziet waar je bent.","In de tuinen staan muurtjes. Ga erachter staan, dan duik je vanzelf weg en krijg je veel minder schade. De computer doet dat ook.","Na een inslag blijft het beeld daar staan tot je zelf gaat lopen. Een zware klap zie je in slow motion.","Sneuvelt er iemand, dan komt er een grafsteen met zijn naam.","Takken en rommel houden je niet meer tegen. Zit je vast in zwaar puin, loop er dan tegenaan en je werkt je erdoorheen.","Laptop: met de pijltjes omhoog en omlaag richt je nu, springen doe je met de spatiebalk. De stippen laten het begin van de echte baan zien."]},{versie:"7.0.0",datum:"26 december 2026",tekst:["Alles is opnieuw getekend: huizen met echte bakstenen en gevulde kamers, een Hollandse wijk met een molen, hoog gras en een bodem met leidingen, stenen en oude troep.","Nieuwe gezinnen met eigen kleren en houdingen.","In de tuin en op straat staan spullen die geld kosten als ze kapotgaan: een auto, caravan, schuurtje, trampoline, barbecue en meer.","Pas op voor de gasfles: raak je die, dan gaat hij de lucht in.","Kleinere, vrolijkere knoppen en balken, zodat je het dak goed ziet.","Een potje dat je in een oudere versie had bewaard, kun je niet verder spelen."]},{versie:"6.3.0",datum:"25 december 2026",tekst:["Online met vrienden: maak een potje, stuur de link via WhatsApp en speel met twee tot vier mensen, ieder op zijn eigen telefoon.","Je ziet de ander live lopen, richten en schieten. Bij elke figuur staat de naam van de speler.","Valt iemand weg, dan doet de computer zijn beurt. Met dezelfde link kom je weer terug in het potje.","Kijk je naar links, dan wijst je wapen nu ook naar links."]},{versie:"6.2.1",datum:"25 december 2026",tekst:["Draaide je de telefoon, dan zag je soms alleen lucht: het speelveld viel onder het scherm. Opgelost.","De camera houdt je figuur nu bij elke zoom goed in beeld.","De wapenknop zit niet meer half achter de vuurknop."]},{versie:"6.2.0",datum:"25 december 2026",tekst:["Speel met een controller (GameSir, Xbox, PlayStation): linkerstick lopen, rechterstick richten, A springen, B salto, R2 of X vasthouden voor kracht en loslaten om te schieten.","L1 en R1 wisselen van wapen, Y opent het wapenmenu, ▲ en ▼ zoomen, Start opent het menu. In menu's kies je met de kruistoetsen en A.","Zoekraket en luchtaanval: met de rechterstick schuif je het doelkruis, R2 kiest. Helikopter: linkerstick sturen, A of R2 laat de bom vallen.","Met een controller (of toetsenbord) verdwijnen de knoppen op het scherm. Raak je het scherm aan, dan komen ze terug."]},{versie:"6.1.1",datum:"24 december 2026",tekst:['Je figuur liep soms vanzelf weg: als je een loopknop vasthield terwijl je beurt eindigde, bleef die "ingedrukt". Opgelost.',"De camera kon blijven hangen (bijvoorbeeld boven in de lucht) als de telefoon het loslaten van een vinger miste. Lopen of springen brengt de camera nu altijd terug naar je figuur."]},{versie:"6.1.0",datum:"23 december 2026",tekst:['De gezinnen praten: met Bobs eigen stemopnames. Ze groeten aan het begin van hun beurt, roepen "Au!" als ze geraakt worden, juichen bij een rake klap, mopperen bij een misser, dreigen met wraak en nemen afscheid als ze af zijn.',"Er praat altijd maar één stem tegelijk. Vrouwen klinken iets hoger, het gezin van Rood net iets anders dan Blauw."]},{versie:"6.0.1",datum:"20 december 2026",tekst:["Wie binnen staat, kan nu naar buiten: je loopt door de voordeur en de nieuwe achterdeur, en met de trap van boven naar beneden. Eerst schoot je bijna altijd je eigen huis kapot.","Zoomen: knijpen zoomt rond je vingers en blijft staan, ook na herladen. Je figuur draait niet meer mee als je gaat knijpen.","De camera kon vastlopen als er puin in de sloot viel. Opgelost."]},{versie:"6.0.0",datum:"20 december 2026",tekst:["De twee huizen zijn terug: twee percelen in de polder, met een sloot aan beide kanten.","Elk huis bestaat uit echte onderdelen: muren, ramen, vloeren, dak, schoorsteen en de inboedel. Een klap maakt brokstukken. Wat nergens meer op rust, stort in. Het puin blijft liggen.","Elk perceel begint op € 400.000. Elke klap kost geld, met prijzen van echte vakmensen (een raam € 900, een stuk dak al snel een paar duizend euro).","Je kunt door een raam schieten: het glas breekt.","Winnen: het hele gezin van de buren is weg, of na 10 rondes heb jij de minste schade."]},{versie:"5.0.0",datum:"20 december 2026",tekst:["Helemaal nieuw: een eiland in 2D-cartoonstijl, van opzij, met heuvels, grotten, zwevende eilandjes, mijnen en olievaten. Water is af.","Laptop: A/D of pijltjes lopen, spatie springen, muis richten, linkermuisknop vasthouden voor kracht en loslaten om te schieten. Rechtermuisknop opent het wapenmenu, 1 tot 5 zet de lont.","Telefoon: knoppen om te lopen en te springen, vinger op het veld om te richten, vuurknop vasthouden voor kracht.","Wapens: bazooka, handgranaat met lont, shotgun (twee schoten), zoekraket, dynamiet, mijn, luchtaanval en een helikopter die je zelf bestuurt.","Na het schieten heb je drie seconden om weg te lopen. Daarna is de ander.","De computer speelt eerlijk met dezelfde regels, en mist op makkelijk veel vaker."]},{versie:"4.2.0",datum:"19 december 2026",tekst:["Besturing zoals in Worms. Links de knoppen om te lopen en te springen, rechts de vuurknop: vasthouden laadt de kracht op, loslaten is gooien.","Laptop: pijltjes links en rechts om te lopen, omhoog en omlaag om het vizier te draaien, spatie vasthouden voor kracht, Enter om te springen, Backspace voor een salto achterover, 1 2 3 voor je kaarten.","Telefoon: sleep met je vinger over het veld om het vizier te draaien. Rondkijken en zoomen met twee vingers.","Luchtaanval: klik of tik eerst het doel aan, dan vuur.","Je mikt weer helemaal zelf: hoek en kracht."]},{versie:"4.1.0",datum:"19 december 2026",tekst:["Nieuwe besturing voor alles: kies een kaart en wijs een plek aan. Laptop: rechtermuisknop is aanvallen. Telefoon: lang drukken, vizier schuiven, loslaten. Lopen: gewoon klikken of tikken.","Je figuur mikt nu zelf op de plek die je aanwijst; alleen de wind kan het nog verpesten.","Walkietalkie: roep een helikopter met vuilnisbakken (stank maakt ziek), een pakketdrone, een wasmachine of het sproeivliegtuigje op. De camera volgt wat er aankomt.","Nieuw: gasfles en robotstofzuiger. De kabouter en de stoeptegel zijn weg.","De huizen staan dichter bij elkaar. Gezinsleden beginnen ook in de tuin, op het schuurtje of op het dak.","Ramen breken als je erdoorheen gooit, dus je kunt vanuit huis naar buiten aanvallen."]},{versie:"4.0.0",datum:"19 december 2026",tekst:["Nieuw spel: Burenruzie. Twee gezinnen in twee huizen naast elkaar, met een schutting ertussen.","Huizen gaan kapot en storten in. Wie in de sloot valt, is af.","Elke beurt krijg je drie kaarten en speel je er één: tuinkabouter, stoeptegel, frikandel speciaal, vuurwerk, koekenpan, verhuisdoos, knokploeg of sproeivliegtuigje.","Tik op de grond om te lopen. Gooien doe je door je figuur te spannen; de koekenpan tik je op een buurman naast je; het vliegtuigje stuur je met een lijn.","Je wint als het hele gezin van de ander met de ambulance is opgehaald, of als zijn naambordje van de gevel valt."]},{versie:"3.0.0",datum:"18 december 2026",tekst:["Vóór het spel kies je je wapens: het pistool heb je altijd, daar kies je er één of twee bij (granaat, bazooka of kanon). Grijze wapens komen later.","Het pistool schiet drie kogels kort na elkaar.","Geen geld en geen winkel meer.","Elke beurt duurt een minuut. Tik op de grond om daarheen te lopen; over een randje springt je strijder vanzelf.","Mikken: zet je vinger op je strijder en trek naar achteren, zoals een katapult. Je ziet de band, de richting en het vizier. Loslaten is schieten.","De camera volgt het schot tot de inslag. Na een flinke treffer zie je een vertraagde herhaling.","Op het veld staan stenen blokken om achter te schuilen.","De computer rent niet meer terug en springt niet meer de hele beurt."]},{versie:"2.0.0",datum:"18 december 2026",tekst:["Nieuw: de actiebeurt. Je bestuurt je strijder 15 seconden lang zelf: rennen, springen, slaan en schieten.","Links een stuurknop: schuiven is lopen, omhoog duwen is springen.","Rechts één grote aanvalsknop met het echte wapen. Tikken mikt vanzelf; vasthouden en schuiven is zelf mikken.","Vijanden slaan terug, duiken weg en de torens schieten op wie te dichtbij komt.","Tussen de beurten kies je een strijder en koop je in het kamp, met plaatjes van de echte voorwerpen."]},{versie:"1.0.0",datum:"18 december 2026",tekst:["Het eerste Beleg: twee kampen, om de beurt een zet.","Vier soorten strijders: ridder, schutter, barbaar en magiër.","Verdien goud en koop een katapult, een blijde, een muur of een extra strijder.","Win door alle strijders van de ander te verslaan of zijn toren neer te halen.","Speel tegen de computer of samen op één telefoon."]}],Ct=zr[0].versie;var rm=["tuin_0","tuin_1","tuin_2","tuin_3","tuin_paal","tuin_schep","tuin_poort","straat_0","straat_1","straat_2"],am=[0,1,2,3].flatMap(i=>[`gevel_${i}_0`,`gevel_${i}_1`,`gevel_${i}_2`]),us=Object.fromEntries([...rm,...am,"kopdak_0","kopdak_1","over_dak","over_balk","over_paal","airco","kist","muurtje_onder","muurtje_boven","dwars_1_0","dwars_1_1","beton","speel_paal","speel_plank"].map(i=>[i,"heel"])),$l=["auto_a","auto_w","busje","zonnepaneel","ladder","trampoline","bbq","gasfles","tuinset","lantaarn","boom","speelauto","glijbaan","parkbank","waterkanon","haag","haag_b","grasrand","grasrand_b"].map(i=>"s_"+i),cs=i=>/^s_haag/.test(i.tex)?9.3:i.soort==="tuinhek"?9.4:/^s_grasrand/.test(i.tex)?9.5:/^s_(boom|parkbank|lantaarn)$/.test(i.tex)?9.6:i.tex==="s_schommel"?14:i.soort==="buiten"?15:12,Zt={s_schommel:5,s_draaimolen:9},Ql={baksteen:[.7,.36,.27],hout:[.66,.44,.24],latten:[.86,.62,.34],haag:[.24,.46,.27],pannen:[.28,.26,.32],beton:[.8,.8,.84],los:[.85,.7,.55],wagen:[.25,.35,.65]},nm=i=>new Promise(e=>new Fa().load(i,t=>{t.colorSpace=ze,t.anisotropy=4,e(t)},void 0,()=>{console.warn("ontbreekt",i);let t=document.createElement("canvas");t.width=t.height=2,e(new Lr(t))})),sm=`attribute vec2 lok; attribute vec3 maat; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat; varying vec2 vWereld;
  void main(){ vUv = uv; vLok = lok; vMaat = maat; vec4 w = modelMatrix * vec4(position, 1.0); vWereld = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`,om=`uniform sampler2D map; uniform sampler2D gaten; uniform float laag; uniform vec2 veld; varying vec2 vUv; varying vec2 vLok; varying vec3 vMaat; varying vec2 vWereld;
  float gat(vec2 p){ vec2 g = textureLod(gaten, p / veld, 0.0).rg; return laag > 1.5 ? g.g : g.r; } // rand en roet alleen uitrekenen als er een gat in de buurt is
  void main(){
    vec4 t = texture2D(map, vUv); vec3 kl = t.rgb; if (t.a < 0.05) discard;
    if (vMaat.z > 1.5) { // stuk dat wegvliegt: rafelige rand
      float r0 = min(vMaat.x - abs(vLok.x), vMaat.y - abs(vLok.y)), q = 0.5 + 0.25 * sin(vLok.x * 1.3 + vLok.y * 0.9 + vMaat.x) + 0.2 * sin(vLok.y * 2.1 - vLok.x * 1.1); if (r0 < q * min(3.0, min(vMaat.x, vMaat.y) * 0.5)) discard; kl *= 0.86;
    } else if (laag > 0.5) {
      if (gat(vWereld) > 0.5) discard;
      vec2 buurt = textureLod(gaten, vWereld / veld, 3.5).rg; if ((laag > 1.5 ? buurt.g : buurt.r) > 0.002) { float dicht = 0.0, ver = 0.0; for (int i = 0; i < 8; i++) { float h = float(i) * 0.7854; vec2 v = vec2(cos(h), sin(h)); dicht += gat(vWereld + v * 2.4); ver += gat(vWereld + v * 7.0); } // verkoolde rand, daarachter roet
      kl = mix(kl, kl * vec3(0.52, 0.45, 0.42), min(1.0, ver / 3.5) * 0.75); kl = mix(kl, vec3(0.10, 0.07, 0.07), min(1.0, dicht / 2.6) * 0.9); }
    } else if (vMaat.z > 0.05) kl *= 1.0 - vMaat.z * (0.34 + 0.16 * sin(vLok.x * 0.17 + 1.0) * sin(vLok.y * 0.23 + 0.6)); // geschroeid
    gl_FragColor = vec4(kl, t.a);
    #include <colorspace_fragment>
  }`;var Ba=class{constructor(e){this.b=e,this.meshes=new Map,this.vlucht=[],this.gatData=new Uint8Array(1320*ne*2),this.gatTex=new hi(this.gatData,1320,ne,nl),this.gatTex.magFilter=wi,this.gatTex.minFilter=rs,this.gatTex.generateMipmaps=!0,this.vuil=!0}gatenVuil(){this.vuil=!0}async laad(){this.tex={};let e=async t=>{this.tex[t]=await nm(`./assets/klei/${t}.webp?v=${Ct}`)};await Promise.all([...Object.keys(us),...$l,...Object.keys(Zt).flatMap(t=>[...Array(12)].map((r,a)=>`${t}_${a}`))].map(e)),this.mat={};for(let t of Object.keys(Zt))this.tex[t]=this.tex[t+"_0"];for(let t of[...Object.keys(us),...$l,...Object.keys(Zt)])this.mat[t]=new Pr({uniforms:{map:{value:this.tex[t]},gaten:{value:this.gatTex},laag:{value:0},veld:{value:new D(1320,ne)}},vertexShader:sm,fragmentShader:om,transparent:!0,depthWrite:!1})}koppel(e){this.wis(),this.spel=e,this.vuil=!0;for(let t of e.bouw.el)this.materiaalVan(t).uniforms.laag.value=Ue(t.mat)?0:Ft[t.mat].hard?2:1}wis(){for(let e of this.meshes.values())this.b.scene.remove(e),e.geometry.dispose();this.meshes.clear();for(let e of this.vlucht)this.b.scene.remove(e.m),e.m.geometry.dispose();this.vlucht=[]}geometrie(e,t){let r=t.w,a=t.h,n=new Ae,s=[],o=[],l=[],h=[],u=-e.w/2+t.u0*e.w,c=-e.h/2+t.v0*e.h,d=-e.w/2+t.u1*e.w,p=-e.h/2+t.v1*e.h,m=us[e.tex],v=!m||m==="heel",x=S=>e.om&&e.soort!=="vloer"?1-S:S,f=Math.cos(e.a),g=Math.sin(e.a),_=e.x*f+e.y*g,y=-e.x*g+e.y*f;for(let[S,w]of[[0,0],[1,0],[1,1],[0,1]]){s.push((S-.5)*r,(w-.5)*a,0),l.push((S-.5)*r,(w-.5)*a),h.push(r/2,a/2,0);let k=u+(d-u)*S,A=c+(p-c)*w;v?o.push(x(t.u0+(t.u1-t.u0)*S),t.v0+(t.v1-t.v0)*w):o.push(m[0]?(_+k)/m[0]:x(k/e.w+.5),m[1]?(y+A)/m[1]:A/e.h+.5)}return n.setAttribute("position",new q(s,3)),n.setAttribute("uv",new q(o,2)),n.setAttribute("lok",new q(l,2)),n.setAttribute("maat",new q(h,3)),n.setIndex([0,1,2,0,2,3]),n}materiaalVan(e){return this.mat[e.tex]||this.mat.beton}teken(e){let t=this.spel;if(!t)return;this.klok=(this.klok||0)+e,this.vaart=Math.max(1,(this.vaart||1)-e*1.2);for(let[n,s]of Object.entries(Zt))this.stand||(this.stand={}),this.stand[n]=(this.stand[n]||0)+e*s*this.vaart*(n==="s_schommel"?.7+Math.abs(t.wind||0):1),this.mat[n].uniforms.map.value=this.tex[`${n}_${Math.floor(this.stand[n])%12}`];let r=t.bouw,a=new Set;if(this.vuil){this.vuil=!1;let n=r.weg,s=this.gatData;for(let o=0;o<n.length;o++)s[o*2]=n[o]&1?255:0,s[o*2+1]=n[o]&2?255:0;this.gatTex.needsUpdate=!0}for(let n of r.delen()){let s=this.meshes.get(n.id);a.add(n.id),s||(s=new pe(this.geometrie(n,{w:n.w,h:n.h,u0:0,v0:0,u1:1,v1:1}),this.materiaalVan(n)),s.renderOrder=cs(n),s.position.set(n.x,n.y,Ue(n.mat)?-1:1),this.b.scene.add(s),this.meshes.set(n.id,s),s.schade=0);let o=Ue(n.mat)?Math.min(1,n.schade/n.sterkte):0;if(Math.abs(o-s.schade)>.02){let l=s.geometry.getAttribute("maat");for(let h=0;h<4;h++)l.setZ(h,o);l.needsUpdate=!0,s.schade=o}}for(let[n,s]of this.meshes)a.has(n)||(this.b.scene.remove(s),s.geometry.dispose(),this.meshes.delete(n));this.vlucht=this.vlucht.filter(n=>(n.t+=e,n.t>=n.duur?(this.b.scene.remove(n.m),n.m.geometry.dispose(),!1):(n.t>n.samen&&n.uit&&(n.vx+=n.uit[0],n.vy+=n.uit[1],n.w+=n.uit[2],n.uit=null),n.vy-=640*e,n.x+=n.vx*e,n.y+=n.vy*e,n.a+=n.w*e,n.m.position.set(n.x,n.y,6),n.m.rotation.z=n.a,n.m.scale.setScalar(Math.min(1,(n.duur-n.t)/(n.duur*.4))),!0)))}stuk(e,t,r,a,n,s,o,l,h=0,u=null){if(this.vlucht.length>140)return;let c=new pe(this.geometrie(e,t),this.materiaalVan(e)),d=c.geometry.getAttribute("maat");for(let p=0;p<4;p++)d.setZ(p,2);c.renderOrder=24,c.position.set(r,a,6),this.b.scene.add(c),this.vlucht.push({m:c,x:r,y:a,vx:n,vy:s,w:o,a:0,t:0,duur:l,samen:h,uit:u})}gruis(e,t,r,a,n){let[s,o,l]=Ql[e];for(let h=0;h<a;h++){let u=Math.random()*6.283,c=40+Math.random()*n,d=.7+Math.random()*.5;this.b.gruisD.zet({x:t,y:r,vx:Math.cos(u)*c,vy:Math.sin(u)*c+70,zw:700,maat:2+Math.random()*4,duur:.8+Math.random()*.7,draai:(Math.random()-.5)*16,r:s*d,g:o*d,b:l*d})}}wolkje(e,t,r,a){let[n,s,o]=Ql[e];for(let l=0;l<a;l++)this.b.stof.zet({x:t+(Math.random()-.5)*24,y:r+(Math.random()-.5)*16,vx:(Math.random()-.5)*30,vy:10+Math.random()*20,maat:10+Math.random()*10,groei:1.6,vervaag:!0,duur:1+Math.random()*.6,r:n*.5+.45,g:s*.5+.42,b:o*.5+.4})}hap({x:e,y:t,r,duw:a,delen:n}){this.vuil=!0;let s=n.reduce((l,h)=>l+h.aantal,0),o=Math.min(26,Math.round(s/70));for(let{id:l,aantal:h}of n){let u=this.spel.bouw.el[l],c=Math.round(o*h/s);this.gruis(u.mat,e,t,Math.min(10,2+c),150+r*3);for(let d=0;d<c;d++){let p=u.mat==="latten"||u.mat==="hout",m=p?4+Math.random()*3:7+Math.random()*4,v=p?11+Math.random()*14:m*.8,x=Math.random()*Math.max(0,1-m/u.w),f=Math.random()*Math.max(0,1-v/u.h),g=u.x+(Math.random()-.5)*u.w,_=Math.max(t-r,Math.min(t+r,u.y+(Math.random()-.5)*u.h)),y=Math.atan2(_-t+12,g-e),S=(.35+Math.random()*.65)*(110+a*.5);this.stuk(u,{w:m,h:v,u0:x,v0:f,u1:Math.min(1,x+m/u.w),v1:Math.min(1,f+v/u.h)},g,_,Math.cos(y)*S,Math.sin(y)*S+90,(Math.random()-.5)*22,.8+Math.random()*.8)}}r>14&&this.wolkje(this.spel.bouw.el[n[0].id].mat,e,t,3)}valt({stukken:e}){this.vuil=!0;let t=Math.max(1,Math.floor(e.length/24));for(let r=0;r<e.length;r+=t){let{id:a,x:n,y:s}=e[r],o=this.spel.bouw.el[a],l=6,h=o.mat==="latten"||o.mat==="hout"?15:7,u=Math.max(0,Math.min(1-l/o.w,(n-o.x)/o.w+.5)),c=Math.max(0,Math.min(1-h/o.h,(s-o.y)/o.h+.5));this.stuk(o,{w:l,h,u0:u,v0:c,u1:u+l/o.w,v1:Math.min(1,c+h/o.h)},n,s,(Math.random()-.5)*60,Math.random()*40,(Math.random()-.5)*9,.8+Math.random()*.5)}}breek({id:e,x:t,y:r,mat:a,vx:n,vy:s}){let o=this.spel.bouw.el[e],l=o.w>60?4:o.w>25?3:2,h=o.h>60?3:2,u=(Math.random()-.5)*3;for(let c=0;c<l;c++)for(let d=0;d<h;d++){let p=o.w/l,m=o.h/h,v=(c+.5)*p-o.w/2,x=(d+.5)*m-o.h/2;this.stuk(o,{w:p,h:m,u0:c/l,v0:d/h,u1:(c+1)/l,v1:(d+1)/h},t+v,r+x,n,s,0,1.1+Math.random()*.7,.16+Math.random()*.08,[v*4+(Math.random()-.5)*120,x*3+Math.random()*90,u+(Math.random()-.5)*16])}o.tex==="s_boom"&&this.gruis("hout",t,r,30,220),this.gruis(a,t,r,12,220),this.wolkje(a,t,r,4)}};var Ha=class extends Ba{async laad(){await super.laad();for(let e in this.mat)this.mat[e]=new Je({map:this.tex[e],transparent:!0});for(let e in this.tex)this.b.renderer.plaat(this.tex[e])}materiaalVan(e){return this.mat[e.tex]||this.mat.beton}koppel(e){this.wis(),this.spel=e,this.schades=new Map,this.b.bak.alles()}stil(){return this.spel.bouw.delen().filter(e=>!Zt[e.tex]).map((e,t)=>({d:e,i:t,laag:cs(e),tex:this.tex[e.tex]||this.tex.beton,om:e.om&&e.soort!=="vloer",schade:Ue(e.mat)?Math.min(1,e.schade/e.sterkte):0})).sort((e,t)=>e.laag-t.laag||(Ue(e.d.mat)?0:1)-(Ue(t.d.mat)?0:1)||e.i-t.i)}raak(e,t=2){this.b.bak.raak(e.x-e.w/2-t,e.y-e.h/2-t,e.x+e.w/2+t,e.y+e.h/2+t)}gatenVuil(){this.b.bak.alles()}hap(e){super.hap(e),this.b.bak.raak(e.x-e.r-9,e.y-e.r-9,e.x+e.r+9,e.y+e.r+9)}valt(e){super.valt(e);for(let t of new Set(e.stukken.map(r=>r.id)))this.raak(this.spel.bouw.el[t])}breek(e){super.breek(e),this.raak(this.spel.bouw.el[e.id])}stuk(e,t,r,a,n,s,o,l,h=0,u=null){if(this.vlucht.length>70)return;let c=new pe(this.geometrie(e,t),this.materiaalVan(e));c.renderOrder=24,c.position.set(r,a,6),this.b.scene.add(c),this.vlucht.push({m:c,x:r,y:a,vx:n,vy:s,w:o,a:0,t:0,duur:l,samen:h,uit:u})}teken(e){let t=this.spel;if(!t)return;this.vaart=Math.max(1,(this.vaart||1)-e*1.2),this.stand=this.stand||{};for(let n in Zt)this.stand[n]=(this.stand[n]||0)+e*Zt[n]*this.vaart*(n==="s_schommel"?.7+Math.abs(t.wind||0):1),this.mat[n].map=this.tex[`${n}_${Math.floor(this.stand[n])%12}`];for(let n of t.bouw.el){if(!Ue(n.mat))continue;let s=n.staat==="vast"?Math.min(1,n.schade/n.sterkte):-1,o=this.schades.get(n.id);if(Zt[n.tex]){let l=this.meshes.get(n.id);if(s<0){l&&(this.b.scene.remove(l),this.meshes.delete(n.id));continue}l||(l=new pe(this.geometrie(n,{w:n.w,h:n.h,u0:0,v0:0,u1:1,v1:1}),this.materiaalVan(n)),l.renderOrder=15.5,l.position.set(n.x,n.y,0),this.b.scene.add(l),this.meshes.set(n.id,l)),s!==o&&l.material.color.setScalar(1-s*.34)}else if(o!==void 0&&Math.abs(s-o)>.02)this.raak(n);else if(o!==void 0)continue;this.schades.set(n.id,s)}let r=this.vlucht,a=0;for(let n=0;n<r.length;n++){let s=r[n];if(s.t+=e,s.t>=s.duur){this.b.scene.remove(s.m);continue}s.t>s.samen&&s.uit&&(s.vx+=s.uit[0],s.vy+=s.uit[1],s.w+=s.uit[2],s.uit=null),s.vy-=640*e,s.x+=s.vx*e,s.y+=s.vy*e,s.a+=s.w*e,s.m.position.set(s.x,s.y,6),s.m.rotation.z=s.a,s.m.scale.setScalar(Math.min(1,(s.duur-s.t)/(s.duur*.4))),r[a++]=s}r.length=a}};var Lt=i=>i<=0?0:i>=1?1:Math.pow(i,.45454545454545453),Ga=i=>i<=0?0:i>=1?255:i*255+.5|0,ui=(i,e,t,r,a)=>((a?0:Ga(r))<<24|Ga(t*r)<<16|Ga(e*r)<<8|Ga(i*r))>>>0;function Va(i,e,t,r){let a=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let l=i.createShader(s);if(i.shaderSource(l,`#version 300 es
precision highp float; precision highp sampler2D;
`+o),i.compileShader(l),!i.getShaderParameter(l,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(l));i.attachShader(a,l)}if(r.forEach((s,o)=>i.bindAttribLocation(a,o,s)),i.linkProgram(a),!i.getProgramParameter(a,i.LINK_STATUS))throw Error(i.getProgramInfoLog(a));let n={};for(let s=0;s<i.getProgramParameter(a,i.ACTIVE_UNIFORMS);s++){let o=i.getActiveUniform(a,s).name;n[o]=i.getUniformLocation(a,o)}return{p:a,u:n}}var ja=class{constructor(){let e=this.domElement=document.createElement("canvas"),t=this.gl=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});this.pr=1,this.platen=new Map,this.lijst=[],this.nr=0,this.opdrachten=0,this.prog=Va(t,"in vec2 p; in vec2 t; in vec4 k; uniform vec4 cam; out vec2 vt; out vec4 vk; void main(){ vt=t; vk=k; gl_Position=vec4(p*cam.xy+cam.zw,0.,1.); }","uniform sampler2D m; in vec2 vt; in vec4 vk; out vec4 o; void main(){ vec4 q=texture(m,vt); o=vec4(q.rgb*vk.rgb,q.a*vk.a); }",["p","t","k"]),this.buf=new ArrayBuffer(24e3*5*4),this.F=new Float32Array(this.buf),this.U=new Uint32Array(this.buf),this.I=new Uint16Array(24e3*2),[this.vao,this.vbo,this.ibo]=this.maakVao(this.buf.byteLength,this.I.byteLength,t.DYNAMIC_DRAW),this.nv=this.ni=0;let r=document.createElement("canvas");r.width=256,r.height=64;let a=r.getContext("2d"),n=a.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"#fff"),n.addColorStop(.5,"rgba(255,255,255,0.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=n,a.fillRect(0,0,64,64),a.fillStyle="#fff",a.beginPath();for(let[s,o]of[[4,10],[20,2],[30,16],[18,30],[3,24]])a.lineTo(72+s,o);a.closePath(),a.fill(),a.beginPath(),a.arc(160,32,30,0,7),a.fill(),a.fillRect(208,8,40,40),this.spul=this.upload(r,{flip:!1,mip:!1}),this.vak={stof:[0,0,64,64],brok:[72,0,104,32],schijf:[130,2,190,62],effen:[226,26,230,30]};for(let s in this.vak)this.vak[s]=this.vak[s].map((o,l)=>o/(l%2?64:256));t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.aniso=t.getExtension("EXT_texture_filter_anisotropic")}maakVao(e,t,r){let a=this.gl,n=a.createVertexArray(),s=a.createBuffer(),o=a.createBuffer();a.bindVertexArray(n),a.bindBuffer(a.ARRAY_BUFFER,s),a.bufferData(a.ARRAY_BUFFER,e,r),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,o),a.bufferData(a.ELEMENT_ARRAY_BUFFER,t,r);for(let[l,h,u,c,d]of[[0,2,a.FLOAT,!1,0],[1,2,a.FLOAT,!1,8],[2,4,a.UNSIGNED_BYTE,!0,16]])a.enableVertexAttribArray(l),a.vertexAttribPointer(l,h,u,c,20,d);return a.bindVertexArray(null),[n,s,o]}setPixelRatio(){}setClearColor(){}setSize(e,t){this.b=e,this.h=t,this.domElement.width=Math.round(e*this.pr),this.domElement.height=Math.round(t*this.pr)}zetMaat(e){this.pr=e,this.setSize(this.b,this.h)}upload(e,{flip:t=!0,mip:r=!0,herhaal:a=!1,t:n=null}={}){let s=this.gl,o=!n;return n=n||s.createTexture(),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,n),this.laatste=null,s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,e),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o&&(s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,a?s.REPEAT:s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,r?s.LINEAR_MIPMAP_NEAREST:s.LINEAR)),r&&s.generateMipmap(s.TEXTURE_2D),n}plaat(e){let t=e&&e.image;if(!t||!t.width)return this.spul;let r=this.platen.get(t);return r?t.getContext&&r.v!==e.version&&(this.upload(t,{mip:!1,t:r.g}),r.v=e.version):(r={g:this.upload(t,{mip:!t.getContext,herhaal:e.wrapS===1e3}),v:e.version},this.platen.set(t,r)),r.g}vergeet(e){let t=this.platen.get(e.image);t&&(this.gl.deleteTexture(t.g),this.platen.delete(e.image))}zet(e){e!==this.tex&&(this.stoot(),this.tex=e)}stoot(){this.ni>this.i0&&this.klus.push(this.tex,this.i0,this.ni-this.i0),this.i0=this.ni}ruim(e,t){(this.nv+e>24e3||this.ni+t>this.I.length)&&this.leeg()}leeg(){this.stoot();let e=this.gl,t=this.klus;if(this.ni){e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo),e.bufferData(e.ARRAY_BUFFER,this.F,e.STREAM_DRAW,0,this.nv*5),e.bufferData(e.ELEMENT_ARRAY_BUFFER,this.I,e.STREAM_DRAW,0,this.ni);for(let r=0;r<t.length;r+=3)e.bindTexture(e.TEXTURE_2D,t[r]),e.drawElements(e.TRIANGLES,t[r+2],e.UNSIGNED_SHORT,t[r+1]*2),this.opdrachten++}t.length=0,this.nv=this.ni=this.i0=0}punt(e,t,r,a,n){let s=this.nv++*5,o=this.F;o[s]=e,o[s+1]=t,o[s+2]=r,o[s+3]=a,this.U[s+4]=n}vier(e){let t=this.I,r=this.ni;t[r++]=e,t[r++]=e+1,t[r++]=e+2,t[r++]=e,t[r++]=e+2,t[r++]=e+3,this.ni=r}vierkant(e,t,r,a,n){this.ruim(4,6);let s=this.nv;this.punt(e-r,t-r,a[0],a[3],n),this.punt(e+r,t-r,a[2],a[3],n),this.punt(e+r,t+r,a[2],a[1],n),this.punt(e-r,t+r,a[0],a[1],n),this.vier(s)}rechthoek(e,t,r,a,n,s,o,l,h,u){this.zet(e),this.ruim(4,6);let c=this.nv;this.punt(t,r,s,o,u),this.punt(a,r,l,o,u),this.punt(a,n,l,h,u),this.punt(t,n,s,h,u),this.vier(c)}vorm(e){let t=e.geometry,r=e.material,a=e.matrixWorld.elements,n=t.attributes.position.array,s=t.attributes.uv&&t.attributes.uv.array,o=t.index&&t.index.array,l=n.length/3,h=r.map;if(!(r.opacity>.003))return;this.zet(h?this.plaat(h):this.spul),this.ruim(l,o?o.length:l);let u=this.nv,c=r.color,d=ui(Lt(c.r),Lt(c.g),Lt(c.b),r.opacity,r.blending===2),p=this.vak.effen,m=1,v=1,x=0,f=0;h&&(m=h.repeat.x,v=h.repeat.y,x=h.offset.x,f=h.offset.y);for(let _=0;_<l;_++){let y=n[_*3],S=n[_*3+1];this.punt(a[0]*y+a[4]*S+a[12],a[1]*y+a[5]*S+a[13],h?s[_*2]*m+x:p[0],h?s[_*2+1]*v+f:p[1],d)}let g=this.I;if(o)for(let _=0;_<o.length;_++)g[this.ni++]=u+o[_];else for(let _=0;_<l;_++)g[this.ni++]=u+_}velen(e){let t=e.instanceMatrix.array,r=e.instanceColor&&e.instanceColor.array,a=e.matrixWorld.elements,n=e.material.color,s=e.material.opacity;e.straal||(e.geometry.computeBoundingSphere(),e.straal=e.geometry.boundingSphere.radius),this.zet(this.spul);for(let o=0;o<e.count;o++){let l=t[o*16]*e.straal;if(l<.05)continue;let h=r?n.r*r[o*3]:n.r,u=r?n.g*r[o*3+1]:n.g,c=r?n.b*r[o*3+2]:n.b;this.vierkant(a[12]+t[o*16+12],a[13]+t[o*16+13],l,this.vak.schijf,ui(Lt(h),Lt(u),Lt(c),s))}}vast(e){let t=this.gl;if(e.vastVan!==e.geometry){e.vastVao&&(t.deleteVertexArray(e.vastVao[0]),t.deleteBuffer(e.vastVao[1]),t.deleteBuffer(e.vastVao[2]));let r=e.geometry,a=r.attributes.position.array,n=r.attributes.uv.array,s=a.length/3,o=new Float32Array(s*5),l=new Uint32Array(o.buffer);for(let h=0;h<s;h++)o[h*5]=a[h*3],o[h*5+1]=a[h*3+1],o[h*5+2]=n[h*2],o[h*5+3]=n[h*2+1],l[h*5+4]=4294967295;e.vastVao=this.maakVao(o,Uint16Array.from(r.index.array),t.STATIC_DRAW),e.vastN=r.index.array.length,e.vastVan=r}this.leeg(),t.bindVertexArray(e.vastVao[0]),t.bindTexture(t.TEXTURE_2D,this.plaat(e.material.map)),t.drawElements(t.TRIANGLES,e.vastN,t.UNSIGNED_SHORT,0),this.opdrachten++,this.tex=null}render(e,t){let r=this.gl,a=this.lijst;e.updateMatrixWorld(),a.length=0;let n=0,s=h=>{if(!h.visible)return;(h.teken||h.isMesh)&&(h.tvNr=n++,a.push(h));let u=h.children;for(let c=0;c<u.length;c++)s(u[c])};s(e),a.sort((h,u)=>h.renderOrder-u.renderOrder||h.matrixWorld.elements[14]-u.matrixWorld.elements[14]||h.tvNr-u.tvNr),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,this.domElement.width,this.domElement.height),r.useProgram(this.prog.p),r.activeTexture(r.TEXTURE0);let o=t.right-t.left,l=t.top-t.bottom;r.uniform4f(this.prog.u.cam,2/o,2/l,-(t.right+t.left)/o,-(t.top+t.bottom)/l),this.klus=this.klus||[],this.opdrachten=0,this.nv=this.ni=this.i0=0,this.tex=null,this.klus.length=0;for(let h=0;h<a.length;h++){let u=a[h];u.teken?u.teken(this,t):u.isInstancedMesh?this.velen(u):u.vast?this.vast(u):this.vorm(u)}this.leeg(),r.bindVertexArray(null)}};var sr=class{constructor(e,t,r,a,n){this.max=Math.round(t*.6),this.d=[],this.add=a,this.brok=r==="brok";let s=new Ze;s.renderOrder=n,s.position.z=n,s.teken=(o,l)=>this.teken(o,l),e.add(s)}zet(e){this.d.length>=this.max&&this.d.shift(),this.d.push({t:0,zw:0,groei:0,draai:0,hoek:Math.random()*6,...e,R:Lt(e.r),G:Lt(e.g),B:Lt(e.b)})}stap(e){let t=this.d,r=0;for(let a=0;a<t.length;a++){let n=t[a];if(n.t+=e,!(n.t>=n.duur)){if(n.vy-=n.zw*e,n.wrijving){let s=1-n.wrijving*e;n.vx*=s,n.vy*=s}n.x+=n.vx*e,n.y+=n.vy*e,n.hoek+=n.draai*e,t[r++]=n}}t.length=r}teken(e,t){let r=this.d,a=e.vak[this.brok?"brok":"stof"];if(r.length){e.zet(e.spul);for(let n=0;n<r.length;n++){let s=r[n],o=s.t/s.duur,l=s.maat*(1+s.groei*o)*(s.krimp?1-o:1)*(s.vervaag?Math.min(1,(1-o)*2.5):1)/2;if(s.x+l<t.left||s.x-l>t.right||s.y+l<t.bottom||s.y-l>t.top)continue;let h=s.helder?Math.pow(1-o*.6,.4545):1,u=ui(s.R*h,s.G*h,s.B*h,1,this.add);if(!this.brok){e.vierkant(s.x,s.y,l,a,u);continue}e.ruim(4,6);let c=Math.cos(s.hoek)*l,d=Math.sin(s.hoek)*l,p=e.nv;e.punt(s.x-c+d,s.y-d-c,a[0],a[3],u),e.punt(s.x+c+d,s.y+d-c,a[2],a[3],u),e.punt(s.x+c-d,s.y+d+c,a[2],a[1],u),e.punt(s.x-c-d,s.y-d+c,a[0],a[1],u),e.vier(p)}}}};var Ke={idle:0,walk0:1,jump:9,fall:10,hurt:11,hold:12,cheer0:13,cheer1:14,fallDown:15,down:16,duck:17,think:18,vlag:19},lm={f03:1.13,f04:1.02,f05:.98,f06:.98,f08:.82,f10:.8,f11:.71,b1:.86,b2:.98,b4:1.04,m1:1.02,m2:.98},Fe=25,hm={familie:["kaars1","spuit","kaars","gooi","houd"],kinderen:["katapult","waterspuit","gooi","houd"],me:["gas","knuppel","gooi","houd"]},Fr=[[2,0],[-2,0],[0,2],[0,-2],[2,2],[-2,2],[2,-2],[-2,-2],[3,0],[-3,0],[0,3],[0,-3]],Wa=(i,e=!1)=>new Promise(t=>new Fa().load(i,r=>{r.colorSpace=ze,r.anisotropy=4,e&&(r.wrapS=wr),t(r)},void 0,()=>{console.warn("ontbreekt",i),t(um())}));function um(){let i=document.createElement("canvas");return i.width=i.height=2,new Lr(i)}function ds(){let r=new Uint8Array(262144),a=(o,l,h)=>{let u=Math.sin(o*127.1+l*311.7+h*74.7)*43758.5453;return u-Math.floor(u)},n=(o,l,h)=>{let u=o/16,c=l/16,d=Math.floor(u),p=Math.floor(c),m=u-d,v=c-p;m=m*m*(3-2*m),v=v*v*(3-2*v);let x=g=>(g%16+16)%16,f=(g,_)=>a(x(g),x(_),h);return(f(d,p)*(1-m)+f(d+1,p)*m)*(1-v)+(f(d,p+1)*(1-m)+f(d+1,p+1)*m)*v};for(let o=0;o<256;o++)for(let l=0;l<256;l++){let h=(o*256+l)*4,u=l/16,c=o/16,d=Math.floor(u),p=Math.floor(c),m=9,v=9;for(let x=-1;x<=1;x++)for(let f=-1;f<=1;f++){let g=d+f,_=p+x,y=(g%16+16)%16,S=(_%16+16)%16,w=g+.1+a(y,S,3)*.8,k=_+.1+a(y,S,4)*.8,A=Math.hypot(u-w,c-k);A<m?(v=m,m=A):A<v&&(v=A)}r[h]=n(l,o,1)*255,r[h+1]=n(l,o,2)*255,r[h+2]=Math.min(1,(v-m)*2)*255,r[h+3]=Math.min(1,m)*255}let s=new hi(r,256,256,Na);return s.wrapS=s.wrapT=wr,s.magFilter=s.minFilter=wi,s.needsUpdate=!0,s}function be(i,e,t,r="midden",a={}){let n=new Rt(e,t);return r==="onder"&&n.translate(0,t/2,0),new pe(n,new Je({map:i,transparent:!0,depthWrite:!1,...a}))}var Xa=class{constructor(e){this.houder=e,this.renderer=new ja,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=ze,this.renderer.setClearColor(0,0),e.appendChild(this.renderer.domElement),this.scene=new cl,this.camera=new Kl(-1,1,1,-1,-100,100),this.camera.position.z=50,this.cam={x:1320/2,y:350,zicht:900,doelX:1320/2,doelY:350,doelZicht:900,schud:0,snel:3},this.klok=0,this.figuren=new Map,this.schoten=new Map,this.objecten=new Map,this.toestellen=new Map,this.effecten=[],window.addEventListener("resize",()=>this.maat()),this.maat()}async laad(e=()=>{}){var s;let t=["wijk","ver","grond","gras","dax","p_kogel","p_ei","p_gas","p_rubber","heli_wiek","boem_0","boem_1","boem_2","wolk_0","wolk_1","vlam_0","vlam_1","vlam_2","vleugel","w_pakje","w_oliebol","w_legblok","w_fontein_1","w_fontein_2",...new Set(Object.values(Y).map(o=>o.beeld).filter(Boolean))],r=0,a=o=>Wa(`./assets/klei/${o}.webp?v=${Ct}`,/^(wijk|ver|gras)$/.test(o)).then(l=>(e(++r/(t.length+1)),l)),n=await Promise.all(t.map(a));await((s=document.fonts)==null?void 0:s.load("60px Knal").catch(()=>{})),this.tex=Object.fromEntries(t.map((o,l)=>[o,n[l]])),e(1),this.stof=new sr(this.scene,700,"stof",!1,30),this.gloed=new sr(this.scene,500,"stof",!0,31),this.gruisD=new sr(this.scene,500,"brok",!1,29),this.huis=new Ha(this),await this.huis.laad(),this.maakAchtergrond(),this.maakRand()}async laadFiguren(e){await Promise.all([...new Set(e)].flatMap(t=>["fig_"+t,"arm_"+t]).filter(t=>!this.tex[t]).map(async t=>{this.tex[t]=await Wa(`./assets/klei/${t}.webp?v=${Ct}`)}))}maat(){let e=this.houder.clientWidth||innerWidth,t=this.houder.clientHeight||innerHeight;this.renderer.setSize(e,t,!1),Object.assign(this.renderer.domElement.style,{width:e+"px",height:t+"px"}),this.b=e,this.h=t,this.aspect=e/t,this.standaardZicht=e<t?320:620}koppel(e){this.ontkoppel(),this.spel=e,this.maakVeld(e.grond,dr(e.zaad).hoogte),this.maakGras(),this.huis.koppel(e);for(let t of e.eenheden)t.dood||this.maakFiguur(t);this.jetObj=null,this.cam.doelZicht=this.standaardZicht}ontkoppel(){for(let e of this.figuren.values())this.scene.remove(e.groep);for(let e of[this.schoten,this.objecten,this.toestellen]){for(let t of e.values())this.scene.remove(t);e.clear()}this.figuren.clear();for(let e of this.effecten)this.scene.remove(e.mesh);this.effecten=[],this.grasMesh&&(this.scene.remove(this.grasMesh),this.grasMesh.geometry.dispose()),this.veldMesh&&(this.scene.remove(this.veldMesh,this.achterMesh),this.hoogteTex.dispose(),this.veldTex.dispose(),this.achterTex.dispose());for(let e of[this.vizier,this.doelObj,this.hagelObj])e&&(e.visible=!1)}vulVeld(e,t,r,a,n){let s=this.veldData;for(let o=Math.max(0,t);o<=Math.min(1319,a);o++){let l=0;for(let h=999;h>=Math.max(0,r);h--){let u=h*1320+o,c=e[u];if(l=c?Math.min(31,l+1):0,h>n)continue;s[u*4]=c?255:0,s[u*4+1]=c*100,s[u*4+2]=l*8;let d=0;if(c)for(let[p,m]of Fr){let v=o+p,x=h+m;v>=0&&v<1320&&x>=0&&x<1e3&&!e[x*1320+v]&&d++}s[u*4+3]=d*255/Fr.length}}}maakVeld(e,t){this.hoogte=t;let r=new hi(Float32Array.from(t),1320,1,Ua,Da);r.magFilter=r.minFilter=lt,r.needsUpdate=!0,this.hoogteTex=r,this.veldData=new Uint8Array(1320*1e3*4),this.vulVeld(e,0,0,1319,999);let a=new hi(this.veldData,1320,1e3,Na);a.magFilter=a.minFilter=wi,a.generateMipmaps=!1,a.needsUpdate=!0,this.veldTex=a;let n=new Uint8Array(1320*1e3),s=90,o=new Int16Array(1320*1e3),l=new Int16Array(1320*1e3),h=new Int16Array(1320*1e3),u=new Int16Array(1320*1e3);for(let f=0;f<1320;f++){let g=999;for(let _=999;_>=0;_--){let y=_*1320+f;g=e[y]?0:g+1,o[y]=g}g=999;for(let _=0;_<1e3;_++){let y=_*1320+f;g=e[y]?0:g+1,l[y]=g}}for(let f=0;f<1e3;f++){let g=999;for(let _=0;_<1320;_++){let y=f*1320+_;g=e[y]?0:g+1,h[y]=g}g=999;for(let _=1319;_>=0;_--){let y=f*1320+_;g=e[y]?0:g+1,u[y]=g}}for(let f=0;f<e.length;f++)n[f]=e[f]||o[f]<s&&l[f]<s&&h[f]<s&&u[f]<s?255:0;let c=new hi(n,1320,1e3,Ua);c.magFilter=c.minFilter=wi,c.generateMipmaps=!1,c.needsUpdate=!0,this.achterTex=c;let d={masker:{value:a},org:{value:c},bodem:{value:this.tex.grond},hoogte:{value:r},ruisT:{value:this.ruisT||(this.ruisT=ds())},maat:{value:new D(1320,1e3)}},p="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",m=`uniform sampler2D masker, org, bodem, hoogte, ruisT; uniform vec2 maat; varying vec2 vUv;
      vec4 rt(vec2 p){ return texture2D(ruisT, p / 16.0); }
      vec3 grond(vec2 p, out float d){ d = texture2D(hoogte, vec2(vUv.x, 0.5)).r - p.y; float x = p.x < 1000.0 ? p.x : 2000.0 - p.x; return texture2D(bodem, vec2(x / 1000.0, 1.0 - clamp(d, 1.0, 214.0) / 216.0)).rgb; }`,v=`#define SCH ${326 .toFixed(1)}
#define PARK1 ${nt[1].toFixed(1)}
#define PADX ${Ci.toFixed(1)}
#define RUB0 ${Ut[0].toFixed(1)}
#define RUB1 ${Ut[1].toFixed(1)}
`+m+`
      float m1(vec2 p){ return texture2D(masker, p / maat).r; }
      void main(){
        vec2 p = vUv * maat; vec4 inf = texture2D(masker, vUv);
        float v = 0.0; for (int i = 0; i < 12; i++) { float h = float(i) * 0.5236; v += m1(p + vec2(cos(h), sin(h)) * (i % 2 == 0 ? 2.6 : 1.3)); } v /= 12.0;
        float a = smoothstep(0.42, 0.55, v); if (a < 0.02) discard;
        float diep = inf.b * 31.875, rand = inf.a, steen = smoothstep(0.5, 0.9, inf.g * 255.0 / 200.0), d; vec3 kl = grond(p, d);
        // steen: betonnen fundering en stoep (boven), grijze keien (diep)
        float n = rt(p / 3.0).r * 0.6 + rt(p / 1.3).g * 0.4; vec3 beton = mix(vec3(0.36, 0.38, 0.46), vec3(0.47, 0.49, 0.57), n); // tegels
        // tuin: grijze tegels met om de paar een gele band; speelveld: groene rubbervloer; parkeerplaats: klinkers met een blauwe streep
        float tegel = 12.0; if (p.x < SCH + 38.0) { if (p.x > 88.0 && mod(floor(p.x / 12.0), 6.0) < 1.0) beton = mix(beton, vec3(0.66, 0.55, 0.36), 0.75); }
        else if (p.x > PARK1 && p.x < PADX) { tegel = 400.0; if (d < 9.0) beton = mix(vec3(0.20, 0.42, 0.27), vec3(0.27, 0.52, 0.33), n); if (min(p.x - RUB0, RUB1 - p.x) < 9.0 && d < 9.0) beton = mix(vec3(0.44, 0.38, 0.36), vec3(0.52, 0.45, 0.42), n); }
        else { tegel = 7.0; beton = mix(vec3(0.42, 0.34, 0.34), vec3(0.54, 0.43, 0.41), n) * (0.9 + 0.2 * fract(sin(floor(p.x / 7.0) * 12.9) * 43758.5)); if (p.x < PARK1 && p.x > PARK1 - 7.0) beton = vec3(0.24, 0.42, 0.78); }
        if (d < 9.0) beton *= 0.55 + 0.45 * smoothstep(0.0, 1.0, abs(fract(p.x / tegel) - 0.5) * tegel * 2.0 - 0.6);
        vec3 kei = mix(vec3(0.24, 0.21, 0.32), vec3(0.34, 0.31, 0.42), smoothstep(0.3, 0.7, rt(p / 26.0).r)) * (0.9 + rt(p / 5.0).g * 0.2); // rots van klei: effen en rond
        kl = mix(kl, d < 40.0 ? beton : kei, steen); kl *= 1.0 - 0.45 * (1.0 - abs(steen - 0.5) * 2.0);
        kl *= 0.62 + 0.38 * smoothstep(0.0, 7.0, diep) + 0.55 * (1.0 - smoothstep(0.0, 1.6, diep)); // licht randje bovenop, schaduw eronder
        kl *= 1.0 - 0.55 * smoothstep(0.2, 0.6, rand) * step(2.0, diep);
        gl_FragColor = vec4(kl, a);
        #include <colorspace_fragment>
      }`,x=new Rt(1320,1e3);x.translate(1320/2,1e3/2,0),this.veldMesh=new pe(x,new Pr({uniforms:d,vertexShader:p,fragmentShader:v,transparent:!0})),this.veldMesh.position.z=0,this.veldMesh.renderOrder=10,this.scene.add(this.veldMesh),this.achterMesh=new pe(x,new Pr({uniforms:d,vertexShader:p,transparent:!0,depthWrite:!1,fragmentShader:m+`void main(){ vec2 p = vUv * maat; float a = smoothstep(0.3, 0.6, texture2D(org, vUv).r); if (a < 0.02) discard; float d; vec3 kl = grond(p, d) * 0.34; gl_FragColor = vec4(kl, a);
        #include <colorspace_fragment>
      }`})),this.achterMesh.position.z=-1,this.achterMesh.renderOrder=9,this.scene.add(this.achterMesh)}werkVeldBij(e,t){let r=this.vuil,a={x0:Math.floor(t.x0)-3,y0:Math.floor(t.y0)-34,x1:Math.ceil(t.x1)+3,y1:Math.ceil(t.y1)+3};this.vuil=r?{x0:Math.min(r.x0,a.x0),y0:Math.min(r.y0,a.y0),x1:Math.max(r.x1,a.x1),y1:Math.max(r.y1,a.y1)}:a}spoelVeld(){if(!this.vuil||!this.spel)return;let e=this.vuil;this.vuil=null,this.vulVeld(this.spel.grond,e.x0,e.y0,e.x1,e.y1),this.veldTex.needsUpdate=!0,this.maakGras()}maakGras(){let e=this.spel.grond,t=5,r=[],a=[],n=[],s=l=>{let h=this.hoogte[l];return h>-420&&e[(h-1)*1320+l]===1};for(let l=0;l+t<1320;l+=t){if(!s(l)||!s(l+t))continue;let h=r.length/3,u=this.hoogte[l],c=this.hoogte[l+t],d=v=>{let x=0;for(;x<4&&s(Math.max(0,v-(x+1)*3))&&s(Math.min(1319,v+(x+1)*3));)x++;return x/4},p=d(l),m=d(l+t);r.push(l,u-7,0,l+t,c-7,0,l+t,c-3+13*m,0,l,u-3+13*p,0),a.push(l/320,0,(l+t)/320,0,(l+t)/320,1,l/320,1),n.push(h,h+1,h+2,h,h+2,h+3)}let o=new Ae;if(o.setAttribute("position",new q(r,3)),o.setAttribute("uv",new q(a,2)),o.setIndex(n),this.grasMesh){this.grasMesh.geometry.dispose(),this.grasMesh.geometry=o,this.grasMesh.parent||this.scene.add(this.grasMesh);return}this.grasMesh=new pe(o,new Je({map:this.tex.gras,transparent:!0,depthWrite:!1})),this.grasMesh.position.z=8,this.grasMesh.renderOrder=22,this.grasMesh.frustumCulled=!1,this.scene.add(this.grasMesh)}maakAchtergrond(){let e=(t,r,a,n,s)=>{t.repeat.set(s,3),t.offset.y=-2;let o=be(t,r*s,a*3,"onder");return o.geometry.translate(0,-a*2,0),o.position.z=n,o.renderOrder=n+5,o.frustumCulled=!1,this.scene.add(o),o};this.lagen=[{m:e(this.tex.ver,770,175,-40,9),px:.85,py:.6,y:196},{m:e(this.tex.wijk,720,146,-36,9),px:.62,py:.35,y:138}]}maakRand(){let e=new pe(new Rt(1320*5,900),new Je({color:5064038}));e.position.set(1320/2,-449,-2),e.renderOrder=7,this.scene.add(e);for(let t of[-1,1]){let r=be(this.tex.grond,1e3,170,"onder");r.scale.x=t,r.position.set(t<0?-500:1820,0,-2),r.renderOrder=8,this.scene.add(r);let a=new pe(new Rt(1e3,8),new Je({color:10725304}));a.position.set(t<0?-500:1820,166,-1),a.renderOrder=9,this.scene.add(a)}}stapLucht(e){var l,h,u;let t=this.spel,r=Math.min(1,(((t==null?void 0:t.beurtNr)||1)-1)/14);this.laat=((l=this.laat)!=null?l:r)+(r-((h=this.laat)!=null?h:r))*Math.min(1,e*.6);let a=this.nacht||(this.nacht=document.getElementById("nacht"));if(a&&Math.abs(((u=this.laatGezet)!=null?u:-1)-this.laat)>.004){a.style.opacity=this.laat,this.laatGezet=this.laat;for(let c of this.lagen||[])c.m.material.color.setRGB(.8-this.laat*.3,.7-this.laat*.26,.84-this.laat*.2)}if(this.verre||(this.verre=[]),Math.random()<e*(.25+this.laat*1.9)){let c=this.camera.right-this.camera.left,d=this.camera.top-this.camera.bottom;this.verre.push({x:this.camera.left+Math.random()*c,y0:250,y:this.camera.top-d*(.1+Math.random()*.3),t:0,k:[[1,.35,.3],[1,.82,.35],[.4,.95,.55],[.5,.7,1],[1,.5,.85]][Math.floor(Math.random()*5)],r:c*(.045+Math.random()*.05)})}if(!this.verreObj){let d=new za(new nr(1,8),new Je({transparent:!0,depthWrite:!1,opacity:.95}),900);d.instanceColor=new Tr(new Float32Array(900*3),3),d.frustumCulled=!1,d.renderOrder=-37,d.position.z=-45,this.scene.add(d),this.verreObj=d,this.verreM=new ie,this.verreK=new me}let n=0,s=this.verreM,o=(c,d,p,m,v)=>{n>=900||(s.makeScale(p,p,1).setPosition(c,d,0),this.verreObj.setMatrixAt(n,s),this.verreObj.setColorAt(n++,this.verreK.setRGB(m[0]*v,m[1]*v,m[2]*v)))};for(let c of this.verre){if(c.t+=e,c.t<.6){let m=c.t/.6;for(let v=0;v<5;v++)o(c.x,c.y0+(c.y-c.y0)*(m-v*.03),c.r*.03*(1-v*.15),c.k,1);continue}let d=(c.t-.6)/1.5,p=1-(1-d)**3;for(let m=0;m<26;m++)for(let v=0;v<4;v++){let x=m/26*6.283,f=c.r*p*(1-v*.16*(1-d));d<.92&&o(c.x+Math.cos(x)*f,c.y+Math.sin(x)*f-c.r*.25*d*d,c.r*(v?.014:.03)*(1-d*.8),c.k,1)}}this.verre=this.verre.filter(c=>c.t<2.1),this.verreObj.count=n,this.verreObj.instanceMatrix.needsUpdate=!0,this.verreObj.instanceColor.needsUpdate=!0}maakFiguur(e){let t=lm[e.fig]||1,r=(_,y,S)=>{let w=(this.tex[_]||this.tex.w_pakje).clone();return w.needsUpdate=!0,w.repeat.set(1/y,1/S),w},a=r("fig_"+e.fig,5,4),n=be(a,2.4*Fe,2.7*Fe,"onder");n.geometry.translate(0,-.12*Fe,0),n.renderOrder=20,n.position.z=5;let s=new li;s.add(n),s.position.set(e.x,e.y,0);let o=r("arm_"+e.fig,3,2),l=new li,h=be(o,3.6*Fe,2.4*Fe,"onder");h.geometry.translate(0,-.12*Fe,0),h.renderOrder=20,o.offset.set(0,.5),l.add(h);let u=r("arm_"+e.fig,3,2),c=be(u,3.6*Fe,2.4*Fe,"onder"),d=1.08*t*Fe;c.geometry.translate(0,-.12*Fe-d,0),c.renderOrder=22;let p=new li;p.position.y=d,p.add(c),l.add(p),l.position.z=5,l.visible=!1,s.add(l);let m=document.createElement("canvas");m.width=512,m.height=150;let v=new Lr(m);v.colorSpace=ze;let x=be(v,64,18.75);x.renderOrder=60,x.position.set(0,60,8),s.add(x);let f=be(this.tex.w_cobra,16,16);f.renderOrder=21,f.visible=!1,p.add(f),this.scene.add(s);let g={e,groep:s,lijf:n,tex:a,mik:l,at:u,arm:p,maat:t,hoog:(e.fig==="f08"?2.45:1.9)*t*Fe,label:x,c:m,wapen:f,frame:-1,hpGetekend:-1,flits:0,loopT:0};return this.figuren.set(e.id,g),this.tekenLabel(g),g}tekenLabel(e){let t=e.c.getContext("2d"),r=e.e;t.clearRect(0,0,512,150),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="58px Knal, ui-rounded, system-ui, sans-serif",t.lineWidth=18,t.strokeStyle=["#173f8f","#94201a"][r.team],t.strokeText(r.naam,256,54,480),t.fillStyle="#ffffff",t.fillText(r.naam,256,54,480),e.naamB=Math.max(120,Math.min(480,t.measureText(r.naam).width)+24)/8;let a=Math.max(0,Math.min(1,r.hp/r.max));t.fillStyle="#2b1d12",t.beginPath(),t.roundRect(176,104,160,34,17),t.fill(),a>0&&(t.fillStyle=a>.5?"#7ed33d":a>.25?"#f5b52e":"#ee4b35",t.beginPath(),t.roundRect(183,111,Math.max(20,146*a),20,10),t.fill()),e.label.material.map.needsUpdate=!0,e.hpGetekend=r.hp}vergroot(){return Math.max(1,Math.min(1.9,36*this.cam.zicht/(46*this.b)))}zetNamen(){let e=Math.max(.8,2*this.cam.zicht/this.b),t=17*e,r=[];for(let a of[...this.figuren.values()].filter(n=>n.label.visible&&n.groep.visible).sort((n,s)=>n.e.x-s.e.x)){let n=a.k||1,s=a.e.y+a.hoog*n-1+9.4*e,o=a.naamB*e;for(let l=0;l<8;l++){let h=r.find(u=>Math.abs(u.x-a.e.x)<(u.b+o)/2&&Math.abs(u.y-s)<t*.98);if(!h)break;s=h.y+t}r.push({x:a.e.x,y:s,b:o}),a.label.scale.set(e/n,e/n,1),a.labelY=a.labelY===void 0?s-a.e.y:a.labelY+(s-a.e.y-a.labelY)*.2,a.label.position.y=(a.labelY+(a.wip||0))/n}}zetFrame(e,t){e.frame!==t&&(e.frame=t,e.tex.offset.set(t%5/5,1-(Math.floor(t/5)+1)/4))}verwijderFiguur(e){let t=this.figuren.get(e);t&&(this.scene.remove(t.groep),this.figuren.delete(e))}stapWeg(e,t){var c;let r=e.e;if(e.mik.visible=e.label.visible=!1,e.lijf.visible=!0,e.dood=(e.dood||0)+t,e.lijf.rotation.z=0,e.lijf.scale.set(r.kijk,1,1),e.lijf.position.set(0,0,5),e.dood>8){e.groep.visible=!1;return}if(e.dood<1.1){this.zetFrame(e,Ke.down),e.wegX=Math.max(24,Math.min(1296,r.x)),e.wegY=this.spel.opGrond(r.x,r.y+6),e.groep.position.set(r.x,e.wegY,0),(c=e.vleugels)==null||c.forEach(d=>{d.visible=!1});return}e.vleugels||(e.vleugels=[-1,1].map(d=>{let p=be(this.tex.vleugel,38*e.maat,33.4*e.maat,"onder");return p.geometry.translate(17.5*e.maat,-13*e.maat,0),p.renderOrder=19,p.kant=d,e.groep.add(p),p}));let a=e.dood-1.1,n=Math.min(1,a/.4),s=n<1?n*(1.7-.7*n):1,o=Math.max(0,a-.45),l=Math.sin(a*12.5),h=Math.sin(a*1.7)*.13;e.wegY+=(Math.min(1,o*1.6)*62+Math.max(0,-Math.cos(a*12.5))*34*Math.min(1,o))*t,e.groep.position.set(e.wegX+Math.sin(o*1.7)*16,e.wegY,0),e.lijf.rotation.z=-h,this.zetFrame(e,o>0?Ke.jump:Ke.idle);let u=Math.min(1,(8-e.dood)*.8);e.lijf.material.opacity=u,e.lijf.renderOrder=40;for(let d of e.vleugels)d.visible=!0,d.renderOrder=39,d.material.transparent=!0,d.material.opacity=u,d.position.set(d.kant*2.5*e.maat,29*e.maat,4),d.scale.set(d.kant*s*(.86+.14*Math.abs(l)),s*(1-.18*Math.max(0,-l)),1),d.rotation.z=d.kant*(.12+l*.62)-h;if(a<t*1.5)for(let d=0;d<14;d++){let p=Math.random()*6.283;this.stof.zet({x:e.wegX,y:e.wegY+26,vx:Math.cos(p)*50,vy:Math.sin(p)*40,maat:6,groei:1.5,vervaag:!0,duur:.6,r:1,g:1,b:1})}Math.random()<t*5&&this.stof.zet({x:e.groep.position.x+(Math.random()-.5)*50*e.maat,y:e.wegY+20,vx:(Math.random()-.5)*24,vy:-16-Math.random()*14,maat:3+Math.random()*2,vervaag:!0,duur:1.6,r:1,g:.99,b:.95})}herstelFiguren(){var e;for(let[t,r]of this.figuren)this.spel.eenheden.includes(r.e)||this.verwijderFiguur(t);for(let t of this.spel.eenheden){if(t.dood)continue;let r=this.figuren.get(t.id);r||(r=this.maakFiguur(t)),r.e=t,r.groep.visible=!0,r.groep.position.set(t.x,t.y,0),r.lijf.material.opacity=1,r.lijf.renderOrder=20,r.dood=0,(e=r.vleugels)==null||e.forEach(a=>{a.visible=!1}),this.tekenLabel(r)}this.werkVeldBij(this.spel.grond,{x0:0,y0:0,x1:1319,y1:999}),this.spoelVeld()}effect(e,t,r,a,n,s,o=35,l={}){let h=e.clone();h.needsUpdate=!0,h.repeat.set(1/t,1);let{beweeg:u,...c}=l,d=be(h,n,n,"midden",c);d.position.set(r,a,o),d.renderOrder=o,this.scene.add(d),this.effecten.push({mesh:d,tex:h,frames:t,t:0,duur:s,...l.beweeg})}nat({x:e,y:t,klein:r}){for(let a=0;a<(r?5:34);a++){let n=Math.random()*Math.PI,s=40+Math.random()*(r?90:230);this.stof.zet({x:e,y:t,vx:Math.cos(n)*s,vy:Math.sin(n)*s+30,zw:620,maat:3+Math.random()*6,duur:.7,r:.5+Math.random()*.3,g:.82,b:1})}}klodders(e,t,r,[a,n,s],o=260){for(let l=0;l<r;l++)this.gruisD.zet({x:e,y:t,vx:(Math.random()-.5)*o,vy:Math.random()*o*.9,zw:700,maat:3+Math.random()*5,duur:1.1,draai:4,r:a,g:n,b:s})}ontploffing({x:e,y:t,wapen:r,straal:a}){let n=a>30;if(this.huis&&(this.huis.vaart=Math.min(7,(this.huis.vaart||1)+a/14)),r==="stinkbom")return this.klodders(e,t,26,[.36,.5,.14]);if(r==="ei"){this.klodders(e,t,8,[1,.98,.9],200),this.klodders(e,t,7,[1,.72,.1],150);return}if(r==="ballon")return this.cam.schud=Math.max(this.cam.schud,4),this.nat({x:e,y:t});if(r==="katapult"||r==="rubber"){this.plof(e,t,a*1.6,"wolk_0",.4),this.klodders(e,t,12,[.95,.85,.35],220),this.cam.schud=Math.max(this.cam.schud,r==="katapult"?5:1);return}if(r==="traangas"||r==="gasbus"){this.plof(e,t,60,"wolk_1",.6);return}if(["goud","knetter","vlinder","palm","splitter"].includes(r)){this.gloed.zet({x:e,y:t,vx:0,vy:0,maat:260,krimp:!0,duur:.4,r:1,g:.9,b:.7}),this.cam.schud=Math.max(this.cam.schud,5),r==="vlinder"&&this.bloem(e,t,190);return}if(r==="fladder"){this.gloed.zet({x:e,y:t,vx:0,vy:0,maat:46,krimp:!0,duur:.25,r:.6,g:.9,b:1});return}if(r==="gloei"||r==="palmster"||r==="bolster"){this.gloed.zet({x:e,y:t,vx:0,vy:0,maat:30,krimp:!0,duur:.3,r:1,g:.6,b:.2});return}if(r==="reus"&&this.bloem(e,t+20,420,1.5),r==="bol"){this.gloed.zet({x:e,y:t,vx:0,vy:0,maat:270,krimp:!0,duur:.4,r:1,g:.9,b:.7}),this.cam.schud=Math.max(this.cam.schud,14),this.ring(e,t,190),this.bloem(e,t,470,1.6),this.bloem(e,t,260,1.2);return}if(["ster","rotje","kerstboom","kaarsbal","knet","split","waaierster","fontein"].includes(r)){let s=["ster","waaierster","knet","split"].includes(r)?8:20;this.gloed.zet({x:e,y:t,vx:0,vy:0,maat:r==="ster"?24:55,krimp:!0,duur:.18,r:1,g:.8,b:.4}),["ster","waaierster","knet","split"].includes(r)||this.plof(e,t,34,"boem_"+Math.floor(Math.random()*3),.28);for(let o=0;o<s;o++){let l=Math.random()*Math.PI,h=40+Math.random()*170;this.gloed.zet({x:e,y:t,vx:Math.cos(l)*h,vy:Math.sin(l)*h,zw:330,maat:4+Math.random()*3,krimp:!0,duur:.4+Math.random()*.4,r:1,g:.6,b:.2})}return}n&&(this.gloed.zet({x:e,y:t,vx:0,vy:0,maat:a*5,krimp:!0,duur:.22,r:1,g:.92,b:.7}),this.ring(e,t,a*3.2)),this.plof(e,t+a*.2,a*(n?3.6:3),"boem_"+Math.floor(Math.random()*3),n?.62:.4);for(let s=0;s<(n?9:3);s++)this.plof(e+(Math.random()-.5)*a*1.6,t+Math.random()*a,a*(.8+Math.random()*.8),"wolk_"+s%2,1.3+Math.random()*.8,{vy:25+Math.random()*25,vx:(Math.random()-.5)*30,wacht:.12+Math.random()*.2});for(let s=0;s<Math.min(60,10+a*1.2);s++){let o=Math.random()*Math.PI,l=(.4+Math.random())*a*7,h=Math.random()<.25;this.gruisD.zet({x:e,y:t,vx:Math.cos(o)*l,vy:Math.sin(o)*l+80,zw:760,maat:3+Math.random()*(n?7:4),duur:1.1+Math.random()*.6,draai:(Math.random()-.5)*14,r:h?.42:.6,g:h?.68:.38,b:h?.26:.24})}for(let s=0;s<(n?26:8);s++){let o=Math.random()*Math.PI*2,l=Math.random()*a*6;this.gloed.zet({x:e,y:t,vx:Math.cos(o)*l,vy:Math.sin(o)*l+60,zw:300,maat:3+Math.random()*5,krimp:!0,duur:.5+Math.random()*.6,helder:!0,r:1,g:.7,b:.25})}this.cam.schud=Math.max(this.cam.schud,Math.min(16,a*.3))}plof(e,t,r,a,n,{vx:s=0,vy:o=0,wacht:l=0}={}){let h=be(this.tex[a],r,r,"midden",{});h.material.transparent=!0,h.position.set(e,t,13),h.rotation.z=Math.random()*6.28,h.renderOrder=a[0]==="b"?36:34,h.visible=!1,this.scene.add(h),this.effecten.push({mesh:h,tex:{dispose(){}},frames:1,t:-l,duur:n,plof:!0,vx:s,vy:o})}woef(e){let t=this.figuren.get(e.id),r=(t==null?void 0:t.richt)!==void 0?e.kijk>0?t.richt:Math.PI-t.richt:e.kijk>0?.4:2.74,a=e.x+Math.cos(r)*16,n=e.y+18+Math.sin(r)*16;this.gloed.zet({x:a,y:n,vx:0,vy:0,maat:120,krimp:!0,duur:.3,r:1,g:.75,b:.35});for(let s=0;s<26;s++){let o=r+Math.PI+(Math.random()-.5)*.9,l=80+Math.random()*260;this.gloed.zet({x:a,y:n,vx:Math.cos(o)*l,vy:Math.sin(o)*l,zw:120,wrijving:2,maat:5+Math.random()*8,krimp:!0,duur:.35+Math.random()*.4,r:1,g:.6,b:.2})}for(let s=0;s<6;s++)this.plof(a-Math.cos(r)*s*6,n-Math.sin(r)*s*6,22+Math.random()*16,"wolk_"+s%2,.9+Math.random()*.5,{vx:-Math.cos(r)*60,vy:14});this.cam.schud=Math.max(this.cam.schud,4)}bloem(e,t,r,a=1,n=0){let s=[[1,.3,.25],[1,.85,.3],[.4,1,.5],[.5,.65,1],[1,.45,.8]],o=s[Math.floor(Math.random()*5)],l=s[Math.floor(Math.random()*5)],h=44;for(let u=0;u<h;u++){let c=u/h*6.283,d=r*(u%2?1:.6),p=u%2?o:l;this.gloed.zet({x:e,y:t,vx:Math.cos(c)*d,vy:Math.sin(c)*d,zw:70,wrijving:1.2,maat:6*a,krimp:!0,duur:1+Math.random()*.4,r:p[0],g:p[1],b:p[2]})}}ring(e,t,r){let a=new pe(this.ringGeo||(this.ringGeo=new Yt(.86,1,48)),new Je({color:16777215,transparent:!0,depthWrite:!1}));a.position.set(e,t,12),a.renderOrder=37,this.scene.add(a),this.effecten.push({mesh:a,tex:{dispose(){},offset:{}},frames:1,t:0,duur:.42,ring:r})}tekenZones(e){var u,c;let t=this.spel,r=this.camera.left-60,a=this.camera.right+60;for(let d of t.zones||[]){if(d.x<r||d.x>a)continue;let p=m=>Math.random()<m*e;if(d.soort==="vuur"){let m=.65+d.leeft*.16;p(9)&&this.gloed.zet({x:d.x+(Math.random()-.5)*12,y:d.y+6,vx:(Math.random()-.5)*14,vy:40+Math.random()*50,maat:4+Math.random()*4,krimp:!0,duur:.6+Math.random()*.5,r:1,g:.55,b:.15}),p(3)&&this.gloed.zet({x:d.x,y:d.y+8,vx:0,vy:0,maat:46*m,krimp:!0,duur:.5,r:.5,g:.2,b:.05}),p(2.5)&&this.stof.zet({x:d.x,y:d.y+24,vx:(t.wind||0)*24+(Math.random()-.5)*8,vy:30+Math.random()*16,maat:9,groei:2.4,vervaag:!0,duur:2,r:.25,g:.22,b:.26})}else if(d.soort==="rook")p(2.2*d.leeft/3+.5)&&this.stof.zet({x:d.x+(Math.random()-.5)*8,y:d.y+2,vx:(t.wind||0)*22,vy:20+Math.random()*12,maat:6,groei:3,vervaag:!0,duur:2.8,r:.3,g:.29,b:.28});else if(d.soort==="gas"){if(p(16)){let m=Math.random()*6.28,v=Math.sqrt(Math.random())*d.r*.8,x=Math.random()*.1;this.stof.zet({x:d.x+Math.cos(m)*v,y:d.y+Math.sin(m)*v*.6,vx:Math.cos(m+1.6)*9+(t.wind||0)*14,vy:6,maat:15+Math.random()*12,groei:1.4,vervaag:!0,duur:1.5,r:.82+x,g:.88+x,b:.74+x})}}else if(d.soort==="mest"&&p(20)){let m=Math.random()*6.28,v=Math.sqrt(Math.random())*d.r*.8,x=Math.random()*.12;this.stof.zet({x:d.x+Math.cos(m)*v,y:d.y+Math.sin(m)*v*.7,vx:Math.cos(m+1.6)*9,vy:Math.sin(m+1.6)*7+4,maat:19+Math.random()*12,groei:.5,vervaag:!0,duur:1.7,r:.28+x,g:.46+x,b:.08})}}{let d=(t.zones||[]).filter(p=>p.soort==="vuur");for(this.vlammen||(this.vlammen=[]);this.vlammen.length<d.length;){let p=be(this.tex.vlam_0,17,25,"onder");p.renderOrder=24,this.scene.add(p),this.vlammen.push(p)}this.vlammen.forEach((p,m)=>{let v=d[m];if(p.visible=!!v,!v)return;let x=(.62+v.leeft*.16)*(1+.1*Math.sin(this.klok*11+v.x));p.material.map=this.tex["vlam_"+Math.floor(this.klok*9+v.x)%3],p.position.set(v.x,v.y-2,9),p.scale.set(x*(v.x%2?1:-1),x,1)})}let n=(u=t.beurt)==null?void 0:u.straal,s=n&&t.actief();if(!s)return;let o=Math.cos(n.hoek),l=Math.sin(n.hoek),h=(c=n.ver)!=null?c:100;for(let d=0;d<9;d++){let p=330+Math.random()*90,m=(Math.random()-.5)*.16;this.gloed.zet({x:s.x+o*24,y:s.y+21+l*24,vx:Math.cos(n.hoek+m)*p,vy:Math.sin(n.hoek+m)*p+14,maat:6+Math.random()*7,groei:1.6,vervaag:!0,duur:Math.min(.4,(h+16)/p)*(.75+Math.random()*.3),r:1,g:.35+Math.random()*.4,b:.1})}}hagel({x0:e,y0:t,x1:r,y1:a}){this.hagelObj||(this.hagelObj=new pe(new Rt(1,2.2),new Je({color:16774048,transparent:!0,depthWrite:!1})),this.hagelObj.geometry.translate(.5,0,0),this.hagelObj.renderOrder=50,this.scene.add(this.hagelObj));let n=this.hagelObj;n.visible=!0,n.position.set(e,t,9),n.scale.x=Math.hypot(r-e,a-t),n.rotation.z=Math.atan2(a-t,r-e),n.material.opacity=1,this.hagelT=.18,this.gloed.zet({x:e,y:t,vx:0,vy:0,maat:22,krimp:!0,duur:.12,r:1,g:.9,b:.5})}plons({x:e,groot:t}){var r,a;for(let n=0;n<(t?40:16);n++){let s=150+Math.random()*(t?360:200),o=Math.PI/2+(Math.random()-.5)*1.1;this.stof.zet({x:e+(Math.random()-.5)*12,y:(a=(r=this.spel)==null?void 0:r.water)!=null?a:-400,vx:Math.cos(o)*s,vy:Math.sin(o)*s,zw:700,maat:4+Math.random()*5,duur:1,r:.85,g:.95,b:1})}}toonVizier(e,t,r,a=null){if(!this.vizier){let m=new li,v=(y,S=1)=>new Je({color:y,transparent:!0,opacity:S,depthWrite:!1}),x=new li;x.add(new pe(new Yt(7,10,24),v(16777215))),x.add(new pe(new Yt(4,6,24),v(14697786)));for(let y=0;y<4;y++){let S=new pe(new Rt(6,2.4),v(14697786)),w=y*Math.PI/2;S.position.set(Math.cos(w)*13,Math.sin(w)*13,0),S.rotation.z=w,x.add(S)}let f=new za(new nr(1.6,10),v(16777215,.92),16);f.frustumCulled=!1;let g=new za(new nr(1,16),new Je({transparent:!0,depthWrite:!1}),16);g.frustumCulled=!1,g.instanceColor=new Tr(new Float32Array(48),3);let _=new li;_.add(new pe(new Yt(6.4,8.8,24),v(2825490,.55)),new pe(new Yt(7,8.2,24),v(16766046,.95)),new pe(new nr(1.8,12),v(16766046,.95))),m.add(f,g,_,x),m.traverse(y=>y.renderOrder=55),this.scene.add(m),this.vizier={g:m,kruis:x,stip:f,balk:g,oud:_}}let n=this.vizier,s=e.x,o=e.y+18,l=75,h=new ie,u=new me;n.g.visible=!0,n.g.position.z=12;let c=l+r*165,d=Math.cos(t),p=Math.sin(t);if(n.kruis.position.set(s+d*c,o+p*c,0),n.oud.visible=!!a,a){let m=l+a.kracht*165;n.oud.position.set(s+Math.cos(a.hoek)*m*e.kijk,o+Math.sin(a.hoek)*m,0)}for(let m=0;m<16;m++){let v=20+m*11,f=v<c-14?1.25:.001;h.makeScale(f,f,1).setPosition(s+d*v,o+p*v,0),n.stip.setMatrixAt(m,h)}n.stip.instanceMatrix.needsUpdate=!0;for(let m=0;m<16;m++){let v=m/15,x=20+v*(c-36),f=r>.02?1.6+v*4.2*(.4+r*.6):.001;h.makeScale(f,f,1).setPosition(s+d*x,o+p*x,.5),n.balk.setMatrixAt(m,h),u.setHSL(.16-v*r*.16,1,.55),n.balk.setColorAt(m,u)}n.balk.instanceMatrix.needsUpdate=!0,n.balk.instanceColor.needsUpdate=!0}noot(e){let t=[[1,.8,.3],[1,.45,.6],[.5,.85,1]][Math.floor(Math.random()*3)];for(let[r,a,n]of[[0,0,8],[4,8,4]])this.stof.zet({x:e.x+14*e.kijk+r,y:e.y+44+a,vx:10*e.kijk,vy:22,maat:n,vervaag:!0,duur:1.3,r:t[0],g:t[1],b:t[2]})}toonGepakt(e,t){let r=this.tex[t==="levens"?"w_oliebol":Y[t].beeld]||this.tex.w_pakje,a=r.image,n=Math.max(a.width,a.height),s=be(r.clone(),34*a.width/n,34*a.height/n);s.material.map.needsUpdate=!0,s.renderOrder=61,s.position.set(e.x,e.y+96,14),this.scene.add(s),(this.zweef||(this.zweef=[])).push({m:s,t:0,y:e.y+96})}stapZweef(e){if(this.zweef)for(let t of[...this.zweef]){t.t+=e;let r=Math.min(1,t.t*5);t.m.scale.set(r,r,1),t.m.position.y=t.y+t.t*26,t.m.material.transparent=!0,t.m.material.opacity=Math.min(1,(2-t.t)*2),t.t>2&&(this.scene.remove(t.m),this.zweef.splice(this.zweef.indexOf(t),1))}}toonDoel(e,t){if(!this.doelObj){let r=new li,a=n=>new Je({color:n,transparent:!0,depthWrite:!1});r.add(new pe(new Yt(12,16,32),a(16777215)),new pe(new Yt(5,8,24),a(14697786)));for(let n=0;n<4;n++){let s=new pe(new Rt(10,3),a(14697786)),o=n*Math.PI/2;s.position.set(Math.cos(o)*22,Math.sin(o)*22,0),s.rotation.z=o,r.add(s)}r.traverse(n=>n.renderOrder=56),this.scene.add(r),this.doelObj=r}this.doelObj.visible=!0,this.doelObj.position.set(e,t,13),this.doelObj.rotation.z=this.klok*1.5}verbergRichten(){this.vizier&&(this.vizier.g.visible=!1),this.doelObj&&(this.doelObj.visible=!1)}kijkMaat(){var r;let e=this.houder.clientWidth,t=this.houder.clientHeight;!e||!t||e===this.b&&t===this.h||(this.maat(),(r=this.opMaat)==null||r.call(this))}teken(e){var p,m,v;this.kijkMaat(),this.klok+=e;let t=this.spel;if(this.spoelVeld(),t){let x=t.actief();for(let[f,g]of this.figuren){let _=g.e;if(g.groep.position.x+=(_.x-g.groep.position.x)*Math.min(1,e*30),g.groep.position.y+=(_.y-g.groep.position.y)*Math.min(1,e*30),g.lijf.scale.x=_.kijk,_.hp!==g.hpGetekend&&this.tekenLabel(g),_.dood){this.stapWeg(g,e);continue}let y=this.vergroot();g.lijf.parent.scale.set(y,y,1),g.k=y,g.flits=Math.max(0,g.flits-e);let S;g.flits>0?S=Ke.hurt:_.vliegt?S=_.vy>0?Ke.jump:Ke.fall:g.loopt?(g.loopT+=e*12,S=1+Math.floor(g.loopT)%8):g.juich?S=Math.floor(this.klok*4)%2?Ke.cheer0:Ke.cheer1:x===_&&g.richt!==void 0?S=Ke.hold:S=_.fig==="f09"&&((p=t.beurt)==null?void 0:p.fase)!=="na"?Math.floor(this.klok*2.6+_.id)%4===3?0:Math.floor(this.klok*2.6+_.id)%2?Ke.cheer0:Ke.cheer1:Ke.idle,_.fig==="f09"&&Math.random()<e*.5&&!_.vliegt&&this.noot(_),this.zetFrame(g,S);{let A=Math.hypot(_.vx,_.vy);_.vliegt&&g.flits>.35&&A>160&&(g.tuimel=Math.sign(_.vx||1)*-Math.min(14,5+A/60)),_.vliegt&&g.tuimel?g.rol=(g.rol||0)+g.tuimel*e:(g.vloog&&(g.deuk=g.tuimel?1:.55),g.tuimel=0,g.rol=0),g.vloog=_.vliegt,g.deuk=Math.max(0,(g.deuk||0)-e*4.5);let E=g.rol||0,R=Math.sin(g.deuk*Math.PI)*.32;g.lijf.rotation.z=E,g.lijf.position.x=Math.sin(E)*19,g.lijf.position.y=19-Math.cos(E)*19,g.lijf.scale.y=1-R,g.lijf.scale.x=_.kijk*(1+R*.8),g.tuimel&&this.zetFrame(g,Ke.hurt)}let w=x===_&&g.richt!==void 0&&!_.vliegt&&g.flits<=0,k=0;if(w){let A=Y[g.wapenNaam]||{},E=hm[t.teams[_.team].soort],R=Math.max(0,E.indexOf(A.arm))+1;g.at.offset.set(R%3/3,R>2?0:.5);let L=A.arm==="gooi",P=L||A.arm==="houd",j=L?g.richt*.3:A.arm==="houd"&&!["schiet","straal"].includes(A.soort)||A.arm==="knuppel"?0:g.richt;if(g.arm.rotation.z+=(j-g.arm.rotation.z)*Math.min(1,e*24),g.wapen.visible=P,P){let F=this.tex[A.beeld];if(g.wapen.material.map!==F){g.wapen.material.map=F;let z=F.image.width/F.image.height,Z={cobra:20,reus:24,shell:19,vuurpijl:27,fontein:22,random:21,ballon:17,worst:18,drone:28}[g.wapenNaam]||17;g.wapen.geometry.dispose(),g.wapen.geometry=new Rt(z>1?Z:Z*z,z>1?Z/z:Z)}g.wapen.position.set((L?-4:13)*g.maat,(L?19:1)*g.maat,.5),g.wapen.rotation.z=g.wapenNaam==="vuurpijl"?-.9:0}}else!g.loopt&&!_.vliegt&&!g.juich&&g.flits<=0?(g.dekT>this.klok||(g.dekT=this.klok+.3,g.dek=t.dekking(_)),g.dek&&!(x===_&&t.beurt.fase==="actie")&&(k=g.dek,this.zetFrame(g,Ke.duck),g.lijf.scale.x=k)):g.dekT=0;g.mik.visible=w,g.lijf.visible=!w,g.mik.scale.x=_.kijk,g.label.visible=!0,g.wip=x===_&&t.beurt.fase!=="na"?Math.sin(this.klok*5)*2.5:0}for(let[f,g]of this.schoten)t.schoten.includes(f)||(this.scene.remove(g),this.schoten.delete(f));this.zetNamen(),this.stapZweef(e);for(let f of t.schoten){let g=this.schoten.get(f);if(!g){let S=f.wapen,w={cobra:["w_cobra",11,21],reus:["w_reus",25,32],goud:["w_knetter",17,23],knetter:["w_knetter",17,23],vlinder:["w_knetter",17,23],palm:["w_knetter",17,23],splitter:["w_knetter",17,23],fontein:["w_fontein",16,27],random:["w_random",20,22],keukenmeid:["w_keukenmeid",23,23],ratelband:["w_rol",26,13],melkbus:["w_melkbus",19,23],kerstboom:["w_kerstboom",19,34],vuurpijl:["w_vuurpijl",21,27],stinkbom:["w_stink",17,22],taart:["w_taart",26,22],katapult:["p_kogel",11,11],ballon:["w_ballon",16,20],ei:["p_ei",9,11],traangas:["p_gas",20,15],gasbus:["p_gas",20,15],flits:["w_flits",14,17],dronebom:["w_ballon",18,22]}[S];g=w?be(this.tex[w[0]],w[1],w[2]):new Ze,g.renderOrder=25,g.position.z=7,this.scene.add(g),this.schoten.set(f,g)}g.position.set(f.x,f.y,7);let _=[[1,.25,.2],[1,.8,.2],[.3,.95,.4],[.4,.55,1]][f.kleur||0],y=(S,w,k,[A,E,R],L=14)=>{for(let P=0;P<S;P++)this.gloed.zet({x:f.x+(Math.random()-.5)*4,y:f.y+(Math.random()-.5)*4,vx:(Math.random()-.5)*L,vy:(Math.random()-.5)*L,maat:w,krimp:!0,duur:k,r:A,g:E,b:R})};if(f.wapen==="ster"||f.wapen==="waaierster"||f.wapen==="split")y(1,5,.55,_),y(1,9,.12,_);else if(f.wapen==="gloei")Math.random()<.8&&this.gloed.zet({x:f.x,y:f.y,vx:0,vy:0,maat:5,krimp:!0,duur:1.5,r:1,g:.62,b:.16}),y(1,9,.12,[1,.85,.45]);else if(f.wapen==="palmster")this.gloed.zet({x:f.x,y:f.y,vx:0,vy:0,maat:9,krimp:!0,duur:1.1,r:1,g:.78,b:.35}),y(1,16,.12,_);else if(f.wapen==="bolster")this.gloed.zet({x:f.x,y:f.y,vx:0,vy:0,maat:8,krimp:!0,duur:.8,r:_[0],g:_[1],b:_[2]}),y(1,13,.12,[1,1,.9]);else if(f.wapen==="knet")y(1,8,.12,[1,1,.9]),Math.random()<.5&&y(1,3,.3,_,160);else if(f.wapen==="fladder")y(1,14,.1,_),y(1,6,.35,_,20);else if(f.wapen==="keukenmeid")g.rotation.z=Math.atan2(f.vy,f.vx)-.87,y(3,8,.6,[1,.8,.3],60),Math.random()<.4&&this.stof.zet({x:f.x,y:f.y,vx:0,vy:8,maat:5,groei:2,vervaag:!0,duur:.8,r:.95,g:.93,b:.9});else if(f.wapen==="kaarsbal")y(2,7,.5,_,30),y(1,20,.1,_),y(1,9,.1,[1,1,.9]);else if(f.wapen==="vuurpijl"){let S=Math.atan2(f.vy,f.vx);g.rotation.z=S-.9;let w=f.x-Math.cos(S)*13,k=f.y-Math.sin(S)*13;for(let A=0;A<6;A++){let E=Math.random();this.gloed.zet({x:w-Math.cos(S)*E*16,y:k-Math.sin(S)*E*16,vx:(Math.random()-.5)*90-f.vx*.22,vy:(Math.random()-.5)*90-f.vy*.22,zw:120,maat:6+Math.random()*8,krimp:!0,duur:.35+Math.random()*.55,r:1,g:.5+Math.random()*.4,b:.15})}this.gloed.zet({x:w,y:k,vx:0,vy:0,maat:34,krimp:!0,duur:.1,r:1,g:.85,b:.5}),Math.random()<.5&&this.stof.zet({x:w,y:k,vx:0,vy:10,maat:7,groei:2.4,vervaag:!0,duur:1.1,r:.93,g:.91,b:.88})}else f.stil?f.wapen==="taart"&&Math.random()<.7&&y(1,5,.4,_,90):(g.rotation.z-=e*8*Math.sign(f.vx||1),f.wapen==="kerstboom"?y(1,11,.4,[1,.5,.12],40):["cobra","melkbus","taart","reus","goud","knetter","vlinder","palm","splitter","fontein","random","ratelband"].includes(f.wapen)&&Math.random()<.6?y(1,4,.3,[1,.8,.3],40):(f.wapen==="traangas"||f.wapen==="gasbus")&&this.stof.zet({x:f.x,y:f.y,vx:0,vy:8,maat:6,groei:2,vervaag:!0,duur:.8,r:.86,g:.92,b:.78}))}for(let f of t.objecten){let g=this.objecten.get(f.id);if(!g){if(f.soort==="pakket"){g=be(this.tex[f.inhoud==="levens"?"w_oliebol":"w_pakje"],24,21,"onder");let _=be(this.tex.w_drone,46,28,"onder");_.position.set(0,13,.1),_.renderOrder=19,g.add(_),g.drone=_}else if(f.soort==="dax"){let _=this.tex.dax.clone();_.needsUpdate=!0,_.repeat.set(1/4,1/3),g=be(_,2.4*Fe,1.8*Fe,"onder"),g.geometry.translate(0,-.12*Fe,0)}else if(f.soort==="charge"){let _=t.eenheden.find(w=>w.id===f.van),y=this.tex["fig_"+_.fig].clone();y.needsUpdate=!0,y.repeat.set(1/5,1/4),g=be(y,2.4*Fe,2.7*Fe,"onder"),g.geometry.translate(0,-.12*Fe,0);let S=be(this.tex.w_charge,25,30,"onder");S.position.set(12,6,.2),S.renderOrder=19,g.add(S)}else f.soort==="fontein"?g=be(this.tex[f.kleur?"w_fontein_"+f.kleur:"w_fontein"],20,34,"onder"):g=be(this.tex.w_rol,34,16,"onder");g.renderOrder=18,this.scene.add(g),this.objecten.set(f.id,g)}if(g.visible=!f.weg,g.position.set(f.x,f.y-1,6),f.soort==="pakket")!f.parachute&&g.drone.visible&&(g.drone.weg=0),f.parachute?(g.rotation.z=Math.sin(this.klok*2+f.id)*.06,g.drone.visible=!0):(g.rotation.z=0,g.drone.visible&&(g.drone.weg+=e,g.drone.position.y+=160*e,g.drone.position.x+=60*e,g.drone.weg>2.5&&(g.drone.visible=!1)));else if(f.soort==="dax"){let _=f.vliegt?10:Math.floor(this.klok*14)%6;g.material.map.offset.set(_%4/4,1-(Math.floor(_/4)+1)/3),g.scale.x=f.kijk,!f.vliegt&&Math.random()<.3&&this.stof.zet({x:f.x-f.kijk*18,y:f.y+3,vx:-f.kijk*40,vy:16,maat:5,groei:1.5,vervaag:!0,duur:.5,r:.8,g:.76,b:.7})}else if(f.soort==="charge"){let _=1+Math.floor(this.klok*14)%8;g.material.map.offset.set(_%5/5,1-(Math.floor(_/5)+1)/4),g.scale.x=f.kijk}else if(f.soort==="fontein"&&!f.weg&&!f.vliegt){let _=[[1,.75,.3],[.45,.75,1],[.45,1,.5]][f.kleur||0];for(let y=0;y<6;y++){let S=1.57+(Math.random()-.5)*.9,w=150+Math.random()*170;this.gloed.zet({x:f.x,y:f.y+22,vx:Math.cos(S)*w+(t.wind||0)*40,vy:Math.sin(S)*w,zw:330,maat:3.5+Math.random()*3.5,krimp:!0,duur:.7+Math.random()*.6,r:_[0],g:_[1],b:_[2]})}Math.random()<.3&&this.gloed.zet({x:f.x,y:f.y+30,vx:0,vy:0,maat:90,krimp:!0,duur:.3,r:_[0]*.35,g:_[1]*.35,b:_[2]*.35})}else f.soort==="rol"&&(g.rotation.z=Math.sin(this.klok*40+f.x)*.25)}for(let[f,g]of this.toestellen)t.vliegers.includes(f)||(this.scene.remove(g),this.toestellen.delete(f));for(let f of t.vliegers){let g=this.toestellen.get(f);if(!g){if(g=f.soort==="vliegtuig"?be(this.tex.w_heli,116,58):be(this.tex.w_drone,66,40),f.soort==="vliegtuig"){let _=be(this.tex.heli_wiek,92,8);_.position.set(-14,27,.1),_.renderOrder=46,g.add(_),g.wiek=_}g.renderOrder=45,this.scene.add(g),this.toestellen.set(f,g)}g.visible=!(f.wacht>0),g.position.set(f.x,f.y,15),f.soort==="vliegtuig"?(g.scale.x=-f.richting,g.rotation.z=-f.richting*.1,g.wiek.scale.x=Math.cos(this.klok*34)):(g.rotation.z=f.kantel,g.position.y+=Math.sin(this.klok*9)*1.2)}{let f=t.jet;if(f&&!(f.wacht>0))for(let g=0;g<30;g++){let _=Math.random(),y=Math.max(90,Math.abs(f.x-f.x0)*.22),S=f.x0+(f.x-f.x0)*_,w=f.y0+(f.y-f.y0)*_+4*y*_*(1-_),k=2+_*9;this.stof.zet({x:S+(Math.random()-.5)*k,y:w+(Math.random()-.5)*k,vx:(f.x-f.x0)*.5,vy:-30*_,maat:7+Math.random()*7+_*5,vervaag:!0,duur:.22,r:.62+Math.random()*.3,g:.86,b:1})}}(m=this.hagelObj)!=null&&m.visible&&(this.hagelT-=e,this.hagelObj.material.opacity=Math.max(0,this.hagelT/.18),this.hagelT<=0&&(this.hagelObj.visible=!1))}for(let x=this.effecten.length-1;x>=0;x--){let f=this.effecten[x];f.t+=e;let g=f.t/f.duur;if(g>=1){this.scene.remove(f.mesh),f.tex.dispose(),this.effecten.splice(x,1);continue}if(f.plof){if(g<0)continue;let y=g<.25?.35+.65*Math.sin(g*6.283):1+(g-.25)*.15;f.mesh.visible=!0,f.mesh.scale.set(y,y,1),f.mesh.position.x+=f.vx*e,f.mesh.position.y+=f.vy*e,f.mesh.material.opacity=Math.min(1,(1-g)*2.6);continue}if(f.ring){let y=f.ring*(1-(1-g)*(1-g));f.mesh.scale.set(y,y,1),f.mesh.material.opacity=.7*(1-g);continue}let _=f.frame!==void 0?f.frame:Math.min(f.frames-1,Math.floor(g*f.frames));f.tex.offset.x=_/f.frames,f.vy&&(f.mesh.position.y+=f.vy*e,f.mesh.position.x+=(f.vx||0)*e,f.mesh.scale.setScalar(1+g*.6)),f.vervaag&&(f.mesh.material.opacity=.85*(1-g))}(v=this.huis)==null||v.teken(e),t&&this.tekenZones(e),this.stapLucht(e),this.stof.stap(e),this.gloed.stap(e),this.gruisD.stap(e);let r=this.cam,a=1-Math.exp(-e*(r.snel||3));for(let[x,f]of[["x","doelX"],["y","doelY"],["zicht","doelZicht"]])Number.isFinite(r[f])||(r[f]=Number.isFinite(r[x])?r[x]:x==="zicht"?this.standaardZicht:x==="x"?1320/2:300),Number.isFinite(r[x])||(r[x]=r[f]);r.zicht+=(r.doelZicht-r.zicht)*a;let n=r.zicht/2,s=n/this.aspect,o=64*r.zicht/this.b*.5+s*.26,l=Math.min(0,170-175*r.zicht/this.b),h=n*2>=1320?1320/2:Math.max(n,Math.min(1320-n,r.doelX)),u=Math.max(s+l,Math.min(1100-s,r.doelY+o));r.x+=(h-r.x)*a,r.y+=(u-r.y)*a,r.schud*=Math.exp(-e*7);let c=n*2>=1320?1320/2:Math.max(n,Math.min(1320-n,r.x+(Math.random()-.5)*r.schud)),d=r.y+(Math.random()-.5)*r.schud;Object.assign(this.camera,{left:c-n,right:c+n,top:d+s,bottom:d-s}),this.camera.updateProjectionMatrix();for(let x of this.lagen||[])x.m.position.set(c*x.px+180,x.y+(d-260)*x.py,x.m.position.z);this.renderer.render(this.scene,this.camera)}naarWereld(e,t){return{x:this.camera.left+e/this.b*(this.camera.right-this.camera.left),y:this.camera.top-t/this.h*(this.camera.top-this.camera.bottom)}}naarScherm(e,t){return{x:(e-this.camera.left)/(this.camera.right-this.camera.left)*this.b,y:(this.camera.top-t)/(this.camera.top-this.camera.bottom)*this.h}}};var ci=3,Br=i=>i.toFixed(1),eh="in vec2 p; uniform vec4 vak; uniform vec4 uvv; uniform vec2 maat; out vec2 w; out vec2 vt; void main(){ w=vak.xy+p*vak.zw; vt=uvv.xy+p*uvv.zw; gl_Position=vec4(w/maat*2.-1.,0.,1.); }",cm=`uniform sampler2D masker, org, bodem, hoogte, ruisT; uniform vec2 maat; uniform float achter; in vec2 w; in vec2 vt; out vec4 o;
#define SCH ${Br(326)}
#define PARK1 ${Br(nt[1])}
#define PADX ${Br(Ci)}
#define RUB0 ${Br(Ut[0])}
#define RUB1 ${Br(Ut[1])}
vec4 rt(vec2 p){ return texture(ruisT,p/16.); }
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
float m1(vec2 p){ return texture(masker,p/maat).r; }
void main(){ vec2 p=w; vec4 inf=texture(masker,p/maat); float d=texelFetch(hoogte,ivec2(clamp(int(p.x),0,${1319}),0),0).r-p.y, xx=p.x<1000.?p.x:2000.-p.x; vec3 kl=lin(texture(bodem,vec2(xx/1000.,1.-clamp(d,1.,214.)/216.)).rgb);
  if(achter>.5){ float a=smoothstep(.3,.6,texture(org,p/maat).r); if(a<.02) discard; o=vec4(pow(kl*.34,vec3(1./2.2))*a,a); return; }
  float v=0.; for(int i=0;i<12;i++){ float h=float(i)*.5236; v+=m1(p+vec2(cos(h),sin(h))*(i%2==0?2.6:1.3)); } v/=12.; float a=smoothstep(.42,.55,v); if(a<.02) discard;
  float diep=inf.b*31.875, rand=inf.a, steen=smoothstep(.5,.9,inf.g*255./200.), n=rt(p/3.).r*.6+rt(p/1.3).g*.4; vec3 beton=mix(vec3(.36,.38,.46),vec3(.47,.49,.57),n); float tegel=12.;
  if(p.x<SCH+38.){ if(p.x>88.&&mod(floor(p.x/12.),6.)<1.) beton=mix(beton,vec3(.66,.55,.36),.75); }
  else if(p.x>PARK1&&p.x<PADX){ tegel=400.; if(d<9.) beton=mix(vec3(.20,.42,.27),vec3(.27,.52,.33),n); if(min(p.x-RUB0,RUB1-p.x)<9.&&d<9.) beton=mix(vec3(.44,.38,.36),vec3(.52,.45,.42),n); }
  else { tegel=7.; beton=mix(vec3(.42,.34,.34),vec3(.54,.43,.41),n)*(.9+.2*fract(sin(floor(p.x/7.)*12.9)*43758.5)); if(p.x<PARK1&&p.x>PARK1-7.) beton=vec3(.24,.42,.78); }
  if(d<9.) beton*=.55+.45*smoothstep(0.,1.,abs(fract(p.x/tegel)-.5)*tegel*2.-.6);
  vec3 kei=mix(vec3(.24,.21,.32),vec3(.34,.31,.42),smoothstep(.3,.7,rt(p/26.).r))*(.9+rt(p/5.).g*.2);
  kl=mix(kl,d<40.?beton:kei,steen); kl*=1.-.45*(1.-abs(steen-.5)*2.); kl*=.62+.38*smoothstep(0.,7.,diep)+.55*(1.-smoothstep(0.,1.6,diep)); kl*=1.-.55*smoothstep(.2,.6,rand)*step(2.,diep);
  o=vec4(pow(clamp(kl,0.,1.),vec3(1./2.2))*a,a); }`,dm=`uniform sampler2D map, gaten; uniform float laag, schade; uniform vec2 maat; uniform vec4 vak; in vec2 w; in vec2 vt; out vec4 o;
float gat(vec2 p){ vec2 g=texture(gaten,p/maat).rg; return laag>1.5?g.g:g.r; }
void main(){ vec4 t=texture(map,vt); if(t.a<.05) discard; vec3 kl=pow(t.rgb/t.a,vec3(2.2));
  if(laag>.5){ if(gat(w)>.5) discard; float dicht=0.,ver=0.; for(int i=0;i<8;i++){ float h=float(i)*.7854; vec2 v=vec2(cos(h),sin(h)); dicht+=gat(w+v*2.4); ver+=gat(w+v*7.); } kl=mix(kl,kl*vec3(.52,.45,.42),min(1.,ver/3.5)*.75); kl=mix(kl,vec3(.10,.07,.07),min(1.,dicht/2.6)*.9); }
  else if(schade>.05){ vec2 l=w-vak.xy-vak.zw*.5; kl*=1.-schade*(.34+.16*sin(l.x*.17+1.)*sin(l.y*.23+.6)); }
  o=vec4(pow(kl,vec3(1./2.2))*t.a,t.a); }`,qa=class{constructor(e){this.T=e;let t=this.gl=e.gl;this.grondP=Va(t,eh,cm,["p"]),this.deelP=Va(t,eh,dm,["p"]),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),this.tex=this.leeg(t.RGBA8,1320*ci,ne*ci,t.LINEAR),this.fbo=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,this.tex,0),t.bindFramebuffer(t.FRAMEBUFFER,null),this.masker=this.leeg(t.RGBA8,1320,ne,t.LINEAR),this.org=this.leeg(t.R8,1320,ne,t.LINEAR),this.gaten=this.leeg(t.RG8,1320,ne,t.LINEAR),this.hoogte=this.leeg(t.R32F,1320,1,t.NEAREST),this.vuil=null,this.laatst=0}leeg(e,t,r,a){let n=this.gl,s=n.createTexture();n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,s),n.texStorage2D(n.TEXTURE_2D,1,e,t,r);for(let o of[n.TEXTURE_MIN_FILTER,n.TEXTURE_MAG_FILTER])n.texParameteri(n.TEXTURE_2D,o,a);for(let o of[n.TEXTURE_WRAP_S,n.TEXTURE_WRAP_T])n.texParameteri(n.TEXTURE_2D,o,n.CLAMP_TO_EDGE);return s}stuur(e,t,r,a,n,s,o,l){let h=this.gl;h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,e),h.pixelStorei(h.UNPACK_ALIGNMENT,1),h.pixelStorei(h.UNPACK_ROW_LENGTH,1320),h.pixelStorei(h.UNPACK_SKIP_PIXELS,n),h.pixelStorei(h.UNPACK_SKIP_ROWS,s),h.texSubImage2D(h.TEXTURE_2D,0,n,s,o-n+1,l-s+1,r,a,t);for(let u of[h.UNPACK_ROW_LENGTH,h.UNPACK_SKIP_PIXELS,h.UNPACK_SKIP_ROWS])h.pixelStorei(u,0);h.pixelStorei(h.UNPACK_ALIGNMENT,4)}raak(e,t,r,a){let n=this.vuil;e=Math.max(0,Math.floor(e)),t=Math.max(0,Math.floor(t)),r=Math.min(1319,Math.ceil(r)),a=Math.min(ne-1,Math.ceil(a)),!(r<e||a<t)&&(this.vuil=n?[Math.min(n[0],e),Math.min(n[1],t),Math.max(n[2],r),Math.max(n[3],a)]:[e,t,r,a])}alles(){this.vuil=[0,0,1319,ne-1]}werkBij(e,t,r){if(!this.vuil||!r&&t-this.laatst<220)return;this.laatst=t;let[a,n,s,o]=this.vuil,l=this.gl;this.vuil=null;{let d=e.spel.bouw.weg,p=this.gatData||(this.gatData=new Uint8Array(1320*ne*2));for(let m=n;m<=o;m++)for(let v=m*1320+a,x=m*1320+s;v<=x;v++){let f=d[v];p[v*2]=f&1?255:0,p[v*2+1]=f&2?255:0}this.stuur(this.gaten,p,l.RG,l.UNSIGNED_BYTE,a,n,s,o)}let h=[a-9,n-9,s+9,o+9];l.bindFramebuffer(l.FRAMEBUFFER,this.fbo),l.viewport(0,0,1320*ci,ne*ci),l.enable(l.SCISSOR_TEST);{let d=Math.max(0,h[0])*ci,p=Math.max(0,h[1])*ci;l.scissor(d,p,Math.min(1320,h[2])*ci-d,Math.min(ne,h[3])*ci-p)}l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.bindVertexArray(this.vao);let u=e.stil().filter(({d})=>d.x+d.w/2>h[0]&&d.x-d.w/2<h[2]&&d.y+d.h/2>h[1]&&d.y-d.h/2<h[3]),c=0;for(let d of u)d.laag>9&&c<1&&(this.verfGrond(1),c=1),d.laag>10&&c<2&&(this.verfGrond(0),c=2),this.verfDeel(d);c<1&&this.verfGrond(1),c<2&&this.verfGrond(0),l.disable(l.SCISSOR_TEST),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindVertexArray(null),l.activeTexture(l.TEXTURE0)}verfGrond(e){let t=this.gl,{p:r,u:a}=this.grondP;t.useProgram(r),[["masker",this.masker],["org",this.org],["bodem",this.bodem],["hoogte",this.hoogte],["ruisT",this.ruis]].forEach(([n,s],o)=>{t.activeTexture(t.TEXTURE0+o),t.bindTexture(t.TEXTURE_2D,s),t.uniform1i(a[n],o)}),t.uniform2f(a.maat,1320,ne),t.uniform4f(a.vak,0,0,1320,ne),t.uniform1f(a.achter,e),t.drawArrays(t.TRIANGLE_STRIP,0,4)}verfDeel({d:e,tex:t,om:r,schade:a}){let n=this.gl,{p:s,u:o}=this.deelP;n.useProgram(s),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.T.plaat(t)),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.gaten),n.uniform1i(o.map,0),n.uniform1i(o.gaten,1),n.uniform2f(o.maat,1320,ne),n.uniform4f(o.vak,e.x-e.w/2,e.y-e.h/2,e.w,e.h),n.uniform4f(o.uvv,r?1:0,0,r?-1:1,1),n.uniform1f(o.laag,Ue(e.mat)?0:Ft[e.mat].hard?2:1),n.uniform1f(o.schade,a),n.drawArrays(n.TRIANGLE_STRIP,0,4)}};var ps=(i,e)=>{let t=new Ze;return t.renderOrder=i,t.teken=e,t},Ya=class extends Xa{async laad(e){let t=this.renderer;this.bak=new qa(t),[this.dag,this.nachtT]=await Promise.all(["lucht_1","lucht_2"].map(s=>Wa(`./assets/klei/${s}.jpg`))),await super.laad(e);for(let s in this.tex)t.plaat(this.tex[s]);t.plaat(this.dag),t.plaat(this.nachtT);let r=t.gl,a=this.bak;a.bodem=t.plaat(this.tex.grond);let n=ds();a.ruis=r.createTexture(),r.bindTexture(r.TEXTURE_2D,a.ruis),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,256,256,0,r.RGBA,r.UNSIGNED_BYTE,n.image.data);for(let s of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_2D,s,r.LINEAR);this.scene.add(ps(-100,(s,o)=>{let l=o.right-o.left,h=o.top-o.bottom,u=Math.min(1,h/l/(1100/2048)),c=.3*(1-u);for(let[d,p]of[[this.dag,1],[this.nachtT,this.laat||0]])p>.01&&s.rechthoek(s.plaat(d),o.left,o.bottom,o.right,o.top,0,c,1,c+u,ui(1,1,1,p));if(o.bottom<0){let d=s.vak.effen;s.rechthoek(s.spul,o.left,o.bottom,o.right,0,d[0],d[1],d[0],d[1],ui(.3,.27,.4,1))}})),this.wereldO=ps(15,(s,o)=>{if(!this.spel)return;let l=Math.max(0,o.left),h=Math.min(1320,o.right),u=Math.max(0,o.bottom),c=Math.min(ne,o.top);h>l&&c>u&&s.rechthoek(a.tex,l,u,h,c,l/1320,u/ne,h/1320,c/ne,4294967295)}),this.scene.add(this.wereldO)}async laadFiguren(e){await super.laadFiguren(e);for(let t in this.tex)this.renderer.plaat(this.tex[t])}maakRand(){}ontkoppel(){let e=this.veldMesh;this.veldMesh=null;for(let t of this.figuren.values())this.renderer.vergeet(t.label.material.map);super.ontkoppel(),this.veldMesh=e,this.spel=null}vulVeld(e,t,r,a,n){let s=this.veldData,o=Fr.map(([u,c])=>c*1320+u);t=Math.max(0,t),a=Math.min(1319,a),r=Math.max(0,r),n=Math.min(ne-1,n);let l=Math.min(ne-1,n+31);for(let u=t;u<=a;u++){let c=u<3||u>1316,d=0;for(let p=l;p>=r;p--){let m=p*1320+u,v=e[m];if(d=v?d<31?d+1:31:0,p>n)continue;let x=0;if(v)if(c||p<3)for(let[g,_]of Fr){let y=u+g,S=p+_;y>=0&&y<1320&&S>=0&&!e[S*1320+y]&&x++}else for(let g=0;g<12;g++)e[m+o[g]]||x++;let f=m*4;s[f]=v?255:0,s[f+1]=v*100,s[f+2]=d*8,s[f+3]=x*21.25}}let h=this.renderer.gl;this.bak.stuur(this.bak.masker,s,h.RGBA,h.UNSIGNED_BYTE,t,r,a,n)}maakVeld(e,t){this.hoogte=t,this.veldData=this.veldData||new Uint8Array(1320*ne*4),this.vulVeld(e,0,0,1319,ne-1),this.veldMesh=null;let r=this.renderer.gl,a=this.bak;a.stuur(a.hoogte,Float32Array.from(t),r.RED,r.FLOAT,0,0,1319,0);let n=new Uint8Array(1320*ne);for(let s=0;s<1320;s++)for(let o=0;o<t[s];o++)n[o*1320+s]=255;a.stuur(a.org,n,r.RED,r.UNSIGNED_BYTE,0,0,1319,ne-1)}warm(e){this.veldData=this.veldData||new Uint8Array(1320*ne*4),this.vulVeld(e.grond,300,60,430,210)}spoelVeld(){if(!this.vuil||!this.spel)return;let e=this.vuil;this.vuil=null,this.vulVeld(this.spel.grond,e.x0,e.y0,e.x1,e.y1),this.bak.raak(e.x0,e.y0,e.x1,e.y1),this.maakGras()}maakGras(){super.maakGras(),this.grasMesh.vast=!0}stapLucht(e){let t=this.spel,r=Math.min(1,((t&&t.beurtNr||1)-1)/14);this.laat=this.laat===void 0?r:this.laat+(r-this.laat)*Math.min(1,e*.6);let a=this.laat;for(let s of this.lagen||[])s.m.material.color.setRGB(.8-a*.3,.7-a*.26,.84-a*.2);this.verre=this.verre||[];let n=this.camera;if(this.verre.length<4&&Math.random()<e*(.25+a*1.9)){let s=n.right-n.left,o=n.top-n.bottom;this.verre.push({x:n.left+Math.random()*s,y0:250,y:n.top-o*(.1+Math.random()*.3),t:0,k:[[1,.63,.58],[1,.91,.62],[.66,.98,.76],[.73,.85,1],[1,.73,.93]][Math.floor(Math.random()*5)],r:s*(.045+Math.random()*.05)})}for(let s of this.verre)s.t+=e;this.verre.length&&this.verre[0].t>2.1&&this.verre.shift(),this.verreObj||(this.verreObj=ps(-37,s=>{s.zet(s.spul);let o=s.vak.schijf;for(let l of this.verre){let h=ui(l.k[0],l.k[1],l.k[2],.95);if(l.t<.6){let d=l.t/.6;for(let p=0;p<5;p++)s.vierkant(l.x,l.y0+(l.y-l.y0)*(d-p*.03),l.r*.03*(1-p*.15),o,h);continue}let u=(l.t-.6)/1.5,c=1-(1-u)*(1-u)*(1-u);if(u<.92)for(let d=0;d<26;d++){let p=Math.cos(d/26*6.283),m=Math.sin(d/26*6.283);for(let v=0;v<4;v++){let x=l.r*c*(1-v*.16*(1-u));s.vierkant(l.x+p*x,l.y+m*x-l.r*.25*u*u,l.r*(v?.014:.03)*(1-u*.8),o,h)}}}}),this.scene.add(this.verreObj))}teken(e){this.spel&&this.bak.werkBij(this.huis,performance.now(),this.meteen),this.meteen=!1,super.teken(e)}koppel(e){super.koppel(e),this.meteen=!0}};var th=["inslag","knal","plof","plons","val","juich","klang","vuur","au1","au2","au3","kraak","steen","stap1","stap2","doek","pan","vliegtuig","fluit","splat","motor","heli","drone","radio","klik","kliko","stofzuiger","sis","hoest","walkie","glas","maaier","scheet","vlam","vuurwerk","ratel","brander","giert","blaf","grom","tape","sirene","straal","schiettuig","kurk","verte"],ih=["amazing","boring","brilliant","bummer","byebye","comeonthen","coward","drop","excellent","fatality","fire","firstblood","flawless","goaway","grenade","hello","hurry","illgetyou","incoming","jump1","jump2","justyouwait","laugh","leavemealone","missed","nooo","ohdear","oinutter","ooff1","ooff2","ooff3","oops","orders","ouch","ow1","ow2","ow3","perfect","revenge","runaway","stupid","takecover","traitor","uhoh","victory","watchthis","whatthe","yessir","youllregretthat"],Za=class{constructor(){this.buf={},this.aan=localStorage.getItem("beleg-geluid")!=="uit",this.ctx=null,this.sfeerBron=null}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(e){this.ctx=new e,this.uit=this.ctx.createGain(),this.uit.gain.value=this.aan?1:0,this.uit.connect(this.ctx.destination);for(let t of ih)fetch(`./assets/geluid/stem/${t}.mp3`).then(r=>r.arrayBuffer()).then(r=>this.ctx.decodeAudioData(r)).then(r=>{this.buf["stem:"+t]=r}).catch(()=>{});for(let t of th)fetch(`./assets/geluid/${t}.mp3`).then(r=>r.arrayBuffer()).then(r=>this.ctx.decodeAudioData(r)).then(r=>{this.buf[t]=r,t==="verte"&&this.sfeer()}).catch(()=>{})}}zetAan(e){this.aan=e,localStorage.setItem("beleg-geluid",e?"aan":"uit"),this.uit&&this.uit.gain.setTargetAtTime(e?1:0,this.ctx.currentTime,.05)}speel(e,{volume:t=1,toon:r=1,variatie:a=.06,x:n=null,camX:s=null}={}){let o=this.buf[e];if(!o||!this.ctx||this.stil)return;let l=this.ctx.createBufferSource();l.buffer=o,l.playbackRate.value=r*(1+(Math.random()-.5)*a*2);let h=this.ctx.createGain();h.gain.value=t;let u=h;if(n!==null&&s!==null&&this.ctx.createStereoPanner){let c=this.ctx.createStereoPanner();c.pan.value=Math.max(-.8,Math.min(.8,(n-s)/500)),h.connect(c),u=c}return l.connect(h),u.connect(this.uit),l.start(),l}stem(e,{toon:t=1,x:r=null,camX:a=null,belangrijk:n=!1,volume:s=.95}={}){if(!this.ctx)return null;let o=this.ctx.currentTime;if(!n&&this.stemTot>o)return null;let l=Array.isArray(e)?e:[e],h=l[Math.floor(Math.random()*l.length)],u=this.buf["stem:"+h];if(!u)return null;if(n&&this.stemBron)try{this.stemBron.stop()}catch(d){}let c=this.speel("stem:"+h,{volume:s,toon:t,variatie:.03,x:r,camX:a});return this.stemBron=c,this.stemTot=o+u.duration/t+.15,c}sfeer(){if(this.sfeerBron||!this.buf.verte)return;let e=this.ctx.createBufferSource();e.buffer=this.buf.verte,e.loop=!0;let t=this.ctx.createGain();t.gain.value=.35,e.connect(t),t.connect(this.uit),e.start(),this.sfeerBron=e}};var fs={code:"cac8ae85",effecten:[["inslag",0,35280],["knal",35280,92610],["plof",92610,100697],["plons",100697,139276],["val",139276,165736],["juich",165736,298036],["klang",298036,319947],["vuur",319947,386097],["au1",386097,391558],["au2",391558,400866],["au3",400866,406838],["kraak",406838,418267],["steen",418267,435907],["stap1",435907,444727],["stap2",444727,453547],["doek",453547,466777],["pan",466777,482882],["vliegtuig",482882,637232],["fluit",637232,646376],["splat",646376,666221],["motor",666221,754420],["heli",754420,897745],["drone",897745,1030045],["radio",1030045,1085169],["klik",1085169,1087307],["kliko",1087307,1131406],["stofzuiger",1131406,1219605],["sis",1219605,1274729],["hoest",1274729,1305598],["walkie",1305598,1318622],["glas",1318622,1347286],["maaier",1347286,1457536],["scheet",1457536,1492816],["vlam",1492816,1528096],["vuurwerk",1528096,1589836],["ratel",1589836,1669216],["brander",1669216,1726546],["giert",1726546,1761826],["blaf",1761826,1814746],["grom",1814746,1863256],["tape",1863256,1874264],["sirene",1874264,1962464],["straal",1962464,2019794],["schiettuig",2019794,2041554],["kurk",2041554,2056254],["verte",2056254,3114654],["stem:amazing",3114654,3130322],["stem:boring",3130322,3180596],["stem:brilliant",3180596,3206723],["stem:bummer",3206723,3239374],["stem:byebye",3239374,3288514],["stem:comeonthen",3288514,3347718],["stem:coward",3347718,3394777],["stem:drop",3394777,3418131],["stem:excellent",3418131,3428542],["stem:fatality",3428542,3466046],["stem:fire",3466046,3482022],["stem:firstblood",3482022,3527650],["stem:flawless",3527650,3586136],["stem:goaway",3586136,3643529],["stem:grenade",3643529,3656774],["stem:hello",3656774,3676752],["stem:hurry",3676752,3697221],["stem:illgetyou",3697221,3734163],["stem:incoming",3734163,3801089],["stem:jump1",3801089,3804872],["stem:jump2",3804872,3807411],["stem:justyouwait",3807411,3846773],["stem:laugh",3846773,3881090],["stem:leavemealone",3881090,3918893],["stem:missed",3918893,3967545],["stem:nooo",3967545,3995517],["stem:ohdear",3995517,4044591],["stem:oinutter",4044591,4059590],["stem:ooff1",4059590,4068684],["stem:ooff2",4068684,4071155],["stem:ooff3",4071155,4072917],["stem:oops",4072917,4088577],["stem:orders",4088577,4157274],["stem:ouch",4157274,4165708],["stem:ow1",4165708,4175424],["stem:ow2",4175424,4179128],["stem:ow3",4179128,4186814],["stem:perfect",4186814,4233468],["stem:revenge",4233468,4281906],["stem:runaway",4281906,4301246],["stem:stupid",4301246,4376603],["stem:takecover",4376603,4441234],["stem:traitor",4441234,4468905],["stem:uhoh",4468905,4476013],["stem:victory",4476013,4586263],["stem:watchthis",4586263,4641804],["stem:whatthe",4641804,4673186],["stem:yessir",4673186,4697684],["stem:youllregretthat",4697684,4794774]]};var rh=22050,ah=(i,e)=>{try{let t=localStorage.getItem("kortlontje-tv-"+i);return t===null?e:t}catch(t){return e}},nh=(i,e)=>{try{localStorage.setItem("kortlontje-tv-"+i,e)}catch(t){}},Ja=class extends Za{constructor(){super(),this.aan=!0,this.stand={};for(let[e,t]of[["muziek",5],["effect",8]])this.stand[e]={trap:Math.max(0,Math.min(10,Number(ah(e,t))||0)),aan:ah(e+"-aan","ja")==="ja"}}sterkte(e){let t=this.stand[e];return t.aan?Math.pow(t.trap/10,1.6)*(e==="muziek"?.55:1):0}start(){if(this.ctx){this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,r=t.createDynamicsCompressor();r.threshold.value=-8,r.ratio.value=8,r.connect(t.destination),this.uit=t.createGain(),this.muziekUit=t.createGain(),this.uit.gain.value=this.sterkte("effect"),this.muziekUit.gain.value=this.sterkte("muziek"),this.uit.connect(r),this.muziekUit.connect(r);let a=n=>fetch("./tv/geluid/"+n+".pcm?v="+fs.code).then(s=>{if(!s.ok)throw Error(n);return s.arrayBuffer()}).then(s=>new Int16Array(s));a("effecten").then(n=>{this.ruw=n;let s=this.buf;for(let[o,l,h]of fs.effecten)Object.defineProperty(s,o,{configurable:!0,enumerable:!0,get:()=>{let u=this.maak(n,l,h);return Object.defineProperty(s,o,{value:u,enumerable:!0}),u}});this.sfeer()}).catch(()=>{}),a("muziek").then(n=>this.rustig(n)).then(n=>{let s=this.ctx.createBufferSource();s.buffer=n,s.loop=!0,s.connect(this.muziekUit),s.start(),this.muziek=s}).catch(()=>{})}maak(e,t,r){let a=r-t,n=this.ctx.createBuffer(1,a,rh),s=n.getChannelData(0);for(let o=0;o<a;o++)s[o]=e[t+o]/32768;return n}async rustig(e){let t=this.ctx.createBuffer(1,e.length,rh),r=t.getChannelData(0),a=6e4;for(let n=0;n<e.length;n+=a){let s=Math.min(e.length,n+a);for(let o=n;o<s;o++)r[o]=e[o]/32768;await new Promise(o=>setTimeout(o,30))}return t}zet(e,{trap:t,aan:r}){let a=this.stand[e];t!==void 0&&(a.trap=t,a.aan=t>0),r!==void 0&&(a.aan=r,r&&!a.trap&&(a.trap=5)),nh(e,a.trap),nh(e+"-aan",a.aan?"ja":"nee"),this.ctx&&(e==="muziek"?this.muziekUit:this.uit).gain.setTargetAtTime(this.sterkte(e),this.ctx.currentTime,.05)}rust(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}};var fm={kruisboog:"M89.594 18.094l-10.75 10.75.03.03 27.532 333.563-83.03 92.938 33.25 33.25 90.155-80.563 336.19 24.907c.06.062.124.124.186.186l.156-.156h.032v-.03l10.562-10.564c-1.676-1.676-3.122-3.437-4.687-5.156-21.332-25.55-25.416-63.24-35.47-109.125-8.323-37.99-21.225-81.042-53.094-125.03l-38.062 50.81c.005.008-.005.026 0 .032 28.988 36.074 46.027 67.766 59.72 96.25 15.017 31.247 26.122 59 44.467 83.688L165.314 391.5 337.53 237.594l64.376-85.97-41.53-41.53-85.907 64.312L122.81 344.094 98.156 45.25c24.68 18.33 52.425 29.426 83.656 44.438 28.49 13.693 60.2 30.72 96.282 59.718l50.812-38.062c-43.99-31.86-87.04-44.736-125.03-53.063C157.987 48.224 120.3 44.113 94.75 22.78c-1.72-1.564-3.48-3.01-5.156-4.686zm317.03.312c-3.385.028-6.862.406-10.28.97-4.558.75-8.992 1.837-12.813 3.093-3.82 1.254-6.776 2.302-9.717 4.624a7.184 7.184 0 0 0-2.72 6.187l5.032 62.345a7.184 7.184 0 0 0 2.063 4.53l33.656 33.626a7.184 7.184 0 0 0 4.5 2.095l62.344 5.03a7.184 7.184 0 0 0 6.218-2.718c2.335-2.944 3.367-5.895 4.625-9.718 1.26-3.824 2.343-8.255 3.095-12.814.752-4.56 1.18-9.198.875-13.625-.305-4.425-1.012-8.99-4.844-12.81L422.78 23.343c-3.822-3.824-8.384-4.54-12.81-4.844-1.108-.076-2.216-.103-3.345-.094zm.126 14.375c.8-.006 1.563.016 2.25.064 2.404.165 3.74.915 3.72.78l65.655 65.657c-.138-.023.616 1.318.78 3.72.19 2.746-.062 6.526-.686 10.313-.626 3.786-1.595 7.62-2.595 10.656-.412 1.25-.524 1.272-.938 2.186l-54.78-4.375-29.938-29.936-4.376-54.813c.913-.41.94-.495 2.187-.905 3.037-.998 6.872-1.97 10.658-2.594 2.84-.466 5.662-.728 8.062-.75zm-47.97 120.44l-18.936 31.593-204.5 204.468-8.844-.655-1.188-14.563 201.875-201.906 31.594-18.937z",vuurpot:"M108.938 32.188c-16.757.062-32.684 5.93-45.907 15.375-33.85 24.18-50.405 74.845-18.686 117.968C69.32 199.486 58.5 243.86 32.656 268.907L45.5 282.344c31.974-30.99 45.087-85.642 14-127.906-25.943-35.27-12.438-72.78 14.03-91.688 13.236-9.452 29.788-13.753 46.126-10.53 15.666 3.088 31.67 13.164 46.063 34.593l-59.095 34.218 24.125 41.876c-49.458 63.36-58.507 153.055-15.906 227.063 55.97 97.234 179.88 130.564 276.75 74.468 96.87-56.096 130.002-180.39 74.03-277.625-42.52-73.87-124.233-110.863-203.53-99.782L237.906 45l-56.03 32.47c-16.75-25.338-37.47-39.752-58.688-43.94-4.776-.94-9.56-1.36-14.25-1.342zm147.625 95.03c93.497 43.5 111.52 101.61 74.718 169.25 33.92-18.19 48.58-45.006 34.314-83.968 32.75 21.997 50.043 65.77 49.312 113-.972 62.85-33.36 102.228-74.562 119.03 8.57-13.104 13.687-29.526 13.687-47.374 0-40.277-25.984-73.374-59.217-77.156 13.385 8.105 22.312 22.803 22.312 39.594 0 25.546-20.703 46.25-46.25 46.25-21.17 0-39.004-14.218-44.5-33.625-2.248 7.825-3.5 16.212-3.5 24.936 0 16.41 4.325 31.624 11.688 44.157-39.222-18.57-69.606-57.46-70.875-115.813-.993-45.67 16.568-75.766 56.718-97.75-15.158 28.373-9.246 61.335 6.906 75.125-10.62-69.398 94.788-106.956 29.25-175.594v-.06z",katapult:"M197.746 30.38l-9.898 30.905-40.485 18.194-28.79 28.055 30.855 35.512 47.486-4.596 36.06 8.35 30.83-33.52-4.263-56.7-61.794-26.2zM25.902 133.32c-13.472 25.957-6.665 67.412 30.356 96.746 37.04 29.35 78.807 26.396 100.855 7.223L25.903 133.32zm359.174 68.99l-34.152 11.38 7.217 21.65-227.6 147.94c12.527 4.355 23.416 12.25 31.466 22.484L369.904 270.63l36.303 108.913c16.727.414 31.995 6.866 43.7 17.264l-64.83-194.498zM171.484 248.67c-9.358 9.058-21.296 15.425-34.656 18.715l63.496 49.064L232.3 295.67l-60.816-46.996zM292.66 342.31l-31.976 20.784L317.504 407h32.183c3.296-4.39 7.104-8.377 11.336-11.865L292.66 342.31zM108.166 397.5c-27.997 0-50.5 22.503-50.5 50.5s22.503 50.5 50.5 50.5 50.5-22.503 50.5-50.5-22.503-50.5-50.5-50.5zm296.334 0c-27.997 0-50.5 22.503-50.5 50.5s22.503 50.5 50.5 50.5S455 475.997 455 448s-22.503-50.5-50.5-50.5zM25 425v46h18.66c-2.58-7.196-3.994-14.937-3.994-23s1.415-15.804 3.994-23H25zm147.672 0c2.58 7.196 3.994 14.937 3.994 23s-1.415 15.804-3.994 23h167.322c-2.58-7.196-3.994-14.937-3.994-23s1.415-15.804 3.994-23H172.672zm296.334 0c2.58 7.196 3.994 14.937 3.994 23s-1.415 15.804-3.994 23H487v-46h-17.994zm-360.84 3.166A19.833 19.833 0 0 1 128 448a19.833 19.833 0 0 1-19.834 19.834A19.833 19.833 0 0 1 88.334 448a19.833 19.833 0 0 1 19.832-19.834zm296.334 0A19.833 19.833 0 0 1 424.334 448a19.833 19.833 0 0 1-19.834 19.834A19.833 19.833 0 0 1 384.666 448a19.833 19.833 0 0 1 19.834-19.834z",blijde:"M51.984 50.486l-7.968 16.14 11.396 5.626H55V237.85l.977-1.93 7.957-15.647 8.06 15.594c.342.66.667 1.317 1.006 1.977V80.934l216.248 106.742c-.157 1.276-.248 2.575-.248 3.896 0 17.228 13.773 31 31 31 8.558 0 16.26-3.4 21.85-8.93l83.277 41.106-26.832 32.133L454.508 416H480V304l-35.002-41.918 6.986-14.152-101.597-50.15c.4-2.003.613-4.078.613-6.208 0-17.227-13.773-31.002-31-31.002-9.404 0-17.772 4.11-23.44 10.64L51.985 50.487zM282.78 223.34L249.73 279H224v18h15.04L132.386 476.615l-100.375-.11-.02 18 122.53.134 4.376.005L479.99 495l.02-18-18.576-.02L352.99 227.722c-8.722 7.97-20.312 12.847-32.99 12.847-3.074 0-6.08-.3-9-.847V279h-24.05l23.392-39.396c-10.927-2.207-20.56-8.08-27.56-16.264zM329 252.793L340.402 279H329v-26.207zm-265.016 7.172C53.41 280.85 42.212 301.81 27.3 320.367c13.75 18.88 26.382 26.917 36.938 26.996 10.568.08 22.95-7.66 36.49-26.86-15.842-19.27-26.55-40.147-36.744-60.538zM276.26 297H311v179.813l-141.422-.157L276.26 297zm52.74 0h19.232L384 379.21V416h16.006l26.514 60.94-97.52-.106V297z",muur:"M18.08 23l.1 18H494V23H18.08zM254.3 54.93L133 61.6l30.1 68.5 98.1-3.6-6.9-71.57zm115.9.28l-92.9.53 3 71.96 96.8-.9-6.9-71.59zM18.23 56.43l.35 74.67 72.27-2.4 24.35-72.27H18.23zM393 64.24l-.5 47.16 15.7 21.5 85.8-6.3V64.93l-101-.69zM120.8 84.68l-17.6 49.82 41.1-1-8.2-34.02-15.3-14.8zm354.7 56.02l-4 75.5 22.5-.6v-74.9h-18.5zm-25.7 3.5l-97.3 10.7L346 219l110.7-3.2-6.9-71.6zm-243.8.7l-4 75.5 126.1-3.9 7-71.1-129.1-.5zm-145.33 2.7l-3.9 75.5 126.13-3.9-6.9-71.6H60.67zm-42 1.5l.33 72.4 24.77-.8-6.9-71.6h-18.2zm278.93 84.3L276 277.2l2.1 42 128.7-1.9-7.6-79.7-101.6-4.2zm-40.2 1.4l-127.2 6 8 69.5 124.7 6.6-5.5-82.1zm236.6 3.1l-66.5 2.9-7.5 75.8 74-5.2v-73.5zm-474.89 7l.31 65.8 100.78-3.1-6.9-62.7H19.11zm470.29 81.2l-115.9 10.5-3.3 65 121.5-3.5-2.3-72zm-422.36 4.1l-47.52 2 .34 72.9 51.1-1.3-3.92-73.6zm17.84 0l3.98 68.5 138.64 9.6-3-78.1H84.88zm161.22 4.3l-5.5 69 107.5 5.4-1-73.5-101-.9zm185.4 81.1l-4 75.5 66.5-.6v-73.8l-62.5-1.1zm-9.8 1.2l-39 3.6 27.4 28 11.6-31.6zm-399.46 1.8l-2.13 40.6.16 34.8H145.4v-68.9l-46.56-2.5-18.4 14L68.56 421l-46.32-2.4zm247.96.3l-111.3 1.5 3.5 72.5 114.7-2.4-6.9-71.6zm101.2 4.3l-72.2 5.9-8.9 62.1 125.6.6-6.2-27-38.3-41.6z",genezen:"M372.48 31.215c-77.65 0-116.48 65.73-116.48 65.73s-38.83-65.72-116.48-65.72c-37.14 0-107.77 33.72-107.77 125.13 0 161.24 224.25 324.43 224.25 324.43s224.25-163.19 224.25-324.43c0-91.42-70.63-125.13-107.77-125.14zm-145.492 115.02h60.698v79.415h79.238v60.7h-79.238v79.884h-60.698V286.35h-80.064v-60.7h80.064z",zwaard:"M491.844 22.533l-83.42 14.865L196.572 249.25c3.262 4.815 5.37 10.72 5.37 16.932 0 5.863-1.71 11.35-4.643 15.996-5.065-1.606-10.448-2.477-16.027-2.477-15.724 0-29.904 6.89-39.69 17.796l-9.112-9.113 17.237-17.237c-4.515-5.772-8.907-11.645-13.19-17.6l-19.443 19.44-13.215-13.215 21.828-21.827c-4.403-6.59-8.67-13.278-12.792-20.068l-40.802 40.803 58.314 58.314c-1.613 5.075-2.49 10.47-2.49 16.063 0 7.666 1.65 14.96 4.592 21.564l-72.14 72.14-14.56-14.56L21.013 437l14.558 14.56-8.607 8.608 27.246 27.246 8.606-8.61 14.56 14.56 24.798-24.8-14.557-14.556 72.158-72.16c6.586 2.922 13.858 4.562 21.498 4.562 5.593 0 10.988-.877 16.063-2.49l58.363 58.363L296.5 401.48c-6.797-4.127-13.486-8.395-20.068-12.793l-21.83 21.83L241.39 397.3l19.442-19.44c-5.962-4.29-11.835-8.683-17.603-13.194l-17.238 17.238-9.16-9.16c10.905-9.785 17.795-23.965 17.795-39.69 0-5.346-.806-10.51-2.285-15.39 4.703-3.04 10.288-4.817 16.265-4.816 6.21 0 11.776 1.77 16.52 4.955L476.98 105.95l14.864-83.417zm-66.227 53.012l13.215 13.215-191.684 191.68-13.214-13.213L425.617 75.545zM181.273 298.39c19.257 0 34.665 15.41 34.665 34.665 0 19.256-15.408 34.666-34.665 34.666-19.256 0-34.666-15.41-34.666-34.665s15.41-34.666 34.666-34.666z",goud:"M264.4 95.01c-35.6-.06-80.2 11.19-124.2 34.09C96.27 152 61.45 182 41.01 211.3c-20.45 29.2-25.98 56.4-15.92 75.8 10.07 19.3 35.53 30.4 71.22 30.4 35.69.1 80.29-11.2 124.19-34 44-22.9 78.8-53 99.2-82.2 20.5-29.2 25.9-56.4 15.9-75.8-10.1-19.3-35.5-30.49-71.2-30.49zm91.9 70.29c-3.5 15.3-11.1 31-21.8 46.3-22.6 32.3-59.5 63.8-105.7 87.8-46.2 24.1-93.1 36.2-132.5 36.2-18.6 0-35.84-2.8-50.37-8.7l10.59 20.4c10.08 19.4 35.47 30.5 71.18 30.5 35.7 0 80.3-11.2 124.2-34.1 44-22.8 78.8-52.9 99.2-82.2 20.4-29.2 26-56.4 15.9-75.7zm28.8 16.8c11.2 26.7 2.2 59.2-19.2 89.7-18.9 27.1-47.8 53.4-83.6 75.4 11.1 1.2 22.7 1.8 34.5 1.8 49.5 0 94.3-10.6 125.9-27.1 31.7-16.5 49.1-38.1 49.1-59.9 0-21.8-17.4-43.4-49.1-59.9-16.1-8.4-35.7-15.3-57.6-20zm106.7 124.8c-10.2 11.9-24.2 22.4-40.7 31-35 18.2-82.2 29.1-134.3 29.1-21.2 0-41.6-1.8-60.7-5.2-23.2 11.7-46.5 20.4-68.9 26.1 1.2.7 2.4 1.3 3.7 2 31.6 16.5 76.4 27.1 125.9 27.1s94.3-10.6 125.9-27.1c31.7-16.5 49.1-38.1 49.1-59.9z",wachten:"M92.656 19.188v41.5h331.72v-41.5H92.655zM119.5 79.374V433.53h22.28V79.376H119.5zm46.594 0c3.212 43.324 13.312 82.022 27.78 110.906 17.685 35.304 40.845 54.75 64.064 54.75 23.218 0 46.346-19.446 64.03-54.75 14.47-28.883 24.57-67.58 27.782-110.905H166.094zm209.156 0V433.53h22.28V79.376h-22.28zm-117.313 185.22c-23.218 0-46.378 19.415-64.062 54.717-14.835 29.614-25.098 69.562-28.03 114.22H350c-2.933-44.658-13.197-84.606-28.03-114.22-17.686-35.302-40.814-54.718-64.033-54.718zM92.657 452.218v41.467h331.718V452.22H92.655z",kasteel:"M255.95 27.11L180.6 107.614l150.7 1.168-75.35-81.674h-.003zM25 109.895v68.01l19.412 25.99h71.06l19.528-26v-68h-14v15.995h-18v-15.994H89v15.995H71v-15.994H57v15.995H39v-15.994H25zm352 0v68l19.527 26h71.06L487 177.906v-68.01h-14v15.995h-18v-15.994h-14v15.995h-18v-15.994h-14v15.995h-18v-15.994h-14zm-176 15.877V260.89h110V126.63l-110-.857zm55 20.118c8 0 16 4 16 12v32h-32v-32c0-8 8-12 16-12zM41 221.897V484.89h78V221.897H41zm352 0V484.89h78V221.897h-78zM56 241.89c4 0 8 4 8 12v32H48v-32c0-8 4-12 8-12zm400 0c4 0 8 4 8 12v32h-16v-32c0-8 4-12 8-12zm-303 37v23h-16v183h87v-55c0-24 16-36 32-36s32 12 32 36v55h87v-183h-16v-23h-14v23h-18v-23h-14v23h-18v-23h-14v23h-18v-23h-14v23h-18v-23h-14v23h-18v-23h-14v23h-18v-23h-14zm-49 43c4 0 8 4 8 12v32H96v-32c0-8 4-12 8-12zm72 0c8 0 16 4 16 12v32h-32v-32c0-8 8-12 16-12zm80 0c8 0 16 4 16 12v32h-32v-32c0-8 8-12 16-12zm80 0c8 0 16 4 16 12v32h-32v-32c0-8 8-12 16-12zm72 0c4 0 8 4 8 12v32h-16v-32c0-8 4-12 8-12zm-352 64c4 0 8 4 8 12v32H48v-32c0-8 4-12 8-12zm400 0c4 0 8 4 8 12v32h-16v-32c0-8 4-12 8-12z",vlag:"M356.688 19.188c-6.83-.032-12.837.64-18.125 1.843-24.178 5.495-36.437 21.983-50.938 41.157-14.5 19.175-31.317 40.993-62.78 47.47C195.08 115.78 154.27 108.253 91.25 78.5c-10.013 44.88-33.406 128.62-60.906 178.656 60.093 28.5 97.245 34.926 121 30.875.01 0 .02.004.03 0 21.59-5.827 34.487-20.094 47.876-43.092 17.014-29.227 32.563-72.198 60.25-123.188l16.406 8.938c-16.69 30.735-28.802 58.617-40 82.937 8.552-6.512 18.633-11.77 31.063-14.594 27.71-6.296 65.053-.495 121.655 24.75-6.932-29.276-1.885-61.913 9.875-92.218 12.686-32.69 33.038-62.907 56.28-84.03-42.595-19.553-73.152-27.554-95.124-28.282-1.01-.033-1.993-.058-2.97-.063zm127.54 14.144c-.858-.025-1.752.062-2.664.266-4.378.977-8.94 4.424-12.084 11.097L289.53 497.31h23.61L490.972 49.368c3.475-10.153-.75-15.86-6.746-16.035z",springen:"M295.883 20.338c-14.656-.098-30.21 16.152-37.057 29.625-8.19 16.117-14.16 43.37-5.826 58.734l-13.63 6.483c-5.76-3.823-46.376-13.28-63.386-10.748-27.583 6.662-52.99 20.944-78.793 33.84l12.165 26.667c23.13-10.42 42.92-28.464 69.89-30.424 21.533-1.566 34.608 11.535 50.786 18.552-1.066 68.896-16.84 101.175-54.03 160.44-26.528 16.792-61.213 17.727-94.11 22.693l12.62 28.323c40.826-5.42 80.217-10.064 108.947-26.65 58.103-41.767 85.666-62.308 148.543-92.38 30.3 9.43 41.237 39.108 55.03 61.048l24.163-22.63c-12.5-27.36-44.15-61.68-79.193-84.066-22.694 7.043-44.088 17.01-64.133 30.01 6.64-24.67 6.65-44.777-1.678-69.448 18.79 6.873 36.892 10.287 54.28 10.137 27.537-20.4 42.684-46.306 62.66-70.066L384 84.564c-16.46 18.927-25.97 37.853-49.404 56.78-16.322-1.3-32.255-8.444-48.114-16.69l-2.732-7.615c15.41-6.64 30.163-24.084 35.334-38.8 6.553-18.647 1.573-50.056-17.004-56.804-2.03-.738-4.103-1.084-6.197-1.098zM18 384v110h142V384H18zm334 0v110h142V384H352z",toverbol:"M247.79 18.734C137.967 17.596 19.874 96.94 19.73 244.53l21.403-51.395c-9.485 72.28-7.75 147.236 38.79 202.502L38.2 377.355c39.24 69.774 126.333 90.976 200.855 92.51C124.11 429.9 67.87 342.277 63.912 246.492c-6.722-211.78 260.658-217.694 340.78-75.77-3.417-19.492-8.623-38.426-15.618-56.11 77.406 89.155 59.293 214.875-21.29 253.036-24.25 3.95-48.93 12.06-60.954 19-58.548 33.802-6.27 126.536 53.225 92.188 9.44-5.45 23.404-17.303 36.494-31.352 64.36-59.52 98.1-118.24 93.108-188.94-6.52 29.1-19.175 57.904-35.623 84.683 63.158-146.822 7.956-263.89-144.838-301.354 12.097 5.835 23.503 13.63 33.873 23.36-57.415-23.752-131.123-22.62-186.884 3.505 28.066-26.2 64.776-43.73 102.2-49.642-3.52-.205-7.054-.325-10.597-.362zm-19.74 160.202l-19.843 100.566c-2.958 3.81-5.64 6.852-9.033 9.94l-25.688-49.096-22.705 11.93 31.37 60.945c4.48 11.474 10.02 20.68 15.162 28.524 28.063 42.803 64.547 35.252 95.303 9.555l87.28-48.452-12.71-22.498-66.136 36.94c-1.517-3.154-3.266-6.552-5.056-9.51l67.818-64.96-17.54-18.695-66.47 63.762c-2.356-2.318-4.238-4.527-6.765-6.54l45.084-78.085-22.733-13.127-45.864 78.297c-3.79-1.31-7.72-2.2-11.595-2.745l15.656-81.896-25.533-4.854z",schild:"M261.563 64.28A191.758 191.758 0 0 0 64.25 256a191.758 191.758 0 1 0 383.5 0A191.758 191.758 0 0 0 261.562 64.28zm-4.625 9.126l8.937 5.156v10.313l-8.938 5.156-8.906-5.155V78.562l8.907-5.156zm3.53 29.25A153.407 153.407 0 0 1 409.407 256a153.407 153.407 0 0 1-306.812 0A153.407 153.407 0 0 1 260.47 102.656zm-11.53 20.03a133.607 133.607 0 0 0-65.157 20.908V368.22a133.607 133.607 0 0 0 65.157 21.092V122.688zm17.687.314v266.125a133.607 133.607 0 0 0 63.438-22.03V145a133.607 133.607 0 0 0-63.438-22zm-100.5 34.344A133.607 133.607 0 0 0 122.405 256a133.607 133.607 0 0 0 43.72 98.78V157.345zm-60.72 1.625l8.907 5.155v10.28l-8.906 5.157-8.937-5.156v-10.28l8.936-5.157zm300.5 0l8.94 5.155v10.28l-8.94 5.157-8.905-5.156v-10.28l8.906-5.157zm-58.155.093V353.03A133.607 133.607 0 0 0 389.594 256a133.607 133.607 0 0 0-41.844-96.938zm57.813 173.125l8.937 5.156v10.312l-8.938 5.156-8.906-5.156v-10.312l8.906-5.156zm-299.813.718l8.938 5.156v10.313l-8.938 5.156-8.938-5.155v-10.313l8.938-5.156zm149.906 85.188l8.938 5.156v10.313l-8.938 5.156-8.906-5.158V423.25l8.906-5.156z",wind:"M164.672 15.316c-4.24-.02-8.52-.008-12.848.032 356.973 34.267 149.668 296.606-133.02 225.675v29.272c208.715 52.028 406.9-83.077 335.225-186.316 74.252 54.5 10.927 228.767-217.44 261.272 80.052-17.795 151.75-58.013 188.793-112.78v-.003c-76.777 75.27-199.896 99.73-306.61 83.514v38.547l.03.003v29.983c103.604 17.95 230.47-10.83 317.05-98.192-64.335 91.95-198.984 149.52-317.05 142.64v62.942C398.408 491.783 590.073 234.433 449.346 98c90.898 155.644-119.865 338.862-308.12 339.258C392.92 399.278 523.24 116.29 322.532 33.352c-43.685-11.26-96.104-17.76-157.86-18.036z",menu:"M32 96v64h448V96H32zm0 128v64h448v-64H32zm0 128v64h448v-64H32z",volgende:"M304 16v48H144v32h160v48l64-64-64-64zM124.3 127.9c-17.9 2.3-34.14 23.2-34.14 50.4 0 14.8 5.2 28 12.84 37.2l9 10.8-13.94 2.6c-9.8 2-17 7.1-23.2 15.6-6.2 8.5-10.9 20.3-14.2 33.9-6 24.6-7.3 54.7-7.5 81.3h32.7l9 120.5c22.84 5.2 47.14 5 69.14 0l7.9-120.5h31.2c0-26.9-.4-57.4-5.8-82.3-3-13.6-7.5-25.4-13.8-33.8-6.2-8.4-13.8-13.5-24.8-15.3l-14.3-2.2 9.1-11.2c7.2-9.1 12.1-22.1 12.1-36.6 0-29-18.1-50.3-37.6-50.3l-3.7-.1zm256 0c-17.9 2.3-34.1 23.2-34.1 50.4 0 14.8 5.2 28 12.8 37.2l9 10.8-13.9 2.6c-9.8 2-17 7.1-23.2 15.6-6.2 8.5-10.9 20.3-14.2 33.9-6 24.6-7.3 54.7-7.5 81.3h32.7l9 120.5c22.8 5.2 47.1 5 69.1 0l7.9-120.5h31.2c0-26.9-.4-57.4-5.8-82.3-3-13.6-7.5-25.4-13.8-33.8-6.2-8.4-13.8-13.5-24.8-15.3l-14.3-2.2 9.1-11.2c7.2-9.1 12.1-22.1 12.1-36.6 0-29-18.1-50.3-37.6-50.3l-3.7-.1z",geluid:"M333.782 80c128 64 128 288 0 352 192-64 192-288 0-352zm-48 16c64 50.843 64 270.217 0 321.06 128-50.843 128-270.217 0-321.06zm-75.13 49.922c-35.468.215-70.268 6.618-89.253 14.863-14.084 43.136-16.33 127.919-6.736 180.518-8.452-4.265-18.337-6.543-28.445-6.555-28.719 0-52 17.909-52 40s23.281 40 52 40 52-17.909 52-40c-6.166-49.187-13.74-115.12-8.225-165.437 37.756-7.722 77.49-17.422 114.688-10.715-4.152 38.294-3.029 82.424 3.379 117.552-8.452-4.265-18.337-6.543-28.446-6.554-28.719 0-52 17.908-52 40 0 22.091 23.281 40 52 40 28.72 0 52-17.909 52-40-4.618-72.485-18.78-132.767.33-196.436-18.491-5.267-40.012-7.365-61.293-7.236zm5.456 15.635c11.697-.073 23.313.706 34.174 2.558-1.185 5.199-2.232 10.67-3.156 16.336-37.913-5.64-78.578 1.385-114.332 9.656a227.233 227.233 0 0 1 3.277-14.884c19.722-7.718 50.145-13.48 80.037-13.666z",stil:"M210.652 145.922c-35.467.215-70.267 6.618-89.252 14.863-14.085 43.136-16.33 127.919-6.736 180.518-8.452-4.265-18.339-6.543-28.447-6.555-28.719 0-52 17.909-52 40s23.281 40 52 40 52.002-17.909 52.002-40c-6.166-49.187-13.74-115.12-8.225-165.437 37.756-7.722 77.49-17.422 114.688-10.715-4.152 38.294-3.03 82.424 3.377 117.552-8.452-4.265-18.335-6.543-28.444-6.554-28.719 0-52 17.908-52 40 0 22.091 23.281 40 52 40s52-17.909 52-40c-4.618-72.485-18.78-132.767.33-196.436-18.492-5.267-40.012-7.365-61.293-7.236zm5.457 15.635c11.697-.073 23.313.706 34.174 2.558-1.185 5.199-2.232 10.67-3.156 16.336-37.913-5.64-78.578 1.385-114.332 9.656a227.233 227.233 0 0 1 3.277-14.884c19.722-7.718 50.145-13.48 80.037-13.666zm116.62 17.714L307.27 204.73 358.543 256l-51.272 51.271 25.458 25.458L384 281.457l51.271 51.272 25.458-25.458L409.457 256l51.272-51.271-25.458-25.458L384 230.543l-51.271-51.272z",strijder:"M96.37 32l-48 64h32v64h32.03V96h32L96.37 32zm160.03 0l-48 64h32v64h32V96h32l-48-64zm160 0l-48 64h32v64h32V96h32l-48-64zM96.37 192c-17.2 0-32.5 18.4-32.5 42.5 0 12.4 4.1 23.4 10.3 31l6.2 7.8-9.9 1.5c-9.4 1.5-15.8 6-21.1 13.1-5.3 7.1-9.2 16.9-11.6 28.4-4.7 20.9-4.8 46.6-4.8 69h25.9l6.3 98h59.73l7.2-98h27.3c-.1-22.1-1.2-47.5-6.3-68.3-2.8-11.3-6.7-21.2-12-28.4-5.1-7.1-11.4-11.6-19.9-13.2l-9.7-1.8 6.4-7.5c6.4-7.8 10.8-18.9 10.8-31.6 0-22.7-13.7-40.4-29.13-42.5h-3.2zm160.03 0c-17.2 0-32.5 18.4-32.5 42.5 0 12.4 4.1 23.4 10.3 31l6.2 7.8-9.9 1.5c-9.4 1.5-15.8 6-21.1 13.1-5.3 7.1-9.2 16.9-11.6 28.4-4.7 20.9-4.8 46.6-4.8 69h25.9l6.3 98h59.7l7.2-98h27.3c-.1-22.1-1.2-47.5-6.3-68.3-2.8-11.3-6.7-21.2-12-28.4-5.1-7.1-11.4-11.6-19.9-13.2l-9.7-1.8 6.4-7.5c6.4-7.8 10.8-18.9 10.8-31.6 0-22.7-13.7-40.4-29.1-42.5h-3.2zm160 0c-17.1 0-32.4 18.4-32.4 42.5 0 12.4 4.1 23.4 10.3 31l6.2 7.8-9.9 1.5c-9.4 1.5-15.9 6-21.2 13.1-5.3 7.1-9.2 16.9-11.6 28.4-4.7 20.9-4.8 46.6-4.8 69h25.9l6.4 98h59.6l7.3-98h27.2c-.1-22.1-1.2-47.5-6.2-68.3-2.8-11.3-6.8-21.2-12.1-28.4-5.1-7.1-11.4-11.6-19.8-13.2l-9.7-1.8 6.3-7.5c6.4-7.8 10.8-18.9 10.8-31.6 0-22.7-13.7-40.4-29.1-42.5h-3.2z",terug:"M19.828 18.256l-.002.015c249.642 36.995 371.904 169.983 397.32 278.01-2.094 5.977-4.496 11.044-7.068 14.968-17.29 26.383-62.522 40.075-101.654 28.596 5.984-19.75 10.132-39.834 12.07-59.12-95.46 8.177-212.544 8.42-301.207-22.642 41.727 95.317 99.325 164.465 164.983 230.08 18.296-2.164 35.807-11.35 51.837-25.37 85.218 34.667 188.066-2.555 226.748-60.68 46.922-70.5 74.07-317.52-167.462-383.856H232.81c160.326 54.874 195.73 167.74 191.573 239.03-37.15-93.627-137.68-191.855-312.38-239.03H19.83z",sluiten:"M256 16C123.45 16 16 123.45 16 256s107.45 240 240 240 240-107.45 240-240S388.55 16 256 16zm0 60c99.41 0 180 80.59 180 180s-80.59 180-180 180S76 355.41 76 256 156.59 76 256 76zm-80.625 60c-.97-.005-2.006.112-3.063.313v-.032c-18.297 3.436-45.264 34.743-33.375 46.626l73.157 73.125-73.156 73.126c-14.63 14.625 29.275 58.534 43.906 43.906L256 299.906l73.156 73.156c14.63 14.628 58.537-29.28 43.906-43.906l-73.156-73.125 73.156-73.124c14.63-14.625-29.275-58.5-43.906-43.875L256 212.157l-73.156-73.125c-2.06-2.046-4.56-3.015-7.47-3.03z",zwaarden:"M19.75 14.438c59.538 112.29 142.51 202.35 232.28 292.718l3.626 3.75.063-.062c21.827 21.93 44.04 43.923 66.405 66.25-18.856 14.813-38.974 28.2-59.938 40.312l28.532 28.53 68.717-68.717c42.337 27.636 76.286 63.646 104.094 105.81l28.064-28.06c-42.47-27.493-79.74-60.206-106.03-103.876l68.936-68.938-28.53-28.53c-11.115 21.853-24.413 42.015-39.47 60.593-43.852-43.8-86.462-85.842-130.125-125.47-.224-.203-.432-.422-.656-.625C183.624 122.75 108.515 63.91 19.75 14.437zm471.875 0c-83.038 46.28-154.122 100.78-221.97 161.156l22.814 21.562 56.81-56.812 13.22 13.187-56.438 56.44 24.594 23.186c61.802-66.92 117.6-136.92 160.97-218.72zm-329.53 125.906l200.56 200.53c-4.36 4.443-8.84 8.793-13.405 13.032L148.875 153.53l13.22-13.186zm-76.69 113.28l-28.5 28.532 68.907 68.906c-26.29 43.673-63.53 76.414-106 103.907l28.063 28.06c27.807-42.164 61.758-78.174 104.094-105.81l68.718 68.717 28.53-28.53c-20.962-12.113-41.08-25.5-59.937-40.313 17.865-17.83 35.61-35.433 53.157-52.97l-24.843-25.655-55.47 55.467c-4.565-4.238-9.014-8.62-13.374-13.062l55.844-55.844-24.53-25.374c-18.28 17.856-36.602 36.06-55.158 54.594-15.068-18.587-28.38-38.758-39.5-60.625z",banier:"M256 23.57l-16.1 48.86h32.2zM73 90.43v15.97h366V90.43zm48 33.97V479l135-105 135 105V124.4zm87 37h96l-32 80 80-32v96l-80-32 32 80h-96l32-80-80 32v-96l80 32zm48 235.4l-23 17.9v73.7h46v-73.7z"},sh=(i,e="")=>`<svg class="ic ${e}" viewBox="0 0 512 512" aria-hidden="true"><path d="${fm[i]}"/></svg>`;var Q={A:0,B:1,X:2,Y:3,L1:4,R1:5,L2:6,R2:7,SELECT:8,START:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15},ms=.18,Ka=i=>Math.abs(i||0)<ms?0:(i-Math.sign(i)*ms)/(1-ms),mm={[Q.UP]:[0,-1],[Q.DOWN]:[0,1],[Q.LEFT]:[-1,0],[Q.RIGHT]:[1,0]};function oh({layer:i,press:e,release:t,move:r,look:a,first:n}){let s=new Map,o=new Set,l=new Set,h=!1,u=!1,c={get on(){return h},held:new Set};function d(E){h!==E&&(h=E,document.body.classList.toggle("pad",E),E||y(null))}addEventListener("gamepadconnected",E=>{let R=E.gamepad;R&&R.buttons&&R.buttons.forEach((L,P)=>{L&&(L.pressed||L.value>.5)&&o.add(P)})}),addEventListener("gamepaddisconnected",()=>{p().length||(d(!1),r(0,0))}),addEventListener("pointerdown",()=>d(!1),!0),addEventListener("keydown",E=>{!E.repeat&&!E.metaKey&&!E.ctrlKey&&d(!0)},!0);function p(){return navigator.getGamepads?[...navigator.getGamepads()].filter(E=>E&&E.connected!==!1):[]}let m=null,v=null,x=null,f={dir:null,t:0,lock:!1},g=E=>E.id||E.dataset.do||E.dataset.area||E.dataset.m||(E.dataset.k!==void 0?"k"+E.dataset.k:null)||(E.dataset.v!==void 0&&E.closest(".pick")?E.closest(".pick").dataset.key+":"+E.dataset.v:null),_=E=>{if(!E||!E.isConnected)return!1;let R=E.getBoundingClientRect();return R.width>0&&R.height>0&&getComputedStyle(E).visibility!=="hidden"};function y(E){if(m!==E&&(m&&m.classList.remove("pf"),m=E,E)){E.classList.add("pf"),v=g(E);try{E.scrollIntoView({block:"nearest"})}catch(R){}}}let S=E=>{let R=E.getBoundingClientRect();return[R.left+R.width/2,R.top+R.height/2]};function w(E,R,L){if(!m){y(E[0]);return}let[P,j]=S(m),F=null,z=1/0;for(let Z of E){if(Z===m)continue;let[fe,ue]=S(Z),ce=fe-P,$=ue-j,oe=ce*R+$*L;if(oe<=4)continue;let _e=oe+Math.abs(ce*L-$*R)*2.5;_e<z&&(z=_e,F=Z)}F&&y(F)}function k(E,R){let L=+E.step||.1,P=Math.min(+E.max,Math.max(+E.min,+E.value+R*L));E.value=String(+P.toFixed(3)),E.dispatchEvent(new Event("input",{bubbles:!0})),E.dispatchEvent(new Event("change",{bubbles:!0}))}function A(E,R,L,P,j){E.id!==x&&(x=E.id,v=null,y(null));let F=E.els.filter(_);F.includes(m)||y(v&&F.find(z=>g(z)===v)||F[0]||null),E.scroll&&P&&(document.getElementById("tekstInhoud").scrollTop+=P*j*900),L&&E.scroll&&L[1]&&(document.getElementById("tekstInhoud").scrollTop+=L[1]*innerHeight*.16,L=null),L&&(m&&m.type==="range"&&L[0]?k(m,L[0]):F.length&&w(F,L[0],L[1])),R(Q.A)?m?m.click():E.back():R(Q.B)&&E.back()}return c.step=E=>{let R=p(),L=R.find(re=>re.mapping==="standard")||R[0];if(!L){o.size&&o.clear();return}let P=L.buttons.map(re=>!!(re&&(re.pressed||re.value>.5))),j=s.get(L.index)||[];s.set(L.index,P);let F=re=>P[re]&&!j[re]||o.has(re),z=Ka(L.axes[0]),Z=Ka(L.axes[1]),fe=Ka(L.axes[2]),ue=Ka(L.axes[3]);(P.some(Boolean)||o.size||z||Z||fe||ue)&&(d(!0),u||(u=!0,n&&n())),c.held.clear(),P.forEach((re,Pt)=>{re&&c.held.add(Pt)});let $=i(),oe=null;for(let re of[Q.UP,Q.DOWN,Q.LEFT,Q.RIGHT])(P[re]||o.has(re))&&(oe=mm[re]);!oe&&$&&$.modal&&Math.hypot(z,Z)>.55&&(oe=Math.abs(z)>Math.abs(Z)?[Math.sign(z),0]:[0,Math.sign(Z)]),$&&$.id!==x&&(f.lock=!0),oe||(f.lock=!1);let _e=null;!oe||f.lock?f.dir=null:!f.dir||f.dir[0]!==oe[0]||f.dir[1]!==oe[1]?(f.dir=oe,f.t=.42,_e=oe):(f.t-=E,f.t<=0&&(f.t=.16,_e=oe)),!$&&x&&(x=null,y(null));let qe=$?new Set([Q.A,Q.B,Q.UP,Q.DOWN,Q.LEFT,Q.RIGHT,...$.modal?[Q.X,Q.Y,Q.L1,Q.R1,Q.L2,Q.R2,Q.L3,Q.R3,Q.SELECT]:[]]):new Set;for(let re=0;re<P.length;re++)F(re)&&!qe.has(re)&&(l.add(re),e(re)),!P[re]&&(j[re]||o.has(re))&&l.has(re)&&(l.delete(re),t(re));if(o.clear(),$){if(A($,F,_e,ue,E),$.modal){r(0,0);return}r(z,Z),a(fe,ue,E);return}r(z,Z),a(fe,ue,E)},c}var tn=Object.values(Pe).flatMap(i=>i.figuren),gs=["burenruzie-team","burenruzie-overkant"],Xe=i=>document.getElementById(i),ht=(i,e=12)=>[...String(i!=null?i:"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e<>&"`]/g,"").trim()].slice(0,e).join("").trim();function Hr(i){if(!i||typeof i!="object"||!Object.hasOwn(Pe,i.team)||!Array.isArray(i.leden)||i.leden.length!==4)return null;let e=Pe[i.team].figuren,t=i.leden.map(r=>e.includes(r==null?void 0:r.fig)?{fig:r.fig,naam:ht(r.naam)||Qr[r.fig]}:null);return t.every(Boolean)&&new Set(t.map(r=>r.fig)).size===4?{team:i.team,naam:ht(i.naam,14),leden:t}:null}var rn=ea;function yt(i){try{return Hr(JSON.parse(localStorage.getItem(gs[i])))}catch(e){return null}}var vs=()=>{try{return JSON.parse(localStorage.getItem("burenruzie-namen"))||{}}catch(i){return{}}},$a=i=>ht(vs()[i])||Qr[i];function gm(i){let e=vs(),t=0;for(let[,r,a]of String(i).matchAll(/\b(f\d\d|b\d|m\d)\s*=\s*([^,;\n]+)/g))tn.includes(r)&&ht(a)&&(e[r]=ht(a),t++);if(!t)return 0;localStorage.setItem("burenruzie-namen",JSON.stringify(e));for(let r of[0,1]){let a=yt(r);a&&(a.leden.forEach(n=>{n.naam=$a(n.fig)}),localStorage.setItem(gs[r],JSON.stringify(a)))}return t}function Qa(i){let e=document.createElement("i");return e.className="portret",e.style.backgroundImage=`url(./assets/klei/fig_${i}.webp)`,e}var en=class{constructor(){this.t=0,this.plek=0,this.g=[null,null],Xe("gezinTabs").addEventListener("click",e=>{let t=e.target.closest("[data-gezin]");t&&(this.t=+t.dataset.gezin,this.plek=0,this.teken())});for(let[e,t]of Object.entries(Pe)){let r=document.createElement("button");r.dataset.team=e,r.className="ploeg",r.append(...t.figuren.slice(0,3).map(Qa));let a=document.createElement("span");a.textContent=t.naam,r.append(a),r.addEventListener("click",()=>this.ploeg(e)),Xe("gezinPloeg").append(r)}Xe("gezinNaam").addEventListener("input",()=>{this.g[this.t].naam=Xe("gezinNaam").value}),Xe("gezinNaam").addEventListener("paste",e=>{var r;gm((r=e.clipboardData)==null?void 0:r.getData("text"))&&(e.preventDefault(),this.g.forEach(a=>a.leden.forEach(n=>{n.naam=$a(n.fig)})),this.teken())}),Xe("gezinKlaar").addEventListener("click",()=>this.sluit());for(let e=0;e<4;e++){let t=document.createElement("div"),r=document.createElement("button"),a=document.createElement("input");t.className="gezinslid",r.className="lidPortret",r.setAttribute("aria-label",`Figuur ${e+1} wisselen`),Object.assign(a,{maxLength:12,autocomplete:"off",enterKeyHint:"done"}),a.setAttribute("aria-label",`Naam van figuur ${e+1}`),r.addEventListener("click",()=>this.wissel(e)),a.addEventListener("input",()=>{this.g[this.t].leden[e].naam=a.value}),a.addEventListener("keydown",n=>{n.key==="Enter"&&a.blur()}),t.append(r,a),Xe("gezinLeden").append(t)}}open(e,t){this.klaar=t,this.t=0,this.g=[0,1].map(r=>yt(r)||ea(r)),this.was=JSON.stringify(this.g),Xe("gezinTabs").classList.toggle("verborgen",!e),Xe("gezin").classList.remove("verborgen"),this.teken()}ploeg(e){let t=this.g[this.t];t.team!==e&&(Object.assign(t,{team:e,leden:Pe[e].figuren.slice(0,4).map(r=>({fig:r,naam:$a(r)}))}),this.teken())}wissel(e){let t=this.g[this.t],r=Pe[t.team].figuren,a=r.filter(n=>!t.leden.some(s=>s.fig===n));if(a.length){let n=r.indexOf(t.leden[e].fig),s=a.find(o=>r.indexOf(o)>n)||a[0];t.leden[e]={fig:s,naam:$a(s)}}else{let n=t.leden[e],s=(e+1)%4;t.leden[e]=t.leden[s],t.leden[s]=n}this.teken()}teken(){let e=this.g[this.t];Xe("gezinNaam").value=e.naam,Xe("gezinNaam").placeholder=Pe[e.team].naam,Xe("gezin").dataset.kant=this.t,Xe("gezin").dataset.meer=Pe[e.team].figuren.length>4?1:0,document.querySelectorAll("#gezinTabs [data-gezin]").forEach(t=>t.classList.toggle("aan",+t.dataset.gezin===this.t)),document.querySelectorAll(".ploeg").forEach(t=>t.classList.toggle("aan",t.dataset.team===e.team)),[...Xe("gezinLeden").children].forEach((t,r)=>{t.firstChild.replaceChildren(Qa(e.leden[r].fig)),t.lastChild.value=e.leden[r].naam})}sluit(){var r,a,n;(a=(r=document.activeElement)==null?void 0:r.blur)==null||a.call(r);let e=JSON.parse(this.was),t=vs();this.g.forEach((s,o)=>{if(JSON.stringify(s)!==JSON.stringify(e[o])){localStorage.setItem(gs[o],JSON.stringify(Hr(s)));for(let l of s.leden)ht(l.naam)&&(t[l.fig]=ht(l.naam))}}),localStorage.setItem("burenruzie-namen",JSON.stringify(t)),Xe("gezin").classList.add("verborgen"),(n=this.klaar)==null||n.call(this)}};var vm=/^(127\.0\.0\.1|localhost)$/.test(location.hostname),lh=vm?"http://127.0.0.1:8842":"https://burenruzie-online.bobvindt.nl",hh="[a-hjkmnp-z2-9]{5}",uh=new RegExp(`^([a-z0-9]{12}|${hh})$`);function _m(i){i=String(i||"").toLowerCase();let e=i.match(/[?&]potje=([a-z0-9]+)/)||i.match(new RegExp(`code:?\\s*(${hh})(?![a-z0-9])`)),t=e?e[1]:i.replace(/[^a-z0-9]/g,"");return uh.test(t)?t:null}var de=i=>document.getElementById(i),De=(i,e)=>de(i).classList.toggle("verborgen",!e),an=class{constructor(e){Object.assign(this,{haken:e,id:null,ws:null,aan:!1,jij:null,spelers:[],nr:0,wie:null,over:!1,begonnen:!1,afgelopen:!1,baas:null,laatsteStaat:null,wachtrij:null,poging:0}),de("onlineKnop").addEventListener("click",()=>this.open(null)),de("onlineNaamRij").addEventListener("submit",r=>{r.preventDefault(),this.naamKlaar()}),de("onlineCodeRij").addEventListener("submit",r=>{r.preventDefault();let a=_m(de("onlineCode").value);if(!a){this.meld("Die code klopt niet.");return}this.id=a,this.naamKlaar()}),de("onlineCodeGroot").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(this.id.toUpperCase()),de("onlineCodeGroot").classList.add("gekopieerd"),setTimeout(()=>de("onlineCodeGroot").classList.remove("gekopieerd"),1200)}catch(r){}}),de("onlineGezin").addEventListener("click",()=>e.gezin(()=>this.stuur({t:"gezin",gezin:yt(0),overkant:yt(1)}))),de("onlineWeg").addEventListener("click",()=>this.verlaat()),de("onlineStart").addEventListener("click",()=>{this.ikBenBaas()&&this.verbonden()&&this.stuur({t:"start",...e.nieuwSpel()})}),de("onlineKopie").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(this.link()),de("onlineKopie").textContent="Gekopieerd"}catch(r){prompt("Link",this.link())}setTimeout(()=>{de("onlineKopie").textContent="Kopieer de link"},1800)}),document.addEventListener("visibilitychange",()=>{!document.hidden&&this.aan&&this.controleer()}),addEventListener("online",()=>{this.aan&&this.controleer()}),setInterval(()=>{this.aan&&!document.hidden&&this.controleer()},12e3);let t=new URLSearchParams(location.search).get("potje");this.uitLink=uh.test((t||"").toLowerCase())?t.toLowerCase():null}link(){return`${location.origin}${location.pathname}?potje=${this.id}`}teamVan(e,t){return(t?e==null?void 0:e.overkant:e==null?void 0:e.gezin)||rn(t)}gezinnen(){return[0,1].map(e=>{let t=this.spelers.filter(a=>a.er&&a.plek%2===e).sort((a,n)=>a.plek-n.plek),r=this.teamVan(t[0],e);return{team:r.team,naam:t.length===1?r.naam||"":t.map(a=>a.naam).join(" + "),leden:r.leden}})}ikBenBaas(){return this.jij!==null&&this.jij===this.baas}mijnBeurt(){return this.aan&&this.wie===this.jij}verbonden(){var e;return((e=this.ws)==null?void 0:e.readyState)===1&&this.jij!==null}speler(e){return this.spelers.find(t=>t.id===e)}open(e){this.id=e,this.aan=!0,this.kamerKlaar=!1,De("begin",!1),De("online",!0),this.meld(""),De("onlineNaamRij",!0),De("onlineCodeRij",!e),de("onlineCode").value="",De("onlineKamer",!1),de("onlineNaam").value=localStorage.getItem("burenruzie-naam")||"",de("onlineIn").textContent=e?"Doe mee":"Nieuw potje"}async naamKlaar(){let e=de("onlineNaam").value.trim().slice(0,12);if(!e){this.uitLink||(this.id=null),this.meld("Vul eerst je naam in."),de("onlineNaam").focus();return}this.meld(""),localStorage.setItem("burenruzie-naam",e),de("onlineNaam").blur(),de("onlineIn").disabled=!0;try{if(!this.id){let t=await fetch(lh+"/nieuw",{method:"POST"});if(!t.ok)throw 0;this.id=(await t.json()).id}history.replaceState(null,"","?potje="+this.id),localStorage.setItem("burenruzie-potje",this.id),this.verbind()}catch(t){this.meld("Geen verbinding. Probeer het zo nog eens.")}de("onlineIn").disabled=!1}meld(e){de("onlineMelding").textContent=e,De("onlineMelding",!!e)}geheim(){let e=localStorage.getItem("burenruzie-speler");return e||(e=crypto.randomUUID?crypto.randomUUID():[...crypto.getRandomValues(new Uint8Array(18))].map(t=>t.toString(16).padStart(2,"0")).join(""),localStorage.setItem("burenruzie-speler",e)),e}tekenKamer(){De("onlineNaamRij",!1),De("onlineCodeRij",!1),De("onlineKamer",!0),this.meld("");let e=this.id.length===5;De("onlineCodeGroot",e&&!this.begonnen),de("onlineCodeGroot").textContent=this.id.toUpperCase();let t=de("onlinePlekken");t.textContent="";for(let n=0;n<4;n++){let s=this.spelers.find(l=>l.plek===n),o=document.createElement(s?"div":"button");if(s||(o.setAttribute("aria-label",n%2?"Ga naar de overkant":"Ga naar de tuin"),o.addEventListener("click",()=>this.stuur({t:"plek",plek:n}))),o.className=`plek ${n%2?"rood":""} ${s?"":"leeg"} ${s&&!s.er?"weg":""} ${(s==null?void 0:s.id)===this.jij?"jij":""}`,s){let l=document.createElement("b"),h=document.createElement("span");l.textContent=s.naam,h.className="hoofden",h.append(...this.teamVan(s,n%2).leden.map(u=>Qa(u.fig))),o.append(l,h)}t.append(o)}de("onlineApp").href="https://wa.me/?text="+encodeURIComponent("Kort Lontje! Kom matten?"+(e?`
Code: ${this.id.toUpperCase()}
`:" ")+this.link());let r=this.spelers.filter(n=>n.er),a=Math.min(...[0,1].map(n=>r.filter(s=>s.plek%2===n).length));De("onlineStart",this.ikBenBaas()),de("onlineStart").disabled=a<1,De("onlineGezin",!this.begonnen||this.afgelopen),de("onlineStart").textContent=this.afgelopen?"Nog een keer":"Start";for(let n of["onlineApp","onlineKopie"])De(n,!this.begonnen)}revanche(){let e=this.spelers.filter(t=>t.er);this.ikBenBaas()&&this.verbonden()&&[0,1].every(t=>e.some(r=>r.plek%2===t))?this.stuur({t:"start",...this.haken.nieuwSpel()}):this.toonKamer()}toonKamer(){De("online",!0),this.tekenKamer()}verlaat(){this.aan=!1,this.jij=null,this.wachtrij=null;let e=this.ws;this.ws=null;try{e==null||e.close()}catch(t){}this.spelers=[],this.begonnen=this.afgelopen=!1,this.nr=0,this.wie=null,this.laatsteStaat=null,De("geenVerbinding",!1),De("online",!1),this.id=this.uitLink=null,this.geladen=!1,localStorage.removeItem("burenruzie-potje"),history.replaceState(null,"",location.pathname),this.haken.weg()}verbind(){if(clearTimeout(this.klok),!this.aan||!this.id)return;let e=this.ws;this.ws=null;try{e==null||e.close()}catch(r){}let t=this.ws=new WebSocket(lh.replace(/^http/,"ws")+"/kamer/"+this.id);t.onopen=()=>{t===this.ws&&t.send(JSON.stringify({t:"hallo",naam:localStorage.getItem("burenruzie-naam")||"",v:14,geheim:this.geheim(),gezin:yt(0),overkant:yt(1)}))},t.onmessage=r=>{if(t!==this.ws||(this.pong=performance.now(),r.data==="pong"))return;let a;try{a=JSON.parse(r.data)}catch(n){return}this.bericht(a)},t.onclose=()=>{t===this.ws&&(this.ws=null,this.aan&&(De("geenVerbinding",this.kamerKlaar),this.klok=setTimeout(()=>this.verbind(),Math.min(5e3,500*2**this.poging++))))}}controleer(){if(!this.id||!this.kamerKlaar)return;if(!this.ws)return this.verbind();if(this.ws.readyState!==1)return;let e=performance.now(),t=this.ws;try{t.send("ping")}catch(r){}setTimeout(()=>{t===this.ws&&!((this.pong||0)>=e)&&this.verbind()},5e3)}stuur(e){var t;return((t=this.ws)==null?void 0:t.readyState)===1?(this.ws.send(JSON.stringify(e)),!0):!1}live(e){this.stuur({...e,t:"live",nr:this.nr})}klaar(e){this.wachtrij={...e,nr:this.nr},this.stuur(this.wachtrij)}bericht(e){if(e.t==="nee"){this.ws=null,this.uitLink=null,localStorage.removeItem("burenruzie-potje"),history.replaceState(null,"",location.pathname),this.open(null),this.meld({vol:"Dit potje zit vol.",bezig:"Dit potje is al begonnen.",oud:"Jullie versies zijn niet gelijk. Werk allebei het spel bij.",weg:"Deze code is niet (meer) bekend."}[e.reden]||"Dat lukt niet.");return}if(e.t==="kamer"){this.poging=0,e.afgelopen&&(this.wachtrij=null,this.geladen=!1),De("geenVerbinding",!1);let t=!this.kamerKlaar;this.kamerKlaar=!0,Object.assign(this,{jij:e.jij,baas:e.baas,spelers:e.spelers.map(r=>({...r,naam:ht(r.naam)||"Buur",gewonnen:Math.max(0,Math.min(999,r.gewonnen|0)),gezin:Hr(r.gezin),overkant:Hr(r.overkant)})),begonnen:e.begonnen,afgelopen:e.afgelopen}),(!de("online").classList.contains("verborgen")||t&&!e.begonnen)&&this.tekenKamer(),this.haken.opSpelers();return}if(e.t==="staat"){if(this.wachtrij){if(e.nr===this.wachtrij.nr&&e.wie===this.jij&&!e.over){this.stuur(this.wachtrij);return}this.wachtrij=null}if(e.nr===this.nr&&e.wie===this.wie&&e.over===this.over&&this.geladen)return;Object.assign(this,{nr:e.nr,wie:e.wie,over:e.over,geladen:!0}),De("online",!1),this.haken.opStaat(e.staat);return}e.t==="live"&&e.nr===this.nr&&this.haken.opLive(e),e.t==="einde"&&e.nr===this.nr&&this.haken.opEinde(e)}};var xm=()=>{try{return localStorage.getItem("kortlontje-tv-taal")}catch(i){return null}},Jt=xm()||(/^nl/i.test(navigator.language||"nl")?"nl":"en"),nn=()=>Jt,ym={"Nieuwe versie · bijwerken":"New version · update",Verder:"Resume","Nieuw spel":"New game",Makers:"Credits",Menu:"Menu",Revanche:"Rematch",Gelijkspel:"Draw",Sluiten:"Close",Klaar:"Done","Mijn team":"My team","De overkant":"Other side","Naam van het team":"Team name",Muziek:"Music",Geluiden:"Sounds",Versie:"Version","Niet meer tonen":"Don't show again","Wat is er nieuw":"What's new","De buren":"The neighbours","De familie":"The family","De kinderen":"The kids",ME:"Riot cops","Cobra 6":"Cobra 6","Romeinse kaars":"Roman candle","Driedubbele kaars":"Triple candle","Vuurpijl uit de hand":"Handheld rocket",Shell:"Shell",Reuzenshell:"Giant shell",Fontein:"Fountain",Random:"Random","Gillende keukenmeid":"Screamer",Ratelband:"Firecracker roll","Brandende kerstboom":"Burning Christmas tree",Melkbus:"Milk churn",Vuurwerktaart:"Cake",Stinkbom:"Stink bomb",Drone:"Drone",Katapult:"Slingshot",Waterballon:"Water balloon",Eieren:"Eggs",Superspuit:"Super soaker",Traangas:"Tear gas",Rubberkogels:"Rubber bullets",Flitsgranaat:"Flashbang",Waterkanon:"Water cannon",Charge:"Charge",Politiehelikopter:"Police helicopter","Worst voor DAX":"Sausage for DAX"},Mt=i=>Jt==="en"&&ym[i]||i,dh=new Map;for(let i of[...Object.values(Y),...Object.values(Pe)])i.naam&&dh.set(i,i.naam);var ch="“Scheming Weasel (faster version)”, Kevin MacLeod (incompetech.com), CC BY 4.0",ph=i=>Jt==="en"?`<h2>Credits</h2><p><b>Everything you see</b> was made from clay in Blender, just for this game: the neighbours, the family, the riot cops, DAX, the street, the fireworks and the controls.</p><p><b>Lettering:</b> Titan One, Bungee and Permanent Marker (Google Fonts, open licence).</p><p><b>Voices:</b> Bob's own recordings.</p><p><b>Music:</b> ${ch}.</p><p><b>Sound:</b> Freesound (CC0 and CC BY 4.0; names in the README) and Kenney (CC0).</p><p><b>Tech:</b> three.js (MIT).</p>`:i.replace("<p><b>Geluid:",`<p><b>Muziek:</b> ${ch}.</p>
<p><b>Geluid:`),Mm=[["8.5.0","31 December 2026",["The field has been rebuilt from the air: behind the garden the car park, then grass, the playground and the path with the riot cops.","More height. You can stand on the porch roof, the house, the cars, the van and the climbing frame.","The fence in front of you is half as high. Throw over it and duck behind it."]],["8.4.0","31 December 2026",["Whoever is knocked out grows angel wings and flutters up into the night."]],["8.3.0","31 December 2026",["Fireworks now blast round, scorched holes in the fence, the hedge and the wall.","Loose things, like the barbecue, the car and the swing, get blown away."]]],fh=i=>Jt==="en"?`<h2>${Mt("Wat is er nieuw")}</h2>`+Mm.map(([e,t,r])=>`<h3>${e} · ${t}</h3><ul>${r.map(a=>`<li>${a}</li>`).join("")}</ul>`).join(""):i;function _s(i){if(i){Jt=i;try{localStorage.setItem("kortlontje-tv-taal",i)}catch(t){}}document.documentElement.lang=Jt,document.title=Jt==="en"?"Short Fuse":"Kort Lontje",document.body.classList.toggle("en",Jt==="en");for(let[t,r]of dh)t.naam=Mt(r);document.querySelectorAll("[data-t]").forEach(t=>{t.textContent=Mt(t.dataset.t)}),document.querySelectorAll("[data-ph]").forEach(t=>{t.placeholder=Mt(t.dataset.ph)}),document.querySelectorAll(".ploeg").forEach(t=>{t.lastChild.textContent=Pe[t.dataset.team].naam});let e=Mt("Versie")+" "+zr[0].versie;for(let t of["versieKnop","versieKnop2"])document.getElementById(t).textContent=e;document.getElementById("menuTaal").textContent=Jt==="en"?"Nederlands":"English"}var Te=i=>document.getElementById(i),sn=i=>Te(i).classList.contains("verborgen");function mh(i){let e=Te("tvRij"),t=!1,r=u=>{t=u,document.body.classList.toggle("rijOpen",u)},a=()=>r(!1);Te("tvSpring").addEventListener("click",()=>{a(),i.mijn()&&i.spring()}),Te("tvMenu").addEventListener("click",()=>{a(),n()}),Te("kWapen").addEventListener("click",a),Te("kDax").addEventListener("click",a);let n=()=>{document.body.classList.toggle("inBegin",!sn("begin")),Te("menuVerder").dataset.t=sn("begin")?"Verder":"Sluiten",Te("menuVerder").textContent=Mt(Te("menuVerder").dataset.t),l(),Te("menu").classList.remove("verborgen")};Te("tvBeginMenu").addEventListener("click",n),Te("menuKnop").addEventListener("click",n);let s=()=>{window.parent!==window?window.parent.postMessage("tv-terug","*"):history.length>1&&history.back()},o=[["volMuziek","muziek"],["volEffect","effect"]],l=()=>{for(let[u,c]of o){let d=i.geluid.stand[c],p=Te(u);p.value=d.aan?d.trap:0,p.style.setProperty("--v",(d.aan?d.trap:0)*10+"%"),p.classList.toggle("uit",!d.aan)}};for(let[u,c]of o)Te(u).addEventListener("input",()=>{i.geluid.start(),i.geluid.zet(c,{trap:Number(Te(u).value)}),l(),c==="effect"&&i.geluid.speel("plof",{volume:.8})}),Te(u).addEventListener("click",()=>{i.geluid.zet(c,{aan:!i.geluid.stand[c].aan}),l()});Te("menuTaal").addEventListener("click",()=>{_s(nn()==="en"?"nl":"en"),i.namen(),n()}),_s(),i.namen(),l();let h=()=>{document.body.classList.toggle("film",!sn("film")),document.body.classList.toggle("gezinOpen",!sn("gezin")),t&&(!i.mijn()||i.laagZonder())&&a()};return new MutationObserver(h).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["class"]}),document.addEventListener("visibilitychange",()=>i.geluid.rust(document.hidden)),window.KL={laag:()=>i.laag(),mijn:()=>i.mijn(),doel:()=>i.doelNodig(),wapens:()=>i.wapens(),terug(){let u=i.laag();if(!u){i.mijn()?r(!0):n();return}u.id==="begin"?s():u.id==="einde"?Te("naarBegin").click():u.id==="door"?n():u.back()}},{laag:()=>t?{id:"rij",els:[Te("kWapen"),Te("kDax"),Te("tvSpring"),Te("tvMenu")].filter(u=>!u.disabled&&!u.classList.contains("verborgen")),back:a,modal:!0}:null,weg:s,menu:n}}var xs=()=>new Promise(i=>setTimeout(i,0));async function gh(i){let e=new ti({zaad:7,modus:"samen"});i.warm(e),await xs(),e.begin();let t=e.actief();for(let r=0;r<6;r++)e.bouw.hap(150+r*150,190,26),e.bouw.kijkSteun(),await xs();e.kiesWapen("cobra"),e.vuur({hoek:t.kijk>0?.9:2.2,kracht:.5});for(let r=0;r<700;r++)e.stap(We),r%120===0&&await xs();for(let r=0;r<4;r++)i.warm(e)}var hn=null,I=i=>document.getElementById(i),dn=(i,e)=>{try{i.setPointerCapture(e)}catch(t){}},$e=i=>new Promise(e=>setTimeout(e,i)),pi="burenruzie-spel",N=new Ya(I("spel")),G=new Ja,M=null,wh=null,Se=!0,fi=null,ws=()=>"burenruzie-zoom9-"+(N.b<N.h?"staand":"liggend"),It=()=>{var i;return(i=T.zoom)!=null?i:N.standaardZicht},ys=()=>N.cam.zicht/N.aspect,un=()=>N.b<N.h?760:1320;function Wr(i){T.zoom=Math.max(260,Math.min(un(),i)),N.cam.doelZicht=T.zoom;try{localStorage.setItem(ws(),String(Math.round(T.zoom)))}catch(e){}}var Eh=i=>{let e=+localStorage.getItem(i);return e?Math.max(260,Math.min(un(),e)):null},T={zoom:Eh(ws()),richtHoek:.5,kracht:0,laden:!1,laadStart:0,vrij:!1,vrijTot:0,tijdSchaal:1,herhaling:null,kijkNaar:null,aiLopen:!1,muis:null},J=new an({nieuwSpel:()=>kh(new ti({modus:"online",moeilijk:2,gezinnen:J.gezinnen()})),opStaat:i=>{T.nieuweStaat={staat:i,sinds:performance.now()}},opLive:i=>Em(i),opEinde:i=>Tm(i),opSpelers:()=>{Xr(),Bh()},gezin:i=>Hh.open(!0,i),weg:()=>{I("einde").classList.add("verborgen"),Xr(),Ls()}}),Es=i=>{var e;return J.aan?J.over&&J.mijnBeurt():!!((e=M.teams[i])!=null&&e.ai)};window.__burenruzie=window.__beleg={get spel(){return M},beeld:N,stand:T,geluid:G,online:J};N.opMaat=()=>{T.zoom=Eh(ws())};addEventListener("resize",N.opMaat);I("menuKnop").innerHTML=sh("menu");var Th=i=>`<svg viewBox="0 0 24 24"><path d="${i<0?"M15 4 7 12l8 8z":"M9 4l8 8-8 8z"}"/></svg>`;I("kLinks").innerHTML=Th(-1);I("kRechts").innerHTML=Th(1);I("kSpring").innerHTML='<svg viewBox="0 0 24 24"><path d="M12 4 4 13h5v7h6v-7h5z"/></svg>';I("kVuur").innerHTML='<span class="laad"></span><i class="vorig"></i><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11"/><path d="M20 3v9M20 28v9M3 20h9M28 20h9"/></svg>';I("versieKnop").textContent=I("versieKnop2").textContent="Versie "+Ct;var Ah=Object.fromEntries(Object.keys(Y).filter(i=>Y[i].beeld).map(i=>[i,`./assets/klei/${Y[i].beeld}.webp`]));(async()=>(await N.laad(i=>I("laden").firstElementChild.style.width=Math.round(i*100)+"%"),hn=mh({geluid:G,laag:or,laagZonder:Uh,mijn:()=>ge()&&["actie","terug","rijden","straal"].includes(M.beurt.fase),spring:()=>M.spring(),doelNodig:ki,wapens:()=>Ri(),namen:()=>{Xr(),vn(),M&&(Be(),N.huis)}}),await Rh(),await gh(N).catch(()=>{}),G.start(),requestAnimationFrame(Vh),I("laden").classList.add("verborgen"),I("beginKnoppen").classList.remove("verborgen"),pn(),J.uitLink?(J.open(J.uitLink),localStorage.getItem("burenruzie-potje")===J.uitLink&&J.naamKlaar()):jm()))();function pn(){let i=!1;try{let e=JSON.parse(localStorage.getItem(pi));i=(e==null?void 0:e.versie)===14,i||localStorage.removeItem(pi)}catch(e){localStorage.removeItem(pi)}I("verder").classList.toggle("verborgen",!i)}async function Rh(){Se=!0,fi=null,M=null,N.ontkoppel();for(let i of["boven","loopKnoppen","vuurKnoppen","wapenPaneel","doorgeven","film"])I(i).classList.add("verborgen")}async function Ts(i,e=null){G.start(),T.laadt=!0;try{let t=e?new ti({},e):new ti(i);await N.laadFiguren(t.eenheden.map(r=>r.fig)),M=t}catch(t){T.laadt=!1,J.aan||(localStorage.removeItem(pi),pn());return}T.laadt=!1,wh={modus:M.modus,moeilijk:M.moeilijk},Se=!1,fi=new ia(M),Object.assign(T,{laden:!1,kracht:0,herhaling:null,tijdSchaal:1,aiLopen:!1,vrij:!1,aiRicht:null,live:null,aiTerug:!1,inslagTot:0,traagSinds:0,vorigeSom:null}),J.aan&&Sm(),M.voorAfronden=Fm,N.koppel(M),Rm(),["begin","menu","einde"].forEach(t=>I(t).classList.add("verborgen")),I("boven").classList.remove("verborgen"),Xr(),Lh({team:M.beurt.team,geladen:!0})}function kh(i){let e=i.beurt;return{staat:JSON.stringify(i.bewaar()),team:e.team,j:Math.max(0,i.eenheden.filter(t=>t.team===e.team).findIndex(t=>t.id===e.eenheid))}}var ve=(i,e,t,r=0)=>typeof i=="number"&&Number.isFinite(i)?Math.max(e,Math.min(t,i)):r,je=i=>Math.round(i*100)/100;function bm(){var t,r;let{staat:i}=T.nieuweStaat;T.nieuweStaat=null;let e;try{e=JSON.parse(i)}catch(a){return}for(let a of e.teams||[])for(let n in a.munitie)a.munitie[n]=Math.round(ve(a.munitie[n],0,99));if(e.beurt){let a=$r[(r=(t=e.teams)==null?void 0:t[e.beurt.team])==null?void 0:r.soort]||[];a.includes(e.beurt.wapen)||(e.beurt.wapen=a[0]),e.beurt.lont=ve(e.beurt.lont,1,5,3)}for(let a of e.eenheden||[])a.naam=ht(a.naam)||"Buur",tn.includes(a.fig)||(a.fig=tn[0]);for(let a of e.teams||[])a.naam=ht(a.naam,28);Ts(null,e)}function Sm(){let i=M;if(i.volger=!J.mijnBeurt(),Xr(),i.volger)return;let e=()=>{let n=i.actief();return{x:je(n.x),y:je(n.y),kijk:n.kijk}},t=i.vuur.bind(i),r=i.bomLos.bind(i);i.vuur=(n={})=>{let s=i.beurt,o={k:"vuur",...e(),w:s.wapen,l:s.lont,d:s.doel,arg:n},l=t(n);return l&&J.live(o),l};let a=i.laatDax.bind(i);i.laatDax=()=>{let n={k:"dax",...e()},s=a();return s&&J.live(n),s},i.bomLos=()=>{let n=i.vliegers.find(o=>o.soort==="drone"),s=r();return s&&J.live({k:"bom",hx:je(n.x),hy:je(n.y)}),s}}function Xr(){document.body.classList.toggle("online",J.aan),[0,1].forEach(i=>{I("team"+i).querySelector(".teamNaam").textContent=!Se&&M?gn(i):""})}var vh=0;function wm(i,e){if(!J.aan||Se||!M||M.volger||i-vh<80)return;let t=M.beurt,r=M.actief();if(!r||!["actie","rijden","terug","straal"].includes(t.fase))return;vh=i;let a=M.vliegers.find(s=>s.soort==="drone"),n=T.aiRicht||{hoek:Ei(),kracht:T.laden?T.kracht:0};J.live({k:"p",f:t.fase,tijd:je(t.tijd),n:je(t.terug),x:je(r.x),y:je(r.y),vx:je(r.vx),vy:je(r.vy),v:r.vliegt?1:0,kijk:r.kijk,s:e?1:0,r:je(n.hoek),kr:je(n.kracht),w:t.wapen,l:t.lont,d:t.doel,...a?{hx:je(a.x),hy:je(a.y),hvx:je(a.vx),hvy:je(a.vy),hk:a.kijk}:{}})}function Ms(i,e){i.x=ve(e.x,2,1318,i.x),i.y=ve(e.y,-50,1e3,i.y),i.kijk=e.kijk<0?-1:1}function _h(i,e){let t=M.arsenaal(i.team).includes(e.w)?e.w:i.wapen,r=Math.round(ve(e.l,1,5,3)),a=t!==i.wapen||r!==i.lont;i.wapen=t,i.lont=r,i.doel=e.d&&typeof e.d=="object"?{x:ve(e.d.x,0,1320),y:ve(e.d.y,0,1e3)}:null,a&&Be()}function Em(i){if(!M||Se||!M.volger||T.nieuweStaat||T.laadt||M.winnaar!==null)return;let e=M.actief(),t=M.beurt;if(e){if(t.fase==="wacht"&&M.begin(),i.k==="p"){_h(t,i),t.tijd=ve(i.tijd,0,60,t.tijd),t.terug=ve(i.n,0,5),["actie","rijden","terug","straal"].includes(i.f)&&(i.f!=="straal"||t.straal)&&(t.fase=i.f),t.straal&&(t.straal.hoek=ve(i.r,-10,10)),T.aiRicht={hoek:ve(i.r,-10,10),kracht:ve(i.kr,0,1)},T.live={x:ve(i.x,2,1318,e.x),y:ve(i.y,-50,1e3,e.y),loopt:!!i.s},(i.v||Math.hypot(e.x-T.live.x,e.y-T.live.y)>40)&&Ms(e,i),e.kijk=i.kijk<0?-1:1,e.vliegt=!!i.v,e.vx=ve(i.vx,-1500,1500),e.vy=ve(i.vy,-1500,1500);let r=M.vliegers.find(a=>a.soort==="drone");r&&i.hx!==void 0&&(r.x=ve(i.hx,0,1320,r.x),r.y=ve(i.hy,0,1e3,r.y),r.vx=ve(i.hvx,-900,900),r.vy=ve(i.hvy,-900,900),r.kijk=i.hk<0?-1:1)}else if(i.k==="vuur"){_h(t,i),Ms(e,i),e.vliegt=!1,e.vx=e.vy=0,T.live=null,T.aiRicht=null,t.fase="actie";let r=i.arg||{},a={};for(let n of["hoek","kracht","x","y"])typeof r[n]=="number"&&(a[n]=ve(r[n],-5e3,5e3));M.vuur(a)}else if(i.k==="dax")Ms(e,i),M.laatDax();else if(i.k==="bom"){let r=M.vliegers.find(a=>a.soort==="drone");r&&(r.x=ve(i.hx,0,1320,r.x),r.y=ve(i.hy,0,1e3,r.y),M.bomLos())}}}function Tm(i){if(!M||Se)return;let e;try{e=JSON.parse(i.staat)}catch(t){return}for(let t of e.eenheden||[]){let r=M.eenheden.find(a=>a.id===t.id);r&&(r.hp=ve(t.hp,0,100),t.dood&&M.sterf(r))}M.volger=!0,M.winnaar=ve(i.winnaar,-1,1,-1),M.zend("einde",{winnaar:M.winnaar})}var ut={start:["hello","yessir","orders","comeonthen","watchthis"],au:["ow1","ow2","ow3","ouch","ooff1"],auKlein:["ooff2","ooff3","ow2"],dood:["byebye","ohdear","fatality"],raak:["brilliant","amazing","excellent","perfect"],mis:["missed","bummer","boring","uhoh"],eigen:["oops","stupid"],wraak:["justyouwait","illgetyou","youllregretthat","revenge","whatthe"],pesten:["goaway","leavemealone"],lucht:["incoming","takecover"],sprong:["jump1","jump2"]},Ch=new Set(["b1","b2","f02","f05","f06","f07","f08","f09","m4"]),Am=new Set(["f08","f10","f11"]),bs=i=>(Ch.has(i==null?void 0:i.fig)?1.17:.97)*(Am.has(i==null?void 0:i.fig)?1.28:1);function Ie(i,e,t={}){var r;!M||Se||(r=T.herhaling)!=null&&r.bezig||G.stem(i,{toon:bs(e),...e?{x:e.x,camX:N.cam.x}:{},...t})}var di=i=>{let e=M?M.levend(i):[];return e[Math.floor(Math.random()*e.length)]};function Rm(){let i=M,e=t=>({x:t,camX:N.cam.x});i.op("beurt",Lh),i.op("start",({eenheid:t})=>{Be(),G.speel("doek",{volume:.4}),Math.random()<.7&&Ie(ut.start,t)}),i.op("wapen",()=>{Be(),T.laden=!1,T.kracht=0,G.speel("klik",{volume:.5})}),i.op("lont",()=>Be()),i.op("doel",()=>G.speel("klik",{volume:.6})),i.op("tijdOp",()=>{T.laden=!1,N.verbergRichten(),Be()}),i.op("terug",()=>Be()),i.op("schot",({eenheid:t,wapen:r})=>{var n,s;(n=T.herhaling)!=null&&n.bezig||(T.stapTel=0,T.inslagStap=null,T.knal=null),T.inslagTot=0;let a=Y[r];["cobra","flits"].includes(r)?Ie("grenade",t):r==="reus"?Ie("runaway",t,{belangrijk:!0}):a.soort==="doel"?setTimeout(()=>Ie(ut.lucht,di(1-t.team)),900):Math.random()<.4&&Ie("fire",t),T.vrij=!1,T.kijkNaar=null,Be(),(s=T.herhaling)!=null&&s.bezig||(T.gespeeldOp=performance.now()),G.speel({rubber:"knal",traangas:"plof",waterkanon:"sirene",politieheli:"heli",drone:"drone",superspuit:"straal",katapult:"schiettuig",worst:"klik",cobra:"sis",reus:"sis",vuurpijl:"sis"}[r]||"doek",{volume:.8,toon:r==="rubber"?1.6:1,...e(t.x)}),r==="charge"&&Ie("comeonthen",t,{belangrijk:!0}),r==="vuurpijl"&&(G.speel("vlam",{volume:1,toon:1.5}),G.speel("giert",{volume:1,toon:1.1,...e(t.x)}),N.woef(t)),a.jet&&setTimeout(()=>G.speel("straal",{volume:1}),600)}),i.op("salvo",({eenheid:t,k:r})=>{G.speel(r==="ei"?"doek":"kurk",{volume:.7,toon:1.2+Math.random()*.2,...e(t.x)}),r!=="ei"&&N.gloed.zet({x:t.x+24*t.kijk,y:t.y+28,vx:0,vy:0,maat:40,krimp:!0,duur:.12,r:1,g:.7,b:.3})}),i.op("random",({eenheid:t,k:r})=>{N.toonGepakt(t,r),r==="keukenmeid"?(G.speel("giert",{volume:1,toon:1.25,...e(t.x)}),setTimeout(()=>G.speel("giert",{volume:.8,toon:1.5}),900)):G.speel("klik",{volume:.8})}),i.op("ding",t=>G.speel(t.soort==="fontein"?"sis":"ratel",{volume:.9,...e(t.x)})),i.op("dax",({eenheid:t})=>{G.speel("blaf",{volume:1,...e(t.x)}),Be()}),i.op("uitgerend",t=>{t.soort==="dax"?G.speel(t.eenheid?"grom":"blaf",{volume:.9,...e(t.x)}):G.speel("plof",{...e(t.x)}),t.eenheid&&(T.kijkNaar={x:t.x,y:t.y},T.inslagTot=performance.now()+1200)}),i.op("worst",({eenheid:t})=>{N.toonGepakt(t,"worst"),G.speel("blaf",{volume:.8,toon:1.15})}),i.op("nat",t=>{N.nat(t),t.klein||G.speel("plons",{volume:.7,...e(t.x)})}),i.op("struif",t=>G.speel("splat",{volume:.6,toon:1.3,...e(t.x)})),i.op("gas",t=>G.speel("sis",{...e(t.x)})),i.op("mest",t=>setTimeout(()=>G.speel("scheet",{...e(t.x)}),250)),i.op("ziek",({eenheid:t})=>G.speel("hoest",{volume:.8,toon:bs(t),...e(t.x)})),i.op("verbrand",({eenheid:t})=>{G.speel("sis",{volume:.5,...e(t.x)})}),i.op("gemaaid",({eenheid:t})=>Ie(ut.au,t,{belangrijk:!0})),i.op("nogEens",()=>{Be()}),i.op("pakket",()=>G.speel("vliegtuig",{volume:.35})),i.op("gepakt",({eenheid:t,inhoud:r})=>{N.toonGepakt(t,r),G.speel("klik",{volume:.9,toon:.8}),Ie(ut.raak,t),Be()}),i.op("hagel",t=>N.hagel(t)),i.op("stuiter",t=>G.speel("plof",{volume:.5,toon:1.4,...e(t.x)})),i.op("ontploffing",t=>{var r;N.ontploffing(t),!((r=T.herhaling)!=null&&r.bezig)&&(!T.knal||t.straal>T.knal.straal)&&(T.knal={x:t.x,y:t.y,straal:t.straal,stap:T.stapTel}),T.kijkNaar=T.knal||{x:t.x,y:t.y},!Ih.has(t.wapen)&&t.wapen!=="rotje"&&(T.inslagTot=performance.now()+(["goud","knetter","vlinder","palm","splitter"].includes(t.wapen)?900:2600)),T.inslagStap===null&&(T.inslagStap=T.stapTel),["bol","goud","knetter","vlinder","palm","splitter","reus"].includes(t.wapen)?(G.speel("vuurwerk",{...e(t.x)}),(t.wapen==="reus"||t.wapen==="bol")&&G.speel("inslag",{volume:1,toon:.7})):["gloei","fladder","palmster","bolster"].includes(t.wapen)?Math.random()<.3&&G.speel("vlam",{volume:.3,...e(t.x)}):["stinkbom","ei"].includes(t.wapen)?G.speel("splat",{volume:.7,...e(t.x)}):t.wapen==="ballon"?G.speel("plons",{...e(t.x)}):t.wapen==="kerstboom"?G.speel("vlam",{...e(t.x)}):t.wapen==="traangas"||t.wapen==="gasbus"?G.speel("plof",{...e(t.x)}):["ster","rotje","kaarsbal","knet","split","waaierster","fontein"].includes(t.wapen)?G.speel("ratel",{volume:.5,...e(t.x)}):t.wapen==="katapult"||t.wapen==="rubber"?G.speel("plof",{volume:.8,toon:1.3,...e(t.x)}):G.speel("inslag",{volume:Math.min(1,.5+t.straal/90),toon:Math.max(.7,1.3-t.straal/120),...e(t.x)})}),i.op("veld",t=>N.werkVeldBij(i.grond,t)),i.op("breek",t=>{N.huis.breek(t),G.speel(t.mat==="wagen"?"klang":"kraak",{volume:.8,toon:.85+Math.random()*.3,...e(t.x)})}),i.op("hap",t=>{N.huis.hap(t);let r=t.delen.some(a=>["hout","latten","haag"].includes(i.bouw.el[a.id].mat));(t.r>12||Math.random()<.3)&&G.speel(r?"kraak":"steen",{volume:Math.min(.8,.25+t.r/70),toon:.85+Math.random()*.3,...e(t.x)})}),i.op("valt",t=>{N.huis.valt(t),G.speel("kraak",{volume:.7,toon:.7,...e(t.stukken[0].x)})}),i.op("gaten",()=>N.huis.gatenVuil()),i.op("geraakt",({eenheid:t,d:r})=>{var n;let a=N.figuren.get(t.id);a&&r>0&&(a.flits=.6),r>3&&((n=T.herhaling)!=null&&n.bezig||!G.stem(r>12?ut.au:ut.auKlein,{toon:bs(t),x:t.x,camX:N.cam.x}))&&G.speel("au"+(1+Math.floor(Math.random()*3)),{volume:.7,toon:Ch.has(t.fig)?1.25:.95,...e(t.x)}),Be()}),i.op("dood",({eenheid:t})=>{var r;!((r=T.herhaling)!=null&&r.bezig)&&!t.verdronken&&(T.engel={id:t.id,tot:performance.now()+4200}),t.verdronken||G.speel("val",{...e(t.x)});for(let a=0;a<9;a++)setTimeout(()=>{M===i&&!Se&&G.speel("doek",{volume:.4-a*.035,toon:1.5+Math.random()*.2,...e(t.x)})},1500+a*503);Ie(t.verdronken?"nooo":ut.dood,t,{belangrijk:!0}),Be()}),i.op("eersteBloed",()=>setTimeout(()=>Ie("firstblood",null,{belangrijk:!0,toon:1}),500)),i.op("klaar",t=>{if(i.winnaar!==null)return;let r=i.eenheden.find(a=>a.id===t.eenheid);if(!t.gevuurd){Math.random()<.6&&Ie("coward",di(1-t.team));return}(t.eigen||0)>15&&t.schade<t.eigen?Ie(ut.eigen,r!=null&&r.dood?di(t.team):r):t.schade>=40||t.euro>=3e4?Ie(ut.raak,r!=null&&r.dood?di(t.team):r):t.schade>0||t.euro>0?Math.random()<.6&&Ie(ut.wraak,di(1-t.team)):Ie(ut.mis,r!=null&&r.dood?di(t.team):r)}),i.op("plons",t=>{N.plons(t),G.speel("plons",{volume:t.groot?1:.6,...e(t.x)}),(t.groot||!T.kijkNaar)&&(T.kijkNaar={x:t.x,y:t.y+40})}),i.op("piep",t=>G.speel("klik",{volume:.8,toon:1.8,...e(t.x)})),i.op("bomLos",t=>{var r;G.speel("doek",{volume:.6,toon:.7,...e(t.x)}),((r=i.beurt)==null?void 0:r.fase)==="rijden"&&Ie("drop",i.actief())}),i.op("instappen",()=>{G.speel("heli",{volume:.9}),Be()}),i.op("water",()=>G.speel("plons",{volume:.5,toon:.7})),i.op("sprong",t=>{G.speel("doek",{volume:.35,toon:1.3,...e(t.x)}),Ie(ut.sprong,t),t===i.actief()&&(T.vrij=!1)}),i.op("geland",({eenheid:t,v:r})=>{r>200&&G.speel("plof",{volume:Math.min(1,r/600),...e(t.x)})}),i.op("terug",()=>N.herstelFiguren()),i.op("einde",({winnaar:t})=>{if(!J.aan&&t>=0){let r=zh(),a=Fh();(r[a]||(r[a]=[0,0]))[t]++,localStorage.setItem("burenruzie-stand",JSON.stringify(r))}J.aan?i.volger||J.klaar({t:"einde",winnaar:t,staat:JSON.stringify(i.bewaar())}):localStorage.removeItem(pi),jr(!1),setTimeout(()=>{for(let r of N.figuren.values())!r.e.dood&&r.e.team===t&&(r.juich=!0);if(G.speel("juich",{volume:.8}),t>=0){let r=di(t),a=i.eenheden.filter(n=>n.team===t).every(n=>!n.dood);Ie(a?"flawless":"victory",r,{belangrijk:!0}),setTimeout(()=>Ie("laugh",di(t)),a?2800:5200)}},3600),setTimeout(()=>Hm(t),5600)})}function Lh({team:i,geladen:e}){var n,s,o,l;if(!M||Se)return;e&&((n=M.zones)!=null&&n.some(h=>h.soort==="vuur"))&&G.speel("vuur",{volume:.5}),ks(),Object.assign(T,{laden:!1,kracht:0,vrij:!1,kijkNaar:null,aiLopen:!1,herhaling:null,tijdSchaal:1,richtHoek:(l=(o=(s=M.actief())==null?void 0:s.vorig)==null?void 0:o.hoek)!=null?l:.5});{let h=M.objecten.find(u=>u.soort==="pakket"&&!u.weg&&u.parachute&&u.sinds===M.beurtNr);h&&(T.kijkNaar=h,T.inslagTot=performance.now()+2e3)}if(I("film").classList.add("verborgen"),I("wapenPaneel").classList.add("verborgen"),N.verbergRichten(),J.aan&&!e){M.volger=!0,jr(!1),J.klaar({t:"beurt",...kh(M)});return}if(!J.aan)try{localStorage.setItem(pi,JSON.stringify(M.bewaar()))}catch(h){}Be();let t=M,r=M.beurtNr,a=()=>M===t&&M.beurtNr===r&&M.winnaar===null;if(M.volger){jr(!1);return}if(Es(i)){jr(!1),Om(a).catch(()=>{a()&&M.inActie()&&M.stopBeurt()});return}M.modus==="samen"?(I("doorgeven").classList.remove("verborgen"),I("doorgeven").querySelector(".beurtStip").textContent=gn(i)):setTimeout(()=>{a()&&M.begin()},700)}I("doorgeven").addEventListener("click",()=>{I("doorgeven").classList.add("verborgen"),G.start(),M==null||M.begin()});var ge=()=>M&&!Se&&M.winnaar===null&&M.beurt&&!M.volger&&!Es(M.beurt.team)&&!T.herhaling;function jr(i){if(!i&&!I("loopKnoppen").classList.contains("verborgen")){for(let e in St)St[e]=!1;T.laden=!1}for(let e of["loopKnoppen","vuurKnoppen"])I(e).classList.toggle("verborgen",!i)}function Be(){if(!M||Se)return;let i=M.beurt,e=M.teams[i.team];M.teams.forEach((o,l)=>{let h=I("team"+l),u=M.leven(l);h.querySelector(".hp").style.width=u+"%",h.querySelector(".leefGetal").textContent=u,h.classList.toggle("beurt",i.team===l&&M.winnaar===null)});let t=Math.max(-1,Math.min(1,M.wind)),r=I("wind").firstElementChild;r.style.left=50+Math.min(0,t)*50+"%",r.style.width=Math.abs(t)*50+"%";let a=ge()&&(i.fase==="actie"||i.fase==="terug"||i.fase==="rijden"||i.fase==="straal"||i.fase==="wacht");jr(a);let n=i.wapen,s=Y[n];I("kWapen").querySelector("img").src=Ah[n],I("kWapen").querySelector(".lont").textContent=s.soort==="gooi"&&!s.vastLont?i.lont+"s":"",I("kWapen").querySelector(".aantal").textContent=s.aantal?e.munitie[n]:"",I("kWapen").disabled=i.fase!=="actie"||i.schoten>0,I("kDax").classList.toggle("verborgen",!e.dax||!a),I("kDax").disabled=!M.daxKan(),I("kDax").classList.toggle("worst",M.beurtNr<e.daxRust)}function As(){let i=M.beurt,e=M.teams[i.team];I("wapenLijst").innerHTML=M.arsenaal(i.team).filter(t=>t!=="worst"||M.teams[1-i.team].dax).map(t=>`<button class="wapen ${i.wapen===t?"aan":""}" data-wapen="${t}" ${M.heeft(t)?"":"disabled"}><img src="${Ah[t]}" alt="">${Y[t].naam}${Y[t].aantal?`<span class="aantal">${e.munitie[t]}</span>`:""}</button>`).join(""),I("lontRij").innerHTML=Y[i.wapen].soort==="gooi"&&!Y[i.wapen].vastLont?[1,2,3,4,5].map(t=>`<button class="lontKnop ${i.lont===t?"aan":""}" data-lont="${t}">${t}</button>`).join(""):""}function Ri(i){if(!ge()||M.beurt.fase!=="actie")return;let e=i!=null?i:I("wapenPaneel").classList.contains("verborgen");e&&As(),I("wapenPaneel").classList.toggle("verborgen",!e)}I("kWapen").addEventListener("click",()=>Ri());I("kDax").addEventListener("click",()=>{ge()&&M.laatDax()});I("wapenLijst").addEventListener("click",i=>{var t;let e=(t=i.target.closest("[data-wapen]"))==null?void 0:t.dataset.wapen;e&&M.kiesWapen(e)&&(As(),(Y[e].soort!=="gooi"||Y[e].vastLont)&&Ri(!1))});I("lontRij").addEventListener("click",i=>{var t;let e=+((t=i.target.closest("[data-lont]"))==null?void 0:t.dataset.lont);e&&(M.zetLont(e),As(),Ri(!1))});var Rs=1.5,ct={links:!1,rechts:!1,op:!1,neer:!1},St={links:!1,rechts:!1,op:!1},ln={};function ks(){for(let i in ct)ct[i]=!1;for(let i in St)St[i]=!1;T.laden&&(T.laden=!1),T.kracht=0,typeof Ne<"u"&&(Ne.clear(),V=null)}addEventListener("blur",ks);document.addEventListener("visibilitychange",()=>{document.hidden&&ks()});for(let i of["pointerup","pointercancel"])document.addEventListener(i,e=>{for(let t in ln)ln[t]===e.pointerId&&(St[t]=!1,delete ln[t]);typeof Ne<"u"&&Ne.has(e.pointerId)&&e.target!==N.renderer.domElement&&(Ne.delete(e.pointerId),Ne.size||(V=null))},!0);var Ei=()=>M.actief().kijk>0?T.richtHoek:Math.PI-T.richtHoek,fn=()=>Y[M.beurt.wapen],Ih=new Set(["gloei","knet","fladder","ster","waaierster","palmster","split","bolster"]),lr=()=>M.beurt.fase==="actie"||M.beurt.fase==="straal";function cn(i,e){if(!ge()||!lr())return;let t=M.actief();if(!t)return;let r=N.naarScherm(t.x,t.y+18),a=i-r.x,n=r.y-e;Math.hypot(a,n)<8||(t.vliegt||(M.beurt.fase==="straal"?t.kijk=a>=0?1:-1:M.draai(a>=0?1:-1)),T.richtHoek=Math.max(-1.5,Math.min(1.55,Math.atan2(n,Math.abs(a)))))}function mn(){if(!ge())return;let i=M.beurt,e=fn();if(i.fase==="rijden"){M.bomLos();return}if(i.fase==="actie"){if(e.soort==="doel"){i.doel&&M.vuur({});return}if(!(e.doel&&!i.doel)){if(["leg","voertuig","worst"].includes(e.soort)){M.vuur({});return}if(e.direct||e.soort==="schot"||e.soort==="straal"){M.vuur({hoek:Ei(),kracht:1});return}T.laden=!0,T.laadStart=performance.now(),T.kracht=.03,T.vrij=!1}}}function qr(){T.laden&&(T.laden=!1,T.kracht=Math.min(1,.03+(performance.now()-T.laadStart)/1e3/Rs),ge()&&M.inActie()&&M.vuur({hoek:Ei(),kracht:T.kracht}),T.kracht=0)}function Ph(i,e){if(!ge()||!M.inActie())return!1;let t=fn();if(!(t.doel||t.soort==="doel"))return!1;let r=N.naarWereld(i,e);return M.zetDoel(r.x,r.y),t.soort==="doel"&&M.vuur({}),!0}var Vr={ArrowLeft:"links",a:"links",A:"links",ArrowRight:"rechts",d:"rechts",D:"rechts",ArrowUp:"op",w:"op",W:"op",ArrowDown:"neer",s:"neer",S:"neer"};window.addEventListener("keydown",i=>{if(!(!M||Se)){if((Vr[i.key]||[" ","Backspace","Enter"].includes(i.key))&&i.preventDefault(),i.key==="Escape"){I("wapenPaneel").classList.add("verborgen");return}if(ge()){if(Vr[i.key])ct[Vr[i.key]]=!0;else if(i.key===" "&&!i.repeat)M.beurt.fase==="rijden"?M.bomLos():M.spring();else if(i.key==="Enter"&&!i.repeat)mn();else if(i.key==="Backspace"&&!i.repeat)M.spring(!0);else if(i.key==="x"||i.key==="X")M.laatDax();else if(/^[1-5]$/.test(i.key))M.zetLont(+i.key);else if((i.key==="q"||i.key==="e"||i.key==="Tab")&&M.inActie()){let e=M.arsenaal(M.beurt.team).filter(r=>M.heeft(r)),t=e.indexOf(M.beurt.wapen);M.kiesWapen(e[(t+(i.key==="q"?-1:1)+e.length)%e.length])}}}});window.addEventListener("keyup",i=>{Vr[i.key]&&(ct[Vr[i.key]]=!1),i.key==="Enter"&&qr()});for(let[i,e]of[["kLinks","links"],["kRechts","rechts"],["kSpring","op"]]){let t=I(i);t.addEventListener("pointerdown",r=>{r.preventDefault(),dn(t,r.pointerId),St[e]=!0,ln[e]=r.pointerId,G.start(),e==="op"&&ge()&&M.beurt.fase!=="rijden"&&M.spring()});for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,()=>{St[e]=!1})}I("kVuur").addEventListener("pointerdown",i=>{i.preventDefault(),dn(I("kVuur"),i.pointerId),G.start(),mn()});for(let i of["pointerup","pointercancel"])I("kVuur").addEventListener(i,()=>qr());var Ti=I("kRicht"),Cs=null;function Dh(i){if(!ge()||!lr())return;let e=Ti.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,r=e.top+e.height/2-i.clientY;if(Math.hypot(t,r)<9)return;let a=M.actief();a&&(Math.abs(t)>5&&!a.vliegt&&(M.beurt.fase==="straal"?a.kijk=t>0?1:-1:M.draai(t>0?1:-1)),T.richtHoek=Math.max(-1.5,Math.min(1.55,Math.atan2(r,Math.abs(t)))),T.vrij=!1)}Ti.addEventListener("pointerdown",i=>{i.preventDefault(),dn(Ti,i.pointerId),Cs=i.pointerId,Dh(i)});Ti.addEventListener("pointermove",i=>{i.pointerId===Cs&&Dh(i)});for(let i of["pointerup","pointercancel","lostpointercapture"])Ti.addEventListener(i,()=>{Cs=null});function km(i,e){if(!ge()||!lr()||ki())return!1;let t=M.actief();if(!t)return!1;let r=N.naarScherm(t.x,t.y+18),a=Ei(),n=N.naarScherm(t.x+Math.cos(a)*75,t.y+18+Math.sin(a)*75);return Math.hypot(i-r.x,e-r.y)<34||Math.hypot(i-n.x,e-n.y)<44}var Gr={t:0,x:0,y:0};function Cm(i,e){let t=N.naarWereld(i,e),r=N.cam.doelZicht<N.standaardZicht*1.35;Wr(r?N.standaardZicht*2.1:N.standaardZicht*.95),Object.assign(N.cam,{doelX:t.x,doelY:Math.max(230,t.y),snel:6}),T.vrij=!0,T.vrijTot=1/0}var Ne=new Map,V=null,Ai=N.renderer.domElement;Ai.addEventListener("contextmenu",i=>{i.preventDefault(),Ri()});Ai.addEventListener("pointerdown",i=>{var e,t;G.start(),dn(Ai,i.pointerId),I("wapenPaneel").classList.add("verborgen");for(let[r,a]of Ne)performance.now()-a.bewogen>4e3&&Ne.delete(r);if(Ne.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,ts0:i.timeStamp,bewogen:performance.now()}),Ne.size===2){T.laden=!1,(V==null?void 0:V.soort)==="vinger"&&!V.wacht&&V.voor&&(T.richtHoek=V.voor.hoek,M!=null&&M.actief()&&M.draai(V.voor.kijk));let[r,a]=[...Ne.values()];V={soort:"knijp",afstand:Math.hypot(r.x-a.x,r.y-a.y),zicht:N.cam.doelZicht,mx:(r.x+a.x)/2,my:(r.y+a.y)/2};return}if(i.pointerType==="mouse"){if(i.button!==0)return;if(Ph(i.clientX,i.clientY)){V=null;return}if(ge()&&M.beurt.fase==="rijden"){M.bomLos();return}cn(i.clientX,i.clientY),mn(),V={soort:"muisvuur"};return}if(!km(i.clientX,i.clientY)){V={soort:"schuif",x:i.clientX,y:i.clientY};return}V={soort:"vinger",wacht:!0,t0:performance.now(),px:i.clientX,py:i.clientY,voor:{hoek:T.richtHoek,kijk:(t=(e=M==null?void 0:M.actief())==null?void 0:e.kijk)!=null?t:1}}});Ai.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(T.muis={x:i.clientX,y:i.clientY},cn(i.clientX,i.clientY));let e=Ne.get(i.pointerId);if(e){if(e.x=i.clientX,e.y=i.clientY,e.bewogen=performance.now(),(V==null?void 0:V.soort)==="knijp"&&Ne.size===2){let[t,r]=[...Ne.values()],a=(t.x+r.x)/2,n=(t.y+r.y)/2,s=N.cam.zicht/N.b,o=N.cam,l=o.doelZicht;Wr(V.zicht*V.afstand/Math.hypot(t.x-r.x,t.y-r.y));let h=(l-o.doelZicht)/N.b;o.doelX+=(a-N.b/2)*h,o.doelY-=(n-N.h/2)*h,o.doelX-=(a-V.mx)*s,o.doelY+=(n-V.my)*s,o.x-=(a-V.mx)*s,o.y+=(n-V.my)*s,V.mx=a,V.my=n,T.vrij=!0,T.vrijTot=1/0;return}if((V==null?void 0:V.soort)==="schuif"){if(Math.hypot(e.x-e.x0,e.y-e.y0)<7&&!V.los)return;V.los=!0;let t=N.cam.zicht/N.b,r=N.cam,a=(e.x-V.x)*t,n=(e.y-V.y)*t;r.doelX=r.x-=a,r.doelY=r.y+=n,V.x=e.x,V.y=e.y,T.vrij=!0,T.vrijTot=1/0;return}(V==null?void 0:V.soort)==="vinger"&&(V.wacht&&Math.hypot(i.clientX-V.px,i.clientY-V.py)>6&&(V.wacht=!1),V.wacht||cn(i.clientX,i.clientY))}});var Nh=i=>{let e=Ne.get(i.pointerId);if(Ne.delete(i.pointerId),!!e){if((V==null?void 0:V.soort)==="muisvuur")qr();else if((V==null?void 0:V.soort)==="schuif"&&!V.los&&i.timeStamp-e.ts0<400&&!Ph(i.clientX,i.clientY)){let t=i.timeStamp;t-Gr.t<400&&Math.hypot(i.clientX-Gr.x,i.clientY-Gr.y)<40?(Cm(i.clientX,i.clientY),Gr.t=0):Gr={t,x:i.clientX,y:i.clientY}}Ne.size===0&&(V=null)}};Ai.addEventListener("pointerup",Nh);Ai.addEventListener("pointercancel",Nh);Ai.addEventListener("wheel",i=>{i.preventDefault(),Wr(N.cam.doelZicht*(1+i.deltaY*.0012))},{passive:!1});var he={lx:0,ly:0,doel:null},bt=i=>!I(i).classList.contains("verborgen"),or=()=>hn&&hn.laag()||Uh();function Uh(){let i=e=>[...document.querySelectorAll(e)];return bt("tekstVenster")?{id:"tekst",els:i("#tekstVenster button, #nietMeer"),back:()=>I("tekstDicht").click(),modal:!0,scroll:I("tekstInhoud").parentElement}:bt("gezin")?{id:"gezin",els:i("#gezin button"),back:()=>I("gezinKlaar").click(),modal:!0}:bt("einde")?{id:"einde",els:i("#einde button"),back:()=>{},modal:!0}:bt("menu")?{id:"menu",els:i("#menu button:not(.verborgen), #menu input"),back:()=>I("menuVerder").click(),modal:!0}:bt("online")?{id:"online",els:i("#online button, #online a"),back:()=>I("onlineWeg").click(),modal:!0}:bt("begin")?{id:"begin",els:[...i("#verder:not(.verborgen)"),...i('[data-niveau="2"]'),...i("#begin button:not(.verborgen)")],back:()=>hn.weg(),modal:!0}:bt("doorgeven")?{id:"door",els:[I("doorgeven")],back:()=>{},modal:!0}:bt("wapenPaneel")?{id:"wapens",els:i("#wapenPaneel button:not(:disabled)"),back:()=>Ri(!1),modal:!0}:null}var Oh=()=>{let i=M.actief(),e=M.levend(1-i.team).sort((t,r)=>Math.abs(t.x-i.x)-Math.abs(r.x-i.x))[0];return{x:e?e.x:i.x+i.kijk*300,y:e?e.y+15:i.y+60}},ki=()=>{if(!ge()||!M.inActie())return!1;let i=fn();return i.soort==="doel"||i.doel&&!M.beurt.doel};function Lm(){if(ge()){if(M.beurt.fase==="rijden"){M.bomLos();return}if(ki()&&he.doel){M.zetDoel(he.doel.x,he.doel.y),fn().soort==="doel"&&M.vuur({}),he.doel=null;return}mn()}}function xh(i){if(!ge()||!M.inActie())return;let e=M.arsenaal(M.beurt.team).filter(r=>M.heeft(r)),t=e.indexOf(M.beurt.wapen);M.kiesWapen(e[(t+i+e.length)%e.length])}var Kt=oh({layer:or,press:i=>{if(i===Q.START){bt("menu")?I("menuVerder").click():M&&!Se&&I("menuKnop").click();return}ge()&&(i===Q.A?M.beurt.fase==="rijden"?M.bomLos():M.spring():i===Q.B?M.spring(!0):i===Q.R2||i===Q.X?Lm():i===Q.L1?xh(-1):i===Q.R1?xh(1):i===Q.Y?Ri(!0):i===Q.L2&&M.laatDax())},release:i=>{(i===Q.R2||i===Q.X)&&qr()},move:(i,e)=>{he.lx=i,he.ly=e},look:(i,e,t)=>{if(!ge()||Math.hypot(i,e)<.01){he.v=0;return}if(ki()){he.doel||(he.doel=Oh()),he.doel.x=Math.max(30,Math.min(1290,he.doel.x+i*750*t)),he.doel.y=Math.max(20,Math.min(960,he.doel.y-e*750*t));return}let r=M.actief();if(!lr()||!r||r.vliegt){he.v=0;return}Math.abs(i)>.6&&Math.abs(i)>Math.abs(e)*1.5&&M.draai(i>0?1:-1);let a=-Math.sign(e)*Math.abs(e)**1.8*1.7;he.v=e?(he.v||0)+(a-(he.v||0))*Math.min(1,t*14):0,T.richtHoek=Math.max(-1.5,Math.min(1.55,T.richtHoek+he.v*t))}});function yh(i){Kt.step(i),Kt.on&&(Kt.held.has(Q.UP)&&!or()&&Wr(It()*(1-i*1.3)),Kt.held.has(Q.DOWN)&&!or()&&Wr(It()*(1+i*1.3)),ki()?he.doel||(he.doel=Oh()):he.doel=null)}var Im=()=>Kt.on&&!or()&&(he.lx<-.3||Kt.held.has(Q.LEFT)),Pm=()=>Kt.on&&!or()&&(he.lx>.3||Kt.held.has(Q.RIGHT));function Dm(i){if((V==null?void 0:V.soort)==="vinger"&&V.wacht&&Ne.size===1&&performance.now()-V.t0>90&&(V.wacht=!1,cn(V.px,V.py)),!ge())return{lopen:0};let e=M.beurt;if(!M.actief())return{lopen:0};let r=ct.links||St.links||Im(),a=ct.rechts||St.rechts||Pm();if(e.fase==="rijden"&&Kt.on&&Math.hypot(he.lx,he.ly)>.05)return M.stuur(he.lx,-he.ly),{lopen:0};if(e.fase==="rijden")return M.stuur((a?1:0)-(r?1:0),(ct.op||St.op?1:0)-(ct.neer?1:0)-(ct.op||St.op||ct.neer?0:.05)),{lopen:0};T.laden&&(T.kracht=Math.min(1,.03+(performance.now()-T.laadStart)/1e3/Rs),T.kracht>=1&&qr());{let s=(ct.op?1:0)-(ct.neer?1:0);T.richtV=s?Math.min(1.9,(T.richtV||.35)+i*2.2):0,s&&lr()&&(T.richtHoek=Math.max(-1.5,Math.min(1.55,T.richtHoek+s*T.richtV*i)))}let n=T.laden?0:(a?1:0)-(r?1:0);return n&&(T.vrij=!1,e.fase==="terug"&&!M.schoten.length&&performance.now()>(T.traagSinds||0)+1500&&(T.kijkNaar=null)),{lopen:n}}var Mh=0;function Nm(i){var a,n;if(i-Mh<140)return;Mh=i;let e=!Se&&M&&M.winnaar===null&&!((a=T.herhaling)!=null&&a.bezig),t=N.camera,r=e&&M.actief();for(let s of[0,1]){let o=I("wijs"+s),l=null,h=0;if(e&&r){let u=d=>s?d.x>t.right-12:d.x<t.left+12,c=J.aan?(n=M.eenheden.find(d=>{var p,m;return d.team===((m=(p=J.speler(J.jij))==null?void 0:p.plek)!=null?m:0)%2}))==null?void 0:n.team:M.modus==="computer"?0:r.team;if(u(r)&&r.team===c)l=r;else{let d=M.levend(1-c).filter(u).sort((p,m)=>Math.abs(p.x-t.left-(t.right-t.left)/2)-Math.abs(m.x-t.left-(t.right-t.left)/2));l=d[0]||null,h=d.length}}o.classList.toggle("verborgen",!l),l&&(o.dataset.fig!==l.fig&&(o.dataset.fig=l.fig,o.firstElementChild.style.backgroundImage=`url(./assets/klei/fig_${l.fig}.webp)`),o.dataset.id=l.id,o.classList.toggle("zelf",l===r),o.lastElementChild.textContent=h>1?h:"")}}for(let i of[0,1])I("wijs"+i).addEventListener("click",()=>{let e=M==null?void 0:M.eenheden.find(t=>t.id===+I("wijs"+i).dataset.id);if(e){if(e===M.actief()&&ge()){T.vrij=!1;return}Object.assign(N.cam,{doelX:e.x,doelY:e.y+30,snel:5}),T.vrij=!0,T.vrijTot=1/0}});function Um(){var s,o;Nm(performance.now());{let l=M&&!Se&&Y[M.beurt.wapen],h=!!l&&ge()&&lr()&&["schiet","gooi","schot","straal","salvo"].includes(l.soort);Ti.classList.toggle("uit",!h),h&&(Ti.firstElementChild.style.transform=`rotate(${52-Ei()*180/Math.PI}deg)`)}if(I("kVuur").querySelector(".laad").style.height=(T.laden?T.kracht*100:0)+"%",!M||Se)return;{let l=I("kVuur").querySelector(".vorig"),h=(s=M.actief())==null?void 0:s.vorig,u=!!(h!=null&&h.kracht)&&ge()&&["schiet","gooi","salvo"].includes(Y[M.beurt.wapen].soort);l.style.display=u?"":"none",u&&(l.style.bottom=h.kracht*100+"%")}let i=M.beurt,e=M.actief(),t=Y[i.wapen],r=e&&N.figuren.get(e.id);for(let l of N.figuren.values())l!==r&&(l.richt=void 0);i.straal&&ge()&&(i.straal.hoek=Ei());let a=e&&(i.fase==="actie"||i.fase==="straal")&&!e.vliegt&&(ge()||T.aiRicht);r&&(r.richt=a?T.aiRicht?T.aiRicht.hoek:(e.kijk>0,T.richtHoek):void 0,r.wapenNaam=i.wapen,r.richt!==void 0&&(r.richt=T.aiRicht?e.kijk>0?T.aiRicht.hoek:Math.PI-T.aiRicht.hoek:T.richtHoek)),a&&i.fase==="actie"&&["schiet","gooi","schot","straal","salvo"].includes(t.soort)?N.toonVizier(e,T.aiRicht?T.aiRicht.hoek:Ei(),T.aiRicht?T.aiRicht.kracht:T.laden?T.kracht:0,ge()&&!T.aiRicht&&t.soort!=="schot"&&((o=e.vorig)!=null&&o.kracht)?e.vorig:null):N.vizier&&(N.vizier.g.visible=!1),i.doel&&i.fase==="actie"?N.toonDoel(i.doel.x,i.doel.y):he.doel&&ki()?N.toonDoel(he.doel.x,he.doel.y):N.doelObj&&(N.doelObj.visible=!1)}async function Om(i){var h;let e=fr[M.moeilijk]||fr[2];if(await $e(800),!i())return;M.begin();let t=performance.now()+e.denk[0]+Math.random()*(e.denk[1]-e.denk[0]),r=fi.denk(),a=null,n=6;for(;!a;){let u=performance.now();for(;!a&&performance.now()-u<n;){let d=r.next();d.done&&(a=d.value)}let c=performance.now();if(await $e(0),!i()||!M.inActie())return;n=Math.min(16,Math.max(8,performance.now()-c))}if(await $e(Math.max(0,t-performance.now())),!i()||!M.inActie())return;if(M.kiesWapen(a.k),M.daxKan()&&Math.random()<.35+.2*(M.moeilijk||2)){for(M.laatDax(),await $e(1200);i()&&M.objecten.some(u=>u.soort==="dax"&&!u.weg);)await $e(100);if(!i()||!M.inActie())return}for(T.aiLopen=!0;i()&&M.inActie()&&T.aiLopen;)await $e(50);for(;i()&&((h=M.actief())!=null&&h.vliegt);)await $e(50);if(!i()||!M.inActie())return;await $e(300);let s=fi.mik();M.kiesWapen(s.k);let o=Y[s.k],l=M.actief();if(s.doel&&(M.zetDoel(s.doel.x,s.doel.y),await $e(700)),s.lont&&M.zetLont(s.lont),["schiet","gooi","schot","straal","salvo"].includes(o.soort)){l.kijk=Math.cos(s.hoek)>=0?1:-1;let u=l.kijk>0?s.hoek:Math.PI-s.hoek,c=performance.now(),d=.4;for(;i()&&M.inActie();){let p=Math.min(1,(performance.now()-c)/900),m=p*p*(3-2*p),v=d+(u-d)*m;if(T.aiRicht={hoek:l.kijk>0?v:Math.PI-v,kracht:0},p>=1)break;await $e(16)}if(!o.direct&&o.soort!=="schot"&&o.soort!=="straal"){let p=performance.now();for(;i()&&M.inActie();){let m=Math.min(s.kracht,(performance.now()-p)/1e3/Rs);if(T.aiRicht={hoek:s.hoek,kracht:m},m>=s.kracht)break;await $e(16)}}}if(T.aiRicht=null,!(!i()||!M.inActie())){M.vuur(o.soort==="doel"?s.doel||{}:s)||(M.kiesWapen(M.arsenaal(l.team)[0]),M.vuur({hoek:l.kijk>0?.8:Math.PI-.8,kracht:.6}));for(let u=0;u<3&&i()&&M.inActie()&&M.beurt.schoten>0;u++){if(await $e(900),!i()||!M.inActie())return;let c=fi.mik();if(T.aiRicht={hoek:c.hoek,kracht:0},await $e(500),T.aiRicht=null,!i()||!M.inActie())return;M.vuur({hoek:c.hoek,kracht:1})||M.stopBeurt()}T.aiTerug=1,await $e(zm),T.aiTerug=!1}}var zm=3400;function Fm(){if(J.aan)return!1;let i=M.beurt,e=T.herhaling;return e!=null&&e.bezig?(e.wacht>0||(M.terugNaar(e.echt),T.herhaling={klaar:!0},T.tijdSchaal=1,I("film").classList.add("verborgen"),Be()),!0):e!=null&&e.klaar||!M.momentopname||i.wapen==="drone"||i.dax||!(i.schade>=40||i.doden>0||i.euro>=4e4)?!1:(T.herhaling={bezig:!0,wacht:.8,echt:M.maakMomentopname(null)},!0)}function Bm(){var a,n,s;let i=M.momentopname;M.terugNaar(i),Be(),M.vuur(i.arg),I("film").classList.remove("verborgen"),T.herhaling.stand="traag",T.herhaling.traagTot=performance.now()+5e3,T.tijdSchaal=.25;let e=Math.max(0,((s=(n=(a=T.knal)==null?void 0:a.stap)!=null?n:T.inslagStap)!=null?s:0)-55);G.stil=!0;for(let o=0;o<e;o++)M.stap(We);G.stil=!1;let t=T.knal||M.schoten[0]||T.kijkNaar;t&&Object.assign(N.cam,{x:t.x,doelX:t.x,y:t.y,doelY:t.y});let r=()=>{let o=T.herhaling;o!=null&&o.bezig&&o.stand==="snel"&&(o.stand="traag",o.traagTot=performance.now()+4e3,T.tijdSchaal=.3)};M.op("ontploffing",r),M.op("geraakt",r)}var zh=()=>{try{return JSON.parse(localStorage.getItem("burenruzie-stand"))||{}}catch(i){return{}}},Fh=()=>M.modus==="computer"?"computer"+M.moeilijk:"samen",gn=i=>{var e;return M.teams[i].naam||((e=Object.values(Pe).find(t=>{var r;return t.figuren.includes((r=M.eenheden.find(a=>a.team===i))==null?void 0:r.fig)}))==null?void 0:e.naam)||""};function Hm(i){let e=I("eindGezin");e.replaceChildren(),I("eindTitel").textContent=i>=0?`${gn(i)} ${nn()==="en"?"win!":"wint!"}`:Mt("Gelijkspel"),I("einde").dataset.team=i;for(let t of M.eenheden.filter(r=>i<0?!r.dood:r.team===i)){let r=document.createElement("div"),a=document.createElement("i"),n=document.createElement("span");r.className=t.dood?"weg":"",a.className=t.dood?"steen":"juicht",a.style.backgroundImage=`url(./assets/klei/fig_${t.fig}.webp)`,a.style.animationDelay=-Math.random()*.6+"s",n.textContent=t.naam,r.append(a,n),e.append(r)}I("nogEens").textContent=J.aan&&!J.ikBenBaas()?Mt("Verder"):Mt("Revanche"),Bh(),I("einde").classList.remove("verborgen")}function Bh(){if(!M||Se)return;let i=I("eindStand");i.replaceChildren();let e=J.aan?J.spelers.map(t=>[t.naam,t.gewonnen,t.plek%2]):(zh()[Fh()]||[0,0]).map((t,r)=>[gn(r),t,r]);for(let[t,r,a]of e){let n=document.createElement("div"),s=document.createElement("b"),o=document.createElement("span");n.className="stand"+a,s.textContent=r,o.textContent=t,n.append(o,s),i.append(n)}}I("nogEens").addEventListener("click",()=>{J.aan?(I("einde").classList.add("verborgen"),J.revanche()):Is(wh)});I("naarBegin").addEventListener("click",()=>{I("einde").classList.add("verborgen"),J.aan?J.verlaat():Ls()});function Ls(){Rh(),vn(),I("begin").classList.remove("verborgen"),I("menu").classList.add("verborgen"),pn()}document.querySelectorAll("[data-niveau]").forEach(i=>i.addEventListener("click",()=>Is({modus:"computer",moeilijk:+i.dataset.niveau})));I("samen").addEventListener("click",()=>Is({modus:"samen",moeilijk:2}));function Is(i){Ts({modus:i.modus,moeilijk:i.moeilijk,gezinnen:[yt(0),yt(1)]})}var Hh=new en;function vn(){let i=yt(0)||rn(0),e=I("gezinKnop").firstElementChild;e.textContent=i.naam||Pe[i.team].naam,e.style.setProperty("--krap",Math.min(1,8.5/e.textContent.length))}I("gezinKnop").addEventListener("click",()=>Hh.open(!0,vn));vn();I("verder").addEventListener("click",()=>{try{Ts(null,JSON.parse(localStorage.getItem(pi)))}catch(i){localStorage.removeItem(pi),pn()}});I("menuVerder").addEventListener("click",()=>I("menu").classList.add("verborgen"));I("menuNieuw").addEventListener("click",()=>J.aan?J.verlaat():Ls());I("menuMakers").addEventListener("click",()=>Ps(ph(Vm)));for(let i of["versieKnop","versieKnop2"])I(i).addEventListener("click",()=>Ps(Gh()));I("tekstDicht").addEventListener("click",()=>{I("nietMeer").checked&&localStorage.setItem("burenruzie-niet-meer","1"),I("tekstVenster").classList.add("verborgen")});function Ps(i,e=!1){I("tekstInhoud").innerHTML=i,I("nietMeerRij").classList.toggle("verborgen",!e),I("tekstVenster").classList.remove("verborgen")}function Gh(){return fh(Gm())}function Gm(){return"<h2>Wat is er nieuw</h2>"+zr.map(i=>`<h3>${i.versie} · ${i.datum}</h3><ul>${i.tekst.map(e=>`<li>${e}</li>`).join("")}</ul>`).join("")}function jm(){let i=localStorage.getItem("beleg-versie-gezien");localStorage.setItem("beleg-versie-gezien",Ct),i&&i!==Ct&&!localStorage.getItem("burenruzie-niet-meer")&&Ps(Gh(),!0)}var Vm=`<h2>Makers</h2>
<p><b>Alles wat je ziet</b> is speciaal voor dit spel van klei gemaakt in Blender: de buren, de familie, de ME, DAX, de straat, het vuurwerk en de bediening.</p>
<p><b>Letters:</b> Titan One, Bungee en Permanent Marker (Google Fonts, open licentie).</p>
<p><b>Stemmen:</b> eigen opnames van Bob.</p>
<p><b>Geluid:</b> Freesound (CC0 en CC BY 4.0; namen in de README) en Kenney (CC0).</p>
<p><b>Techniek:</b> three.js en Planck.js (MIT).</p>`,Wm=(i,e)=>{let t=i.split(".").map(Number),r=e.split(".").map(Number);for(let a=0;a<3;a++)if((t[a]||0)!==(r[a]||0))return(t[a]||0)>(r[a]||0);return!1},Ss=null;async function Ds(){if(!(Ss||document.visibilityState!=="visible"||!navigator.onLine))try{let i=(await(await fetch("versie.json?t="+Date.now(),{cache:"no-store"})).json()).versie;i&&Wm(i,Ct)&&(Ss=i,I("menuKnop").classList.add("bolletje"),I("bijwerken").classList.remove("verborgen"),Xm())}catch(i){}}function Xm(){if(I("bijwerkenBegin"))return;let i=I("bijwerken").cloneNode(!0);i.id="bijwerkenBegin",i.addEventListener("click",jh),I("beginKnoppen").prepend(i)}function jh(){location.replace(location.pathname+"?v="+Ss+"&bijgewerkt="+Date.now()+(J.id?"&potje="+J.id:""))}I("bijwerken").addEventListener("click",jh);Ds();document.addEventListener("visibilitychange",Ds);setInterval(Ds,1800*1e3);location.search.includes("bijgewerkt")&&history.replaceState(null,"",location.pathname+(J.uitLink?"?potje="+J.uitLink:""));var bh=performance.now(),on=0,Sh="";function Vh(i){var t,r,a,n,s;requestAnimationFrame(Vh);let e=Math.min(.25,(i-bh)/1e3);if(bh=i,T.nieuweStaat&&(Se||!M||!M.schoten.length&&!M.vliegers.length||i-T.nieuweStaat.sinds>3500)&&bm(),!M){yh(e);return}if(M){let o=T.herhaling;o!=null&&o.bezig&&o.wacht>0&&(o.wacht-=e,o.wacht<=0&&Bm()),o!=null&&o.bezig&&o.stand==="traag"&&performance.now()>o.traagTot&&(o.stand="rest",T.tijdSchaal=1),yh(e);let l=Dm(e);{let x=M.beurt,f=(x.euro||0)+(x.schade||0)*250;!Se&&!(o!=null&&o.bezig)&&f-((t=T.vorigeSom)!=null?t:f)>7e3&&i-(T.traagSinds||0)>4e3&&(T.traagSinds=i,T.inslagTot=i+4200),T.vorigeSom=f}let h=i-(T.traagSinds||-9999),u=o!=null&&o.bezig?1:h<1700?.28:h<2500?.28+.72*(h-1700)/800:1,c=T.tijdSchaal*u;T.tempo=c,on+=e*c;let d=!1;for(!J.aan&&!Se&&(bt("menu")||bt("tekstVenster"))&&(on=0);on>=We;){if(on-=We,!Se&&!((r=T.herhaling)!=null&&r.bezig)){let x=M.actief();if(M.volger)T.live&&x&&!x.vliegt&&["actie","terug"].includes(M.beurt.fase)&&(x.x+=(T.live.x-x.x)*.12,x.y+=(T.live.y-x.y)*.12,d=T.live.loopt);else if(Es(M.beurt.team)){if(T.aiLopen&&M.inActie()){let f=fi.lopen(We);f?M.loop(f,We)&&(d=!0):x.vliegt||(T.aiLopen=!1)}if(T.aiTerug&&M.beurt.fase==="terug"&&x){T.aiTerug===1&&(fi.terugtrekken(),T.aiTerug=2);let f=fi.lopen(We);f&&M.loop(f,We)&&(d=!0)}}else l.lopen&&x&&!x.vliegt&&M.kanBewegen()&&M.loop(l.lopen,We)&&(d=!0)}M.stap(We),T.stapTel=(T.stapTel||0)+1}if(!Se){let x=M.beurt,f=x.fase==="terug"?Math.ceil(x.terug):x.fase==="na"?"":Math.max(0,Math.ceil(x.tijd));String(f)!==Sh&&(Sh=String(f),f===10&&x.fase==="actie"&&ge()&&Ie("hurry",M.actief()),I("klok").firstElementChild.textContent=f,I("klok").classList.toggle("bijna",x.fase==="terug"||f!==""&&f<=10))}Um(),wm(i,d);let p=M.actief(),m=p&&N.figuren.get(p.id);for(let x of N.figuren.values())x.loopt=!1;m&&(m.loopt=d),d&&Math.random()<e*4&&G.speel(Math.random()<.5?"stap1":"stap2",{volume:.3,x:p.x,camX:N.cam.x});let v=N.cam;if(T.vrij&&performance.now()>T.vrijTot&&[...Ne.values()].every(x=>performance.now()-x.bewogen>4e3)&&(T.vrij=!1),Se)v.doelX=1320/2+Math.sin(i/9e3)*400,v.doelY=330,v.snel=.6;else if(!T.vrij){v.doelZicht=It();let x=T.engel&&i<T.engel.tot&&!M.schoten.length&&N.figuren.get(T.engel.id),f=M.schoten.filter(S=>Ih.has(S.wapen)),g=M.schoten[0],_=M.vliegers.find(S=>!(S.wacht>0)),y=((a=T.herhaling)==null?void 0:a.bezig)&&T.herhaling.stand==="traag";if(x)v.doelX=x.groep.position.x,v.doelY=x.groep.position.y+45,v.snel=4;else if(M.winnaar!==null){let S=M.levend().filter(w=>w.team===M.winnaar)[0];S&&(v.doelX=S.x,v.doelY=S.y+15+ys()*.06),v.snel=1.5}else if(M.beurt.fase==="straal"&&Y[M.beurt.wapen].bal&&p)v.doelX=p.x+p.kijk*v.doelZicht*.33,v.doelY=p.y+60,v.snel=3,v.doelZicht=Math.min(un(),Math.max(It(),N.standaardZicht*1.45));else if((n=T.herhaling)!=null&&n.bezig&&T.knal)v.doelX=T.knal.x,v.doelY=T.knal.y+22,v.snel=5,v.doelZicht=It()*.72;else if(f.length>3){let S=f.length,w=f.reduce((E,R)=>E+R.x,0)/S,k=f.reduce((E,R)=>E+R.y,0)/S,A=M.opGrond(Math.max(5,Math.min(1315,w)),k);v.doelX=w,v.doelY=A+Math.max(40,(k-A)*.6),v.snel=3,v.doelZicht=Math.min(un(),Math.max(It(),Math.min(N.standaardZicht*1.6,It()*1.35)))}else T.kijkNaar&&i<(T.inslagTot||0)?(v.doelX=T.kijkNaar.x,v.doelY=T.kijkNaar.y+30,v.snel=3):g?(v.doelX=g.x+g.vx*.1,v.doelY=g.y,v.snel=4,v.doelZicht=It()*(y?.7:1)):_?(v.doelX=_.soort==="vliegtuig"?_.x+_.richting*150:_.x,v.doelY=_.y-ys()*.15,v.snel=3,v.doelZicht=It()):T.kijkNaar&&(M.beurt.fase==="na"||M.beurt.fase==="terug"||i<(T.inslagTot||0))?(v.doelX=T.kijkNaar.x,v.doelY=T.kijkNaar.y+30,v.snel=3):he.doel&&ki()?(v.doelX=he.doel.x,v.doelY=he.doel.y,v.snel=4):p&&(v.doelX=p.x,v.doelY=p.y+20+(N.b<N.h?ys()*.04:0),v.snel=3.5,v.doelZicht=It())}}N.teken(e*Math.min(1,(s=T.tempo)!=null?s:1))}})();
