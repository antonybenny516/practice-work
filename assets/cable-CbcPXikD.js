import{t as e}from"./three.module-dS_iDe3R.js";import{f as t,h as n,m as r,p as i}from"./home-Dkth5aMN.js";import{Co as a,Hn as o,Ls as s,Nr as c,Tt as l,Vn as u,Yi as ee,Yr as d,Zi as f,Zr as p,fn as te,go as ne,vs as re,wo as m}from"./three.core-C3sDzZx_.js";var h={reveal:.5,signal:1.3,identity:2.2,hold:2.8,dive:2.8,turn:3.45,arrive:4,hand:4.2,end:5},g=.95,_=11,v=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},y=(e,t=new s)=>t.set(i*e*e,r*e*e,-e),ie=(e,t=new s)=>t.set(2*i*e,2*r*e,-1).normalize(),b=`
  uniform float uSc, uHole, uSpread, uSide;
  ${n}
  vec2 part(vec2 o, float s){ return partAt(o, s, uSc, uHole, uSpread, uSide); }`,ae=`
  ${b}
  attribute vec2 aOff; attribute vec4 aRnd; attribute vec2 aLit;   // where it sits in the bundle · randoms · lit, and when
  uniform float uW, uBack, uThin;
  varying vec3 vW, vN; varying float vS; varying vec4 vRnd; varying vec2 vLit; varying float vX;
  void main(){
    float s0=max(0., uSc-uBack);                                        // its points gather where the lens is, so it bends smoothly there
    float s=s0 + aRnd.w*.012 + pow(position.z, 1.7)*(${_.toFixed(1)}-s0);
    vec3 Tn, Rt, Up; frame(s, Tn, Rt, Up);
    vec2 o=part(aOff, s);
    vec3 n=Rt*position.x + Up*position.y;
    vec3 w=cC(s) + Rt*o.x + Up*o.y + n*uW*uThin;
    vW=w; vN=n; vS=s; vRnd=aRnd; vLit=aLit; vX=aOff.x;
    gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  }`,oe=`
  uniform float uT, uTime, uExpo, uFront, uLight, uTurn, uThin;
  varying vec3 vW, vN; varying float vS; varying vec4 vRnd; varying vec2 vLit; varying float vX;
  void main(){
    vec3 V=normalize(cameraPosition-vW), N=normalize(vN);
    float f=pow(1.-abs(dot(N,V)), 2.2);                                 // the glass edge
    vec3 violet=vec3(.584,0.,.831), lav=vec3(.851,.639,1.);
    // light running along it, toward the face
    float u=fract(vS*.16 + uTime*(.35+.3*vRnd.y) + vRnd.x*7.);
    float run=exp(-u*14.)*(.25+.75*vRnd.z);
    // a lit one: the signal arrives along it, from far behind, just before its end comes on
    float front=(vLit.y - uT)*9.;
    float carried=vLit.x*smoothstep(front-.2, front+.6, vS);
    float far=exp(-vS*.17);
    float away=distance(cameraPosition, vW), near=mix(smoothstep(.06, .5, away), .3+.7*smoothstep(.03, .5, away), smoothstep(0., .35, uTurn));       // nothing large and blurred in front of the lens
    // glass: dark, with one bright line down it where it catches the light, and a lavender edge
    vec3 L=normalize(vec3(-.5, .7, .5));
    float line=pow(max(dot(reflect(-L, N), V), 0.), 40.);
    float dash=exp(-u*42.)*smoothstep(0., .012, u)*step(.55, vRnd.z)*(1.-uTurn);   // light pulses, running along some of them, toward us
    float v=fract(-vS*.2 + uTime*(.42+.3*vRnd.y) + vRnd.x*7.);          // and, once we look across them, on with us, to the right
    dash+=exp(-v*16.)*smoothstep(0., .03, v)*step(.8, vRnd.z)*uTurn;
    float face=smoothstep(.0, 1.2, vS);                                // close behind the face, the ends speak for them
    vec3 col=vec3(.006,.002,.012)
      + lav*f*.12*uExpo + vec3(.8,.75,.9)*line*.35*uExpo*face
      + violet*.05*uLight*uExpo
      + mix(lav, vec3(1.), .4)*dash*(.5+.5*f)*uLight*uExpo*face
      + mix(violet, lav, .55)*carried*(.18+.5*f)*face
      + violet*exp(-pow((vS-uFront)*1.4, 2.))*.5*(.4+.6*f);            // the first light, in the dark
    col+=mix(violet, lav, .35)*smoothstep(0., .45, uTurn)*(.05+.3*pow(vRnd.y, 3.))*(.35+.65*(1.-uThin));   // seen from the side, each is a lit thread
    gl_FragColor=vec4(col*mix(far, .75, smoothstep(0., .5, uTurn))*near, 1.);
  }`,x=`
  ${b}
  attribute vec2 aOff; attribute vec4 aRnd; attribute vec2 aLit;
  uniform float uD, uSize;
  varying vec2 vQ; varying vec4 vRnd; varying vec2 vLit; varying vec2 vOff;
  void main(){
    float s=aRnd.w*.012;
    vec3 Tn, Rt, Up; frame(s, Tn, Rt, Up);
    vec2 o=part(aOff, s);
    float sz=uSize*(uSize>2. ? 1. : .84+.16*aRnd.y);                 // no two quite the same size
    vec3 w=cC(s) + Rt*(o.x+position.x*uD*sz) + Up*(o.y+position.y*uD*sz) - Tn*.002;
    vQ=position.xy*2.*(uSize>2. ? uSize : 1.); vRnd=aRnd; vLit=aLit; vOff=aOff;
    gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  }`,S=`
  uniform float uT, uTime, uExpo, uLight, uPulse, uHalo;
  varying vec2 vQ; varying vec4 vRnd; varying vec2 vLit; varying vec2 vOff;
  float act(){ return clamp((uT-vLit.y)/.16, 0., 1.)*vLit.x; }
  void main(){
    float r=length(vQ), aa=fwidth(r)*1.2;
    float k=act();
    vec3 violet=vec3(.584,0.,.831), lav=vec3(.851,.639,1.), white=vec3(1.);
    // the signal's own pass across the mark, and a breath of it while it is held
    float band=exp(-pow((vOff.x-uPulse)/.22, 2.))*.35;
    float on=k*(1.+band) + vLit.x*step(vLit.y,uT)*exp(-max(uT-vLit.y,0.)*7.)*.7;
    if(uHalo>.5){                                                       // the light it throws, a little way, no further
      float g=exp(-r*r*.9)*.1 + exp(-r*r*5.)*.1;
      gl_FragColor=vec4(violet*g*on*uExpo, 1.);
      if(r>2.) discard;
      return;
    }
    float disc=1.-smoothstep(1.-aa, 1.+aa, r);
    if(disc<.01) discard;
    vec3 n=normalize(vec3(vQ*.9, sqrt(max(0., 1.-r*r*.8))));           // a domed, polished end
    vec3 L=normalize(vec3(-.5, .62, .6));
    float spec=pow(max(dot(reflect(-L, n), vec3(0.,0.,1.)), 0.), 90.)*(.5+.9*vRnd.y);
    float rim=smoothstep(.6, .98, r);
    // unlit: dark glass with violet light in it, some more than others, now and then more
    float tw=.55+.45*sin(uTime*(.5+1.6*vRnd.y)+vRnd.x*40.);
    float glow=(.1+1.1*pow(vRnd.z, 2.6)*tw)*uLight;
    float body=exp(-r*r*2.2);                                          // the light inside, through the glass
    vec3 dark=vec3(.03,.006,.06) + violet*glow*body*.95 + mix(violet, lav, .5)*rim*(.12+.4*glow) + white*spec*.75;
    dark*=.75+.5*smoothstep(1., .2, r);
    // lit: a white core, a lavender glass edge, a violet ring where the light leaves the glass
    vec3 lit=mix(vec3(1.,.97,1.)*1.35, vec3(.9,.62,1.)*1.15, smoothstep(.35, .82, r));
    lit=mix(lit, vec3(.72,.25,1.), smoothstep(.82, 1., r)) + white*spec*.25;
    vec3 col=mix(dark*uExpo, lit, clamp(on, 0., 1.)) + white*max(on-1., 0.)*.5;
    gl_FragColor=vec4(col, 1.);
  }`,se=`
  varying vec3 vW, vN; varying vec2 vUv;
  void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,ce=`
  uniform float uExpo, uTime, uFront, uLen, uS0;
  varying vec3 vW, vN; varying vec2 vUv;
  float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y); }
  void main(){
    vec3 V=normalize(cameraPosition-vW), N=normalize(vN);
    float side=gl_FrontFacing?1.:-1.; N*=side;
    float s=uS0+vUv.x*uLen, a=vUv.y;
    float f=pow(1.-abs(dot(N,V)), 3.);
    vec3 L=normalize(vec3(-.55, .7, .45));
    float diff=max(dot(N,L), 0.), spec=pow(max(dot(reflect(-L,N),V),0.), 22.);
    vec3 violet=vec3(.584,0.,.831), lav=vec3(.851,.639,1.);
    // the strands' light, seen through the casing further back: long streaks, running toward us
    float lane=vn(vec2(a*70., s*.35 + uTime*.9));
    float streak=smoothstep(.55, .95, lane)*smoothstep(1.2, 4.5, s);
    vec3 col=vec3(.01,.008,.014) + vec3(.06,.055,.07)*diff + vec3(.5,.45,.6)*spec*.25 + lav*f*.1;
    col=col*uExpo + mix(violet, lav, .25)*streak*(.35+.7*f)*1.05*uExpo;
    col+=violet*exp(-pow((s-uFront)*.9, 2.))*smoothstep(.3, 3., s)*(.35+.9*f)*.6;   // the first light, in the dark
    col*=exp(-max(s,0.)*.12);
    if(!gl_FrontFacing) col=vec3(.004,.002,.008)+violet*streak*.06*uExpo;           // its inside
    gl_FragColor=vec4(col, 1.);
  }`,le=`varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,ue=`
  uniform float uExpo, uTime;
  varying vec2 vP;
  void main(){
    float r=length(vP), ang=atan(vP.y, vP.x), aa=fwidth(r);
    vec3 violet=vec3(.584,0.,.831), lav=vec3(.851,.639,1.);
    // cladding: clear glass with light caught in it
    float clad=smoothstep(.95-aa, .95+aa, r)*(1.-smoothstep(.968-aa, .968+aa, r));
    float cl=.55+.45*sin(ang*3.+uTime*.6);
    // chrome: a bevel, catching the light at the upper left and lower right
    float k=(r-.968)/(1.05-.968);
    float bev=1.-pow(abs(k*2.-1.), 2.);
    vec2 d=normalize(vP);
    float catchA=pow(max(dot(d, normalize(vec2(-.6,.8))), 0.), 6.), catchB=pow(max(dot(d, normalize(vec2(.7,-.7))), 0.), 10.);
    float edge=exp(-pow((k-.12)/.06, 2.))*.5 + exp(-pow((k-.9)/.05, 2.))*.25;
    vec3 chrome=vec3(.025,.02,.03) + vec3(.55,.5,.62)*(catchA*.55+catchB*.25)*bev + vec3(.4,.36,.46)*edge*(.25+.75*catchA);
    vec3 col=r<.968 ? (lav*.6+violet*.25)*clad*(.4+.2*cl) : chrome;
    float in_=step(.95-aa*2., r)*step(r, 1.05+aa*2.);
    if(in_<.5) discard;
    gl_FragColor=vec4(col*uExpo, 1.);
  }`;function de(e){return new Promise((t,n)=>{let r=new Image;r.decoding=`async`,r.onload=()=>{let e=document.createElement(`canvas`);e.width=r.naturalWidth,e.height=r.naturalHeight;let n=e.getContext(`2d`,{willReadFrequently:!0});n.drawImage(r,0,0),t({w:e.width,h:e.height,a:n.getImageData(0,0,e.width,e.height).data})},r.onerror=n,r.src=e})}async function C(n,{small:r,src:i}){let _=new e({canvas:n,antialias:!0,alpha:!1,powerPreference:`high-performance`});_.setClearColor(0,1),_.outputColorSpace=c;let b=new a,C=new ee(30,1,.01,40),w=await de(i),T=2*g/(r?54:76),E=T*Math.sqrt(3)/2,D=1.6,fe=D*w.h/w.w,pe=(e,t)=>{let n=0,r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=(e+a*T*.3)/D+.5,s=.5-(t+i*T*.3)/fe;o<0||o>=1||s<0||s>=1||(n+=w.a[(Math.floor(s*w.h)*w.w+Math.floor(o*w.w)<<2)+3]/255),r++}return n/r},O=[],k=[],A=[],j=Math.ceil(g/E);for(let e=-j;e<=j;e++){let t=e*E,n=(e&1)*T*.5;for(let e=-.95-T;e<=g+T;e+=T){let r=e+n;if(Math.hypot(r,t)>g-T*.45)continue;let i=+(pe(r,t)>.42),a=Math.random()*Math.PI*2,o=Math.random()*T*.07;O.push(r+Math.cos(a)*o,t+Math.sin(a)*o),k.push(Math.random(),Math.random(),Math.random(),Math.random()),A.push(i,h.signal+.72*((r+D/2)/D)+(Math.random()-.5)*.14)}}let M=O.length/2,N=e=>(e.setAttribute(`aOff`,new u(new Float32Array(O),2)),e.setAttribute(`aRnd`,new u(new Float32Array(k),4)),e.setAttribute(`aLit`,new u(new Float32Array(A),2)),e.instanceCount=M,e),P={uT:{value:0},uTime:{value:0},uExpo:{value:0},uLight:{value:0},uFront:{value:20},uPulse:{value:-9},uSc:{value:-10},uHole:{value:0},uSpread:{value:0},uBack:{value:.9},uThin:{value:1},uTurn:{value:0},uSide:{value:0}},F=r?20:22,I=[],L=[];for(let e=0;e<=F;e++)for(let t=0;t<5;t++){let n=t/5*Math.PI*2;I.push(Math.cos(n),Math.sin(n),e/F)}for(let e=0;e<F;e++)for(let t=0;t<5;t++){let n=e*5+t,r=e*5+(t+1)%5,i=n+5,a=r+5;L.push(n,i,r,r,i,a)}let R=new o;R.setAttribute(`position`,new te(I,3)),R.setIndex(L);let z=new p(N(R),new m({uniforms:{...P,uW:{value:T*.4}},vertexShader:ae,fragmentShader:oe}));z.frustumCulled=!1;let B=()=>new o().copy(new f(1,1)),V=new p(N(B()),new m({uniforms:{...P,uD:{value:T},uSize:{value:.88},uHalo:{value:0}},vertexShader:x,fragmentShader:S,extensions:{derivatives:!0}}));V.frustumCulled=!1,V.renderOrder=1;let H=new p(N(B()),new m({uniforms:{...P,uD:{value:T},uSize:{value:3.4},uHalo:{value:1}},vertexShader:x,fragmentShader:S,transparent:!0,depthWrite:!1,blending:2}));H.frustumCulled=!1,H.renderOrder=3;let me=-.012;class he extends l{getPoint(e,t=new s){return y(me+e*11.012,t)}}let U=new p(new re(new he,r?90:160,1.05,r?64:112,!1),new m({uniforms:{...P,uLen:{value:11.012},uS0:{value:me}},vertexShader:se,fragmentShader:ce,side:2})),W=new p(new ne(.94,1.056,r?128:220,1),new m({uniforms:P,vertexShader:le,fragmentShader:ue,extensions:{derivatives:!0}}));W.position.z=.012,W.renderOrder=2,b.add(z,V,H,U,W);let G=1,K=1,q=4.3,J=()=>{G=innerWidth,K=innerHeight;let e=Math.min(devicePixelRatio||1,r?1.6:1.75);_.setPixelRatio(e),_.setSize(G,K,!1),C.aspect=G/K;let t=Math.tan(30*Math.PI/360),n=2.1/.83/2/t,i=2.1/.85/2/t/C.aspect;q=Math.max(n,i)};J();let Y=new s,X=new s,Z=new s,Q=new s,$=new s,ge=new d,_e=e=>{ie(e,Z),$.crossVectors(Z,Q.set(0,1,0)).normalize(),Q.crossVectors($,Z)};function ve(e,n){let r=P;r.uT.value=e,r.uTime.value=n,r.uExpo.value=v(e,h.reveal,h.signal+.1),r.uLight.value=v(e,.9,2),r.uFront.value=9.5-10.5*Math.min(1,e/1.05),e>1.05&&(r.uFront.value=50),r.uPulse.value=e>=h.identity&&e<=h.hold+.4?-1.3+2.6*(e-h.identity)/.6:-9,e>=h.hold-.001&&e<h.hold+.001&&(r.uPulse.value=-1.3+2.6*(n*.45%1.6/.9));let i=v(e,h.dive,h.arrive-.15),a=i*i*(1.4-.4*i),o=1-v(e,h.reveal,h.identity),s=q*(1+.1*o),c=-s+a*(s+6)+1.3*Math.sin(Math.PI/2*Math.min(1,Math.max(0,(e-h.turn)/(h.end+.2-h.turn))))**2,l=.34*(1-v(e,h.dive,h.dive+.5)),u=.2*(1-v(e,h.dive,h.dive+.5));c<=0?Y.set(l*s/q,u*s/q,-c):y(c,Y);let ee=v(e,h.dive+.15,h.dive+.65);y(Math.max(0,c)+3,X).multiplyScalar(ee),_e(Math.max(0,c));let d=v(e,h.turn,h.hand+.15),f=2.1*v(e,h.turn+.05,h.hand+.3);d>0&&(X.sub(Y).normalize().multiplyScalar(Math.cos(d*Math.PI/2)).addScaledVector($,-Math.sin(d*Math.PI/2)),Y.addScaledVector($,f),X.add(Y)),C.position.copy(Y),C.up.copy(Q),C.lookAt(X),C.rotateZ(.012*o+.05*a*Math.sin(a*2.2)*(1-d)),C.fov=30+12*v(e,h.dive+.1,h.turn+.2),C.updateProjectionMatrix(),r.uSc.value=c,r.uHole.value=.16*v(c,-.35,.5)+.34*v(e,h.turn-.05,h.turn+.3),r.uSpread.value=.18*d,r.uTurn.value=d,r.uSide.value=f,r.uBack.value=.9+2.3*d,r.uThin.value=1-.74*v(e,h.turn,h.hand+.3),U.visible=d<.02,e>=h.hand-.15&&(C.updateMatrixWorld(),ge.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse).toArray(t.m),t.sc=c,t.hole=r.uHole.value,t.spread=r.uSpread.value,t.side=f,t.reach=Math.tan(C.fov*Math.PI/360)*C.aspect,t.on=!0),_.render(b,C)}function ye(){b.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),_.dispose(),_.forceContextLoss?.()}return await _.compileAsync?.(b,C),{draw:ve,size:J,dispose:ye,count:M}}export{h as T,C as cable};