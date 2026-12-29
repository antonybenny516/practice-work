const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/cable-CbcPXikD.js","assets/three.module-dS_iDe3R.js","assets/three.core-C3sDzZx_.js","assets/stage-DIjZYBzh.js","assets/ink-DLB5TQqz.js","assets/track-x2vE0vl3.js","assets/simple-BS2DDYC6.js","assets/simple-2k4JDo_-.css","assets/EffectComposer-tBPH-SWa.js","assets/CopyShader-CHGAmNbz.js","assets/Pass-DtwREpps.js","assets/RenderPass-CIT1OcGU.js","assets/UnrealBloomPass-DT4MTNlU.js","assets/OutputPass-8L1yKUfB.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i,t as a}from"./config-DrX6PA6s.js";import{An as o,Er as s,Hn as c,Is as l,Ls as u,Rs as d,V as f,Vn as p,Yr as m,Zi as h,Zr as g,fn as _,on as v,ta as y,ua as b,wo as x}from"./three.core-C3sDzZx_.js";import{c as S,n as C,r as w,s as T,t as ee}from"./ink-DLB5TQqz.js";var E=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},D=(e,t,n)=>e+(t-e)*n,O={d:{x:.527,y:.3},a:{x:.54,y:.3}};function k(){let e=document.querySelector(`.spot`);if(!e)return()=>{};let t=t=>e.querySelector(t),n={d:t(`.pic.d`),a:t(`.pic.a`)},r={d:t(`.big.d`),a:t(`.big.a`)},i=t(`.veil`),a=t(`.aura`),o={d:[],a:[]};for(let e of[`d`,`a`])for(let t of[`wash`,`rim`]){let r=n[e].cloneNode();r.className=`pic ${e} ${t}`,r.alt=``,n[e].after(r),o[e].push(r)}let s={x:0,y:0},c,l=()=>{let e=innerWidth,t=innerHeight,i=e/t<.85,a=i?Math.min(e*1.08,t*.58):Math.min(t*1.02,e*.56),s=i?.6:.7;c=i?{W:e,H:t,tall:i,S:a,f:s,top:t*.07,ftop:t*.11,d:e*.55,a:e*.45,fd:e*.73,fa:e*.27,words:t*.07+a*.34}:{W:e,H:t,tall:i,S:a,f:s,top:t-a*.9,ftop:t-a*s*.9-t*.12,d:e*.665,a:e*.335,fd:e*.82,fa:e*.18,words:t-a*.9+a*.36};for(let t of[`d`,`a`]){for(let e of[n[t],...o[t]])e.style.width=e.style.height=`${c.S.toFixed(1)}px`;r[t].style.fontSize=`${(i?.3:.2)*e}px`}};l(),addEventListener(`resize`,l);let u=[[0,0],[.08,.2],[.3,.44],[.66,.68],[.9,.86],[1,1]],d=(e,t,n,r,i)=>`radial-gradient(${n.toFixed(1)}px ${r.toFixed(1)}px at ${e.toFixed(1)}px ${t.toFixed(1)}px, ${u.map(([e,t])=>`rgba(0,0,0,${(1-i*(1-e)).toFixed(3)}) ${t*100}%`).join(`, `)})`,f=!1;return p;function p(t,l,u){let p=t-4;if(!(p>0&&p<1.2)){f&&=(e.style.visibility=`hidden`,!1);return}f||=(e.style.visibility=`visible`,!0);let{W:m,H:h,S:g,f:_,tall:v}=c;s.x+=((u?0:l.x)-s.x)*.08,s.y+=((u?0:l.y)-s.y)*.08;let y=s.x,b=s.y;e.style.opacity=E(p,0,.1).toFixed(3);let x=E(p,.2,.32),S=E(p,.5,.6),C=E(p,.54,.66),w=E(p,.5,.66),T=E(p,.22,.42),ee=c.d+S*m*.06,k=g,A=c.top,j=x*(1-S),M=D(c.a,c.fa,0)-(1-C)*m*.06,N=D(g,g*_,0),P=D(c.top,c.ftop,0),F=e=>(1-e)*h*.03,I=(e,t,r,i,a,s)=>{e.style.opacity=a.toFixed(3),e.style.visibility=a>.002?`visible`:`hidden`,e.style.transform=`translate3d(${(t-g/2-y*m*.006).toFixed(1)}px,${(r+F(s)-b*h*.006).toFixed(1)}px,0) scale(${(i/g).toFixed(4)})`;let c=e===n.d?`d`:`a`;o[c].forEach((t,n)=>{t.style.transform=e.style.transform,t.style.visibility=e.style.visibility,t.style.opacity=(a*T*(n?.6:.34)).toFixed(3)})};I(n.d,ee,A,k,j,x),I(n.a,M,P,N,C,C);let L=(p-.5)*m*.04,R=D(c.words,c.tall?c.ftop+g*_*.3:c.ftop+g*_*.36,0),te=(e,t,n)=>{e.style.opacity=n.toFixed(3),e.style.visibility=n>.002?`visible`:`hidden`,e.style.transform=`translate3d(calc(${(t-L+y*m*.012).toFixed(1)}px - 50%),calc(${(R+b*h*.01).toFixed(1)}px - 50%),0)`};te(r.d,(c.tall?m/2:c.d)-w*m*1.15,+E(p,.18,.32)),te(r.a,(c.tall?m/2:c.a)+(1-w)*m*1.15,+(w>0));let z=(e,t,n,r)=>({x:t-r/2+r*O[e].x,y:n+r*O[e].y}),B=z(`d`,ee,A+F(x),k),V=z(`a`,M,P+F(C),N),H=E(p,.5,.64),U={x:D(B.x,V.x,H),y:D(B.y,V.y,H)},ne=U,re=U,ie=g,ae=1-.22*Math.sin(Math.PI*H),W=(.75+.25*T)*ae,oe=ie*(v?.62:.8)*W,se=ie*.7*W,G=ie*.16,ce=y*m*.035,K=b*h*.03,q=y*m*.05,le=b*h*.04,ue=e=>`radial-gradient(${(oe*.95).toFixed(1)}px ${(se*.9).toFixed(1)}px at ${(e.x+q).toFixed(1)}px ${(e.y+G*.6+le).toFixed(1)}px, rgba(112,34,232,${(.62*T).toFixed(3)}), rgba(76,14,178,${(.34*T).toFixed(3)}) 38%, rgba(36,4,92,${(.12*T).toFixed(3)}) 66%, rgba(0,0,0,0) 100%)`;a.style.background=ue(U);let de=`${d(ne.x+ce,ne.y+G+K,oe,se,T)}, ${d(re.x+ce,re.y+G+K,oe,se,T)}`;i.style.maskImage=de,i.style.webkitMaskImage=de}}var A=null;function j(){let e=document.documentElement;e.classList.add(`entering`);let t=matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=document.querySelector(`header .logo img`),a=[...document.querySelectorAll(`header nav a`)];`scrollRestoration`in history&&(history.scrollRestoration=`manual`),scrollTo(0,0);let o=e=>e.preventDefault(),s=e=>{[`ArrowDown`,`ArrowUp`,`PageDown`,`PageUp`,`Home`,`End`,` `].includes(e.key)&&e.preventDefault()};addEventListener(`wheel`,o,{passive:!1}),addEventListener(`touchmove`,o,{passive:!1}),addEventListener(`keydown`,s);let c=document.createElement(`div`);c.className=`entry`,c.setAttribute(`aria-hidden`,`true`);let l=document.createElement(`canvas`);l.className=`cable`,l.setAttribute(`aria-hidden`,`true`),document.body.append(c,l),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add(`veiled`))),r.set(n,{opacity:0}),r.set(a,{opacity:0,y:-10});let u,d=null,f=!1,p=!1,m=!1,h=!1,g=()=>{},_=0,v=0,y=!1,b=new Promise(e=>{u=e}),x=()=>{m||(m=!0,g())},S=()=>{h||(h=!0,removeEventListener(`wheel`,o),removeEventListener(`touchmove`,o),removeEventListener(`keydown`,s),removeEventListener(`resize`,E),r.ticker.remove(ee),r.set(n,{clearProps:`transform,opacity,filter`}),r.set(a,{clearProps:`transform,opacity`}),d?.dispose(),d=null,l.remove(),c.remove(),e.classList.remove(`entering`,`veiled`),u())},C=(e=0)=>{r.fromTo(n,{opacity:0,filter:`drop-shadow(0 0 14px rgba(149,0,212,.9)) brightness(1.6)`},{opacity:1,filter:`drop-shadow(0 0 0px rgba(149,0,212,0)) brightness(1)`,duration:.9,ease:`power2.out`,delay:e,clearProps:`filter`}),r.to(a,{opacity:1,y:0,duration:.7,ease:`power3.out`,stagger:.08,delay:e+.2})},w=()=>r.timeline().add(x,.05).to([c,l],{opacity:0,duration:.6,ease:`none`},.1).add(()=>C(0),.2).add(S,1.2),T=performance.now();function ee(){let e=performance.now(),n=Math.min((e-T)/1e3,1/30);T=e,d&&(v+=n,t||(_=Math.min(p?A.end:A.hold,_+n),_>=A.arrive&&!m&&(x(),C(.25)),l.style.opacity=String(1-M(_,A.hand,A.end)),d.draw(_,v),y||(y=!0,c.classList.add(`clear`)),_>=A.end&&S()))}let E=()=>{d&&(d.size(),t&&d.draw(t?2.6:_,v))};addEventListener(`resize`,E),i(()=>import(`./cable-CbcPXikD.js`).then(e=>(A=e.T,e.cable(l,{small:innerWidth<820,src:n?.currentSrc||n?.src||`/tws-logo.png`}))),__vite__mapDeps([0,1,2])).then(e=>{h?e.dispose():(d=e,T=performance.now(),t?(d.draw(2.6,0),c.classList.add(`clear`),y=!0,p&&D()):r.ticker.add(ee))}).catch(e=>{console.warn(e),f=!0,l.remove(),p&&!h&&w()});function D(){r.timeline().add(x,.4).to(l,{opacity:0,duration:.6,ease:`none`},.5).add(()=>C(0),.6).add(S,1.4)}function O(){}function k(e){g=e,p=!0,f?w():t&&d&&D()}return{playing:!0,attach:O,go:k,done:b,covers:()=>!!d&&!t&&!h&&_>A.hold+.02&&_<A.end-.25}}function M(e,t,n){let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)}function N(){if(new URLSearchParams(location.search).has(`plain`))return!0;try{let e=document.createElement(`canvas`).getContext(`webgl2`,{failIfMajorPerformanceCaveat:!0});if(!e)return!0;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/swiftshader|llvmpipe|softpipe|basic render/i.test(n)}catch{return!0}}var P=N(),F={on:!1,m:new Float32Array(16),sc:0,hole:0,spread:0,side:1,reach:1},I,L=new Promise(e=>{I=e}),R=.052,te=.04,z=`
  #define KX ${R}
  #define KY ${te}
  vec3 cC(float s){ return vec3(KX*s*s, KY*s*s, -s); }
  void frame(float s, out vec3 Tn, out vec3 Rt, out vec3 Up){ Tn=normalize(vec3(2.*KX*s, 2.*KY*s, -1.)); Rt=normalize(cross(Tn, vec3(0.,1.,0.))); Up=cross(Rt, Tn); }
  // the strands part around the lens, wherever in the bundle it is (side: how far it has moved out), and ahead of it they spread
  vec2 partAt(vec2 o, float s, float sc, float hole, float spread, float side){
    vec2 c=vec2(side, 0.); o-=c;
    float L=length(o); vec2 d=L>1e-5?o/L:vec2(-1.,0.);
    float h=hole*smoothstep(sc-1.2-side*9., sc+.4-side*9., s)*(1.-smoothstep(sc+1.5, sc+4.2, s));   // and they close again in the distance
    float sp=1.+spread*smoothstep(sc-.6, sc+5., s)*2.6;
    return (c+d*sqrt(L*L+h*h))*sp;
  }`,B=P?null:j();r.registerPlugin(e);var V=e=>document.querySelector(e),H=e=>[...document.querySelectorAll(e)],U=document.documentElement,ne=matchMedia(`(prefers-reduced-motion: reduce)`);H(`[data-contact]`).forEach(e=>{e.href=`#contact`,e.dataset.scroll=``});var re=n({reduce:ne,config:a}),ie=H(`[data-from]`).map(e=>({el:e,a:+e.dataset.from,b:+e.dataset.to})),ae=H(`[data-chapter]`),W=V(`.rules .frame`),oe=H(`#key li`),se=[...new Set([-2,-1.6,-1.3,-1,-.55,0,...ie.map(e=>+(e.el.dataset.hold||(e.a+e.b)/2))])].sort((e,t)=>e-t);function G(e){U.classList.toggle(`opening`,e<-1.93),W.style.opacity=Math.min(1,Math.max(0,(-1.945-e)/.022)),ie.forEach(t=>t.el.classList.toggle(`on`,e>=t.a&&e<t.b));let t=e<.095?`hero`:e<.54?`surface`:e<1.07?`anatomy`:e<2.02?`work`:e<3.03?`anomaly`:e<4.05?`encounter`:`team`;ae.forEach(e=>e.dataset.chapter===t?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`))}async function ce(){let{Stage:n}=await i(async()=>{let{Stage:e}=await import(`./stage-DIjZYBzh.js`);return{Stage:e}},__vite__mapDeps([3,1,2,4,5])),a=new n(V(`#stage`));await Promise.all([document.fonts.load(`500 100px "Host Grotesk Variable"`),document.fonts.load(`400 40px "Geist Mono Variable"`),document.fonts.ready]),await a.prepare(),U.classList.add(`gl`);let o=ne.matches;a.still=o;let s=null;o||(s=new t({lerp:.085,wheelMultiplier:.9,anchors:!1}),s.on(`scroll`,e.update),r.ticker.lagSmoothing(0),B.playing&&(s.stop(),B.done.then(()=>s.start()))),re.attach(s);let c=()=>V(`main`).offsetHeight-innerHeight,l=()=>{let e=c(),t=t=>V(t).offsetHeight/e,n=t(`#rules`),r=t(`#team`),i=r+t(`#encounter`),a=i+t(`#anomaly`);return[n,n+t(`#hero`)*(420/520),1-a-t(`#work`),1-a,1-i,1-r]},[u,d,f,p,m,h]=l(),g=-2,_=e=>e<u?e/u-2:e<d?(e-u)/(d-u)-1:e<f?(e-d)/(f-d):e<p?1+(e-f)/(p-f):e<m?2+(e-p)/(m-p):e<h?3+(e-m)/(h-m):4+(e-h)/(1-h),v=e=>e<-1?(e+2)*u:e<0?u+(e+1)*(d-u):e<1?d+e*(f-d):e<2?f+(e-1)*(p-f):e<3?p+(e-2)*(m-p):e<4?m+(e-3)*(h-m):h+(e-4)*(1-h);e.create({trigger:`main`,start:`top top`,end:`bottom bottom`,scrub:!0,onUpdate:e=>{g=_(e.progress)},onRefresh:e=>{[u,d,f,p,m,h]=l(),g=_(e.progress)}});let y=e=>se.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t),b=null;o&&a.show.ready.then(()=>{b=null}),a.intro.v=+!!o,B.attach(a),await Promise.race([L,new Promise(e=>setTimeout(e,5e3))]),B.done.then(()=>setTimeout(()=>a.warm?.(),4200)),B.go(()=>{o?U.classList.add(`ready`):r.timeline({delay:.15}).to(a.intro,{v:1,duration:2.6,ease:`power2.inOut`}).add(()=>U.classList.add(`ready`),.9)}),addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(a.pointer.tx=e.clientX/innerWidth*2-1,a.pointer.ty=e.clientY/innerHeight*2-1)},{passive:!0});let x=innerWidth,S=innerHeight;addEventListener(`resize`,()=>{innerWidth===x&&Math.abs(innerHeight-S)<120&&innerWidth<820||(x=innerWidth,S=innerHeight,a.resize(),b=null)});let C=(e,t=2.4)=>{let n=v(e)*c();s?s.scrollTo(n,{duration:t,easing:e=>t>4?(1-Math.cos(Math.PI*e))/2:e<.5?8*e**4:1-(-2*e+2)**4/2}):scrollTo(0,n)};H(`[data-go]`).forEach(e=>e.addEventListener(`click`,t=>{t.preventDefault(),C(+e.dataset.go,+e.dataset.time||void 0)}));let w=H(`nav [data-go]`).find(e=>e.hash===location.hash);w&&B.done.then(()=>C(+w.dataset.go)),H(`.frag`).forEach(e=>{let t;e.addEventListener(`touchstart`,()=>{clearTimeout(t),e.classList.add(`press`)},{passive:!0});for(let n of[`touchend`,`touchcancel`])e.addEventListener(n,()=>{t=setTimeout(()=>e.classList.remove(`press`),320)})});let T=k(),ee=V(`#key`),E=V(`main`).offsetHeight;addEventListener(`resize`,()=>{E=V(`main`).offsetHeight});let D=0,O=0,A=!1;function j(e){ee.classList.toggle(`on`,e>.955&&e<1.006),e<.93||a.tall||a.anchors().forEach((e,t)=>{oe[t].style.transform=`translate3d(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px,0)`})}let M=H(`.cue.name`),N=()=>M.map(e=>e.offsetWidth),P=N(),F=!0;addEventListener(`resize`,()=>{P=N()});function I(){let{a:e,b:t,show:n}=a.encounter.marks;if(!n){F&&M.forEach(e=>{e.style.opacity=0}),F=!1;return}F=!0;let r=Math.min(44,Math.max(20,innerWidth*.026));[e,t].forEach((e,t)=>{let i=Math.min(innerWidth-r-P[t],Math.max(r,(e.x*.5+.5)*innerWidth-P[t]/2));M[t].style.transform=`translate3d(${i.toFixed(1)}px,${((.5-e.y*.5)*innerHeight).toFixed(1)}px,0)`,M[t].style.opacity=n})}r.ticker.add((e,t)=>{if(s?.raf(e*1e3),document.hidden)return;if(scrollY>=E){A||(A=!0,G(5)),b=null;return}A=!1;let n=Math.min(t/1e3,.05);if(o){let e=y(g);if(G(e),e===b)return;let t=b===null;b=e;let n=()=>{a.progress=e,a.update(0),j(e),I(),T(e,a.pointer,!0),a.render()};t?n():r.timeline({overwrite:!0}).to(`#stage`,{opacity:0,duration:.18}).add(n).to(`#stage`,{opacity:1,duration:.25})}else a.progress=g,G(g),B.covers()||(a.update(n),j(g),I(),T(g,a.pointer,!1),a.render(),O++,O>90&&a.quality>.6&&(D=t>20?D+1:Math.max(0,D-1),D>45&&(a.quality-=.14,D=0,a.resize())))})}P?i(()=>import(`./simple-BS2DDYC6.js`).then(e=>e.simple()),__vite__mapDeps([6,7])):ce().catch(e=>{console.error(e),U.classList.add(`flat`,`ready`),B.go(()=>{})});var K=3.4,q=2.1,le={hero:[-1.5,-.2,.62,.66],block:[.76,.14,1.5,.66],fins:[.76,-.2,1.5,.02],strip:[-.41,-.86,.62,-.36],nav1:[.76,.83,.95,.865],nav2:[1.035,.83,1.225,.865],nav3:[1.31,.83,1.5,.865]},ue={x:1.13,y:-.61,r:.25},de=.016,fe=[.075,.034,.06,.045,.05],pe=-(fe.reduce((e,t)=>e+t)+de*4)/2,me=[`strategy`,`structure`,`design`,`development`,`motion`].map((e,t)=>{let n={name:e,t:fe[t],z0:pe+fe[t]/2,w:[4.6,5.6,6.2,5.4,7.4][t]};return pe+=fe[t]+de,n}),he=.98,J=e=>Math.min(1,Math.max(0,e)),Y=(e,t,n)=>{let r=J((n-e)/(t-e));return r*r*(3-2*r)},ge=e=>1-(1-J(e))**4,X=[.47,.71],_e=2.05,ve=e=>-2.05+2*_e*Y(X[0],X[1],e),ye=e=>{let t=X[0],n=X[1];for(let r=0;r<24;r++){let r=(t+n)/2;ve(r)<e?t=r:n=r}return t},be={transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:2,blending:5,blendSrc:201,blendDst:205},xe=(e,t)=>{let n=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]],r=[];return n.forEach((e,i)=>{let a=n[(i+1)%4],o=Math.hypot(a[0]-e[0],a[1]-e[1]),s=Math.max(1,Math.round(o/t));for(let t=0;t<s;t++)r.push([e[0]+(a[0]-e[0])*t/s,e[1]+(a[1]-e[1])*t/s])}),r},Z={from:-.28,span:.56,lag:.6},Se=`(${(Z.from+Z.span/(1+Z.lag)).toFixed(4)}+order*${(Z.span*Z.lag/(1+Z.lag)).toFixed(4)})`;function Ce(e,t){let n=me.map(e=>e.z0),r=n[4],i=n[0],a=[-K/2,-q/2,K/2,q/2],c=Object.values(e),l=new o,u={uB:{value:0},uScan:S.uScan},d=7,p=()=>(d=d*16807%0x7fffffff,d/0x7fffffff),m=[],v=[],b=(e,t,n,r=0)=>{m.push(e,t,n),v.push(p(),p(),p(),r)};xe(a,t?.085:.055).forEach(([e,t])=>b(e,t,r)),[0,1,2,3].forEach(e=>xe(a,t?.26:.17).forEach(([t,r])=>b(t,r,n[e]))),c.forEach(e=>xe(e,t?.1:.065).forEach(([e,t])=>b(e,t,r)));for(let e=-1.5;e<=1.51;e+=.25)for(let t=-.75;t<=.76;t+=.25)b(e,t,r);[a,...c].forEach(e=>[[0,1],[2,1],[2,3],[0,3]].forEach(([t,n])=>b(e[t],e[n],r,1)));let w=new f;w.setAttribute(`position`,new _(m,3)),w.setAttribute(`prm`,new _(v,4));let E=new y(w,new x({...be,uniforms:{...S,...u},vertexShader:`
      attribute vec4 prm; uniform float uB,uScan,uResH,uPx; varying vec3 vC;
      void main(){
        // left to right, as they arrive
        float order = clamp((position.x+1.7)/3.4,0.,1.)*.7+prm.x*.3, since = uB-${Se};
        vec3 P = position;
        vec4 m = viewMatrix*vec4(P,1.); gl_Position = projectionMatrix*m;
        float px = (.0125+.008*prm.w)*.5*uResH*projectionMatrix[1][1]/max(-m.z,.05);
        gl_PointSize = clamp(px,1.5*uPx,5.*uPx)+.6;
        float lift = smoothstep(-.035,0.,since);
        float lock = smoothstep(-.015,0.,since)*exp(-max(since,0.)*38.); // a brief glint on arrival
        float used = smoothstep(uScan+.02,uScan-.12,position.x);
        vec3 c = mix(vec3(.301,0.,.658)*1.1, vec3(.62,.42,.95), .75);
        vC = (c*(.75+.4*prm.w)+vec3(.8,.7,1.)*lock*.7)*lift*(1.-used);
        if(lift*(1.-used)<.004) gl_Position = vec4(2.,2.,2.,1.);
      }`,fragmentShader:`
      varying vec3 vC; uniform float uPower;
      void main(){ float r=length(gl_PointCoord-.5), w=fwidth(gl_PointCoord.x); gl_FragColor=vec4(vC*(1.-smoothstep(.5-w*1.1,.5,r))*uPower,0.); }`})),D=[],O=[],k=[],A=(e,t,n,r,i,a)=>{D.push(...e,...t),O.push(...t,...t),k.push(0,n,r,i+a*10,1,n,r,i+a*10)},j=[[a[0],a[1]],[a[2],a[1]],[a[2],a[3]],[a[0],a[3]]],M=(e,t,n,r,i,a=.05)=>{let o=[[e[0],e[3]],[e[2],e[3]],[e[2],e[1]],[e[0],e[1]]];A([...o[0],t],[...o[1],t],n,a,r,i),A([...o[1],t],[...o[2],t],n+a*.8,a,r,i),A([...o[0],t],[...o[3],t],n+a*.3,a,r,i),A([...o[3],t],[...o[2],t],n+a*1.1,a,r,i)};M(a,r,.29,1,0,.06),M(a,i,.32,.45,0,.06),[1,2,3].forEach(e=>M(a,n[e],.34+e*.012,.22,0,.05)),j.forEach((e,t)=>A([...e,r],[...e,i],.35+t*.01,.03,.7,0)),c.forEach((e,t)=>{M(e,r,.375+t*.016,.7,1,.035)}),[e.hero,e.b2].forEach((e,t)=>{A([e[0],e[1],r],[e[2],e[3],r],.42+t*.02,.04,.3,1),A([e[0],e[3],r],[e[2],e[1],r],.43+t*.02,.04,.3,1)});for(let e=0;e<=12;e++)A([-1.5+e*.25,-.98,r],[-1.5+e*.25,.98,r],.36+e*.006,.06,.14,0);[[0,1],[2,1],[2,3],[0,3]].forEach(([e,t])=>{let n=a[e],i=a[t],o=Math.sign(n),s=Math.sign(i);A([n+o*.05,i,r],[n+o*.42,i,r],.27,.05,.4,2),A([n,i+s*.05,r],[n,i+s*(s<0?.52:.28),r],.27,.05,.4,2)});let N=new f;N.setAttribute(`position`,new _(D.flatMap((e,t)=>t%6==0?[...D.slice(t,t+3),...D.slice(t,t+3)]:[]),3)),N.setAttribute(`to`,new _(O,3)),N.setAttribute(`k`,new _(k,4));let P=new s(N,new x({...be,uniforms:{...S,...u},vertexShader:`
      attribute vec3 to; attribute vec4 k; uniform float uB; varying vec3 vP; varying float vL,vK,vG,vE;
      void main(){
        float g = clamp((uB-k.y)/k.z,0.,1.); g = g*g*(3.-2.*g);
        vec3 P = mix(position,to,k.x*g);
        vK = floor(k.w/10.+.001); vL = k.w-vK*10.; vP = P; vG = g; vE = k.x;
        gl_Position = projectionMatrix*viewMatrix*vec4(P,1.);
      }`,fragmentShader:`
      varying vec3 vP; varying float vL,vK,vG,vE; uniform float uB,uScan,uPower;
      void main(){
        if(vG<.002) discard;
        float passed = smoothstep(uScan+.01,uScan-.05,vP.x);
        float keep = vK<.5 ? 1.-passed : vK<1.5 ? 1.-smoothstep(.66,.76,uB) : (1.-smoothstep(.72,.88,uB))*(1.-.8*vE);
        // the drawing end is the bright end
        float tip = (1.-smoothstep(.9,1.,vG))*smoothstep(.75,1.,vE);
        vec3 c = mix(vec3(.301,0.,.658)*.9, vec3(.62,.5,.85)*.55, vL)*(.35+.65*vL) + vec3(.8,.65,1.)*tip*.6*vL;
        gl_FragColor = vec4(c*keep*uPower,0.);
      }`})),F=e=>new x({...be,uniforms:{...S,uG:{value:0}},vertexShader:`varying vec2 vQ; void main(){ vQ=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vQ; uniform float uG,uPower; void main(){ float ends=smoothstep(0.,.08,vQ.y)*smoothstep(1.,.92,vQ.y); ${e} }`}),I=new g(new h(.9,q+.36),F(`
    float x=(vQ.x-.5)*.9, fw=fwidth(x);
    float core=smoothstep(fw*1.4,0.,abs(x));
    float wake=x<0.?exp(x*11.)*.045:0.;           // light lingers where it has been
    gl_FragColor=vec4((vec3(.86,.74,1.)*core*.85+vec3(.301,0.,.658)*(wake+exp(-abs(x)*80.)*.2))*ends*uG*uPower,0.);`)),L=new g(new h(1.1,q+.36),F(`
    float rows=smoothstep(.1,.0,abs(fract(vQ.y*46.)-.5)-.02), side=smoothstep(0.,.5,vQ.x)*smoothstep(1.,.5,vQ.x);
    gl_FragColor=vec4(vec3(.301,0.,.658)*(.025+.1*rows)*side*ends*uG*uPower,0.);`));L.rotation.y=Math.PI/2;let R=[[0,3,`−1.70, +1.05`],[2,3,`+1.70, +1.05`],[2,1,`+1.70, −1.05`],[0,1,`−1.70, −1.05`]].map(([e,n,i])=>{let o=.6,s=.09,c=new ee([0,0,o,s],t?500:800),l=e===2;c.text(i,l?.59:.01,.03,.046,{font:C,a:.62,align:l?`right`:`left`});let u=T(o,s,c.texture(),{echo:0});return u.position.set(a[e]+(l?-1:1)*.32999999999999996,a[n]+(n===3?.085:-.085),r),u});[P,E,L,I,...R].forEach(e=>{e.frustumCulled=!1,e.renderOrder=42,l.add(e)});function te(e){l.visible=e>.001&&e<.999,u.uB.value=e;let t=ve(e),n=Y(X[0],X[0]+.03,e)*(1-Y(X[1]-.03,X[1],e));S.uScan.value=e>X[1]?99:t,I.position.set(t,0,r+.06),L.position.set(t,0,0),I.material.uniforms.uG.value=n,L.material.uniforms.uG.value=n,I.visible=L.visible=n>.002,R.forEach((t,n)=>{t.material.uniforms.uGain.value=Y(.3+n*.02,.35+n*.02,e)*(1-Y(.7,.8,e)),t.visible=t.material.uniforms.uGain.value>.004})}let z=[],B=(e,t,n)=>xe(e,n).forEach(([e,n])=>z.push([e,n,t]));B(a,r,.006),[0,1,2,3].forEach(e=>B(a,n[e],.03)),c.forEach(e=>B(e,r,.008));for(let e=-1.5;e<=1.51;e+=.25)for(let t=-.75;t<=.76;t+=.25)for(let n=0;n<6;n++)z.push([e,t,r]);return z.sort((e,t)=>e[0]-t[0]),{root:l,update:te,wires:z,plate:[...a,r]}}var we=[[[-1.7,.63,-.3,1.05],[-.28,.1,.5]],[[-.3,.63,.72,1.05],[0,.22,.2]],[[.72,.63,1.7,1.05],[.3,.1,.55]],[[-1.7,-.38,.69,.63],[0,0,.42]],[[.69,.12,1.7,.63],[.34,0,.7]],[[.69,-.38,1.7,.12],[.26,0,.3]],[[-1.7,-1.05,-.46,-.38],[-.24,-.12,.6]],[[-.46,-1.05,.18,-.38],[0,-.26,.75]],[[.18,-1.05,.69,-.38],[0,-.26,.5]],[[.69,-1.05,1.7,-.38],[.3,-.18,.85]]];function Te(e){let t=we.map(([t,n],r)=>{let i=t[2]-t[0],a=t[3]-t[1],o=T(K,q,e,{echo:.3}),s=new h(i,a),c=s.attributes.uv;for(let e=0;e<4;e++)c.setXY(e,(t[0]+c.getX(e)*i)/K+.5,(t[1]+c.getY(e)*a)/q+.5);o.geometry.dispose(),o.geometry=s,o.material.uniforms.uOwn.value.set(i,a);let l=ye((t[0]+t[2]*2)/3)+.015+r%3*.012;return o.userData={c:[(t[0]+t[2])/2,(t[1]+t[3])/2],off:n,start:l},o});return{list:t,update:e=>t.forEach(t=>{let{c:n,off:r,start:i}=t.userData,a=J((e-i)/.17),o=1-ge(a*1.25-.25),s=1-ge(a/.85);t.position.set(n[0]+r[0]*o,n[1]+r[1]*o,.001+r[2]*s),t.material.uniforms.uWipe.value=J(a/.6),t.userData.gain=Y(0,.1,a)})}}var Ee=e=>({layers:Y(.62,.76,e),words:J((e-.72)/.15),land:Y(.74,.96,e),head:Y(.9,.96,e),whole:Y(.92,.99,e)}),De=e=>Math.min(1,Math.max(0,e)),Oe=(e,t,n)=>e+(t-e)*n,ke=e=>(e=De(e),e*e*e*(e*(e*6-15)+10)),Ae=(e,t,n)=>{let r=De((n-e)/(t-e));return r*r*(3-2*r)},Q={p:-1,glyphs:null,em:0,key:``,plate:new Float32Array(8)},je=10,Me=Math.tan(38*Math.PI/360),Ne={wide:[[`Our playground is`,`the internet.`],[`We reshape`,`it.`]],tall:[[`Our`,`playground is`,`the internet.`],[`We`,`reshape`,`it.`]]},Pe=[[-.27,.54,10,.4,14,-26,-10,.12,218,-.75,.95,.42],[.32,.5,10,.46,-12,26,-10,.3,218,-.6,1,.2],[-.67,.8,14,.3,30,48,40,1.2,20,-.02],[-.82,-.98,3.6,.62,28,24,24,.5,110,-.2],[-.9,.05,9.4,.42,-16,30,22,1.3,40,-.16,.5,.2],[.71,.4,13,.36,10,50,55,0,0,-9],[-.2,-.5,10.4,.34,34,-30,-66,.4,120,.02,.8,0],[.05,1,8.2,.44,20,26,158,.5,250,-.02],[-.46,-.6,6.4,.4,14,56,-10,.9,80,-.16],[.64,.94,5.4,.32,20,30,-34,.4,100,0],[1.16,.9,16,.2,10,30,30,.4,0,-9],[.2,-.48,10.4,.36,40,46,14,1.2,200,-.06,.8,.3],[-1.2,.5,17,.2,20,40,20,.6,0,-9],[-.02,-1.25,14,.2,30,30,40,.5,0,-9],[.76,-.37,9,.64,8,-14,-14,.1,246,-.8,.9,.3],[-.2,-1.2,17,.2,30,30,-40,.8,30,0],[.5,-1.16,5,.3,40,30,40,1.2,90,0],[.4,-1.3,13,.2,24,-40,30,.8,90,0],[1.2,.06,16,.2,-20,-40,20,.6,180,0],[1.25,.5,14,.2,20,-40,24,.6,180,0],[-1.25,-.4,15,.2,20,40,-20,.8,0,-9],[.85,-1.3,13,.2,30,-30,30,.6,90,0],[.3,1.3,14,.2,30,30,60,.5,0,-9],[1.3,-.35,12,.2,20,-30,40,.4,0,-9],[-.6,1.35,15,.2,30,40,20,.8,0,-9],[1.3,-.7,14,.2,20,-40,-20,.6,180,0],[1.2,-.9,12,.2,0,0,0,0,0,-9]],Fe={0:[-.42,.62,10,.25],1:[.5,.45,9,.27],14:[.56,-.62,8,.34],4:[-.7,-.42,9,.22],3:[-.6,-.98,4,.34],11:[-.2,-.7,9,.2],6:[.72,-.3,11,.16],8:[-1.15,.26,6,.2]},Ie=new Set([0,1,14]),Le=.075,Re=3,ze=.3,$=220,Be=.35,Ve=`600 ${$}px ${w}`,He={};function Ue(e){if(He[e])return He[e];let t=Math.round($*1.7),n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0});r.font=Ve,r.fillText(e,Be*$,1.25*$);let i=r.getImageData(0,0,t,t).data,a=new Float32Array(t*t),o=t,s=0,c=t,l=0;for(let e=0;e<t*t;e++)if(i[e*4+3]>127){a[e]=1e4;let n=e%t,r=e/t|0;o=Math.min(o,n),s=Math.max(s,n),c=Math.min(c,r),l=Math.max(l,r)}let u=(e,t,n,r)=>{for(let i=e;i!==t;i+=n)a[i]&&r.forEach(([e,t])=>{let n=(a[i+e]??0)+t;n<a[i]&&(a[i]=n)})};u(0,t*t,1,[[-1,1],[-374,1],[-375,1.4],[-373,1.4]]),u(t*t-1,-1,-1,[[1,1],[t,1],[375,1.4],[373,1.4]]);let d=e=>e/$-Be,f=e=>1.25-e/$,p=(e,n)=>{let r=Math.round((e+Be)*$),i=Math.round((1.25-n)*$);return r<0||i<0||r>=t||i>=t?0:a[i*t+r]/$},m=[];for(let e=0;e<t*t;e++)a[e]&&a[e]<1.5&&m.push([d(e%t),f(e/t|0)]);return He[e]={at:p,edge:m,box:[d(o),f(l),d(s),f(c)],c:[(d(o)+d(s))/2,(f(c)+f(l))/2],adv:r.measureText(e).width/$}}function We(e,t,n){let r=Ue(e),[i,a,o,s]=r.box,c=[],l=new Set;for(let e=a-.1;e<=s+.1;e+=t)for(let n=i-.1;n<=o+.1;n+=t){let t=n+.045*Math.sin(e*7),i=e+.045*Math.sin(n*6),a=r.at(t,i);a>.006&&c.push([t,i,.72+.28*Math.min(1,a/.06),0])}let u=t*.72;return r.edge.forEach(([e,t])=>{let r=`${Math.floor(e/u)},${Math.floor(t/u)}`;if(!l.has(r)){l.add(r);for(let r=0;r<n;r++)c.push([e,t,-1+2*r/Math.max(1,n-1),r===n-1?1:r===0?.75:.45])}}),c}function Ge(e,t,n){let r=[],i=0;return e.forEach((a,o)=>{let s=0,c=[];[...a].forEach(e=>{let t=e===` `?.24:Ue(e).adv-.022;e!==` `&&c.push({ch:e,x:s}),s+=t}),i=Math.max(i,s),c.forEach(i=>r.push({ch:i.ch,x:n?i.x:i.x-s/2,y:((e.length-1)/2-o)*t-.34}))}),n&&r.forEach(e=>{e.x-=i/2}),{out:r,width:i,height:e.length*t}}function Ke(e){let t=document.querySelector(`.rules .frame h1`);if(!t)return[];let n=document.createElement(`canvas`),r=n.getContext(`2d`,{willReadFrequently:!0}),i=[];return[...t.children].forEach((t,a)=>{let o=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),s=[];for(let t=o.nextNode();t;t=o.nextNode())[...t.data].forEach((i,o)=>{if(!i.trim())return;let c=document.createRange();c.setStart(t,o),c.setEnd(t,o+1);let l=c.getBoundingClientRect(),u=getComputedStyle(t.parentElement),d=parseFloat(u.fontSize);n.width=d*4*1.6,n.height=d*4*2,r.font=`${u.fontWeight} ${d*4}px ${u.fontFamily}`;let f=r.measureText(i.toUpperCase()),p=d*4*1.4,m=f.fontBoundingBoxAscent,h=f.fontBoundingBoxDescent;r.fillText(i.toUpperCase(),0,p);let g=r.getImageData(0,0,n.width,n.height).data,_=[];for(let e=0;e<n.width*n.height;e++)g[e*4+3]>140&&_.push(e);let v=l.left,y=l.top+l.height*m/(m+h),b=e[a],x=[];for(let e=0;e<b;e++){let t=_[Math.floor((e+.5)/b*_.length)]??0;x.push([v+t%n.width/4,y+(Math.floor(t/n.width)-p)/4,Math.min(1,Math.max(.04,_.length/4/4/b))])}s.push(x)});i.push(s)}),i}var qe=`
  attribute vec4 aL, aR; attribute vec3 aT, aS, aG;   // in its letter · letter, rnd, rnd, rank · in the second line · on the page
  uniform vec4 uPos[${Pe.length}], uRot[${Pe.length}], uMask[${Pe.length}]; uniform vec2 uPull[${Pe.length}], uHome[${Pe.length}]; uniform mat4 uLive; uniform float uGather, uCap, uS1; uniform mat4 uFrame;
  uniform vec4 uLine;                          // second line: scale, distance, depth
  uniform float uMorph, uFall, uAlign, uDeep, uResH, uPx, uFovK, uIn, uTime, uShow; uniform vec3 uView;
  varying vec3 vC; varying float vSoft;
  vec3 turn(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
  float sm(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*t*(t*(t*6.-15.)+10.); }
  void main(){
    int i = int(aR.x+.5); vec4 pos = uPos[i], mk = uMask[i];
    // every dot is a short thread now: tt runs along it, which lies with the flow of the form and bows a little
    float tt = position.x - .5;
    vec2 dir = normalize(vec2(1., .7*sin(aL.y*9.+aL.x*4.+aR.z*6.)));
    vec2 off = dir*tt*${Le.toFixed(3)} + vec2(-dir.y, dir.x)*(tt*tt-.25)*.035*(aR.y-.5);
    vec2 al = aL.xy + off;
    // 1 — in its letter, curled like a ribbon until it is called to order
    vec3 l = vec3(al, aL.z*uDeep);
    float curl = mk.w*al.y*2.2, cs = cos(curl), sn = sin(curl);
    float hold = dot(al,mk.xy), h = smoothstep(-.06,.56,hold); vec2 pl = uPull[i];
    l.z += pl.x*(.1*sin(al.x*6.+al.y*3.)-.12*h);
    l.xy = mix(l.xy, mk.xy*.74, pl.x*h*h*.88);       // rows gather to a point of light
    l.x += pl.y*al.y;
    l.xz = mat2(cs,sn,-sn,cs)*l.xz; l.z += mk.w*.12*sin(al.x*5.);
    vec3 A = turn(uRot[i], l*pos.w)+pos.xyz;
    float cut = smoothstep(mk.z-.06,mk.z+.34,dot(aL.xy,mk.xy));

    // 0 — in the hero's fabric: every thread starts lying in the silk across the bottom of the screen
    //     (low in the middle, rising to both sides, as hero.js draws it), and lifts off from there to its letter
    float fx = (aR.y*2.-1.)*1.08;
    float fy = mix(-.5 + .72*fx*fx, -.66 + .4*fx*fx, uView.z) + (fract(aR.z*7.3)-.5)*.62
             + .07*sin(fx*4.+aR.z*9.+uTime*.25) + .04*sin(fx*9.-uTime*.4+aR.y*5.);
    vec2 tg = normalize(vec2(1., 1.44*fx*(1.-.45*uView.z)));
    vec2 fp = vec2(fx, fy) + tg*tt*.09;
    A = (uLive*vec4(fp*uView.xy,-10.,1.)).xyz;
    cut = 1.;

    // and across to its place in the first line, dot by dot; the spoken words go with them
    float e1 = clamp(uGather*1.7-aR.w*.5-aR.y*.2,0.,1.), arc = sin(3.14159*e1), small = 0.;
    vec3 H = vec3(al*uS1+uHome[i], aL.z*uDeep*uS1-10.);
    if(aS.z>.5){ A = (uLive*vec4(aS.xy+off*.25,-10.,1.)).xyz; small = 1.-sm(0.,.7,e1); cut = uCap; }
    else cut = mix(cut,1.,sm(.05,.6,e1));
    A = vec3(mix(A.x,H.x,sm(.0,.8,e1)), mix(A.y,H.y,sm(.15,1.,e1)), mix(A.z,H.z,sm(.05,.9,e1)));
    A += arc*(vec3(aR.y,aR.z,fract(aR.z*5.3))-.5)*vec3(1.1,.7,1.4);

    // 2 — to the second line: across, then up, each dot on its own count
    float e = clamp(uMorph*1.6-aR.w*.52-aR.y*.08,0.,1.);
    vec2 dc = normalize(vec2(1., .45*sin(aT.x*2.6+aT.y*4.1)));    // in the cloud the threads lie together, like combed silk
    vec3 B = vec3(aT.xy*uLine.x + dc*tt*${Le.toFixed(3)}*uLine.x*2.2, aT.z*uLine.z-uLine.y);
    vec3 P = vec3(mix(A.x,B.x,sm(.0,.72,e)), mix(A.y,B.y,sm(.22,.95,e)), mix(A.z,B.z,sm(.1,.9,e)));
    P.z += sin(3.14159*clamp(e,0.,1.))*(aR.z-.4)*.9;
    vec3 wp = (uFrame*vec4(P,1.)).xyz;

    // 3 — straight to the page: across, then up, then to its depth
    float late = clamp((aG.x+1.7)/3.4,0.,1.)*.7+aR.y*.3, f = clamp(uFall*${(1+Z.lag).toFixed(2)}-${Z.lag.toFixed(2)}*late,0.,1.);
    if(f>0.){
      float by = sin(3.14159*sm(0.,1.,f));
      vec3 G = aG + vec3(off.x, off.y*.3, 0.)*.5;
      wp = vec3(mix(wp.x,G.x,sm(0.,.9,f)), mix(wp.y,G.y,sm(.08,.96,f)), mix(wp.z,G.z,sm(0.,1.,f)));
      wp += by*(vec3(aR.y,fract(aR.z*5.3),fract(aR.z*9.1))-.5)*vec3(.5,.45,.9);
    }
    vec4 m = viewMatrix*vec4(wp,1.); gl_Position = projectionMatrix*m;
    float z = max(-m.z,.3);

    // a real lens: out of focus, a dot spreads and thins
    float px = (1.5+.9*aR.y+.5*aL.w)*uResH/1000.*pow(10./z,.6);
    float fl = sm(.0,.45,f);
    px = mix(px, clamp(.0105*.5*uResH*projectionMatrix[1][1]/z,1.2*uPx,3.4*uPx), fl);
    px = mix(px, uResH/640., small);
    float coc = max(0.,abs(.1-1./z)-.012)*uFovK*uResH*.26*(1.-fl);
    float size = px+coc; gl_PointSize = min(size,90.)+.6; vSoft = clamp(coc/(px*2.),0.,1.);
    float thin = pow(px/size,.9);                 // out of focus, a thread dims

    // light falls from one corner of each letter until the line is drawn
    float one = max(uAlign,uMorph), hotc = smoothstep(-.5,.52,dot(aL.xy,mk.xy));
    float lit = mix(.42+3.4*hotc*hotc*hotc*hotc, aL.z>.65&&aL.w<.5?.85:.28, uAlign*(1.-uMorph));
    lit = mix(.16 + .5*pow(fract(aR.z*13.1),6.), lit, sm(.15,.75,e1));   // still in the fabric: soft, a few catching the light
    lit = mix(lit, .42, uMorph);                  // gathered as a cloud the threads pile up: each one gives less
    if(i==0||i==1||i==14) lit *= mix(1.,.55,uAlign*(1.-uMorph));
    vec3 violet = vec3(.301,0.,.658), white = vec3(.82,.76,.92);
    float w = step(.42-.18*one, fract(aR.z*3.7));
    vec3 c = mix(violet*(1.5+.9*aL.w), white*(.45+.5*aL.w), w);
    c = mix(c, mix(violet*1.9,white*.95,w), one*.7);
    float face = mix(.35,1.,smoothstep(-1.,1.,aL.z));
    c *= lit*face*cut*thin*exp(-max(z-10.,0.)*.1);
    c = mix(c, violet*length(c)*1.6, min(1.,pl.x*h*h)*.75);
    if(aS.z<.5) c *= uIn * mix(.3, 1., sm(.1,.7,e1));
    c *= uShow * sm(0., .18, f);   // hero.js's threads hold the heading and the cloud; each of these shows only once it leaves for the page
    c = mix(c, white*uCap*(aS.z*2.-1.), small);
    // where many lines of dots come down to one, most of them go out on the way; the page's own points take over
    float stay = mix(1.,step(aR.z,.16),sm(.3,.95,f))*(1.-smoothstep(.9,1.,f));
    vC = mix(c, mix(violet*.9,vec3(.5,.28,.85),sm(.5,1.,f)), sm(.1,.7,f))*stay;
    if(stay<.01) gl_Position = vec4(2.,2.,2.,1.);   // the whole thread or none of it
  }`,Je=`
  varying vec3 vC; varying float vSoft; uniform float uPower;
  void main(){
    gl_FragColor = vec4(vC*mix(1.,.4,vSoft)*uPower*${ze.toFixed(2)},0.);
  }`;function Ye(e,t){let n=Ge(Ne.wide[0],1),r=n.out.length,i=[],a=[],o=11,f=()=>(o=o*16807%0x7fffffff,o/0x7fffffff);n.out.forEach((e,n)=>{let r=Ie.has(n),o=(r?.0118:.0175)*(t?1.4:1),s=Ue(e.ch).c;We(e.ch,o,t?3:r?5:4).forEach(([e,t,r,o])=>{i.push(e-s[0],t-s[1],r,o),a.push(n,f(),f(),0)})});let h=t?[60,120]:[150,320],g=[],y=[];h.forEach((e,t)=>{let o=t?12:r;for(let s=0;s<o;s++){let c=t?Math.floor(s/o*r):s,l=We(n.out[c].ch,.03,2),u=Ue(n.out[c].ch).c;for(let n=0;n<e;n++){let[e,r,o,d]=l[Math.floor(f()*l.length)];g.push([i.length/4,t,s,n]),i.push(e-u[0],r-u[1],o,d),a.push(c,f(),f(),0)}}});let C=i.length/4;y.length=C*3,y.fill(0);let w=e=>T(e).out,T=e=>Ge(Ne[e?`tall`:`wide`][0],e?1.02:1),ee=e=>Ge(Ne[e?`tall`:`wide`][1],.9,!0),E=t=>{let n=[],r=ee(t),o=w(t);{let e=7,t=()=>(e=e*16807%0x7fffffff,e/0x7fffffff),i=()=>(t()+t()+t()-1.5)/1.5,a=r.width,o=r.height,s=r.out.reduce((e,t)=>e+t.y,0)/r.out.length||0;for(let e=0;e<C;e++){let e=i(),t=i()*(.75+.25*Math.cos(e*2.4));n.push([e*a*.55,s+.34+t*o*.42,i()*.6])}}n.sort((e,t)=>e[0]-t[0]);let s=Array.from({length:C},(e,t)=>t).sort((e,t)=>{let n=o[a[e*4]],r=o[a[t*4]];return n.x+i[e*4]-(r.x+i[t*4])}),c=new Float32Array(C*3),l=new Float32Array(a),u=new Float32Array(C*3);return s.forEach((t,r)=>{let i=n[Math.min(n.length-1,Math.floor((r+.5)/C*n.length))];c.set([i[0],i[1],i[2]],t*3),l[t*4+3]=r/C,u.set(e[Math.floor((r+.5)/C*e.length)],t*3)}),{t:c,r:l,to:u}},D=new c,O=new Float32Array(9);for(let e=0;e<Re;e++)O[e*3]=e/2;D.setAttribute(`position`,new _(O,3));let k=[];for(let e=0;e<2;e++)k.push(e,e+1);D.setIndex(k),D.instanceCount=C,D.setAttribute(`aL`,new p(new Float32Array(i),4)),D.setAttribute(`aS`,new p(new Float32Array(y),3));let A=``;function j(e){let t=document.querySelector(`#stage`).getBoundingClientRect(),n=`${t.width}x${t.height}`;if(n===A||!t.width)return;A=n;let r=Ke(h),i=D.attributes.aS,a=je*Me;g.forEach(([n,o,s,c])=>{let l=r[o]?.[s]?.[c];l?i.setXYZ(n,((l[0]-t.left)/t.width*2-1)*a*e,(1-(l[1]-t.top)/t.height*2)*a,.5+.5*l[2]):i.setXYZ(n,0,0,.51)}),i.needsUpdate=!0}let M=()=>Array.from({length:Pe.length},()=>new d),N={uPos:{value:M()},uRot:{value:M()},uMask:{value:M()},uPull:{value:Array.from({length:Pe.length},()=>new l)},uHome:{value:Array.from({length:Pe.length},()=>new l)},uLive:{value:new m},uGather:{value:0},uCap:{value:0},uS1:{value:1},uFrame:{value:new m},uLine:{value:new d},uMorph:{value:0},uFall:{value:0},uAlign:{value:0},uDeep:{value:.16},uFovK:{value:1/Me},uIn:{value:0},uShow:{value:0},uView:{value:new u(1,1,0)}},P=new s(D,new x({vertexShader:qe,fragmentShader:Je,uniforms:{...S,...N},transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205}));P.frustumCulled=!1,P.renderOrder=60;let F=new b,I=new b,L=new v,R=Math.PI/180,te=null,z,B,V=new u;function H({u:e,build:t,time:n,still:i,aspect:a,frame:o,live:s,pointer:c,camera:l,plate:u,at:d}){let f=De((e-1+t-Z.from)/Z.span);if(Q.p=e,Q.fall=f,P.visible=!1,f>=1)return;l&&u&&f>0&&(d&&d.updateMatrixWorld(),[[0,1],[2,1],[0,3],[2,3]].forEach(([e,t],n)=>{V.set(u[e],u[t],u[4]),d&&V.applyMatrix4(d.matrixWorld),V.project(l),Q.plate[n*2]=V.x,Q.plate[n*2+1]=V.y}));let m=a<.85;if(m!==te){te=m,z=T(m),B=ee(m);let{t:e,r:t,to:n}=E(m);D.setAttribute(`aG`,new p(n,3)),D.setAttribute(`aT`,new p(e,3)),D.setAttribute(`aR`,new p(t,4))}j(a),N.uLive.value.copy(o).invert().multiply(s),N.uFrame.value.copy(o);let h=20*Me,g=h*a,_=Math.min(g*(m?.8:.56)/z.width,h*.6/z.height),v=Math.min(g*(m?.92:.9)/B.width,h*.86/B.height),y=Ae(.44,.9,e);Q.glyphs=z.out,Q.em=_/(je*Me),Q.key=`${m}${_.toFixed(5)}`,N.uShow.value=1,N.uGather.value=1,N.uCap.value=0,N.uS1.value=_,N.uMorph.value=De((e-.6)/.14),N.uFall.value=f,N.uIn.value=Ae(.025,.065,e),N.uView.value.set(je*Me*a,je*Me,+!!m),N.uLine.value.set(v*je/je,je-.7*y,.012*v,0);for(let t=0;t<r;t++){let r=Pe[t],o=m&&Fe[t]||(m?[r[0],r[1],r[2],r[3]*.5]:r),s=ke((e-.05-t%7*.012-t*.002)/.22),l=s*.25,u=i?0:1-s,d=o[2],f=U(z,t),p=(.1+(je/d-1)*.28)*(1-s),h=o[0]*d*Me*a+c.x*p+Math.sin(n*.21+t*2.1)*.05*u,g=o[1]*d*Me-c.y*p+Math.cos(n*.26+t*1.7)*.06*u,v=Oe(-d,-10,l),y=Oe(o[3]*2*d*Me,_,l);N.uPos.value[t].set(Oe(h,f[0]*_,l),Oe(g,f[1]*_,l),v,y),N.uHome.value[t].set(f[0]*_,f[1]*_),L.set((r[4]+Math.sin(n*.23+t)*5*u)*R,(r[5]+Math.sin(n*.19+t*1.3)*7*u+c.x*3*u)*R,(r[6]+Math.cos(n*.17+t*.7)*3*u)*R),F.setFromEuler(L).slerp(I.identity(),s),N.uRot.value[t].set(F.x,F.y,F.z,F.w);let b=r[8]*R;N.uMask.value[t].set(Math.cos(b),Math.sin(b),Oe(r[9],-2,s),r[7]*(1-s)),N.uPull.value[t].set((r[10]??0)*(1-s),(r[11]??0)*(1-s))}}let U=(e,t)=>{let n=e.out[t],r=Ue(n.ch).c;return[n.x+r[0],n.y+r[1]]};return{mesh:P,update:H,N:C}}var Xe=document.querySelector(`#rules .rules`),Ze=Xe?.querySelector(`.frame`),Qe=document.documentElement,$e=matchMedia(`(prefers-reduced-motion: reduce)`).matches,et=`
vec3 m289(vec3 x){ return x - floor(x * (1. / 289.)) * 289.; }
vec4 m289(vec4 x){ return x - floor(x * (1. / 289.)) * 289.; }
vec4 perm(vec4 x){ return m289(((x * 34.) + 1.) * x); }
vec4 tis(vec4 r){ return 1.79284291400159 - .85373472095314 * r; }
float snoise(vec3 v){
  const vec2 C = vec2(1. / 6., 1. / 3.); const vec4 D = vec4(0., .5, 1., 2.);
  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1. - g; vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx; vec3 x2 = x0 - i2 + C.yyy; vec3 x3 = x0 - D.yyy;
  i = m289(i);
  vec4 p = perm(perm(perm(i.z + vec4(0., i1.z, i2.z, 1.)) + i.y + vec4(0., i1.y, i2.y, 1.)) + i.x + vec4(0., i1.x, i2.x, 1.));
  float n_ = .142857142857; vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49. * floor(p * ns.z * ns.z); vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7. * x_);
  vec4 x = x_ * ns.x + ns.yyyy; vec4 y = y_ * ns.x + ns.yyyy; vec4 h = 1. - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2. + 1.; vec4 s1 = floor(b1) * 2. + 1.; vec4 sh = -step(h, vec4(0.));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x); vec3 p1 = vec3(a0.zw, h.y); vec3 p2 = vec3(a1.xy, h.z); vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = tis(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.); m = m * m;
  return 42. * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}`,tt=5,nt=`
${et}
${z}
uniform float uJ, uJon; uniform mat4 uJm; uniform vec3 uJc; uniform vec2 uJs;   // from the loader: how settled (0…1), whether it played, its lens, where that is along the cable (sc, hole, spread), how far to the side and how wide it sees
attribute vec3 aR;                 // sheet, and two randoms for the thread
uniform float uTime, uIn, uAspect, uWide, uE, uPx, uForm, uRows, uCloud, uDense;
uniform float uDrop; uniform vec4 uPlA, uPlB;      // the fall to the page, and its front frame's corners (ndc: bottom left, right · top left, right)
uniform vec2 uPtr; uniform vec4 uBand; uniform sampler2D uField;   // the pointer's wake: offset (rg) and its velocity (ba), in ndc   // the heading: bottom and top of its rows, left and right (ndc)
varying float vA, vSide, vF, vOut; varying vec3 vC; varying vec2 vNd;
uniform vec4 uPulse[${tt}]; uniform float uGive[${tt}], uWpx;   // each pulse: its head along the fibre, the fibre (s, sheet), its length in px · how bright · the screen's width, px
varying float vT, vCut, vRun, vCarry; varying vec4 vLight;   // along the fibre (0…1); where it is cut; px along the curve per unit of t; how much light can show here; the pulse nearest: head, length, on this fibre, beside it

const vec3 DEEP = vec3(.031, .0, .085);    // #310052, linear
const vec3 PRIM = vec3(.258, .016, .694);  // #8B22D9
const vec3 ELEC = vec3(.509, .031, 1.);    // #BC32FF
const vec3 HIGH = vec3(.855, .386, 1.);    // #EEA7FF

void main(){
  float t = position.x, s = position.y, L = aR.x, r = aR.y, r2 = aR.z;
  float sp = 1. + L * .21;                                  // each sheet at its own pace
  float T = uTime * .055 * sp;

  // the way in: the threads come in from both sides, toward the middle
  float edge = abs(t * 2. - 1.);
  float inE = 1. - pow(1. - clamp(uIn, 0., 1.), 3.);
  float x = (t * 2. - 1.) * uWide * (1. + (1. - inE) * .35);
  float ax = clamp(abs(x) / uWide, 0., 1.4);

  // the sheet: low in the middle, rising to both sides, set back by its thread and its layer
  float z = .6 - s * 3.6 - L * .55;
  float lift = pow(ax, 2.3) * (1.15 + L * .1) + pow(ax, 6.) * .3;
  float narrow = 1. - clamp((uAspect - .45) / 1.05, 0., 1.);  // a phone: a gentler rise, lower down
  lift *= 1. - narrow * .55;
  float y = -1.42 - narrow * .55 + L * .07 + s * .24 + lift;

  // silk under water: several sizes of noise, drifting; a slow roll travelling across, its height wandering
  vec3 p = vec3(x * .34 + T * .6, s * 1.45 + L * 4.1, T);
  float n = snoise(p) * .6 + snoise(p * 2.05 + vec3(4.2, 1.7, T * .7)) * .26 + snoise(p * 4.4 + vec3(9.1, 3.3, T * 1.3)) * .085;
  float amp = .22 + ax * .3;
  float ph = x * 1.05 - uTime * .23 * sp + s * 2.6 + n * 2.4 + L;
  float roll = sin(ph) * (.12 + .1 * snoise(vec3(x * .2, L, T * .5)));
  float crest = pow(.5 + .5 * cos(ph), 14.) * smoothstep(-.2, .5, snoise(vec3(x * .5, s * 2., T * 1.7))); // light catches the ridges
  y += n * amp + roll * (.7 + ax);
  z += snoise(p * .7 + vec3(2.7, 6.1, 1.)) * .7;
  y += (r - .5) * .018;                                     // no two threads quite together
  y -= (1. - smoothstep(0., .6, ax)) * .42;                 // the valley under the words

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(x, y, z, 1.);
  vec2 nd = clip.xy / clip.w;

  // the journey: the fibre of the cable this thread is, seen through the loader's lens; then home, left end first
  float jj = 1.;
  if (uJon > .5) {
    float ox = mix(.88, -.88, s), oy = (fract(r * 7.7 + L * .25 + s * 3.1) * 2. - 1.) * sqrt(1. - ox * ox) * .95;
    float sa = uJc.x + (t * 2. - 1.) * uJs.y * (uJs.x - ox) * 1.35;
    vec3 Tn, Rt, Up; frame(sa, Tn, Rt, Up);
    vec2 o = partAt(vec2(ox, oy), sa, uJc.x, uJc.y, uJc.z, uJs.x);
    vec4 jc = uJm * vec4(cC(sa) + Rt * o.x + Up * o.y, 1.);
    jj = clamp(uJ * 1.75 - t * .55 - r * .2, 0., 1.);
    jj = jj * jj * jj * (jj * (jj * 6. - 15.) + 10.);
    vec2 nj = jc.xy / max(jc.w, .05);
    nd = mix(nj, nd, jj);
    nd.y += sin(3.14159 * jj) * .05 * sin(t * 5. + s * 6. + L);      // it does not go home in a straight line
  }

  // the heading: as the words go, each thread leaves the fabric, its left end first, and is drawn up and laid across
  // the screen, one row of a weave through the type. The letters are where the rows are lit (the mask, in the fragment shader).
  float e = clamp(uForm * 1.9 - t * .6 - r * .3, 0., 1.);
  e = e * e * (3. - 2. * e);
  float row = (floor(s * uRows) + .5) / uRows;
  float xt = mix(-1.08, 1.08, t);
  float yt = mix(uBand.x, uBand.y, row) + (r - .5) * uPx * 1.6 + sin(xt * 7. + uTime * .6 + r * 6.28) * uPx * 1.3;
  // a few threads are not part of the type: they lie loose across the whole black field, faint, and can be played with too
  float amb = step(fract(r * 13.1), .22);
  yt = mix(yt, (fract(s * 7.31) * 2. - 1.) * .96 + .035 * sin(xt * 2.6 + uTime * .18 + r * 6.28) + .015 * sin(xt * 7. - uTime * .25 + s * 9.), amb);
  vec2 at = mix(nd, vec2(xt, yt), e);
  at.y += sin(3.14159 * e) * (.1 + .08 * r);                // it rises a little past its row, and settles
  float laid = smoothstep(.8, 1., e);                       // the letters light only where threads have been laid

  // then the heading comes apart into a cloud: the same threads, combed out into a long lens of silk across the screen,
  // waving through each other (where letters.js's own threads will take over and fall to the page)
  float ec = clamp(uCloud * 1.6 - t * .3 - r * .3, 0., 1.);
  ec = ec * ec * (3. - 2. * ec);
  float q = s * 2. - 1., aq = abs(q);
  q = sign(q) * pow(aq, 1.35);                              // more of them toward the middle
  float tall = step(uAspect, .85);
  float env = .3 + .7 * (1. - xt * xt);                   // the lens: full in the middle, tapering to both sides
  float yc = mix(.15, 0., tall) + q * mix(.41, .5, tall) * env
           + .075 * sin(xt * 5.5 + q * 2.2 + uTime * .35 + L * 1.7) + .03 * sin(xt * 11. - uTime * .3 + r * 6.28);
  at = mix(at, vec2(xt, yc), ec);
  at.y += sin(3.14159 * ec) * .05 * (r - .5);

  // and the cloud goes down to the page: every thread, whole, is drawn onto one row of the page's frame (its edges and
  // the rows of its grid), left end first; as the page's own points arrive, left to right, the threads give way to them
  float ux = clamp((t - .03) / .94, 0., 1.);
  float ed = clamp((uDrop - .02 - ux * .14 - r * .1) / .42, 0., 1.);
  ed = ed * ed * (3. - 2. * ed);
  float k7 = floor(fract(s * 3.71 + r * .37) * 9.);                  // nine shares: top and bottom edges take two each
  float rv = k7 < 2. ? 0. : k7 > 6. ? 1. : (k7 - 1.) / 6.;
  vec2 pu = vec2(mix(-.015, 1.015, t), rv);
  vec2 pt = mix(mix(uPlA.xy, uPlA.zw, pu.x), mix(uPlB.xy, uPlB.zw, pu.x), pu.y);
  pt.y += (r - .5) * uPx * 3. + sin(pu.x * 23. + uTime * .5 + r * 6.28) * uPx * .8 * (1. - ed * .6);
  at = mix(at, pt, ed);
  at.y += sin(3.14159 * ed) * (.06 + .05 * r);
  float gone = smoothstep(-.06, .05, uDrop - (1. + .6 * (ux * .7 + r * .3)) / 1.6);   // when the page's points reach this place
  vNd = at; vF = laid * (1. - ec) * (1. - amb);           // the type's light is read where the thread lies at rest: it travels with the fibre

  // play: the wake the pointer leaves in the field (a small fluid simulation, uField) carries the threads with it.
  // Each fibre takes it a little differently, so the letters come apart into their threads; the field's springs bring them home.
  float play = laid * (1. - ec);
  vec4 fl = texture2D(uField, at * .5 + .5);
  float give = (.55 + .9 * r) * (.8 + .4 * sin(t * 17. + r * 40.));
  vec2 push = fl.rg * give * play;
  at += push;
  float stir = clamp(length(push) * 6. + length(fl.ba) * play * .4, 0., 1.);
  float dx = max(max(uBand.z - at.x, at.x - uBand.w), 0.);
  vOut = .035 * (1. - smoothstep(0., .32, dx));               // between the letters the threads run on, faintly, and fade out to the sides

  // the pointer: the threads near it glow; they do not move
  vec2 d = uPtr - at; d.x *= uAspect;
  float pull = exp(-dot(d, d) * 7.) * uE;
  vSide = position.z;
  gl_Position = vec4(at.x, at.y + position.z * uPx * (1. + .5 * (1. - jj)), 0., 1.);  // a ribbon a pixel or so across, with soft edges

  // light: brighter in front, fading toward the ends and into the depth; hushed behind the words
  float depth = clamp(-z / 6., 0., 1.);
  float a = (.02 + .08 * r2) * (1. - depth * .8) * smoothstep(1., .82, edge) * (1. + crest * 1.6) * mix(.5, 1., smoothstep(.1, .65, ax));
  vec2 w = (nd - vec2(0., .14)) / vec2(.62, .3);
  a *= mix(mix(mix(1., .12, jj), 1., smoothstep(.75, 1.25, length(w))), 1., e) * mix(1.9, 1., jj);
  a = mix(a, (.03 + .07 * r2) * smoothstep(1., .9, edge), e);
  float reveal = smoothstep(0., .18, inE * 1.3 - (1. - edge) - r * .12);
  vA = a * reveal * (1. - .75 * smoothstep(0., .5, e) * (1. - laid));   // gathered close in flight, each is fainter, so the bundle doesn't blow out
  float core = (1. - aq) * env;
  vA *= mix(1., (.4 + .45 * core) * smoothstep(1., .55, edge) * uDense, ec);   // as bright with fewer threads (phones)                       // the cloud is densest, and lightest, in its middle
  vA *= mix(1., .3 / uDense, ed) * (1. - gone);           // laid on the frame they gather close: each gives less, then gives way
  vA *= mix(1., .3, amb * play);                         // the loose threads of the field: low, quiet
  vA *= 1. + stir * 1.3;                                   // disturbed fibres catch the light
  float hot = pull * 1.6 + stir;
  vec3 c = mix(ELEC, PRIM, smoothstep(.1, .8, depth + r * .25));
  c = mix(c, DEEP * 2.5, smoothstep(.55, 1., depth));
  c = mix(c, HIGH, clamp((1. - depth) * .18 * r + crest * .8 + hot * .6, 0., 1.));
  c = mix(c, mix(PRIM, HIGH, .25 + .6 * core), ec * (.5 + .5 * r));   // lilac at its heart, violet at the edges
  vC = c * (1. + hot * 1.8);

  // optic fibre: the strand itself is glass, and dim; what it carries is light. A pulse belongs to one fibre; those lying
  // beside it in the same sheet take a little of it as it passes. Some fibres of the fabric are cut short.
  vT = t;
  vCut = (fract(r * 3.3) < .3 ? (.07 + .16 * fract(r * 11.9)) * (fract(r * 2.1) < .5 ? 1. : -1.) : 0.) * (1. - e) * (1. - ec) * (1. - ed);
  vLight = vec4(-9., 1., 0., 0.);
  float best = .004;
  for (int i = 0; i < ${tt}; i++) {
    vec4 P = uPulse[i];
    float ds = s - P.y, same = step(abs(L - P.z), .5) * uGive[i];
    float on = exp(-ds * ds / .000006) * same, by = exp(-ds * ds / .0011) * same;
    if (by > best) { best = by; vLight = vec4(P.x, P.w, on, by * (.5 + .5 * r)); }
  }
  // the length of the curve on screen, so a pulse is as long on the steep sides as in the valley
  float v6 = clamp(ax / .6, 0., 1.);
  float slope = ((2.3 * pow(ax, 1.3) * (1.15 + L * .1) + 1.8 * pow(ax, 5.)) * (1. - narrow * .55) + 4.2 * v6 * (1. - v6)) / uWide;
  // the ribbon is laid out vertically, so it thins where the fibre is steep: a lit one keeps its full width there
  gl_Position.y += position.z * uPx * (min(sqrt(1. + slope * slope * 1.6), 3.4) - .85) * min(vLight.z * 1.5, 1.) * (1. - e);
  gl_Position.y += position.z * uPx * 1.3 * (1. - jj) * min(vLight.z * 1.5, 1.);   // lying level, it needs a little more to stay whole
  vRun = uWpx * mix(uWide * projectionMatrix[0][0] / clip.w * sqrt(1. + slope * slope), 1.08, e);
  vCarry = smoothstep(1., .8, edge) * reveal * (1. - depth * .55) * mix(mix(.1, 1., smoothstep(.75, 1.25, length(w))), .55, e) * (1. - .7 * ec) * (1. - ed);
}`,rt=`
varying float vA, vSide, vF, vOut; varying vec3 vC; varying vec2 vNd;
varying float vT, vCut, vRun, vCarry; varying vec4 vLight;
uniform sampler2D uMask;
void main(){
  float k = 1. - vSide * vSide, m = texture2D(uMask, vNd * .5 + .5).r;
  float g = mix(1., mix(vOut, .8, m), vF);
  vec3 c = mix(vC, vec3(.855, .386, 1.), m * vF * .2);
  // where it is cut the glass thins away to nothing
  float from = vCut > 0. ? vT - vCut : (1. + vCut) - vT, whole = 1.;
  if (vCut != 0.) { if (from < 0.) discard; whole = smoothstep(0., .05, from); }
  // the light inside: a feathered front, a bright heart just behind it, and a long tail going down into violet
  float back = (vLight.x - vT) * vRun / vLight.y;             // 0 at the head … 1 at the end of the tail
  float tail = 1. - clamp(back, 0., 1.);
  float body = smoothstep(-.12, .3, back) * pow(tail, 1.25) * 1.45;   // 1 at its brightest, a third of the way back
  float heart = body * sqrt(body);
  vec3 core = mix(vec3(.30, .02, .80), vec3(.84, .64, 1.), smoothstep(.05, .7, body)) * (body * .6 + heart * .95);
  vec3 near = mix(vec3(.16, .008, .46), vec3(.42, .10, .95), body) * body * .3;   // the fibres beside it, softly
  float glass = mix(.72, 1., vF);                             // the strand itself: glass more than light (the heading keeps its full light)
  vec3 col = c * glass * vA * 1.5 + (core * vLight.z + near * vLight.w) * vCarry;
  gl_FragColor = vec4(col * k * g * whole, 1.);
}`;async function it(){let e=await i(()=>import(`./three.module-dS_iDe3R.js`).then(e=>e.n),__vite__mapDeps([1,2])),{EffectComposer:t}=await i(async()=>{let{EffectComposer:e}=await import(`./EffectComposer-tBPH-SWa.js`);return{EffectComposer:e}},__vite__mapDeps([8,2,9,10])),{RenderPass:n}=await i(async()=>{let{RenderPass:e}=await import(`./RenderPass-CIT1OcGU.js`);return{RenderPass:e}},__vite__mapDeps([11,2,10])),{UnrealBloomPass:r}=await i(async()=>{let{UnrealBloomPass:e}=await import(`./UnrealBloomPass-DT4MTNlU.js`);return{UnrealBloomPass:e}},__vite__mapDeps([12,2,10,9])),{OutputPass:a}=await i(async()=>{let{OutputPass:e}=await import(`./OutputPass-8L1yKUfB.js`);return{OutputPass:e}},__vite__mapDeps([13,2,10])),o=document.createElement(`canvas`);o.className=`fab`,o.setAttribute(`aria-hidden`,`true`);let s=new e.WebGLRenderer({canvas:o,antialias:!0,powerPreference:`high-performance`});if(!s.getContext())throw Error(`no webgl`);document.body.append(o),s.setClearColor(0,1),s.toneMapping=e.ACESFilmicToneMapping,s.toneMappingExposure=1;let c=innerWidth<820||matchMedia(`(pointer: coarse)`).matches,l=(navigator.hardwareConcurrency||4)<=4,u=c?520:l?1e3:1400,d=c?100:140,f=u*d*2,p=new Float32Array(f*3),m=new Float32Array(f*3),h=new Uint32Array(u*(d-1)*6),g=0,_=[];for(let e=0;e<u;e++){let t=e*.6180339887%1,n=e%4,r=Math.random(),i=Math.random()**2;r*3.3%1>.32&&t>.02&&t<.62&&_.push({i:e,s:t,L:n});for(let a=0;a<d;a++){let o=(e*d+a)*2;for(let e of[0,1]){let s=(o+e)*3;p[s]=a/(d-1),p[s+1]=t,p[s+2]=e?1:-1,m[s]=n,m[s+1]=r,m[s+2]=i}a<d-1&&(h[g++]=o,h[g++]=o+1,h[g++]=o+2,h[g++]=o+1,h[g++]=o+3,h[g++]=o+2)}}let v=new e.BufferGeometry;v.setAttribute(`position`,new e.BufferAttribute(p,3)),v.setAttribute(`aR`,new e.BufferAttribute(m,3)),v.setIndex(new e.BufferAttribute(h,1)),v.boundingSphere=new e.Sphere(new e.Vector3,100);let y={uTime:{value:0},uIn:{value:0},uPx:{value:.001},uAspect:{value:1},uWide:{value:3},uE:{value:0},uPtr:{value:new e.Vector2(9,9)},uForm:{value:0},uCloud:{value:0},uDrop:{value:0},uPlA:{value:new e.Vector4},uPlB:{value:new e.Vector4},uDense:{value:Math.min(2.4,1400/u)},uRows:{value:40},uBand:{value:new e.Vector4(0,0,0,0)},uMask:{value:null},uField:{value:null},uJ:{value:1},uJon:{value:0},uJm:{value:new e.Matrix4},uJc:{value:new e.Vector3},uJs:{value:new e.Vector2(1,1)},uPulse:{value:Array.from({length:tt},()=>new e.Vector4(-9,0,0,1))},uGive:{value:Array(tt).fill(0)},uWpx:{value:1}},b=(e,t)=>e+Math.random()*(t-e),x=Array.from({length:tt},()=>({head:0,wait:0,speed:0,len:1,give:0,ph:0,f:null})),S=c?3:tt;function C(e,t,n){let r=_.filter(t=>t.i<J&&x.every(n=>n===e||!n.f||n.f.L!==t.L||Math.abs(n.f.s-t.s)>.16)),i=r.length?r:_;e.f=i[Math.floor(Math.random()*i.length)],e.head=t,e.wait=n,e.speed=b(.085,.16),e.give=b(.6,1),e.ph=b(0,6.28),e.len=Math.min(b(180,400),V*.62)}function T(e){x.forEach((t,n)=>{n>=S||(t.f||C(t,.12+.76*(n*2%S+.5)/S,0),t.wait>0?t.wait-=e:t.head+=e*(t.speed+K)*(1+.16*Math.sin(pe*.7+t.ph)),t.head>1+t.len/V*1.2&&C(t,-.06,b(.1,1.6)),y.uPulse.value[n].set(t.head,t.f.s,t.f.L,t.len),y.uGive.value[n]=t.wait>0?0:t.give*(.9+.1*Math.sin(pe*.5+t.ph*2)))})}let ee=new e.ShaderMaterial({vertexShader:nt,fragmentShader:rt,uniforms:y,transparent:!0,depthTest:!1,depthWrite:!1,blending:e.AdditiveBlending,side:e.DoubleSide}),E=new e.Mesh(v,ee);E.frustumCulled=!1;let D=new e.Scene;D.add(E);let O=new e.PerspectiveCamera(38,1,.1,50);O.position.set(0,0,4.4),O.lookAt(0,-.25,0);let k=new t(s);k.addPass(new n(D,O));let A=new r(new e.Vector2(256,256),.8,.45,.1);k.addPass(A),k.addPass(new a);let j=c?96:160,M=()=>new e.WebGLRenderTarget(j,j,{type:e.HalfFloatType,format:e.RGBAFormat,minFilter:e.LinearFilter,magFilter:e.LinearFilter,depthBuffer:!1,stencilBuffer:!1}),N=M(),P=M(),L={uPrev:{value:null},uPtr:{value:new e.Vector2(9,9)},uVel:{value:new e.Vector2},uDt:{value:.016},uAspect:{value:1},uOn:{value:0},uTexel:{value:1/j}},R=new e.Mesh(new e.PlaneGeometry(2,2),new e.ShaderMaterial({uniforms:L,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
      uniform sampler2D uPrev; uniform vec2 uPtr, uVel; uniform float uDt, uAspect, uOn, uTexel;
      varying vec2 vUv;
      void main(){
        vec4 s0 = texture2D(uPrev, vUv);
        // carried along its own motion: where this texel's push came from a moment ago
        vec2 from = vUv - s0.ba * uDt * .5;
        vec4 s = texture2D(uPrev, from);
        // a little diffusion, so the wake spreads like a liquid rather than a stamp
        vec4 nb = texture2D(uPrev, from + vec2(uTexel, 0.)) + texture2D(uPrev, from - vec2(uTexel, 0.))
                + texture2D(uPrev, from + vec2(0., uTexel)) + texture2D(uPrev, from - vec2(0., uTexel));
        s = mix(s, nb * .25, .18);
        vec2 O = s.rg, V = s.ba;
        // the pointer, a soft brush: along its path, apart around it, and, when it moves fast, a swirl to each side
        vec2 d = (vUv * 2. - 1.) - uPtr; d.x *= uAspect;
        float r2 = dot(d, d), g = exp(-r2 / .012), sp = length(uVel);
        vec2 dn = d / (sqrt(r2) + 1e-4);
        float side = sign(uVel.x * d.y - uVel.y * d.x);
        vec2 swirl = vec2(-dn.y, dn.x) * side;
        vec2 f = uVel * 2.4 + dn * sp * 1.3 + swirl * sp * sp * 2.;
        f.x /= uAspect;
        V += f * g * uOn * uDt * 1.1;
        // home again: a spring with damping, so the threads overshoot a touch and settle
        V += (-7. * O - 2.8 * V) * uDt;
        O += V * uDt;
        float L = length(O); if (L > .35) O *= .35 / L;
        gl_FragColor = vec4(O, V);
      }`})),te=new e.Scene,z=new e.Camera;te.add(R),y.uField.value=N.texture;function B(e){L.uPrev.value=N.texture,L.uDt.value=e,s.setRenderTarget(P),s.render(te,z),s.setRenderTarget(null),[N,P]=[P,N],y.uField.value=N.texture}let V=1,H=1;function U(){V=innerWidth,H=innerHeight;let e=Math.min(devicePixelRatio||1,c?1.5:2);s.setPixelRatio(e),s.setSize(V,H,!1),k.setPixelRatio(e),k.setSize(V,H),A.setSize(V*e*.5,H*e*.5),O.aspect=V/H,O.fov=V/H<.8?52:38,O.updateProjectionMatrix(),y.uAspect.value=V/H,y.uWpx.value=V,y.uPx.value=1.2/H,y.uWide.value=Math.tan(O.fov*Math.PI/360)*4.4*(V/H)*1.12}U();let ne=document.createElement(`canvas`),re=ne.getContext(`2d`),ie=``;function ae(){let t=Q;if(!t.glyphs||!t.em)return;let n=`${t.key}|${V}x${H}`;if(n===ie)return;ie=n;let r=Math.min(1,1600/V),i=Math.round(V*r),a=Math.round(H*r),o=t.em*H*r/2;ne.width=i,ne.height=a,re.fillStyle=`#000`,re.fillRect(0,0,i,a),re.fillStyle=`#fff`,re.font=`600 ${o}px ${w}`;let s=1e9,c=-1e9,l=1e9,u=-1e9;for(let e of t.glyphs)re.fillText(e.ch,i/2+e.x*o,a/2-e.y*o),s=Math.min(s,e.y),c=Math.max(c,e.y),l=Math.min(l,e.x),u=Math.max(u,e.x+re.measureText(e.ch).width/o);y.uMask.value?.dispose();let d=new e.CanvasTexture(ne);d.generateMipmaps=!1,d.minFilter=e.LinearFilter,y.uMask.value=d;let f=V/H;y.uBand.value.set((s-.24)*t.em,(c+.78)*t.em,l*t.em/f,u*t.em/f),y.uRows.value=Math.max(12,Math.round((c-s+1.02)*t.em*H/2/4))}let W={x:9,y:9,px:0,py:0,on:!1,e:0,lx:9,ly:9,vx:0,vy:0},oe=(e,t)=>{let n=e/V*2-1,r=1-t/H*2;W.on||(W.px=n,W.py=r),W.x=n,W.y=r,W.on=!0},se=()=>{W.on=!1};addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&oe(e.clientX,e.clientY)},{passive:!0}),addEventListener(`touchstart`,e=>oe(e.touches[0].clientX,e.touches[0].clientY),{passive:!0}),addEventListener(`touchmove`,e=>oe(e.touches[0].clientX,e.touches[0].clientY),{passive:!0}),addEventListener(`touchend`,se,{passive:!0}),Qe.addEventListener(`pointerleave`,se),addEventListener(`blur`,se);let G=-1;Qe.classList.contains(`ready`)?(G=0,y.uIn.value=1):new MutationObserver((e,t)=>{Qe.classList.contains(`ready`)&&(t.disconnect(),G=performance.now()+150)}).observe(Qe,{attributes:!0,attributeFilter:[`class`]});let ce=-1,K=0,q=1;function le(e){ce<0&&(ce=0,q=0,y.uIn.value=1,y.uJon.value=1,x.forEach((e,t)=>{t<S&&C(e,-.08-t*.16,0)})),ce+=e,q=Math.min(1,q+e/.25),y.uJm.value.fromArray(F.m),y.uJc.value.set(F.sc,F.hole,F.spread),y.uJs.value.set(F.side,F.reach),y.uJ.value=Math.min(1,Math.max(0,(ce-.35)/2.6)),K=.5*(1-y.uJ.value)**2,y.uJ.value>=1&&(y.uJon.value=0,K=0,F.on=!1,ce=9)}let ue=()=>F.on||Qe.classList.contains(`ready`)&&(Xe.classList.contains(`on`)||Q.p>=0&&(Q.fall??0)<1),de=!0,fe=0,pe=7,me=0,he=0,J=u;function Y(e){requestAnimationFrame(Y);let t=Math.min(.05,(e-(fe||e))/1e3);if(fe=e,!ue()){de&&=(o.style.opacity=`0`,!1);return}de=!0,F.on&&le(t),Xe.style.setProperty(`--fab`,Ze.style.opacity||`1`);let n=Math.max(0,Q.p);ae(),y.uForm.value=y.uMask.value?Math.min(1,Math.max(0,(n-.045)/.27)):0,y.uCloud.value=Math.min(1,Math.max(0,(n-.6)/.12));let r=Q.fall??0,i=Q.plate;y.uDrop.value=r,r>0&&(y.uPlA.value.set(i[0],i[1],i[2],i[3]),y.uPlB.value.set(i[4],i[5],i[6],i[7]));let a=Math.min(1,Math.max(0,(r-.94)/.06));if(o.style.opacity=String((1-a*a*(3-2*a))*q),A.strength=Math.max(.04,.8-.45*y.uForm.value-.2*y.uCloud.value-.1*Math.min(1,r*3)),t>0){let e=W.lx<5&&W.on,n=e?(W.x-W.lx)/t:0,r=e?(W.y-W.ly)/t:0,i=1-Math.exp(-t*18);W.vx+=(Math.max(-12,Math.min(12,n))-W.vx)*i,W.vy+=(Math.max(-12,Math.min(12,r))-W.vy)*i,W.lx=W.on?W.x:9,W.ly=W.on?W.y:9;let a=y.uForm.value>.95&&y.uCloud.value<.05&&!$e;L.uOn.value=a&&W.on?1:0,L.uPtr.value.set(W.x,W.y),L.uVel.value.set(W.vx,W.vy),L.uAspect.value=V/H,B(Math.min(t,1/30))}G>=0&&y.uIn.value<1&&(y.uIn.value=$e?1:Math.min(1,Math.max(0,(e-G)/3200))),$e||(pe+=t),y.uTime.value=pe,T($e?0:t);let s=+!!W.on;W.e+=(s-W.e)*(1-Math.exp(-t*(s>W.e?5:1.8))),W.px+=(W.x-W.px)*(1-Math.exp(-t*12)),W.py+=(W.y-W.py)*(1-Math.exp(-t*12)),y.uE.value=W.e,y.uPtr.value.set(W.px,W.py),he++,he>30&&(me=me*.95+(t>1/45?.05:0)),he>120&&me>.5&&J>u*.5&&(J=Math.round(J*.7),v.setDrawRange(0,J*(d-1)*6),me=0),k.render(t)}let ge=0;addEventListener(`resize`,()=>{clearTimeout(ge),ge=setTimeout(U,120)}),o.style.opacity=`0`,s.setRenderTarget(k.readBuffer);let X=s.compileAsync?.(D,O);s.setRenderTarget(null),await X,B(1/60),k.render(0),I(),requestAnimationFrame(Y)}!P&&Xe&&Ze&&Qe.classList.contains(`js`)?it().catch(e=>{console.error(e),I()}):I();export{ve as a,q as c,K as d,F as f,z as h,Te as i,me as l,te as m,Ce as n,le as o,R as p,Ee as r,ue as s,Ye as t,he as u};