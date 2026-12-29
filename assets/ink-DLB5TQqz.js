import{Er as e,Is as t,Ls as n,Rs as r,V as i,Zi as a,Zr as o,et as s,fn as c,jr as l,q as u,ta as d,wo as f}from"./three.core-C3sDzZx_.js";var p={uPower:{value:0},uTime:{value:0},uFocus:{value:6},uAp:{value:0},uResH:{value:800},uPx:{value:1},uAspect:{value:1},uScan:{value:99}},m={value:1},h=`vec3(.301,.0,.658)`,g=e=>({transparent:!0,depthWrite:!1,side:2,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,...e}),_=`
  varying vec2 vUv,vLoc; varying vec3 vV; varying float vD; uniform vec2 uOwn;
  void main(){
    vUv = uv; vLoc = position.xy/uOwn+.5;
    vec4 w = modelMatrix*vec4(position,1.);
    vV = (inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz - position;
    vec4 m = viewMatrix*w; vD = -m.z;
    gl_Position = projectionMatrix*m;
  }`,v=`
  varying vec2 vUv,vLoc; varying vec3 vV; varying float vD;
  uniform float uInk; uniform sampler2D tMap; uniform vec2 uSize; uniform vec3 uTint; uniform float uBase,uDense,uGain,uFilm,uEcho,uBack,uSide,uWipe;
  uniform float uPower,uFocus,uAp,uResH;
  vec2 gx, gy; float blur;

  vec3 tap(vec2 uv, float k){
    vec2 e = step(vec2(0.),uv)*step(uv,vec2(1.));
    return textureGrad(tMap, uv, gx*k, gy*k).rgb*e.x*e.y;
  }
  // a lens, applied to light that has no surface to write depth with
  vec3 lens(vec2 uv){
    vec3 c = tap(uv, max(1.,blur*.55));
    if(blur>=.9){ for(int i=0;i<6;i++){ float a=float(i)*1.0472; c += tap(uv+(gx*cos(a)+gy*sin(a))*blur*.62, blur*.55); }
    c /= 7.; }
    return c;
  }
  void main(){
    gx = dFdx(vUv); gy = dFdy(vUv);
    blur = clamp(abs(1./uFocus-1./vD)*uAp,0.,.6)*uResH/34.;
    vec3 V = normalize(vV);
    float nz = abs(V.z);
    vec3 c = lens(vUv);

    // the image is projected into a shallow volume, so it parallaxes against itself
    vec2 par = -V.xy/max(nz,.22)/uSize*sign(V.z);
    for(int i=1;i<=3;i++){
      float f=float(i);
      vec3 e = tap(vUv+par*f*.011, max(1.6,blur*.8)*f);
      c.rg += e.rg*uEcho*(.2/(f*f*.6+.4));
    }

    // emitter pitch: only resolves when the camera is close enough to see it
    vec2 p = vUv*uSize/.0052; float fw = max(fwidth(p.x),fwidth(p.y));
    float dots = smoothstep(.62,.18,length(fract(p)-.5));
    c.rg *= mix(1., .45+1.15*dots, (1.-smoothstep(.22,.5,fw))*.75);

    // rounded screen area
    vec2 q = abs(vUv-.5)*uSize-uSize*.5+.07;
    float d = length(max(q,0.))+min(max(q.x,q.y),0.)-.07;
    float inside = 1.-smoothstep(-fwidth(d),0.,d);
    float film = uFilm*inside;

    // light leaves the plane forwards; from behind it is a ghost of itself
    float face = V.z>0. ? 1. : uBack;
    if(uSide>.5) face = smoothstep(.86,.97,V.z);
    // a wavefront opens each dimension, left to right
    float w = uWipe*1.25-.12;
    float open = 1.-smoothstep(w-.1,w,vLoc.x);
    float front = uWipe<.999&&uWipe>.001 ? exp(-abs(vLoc.x-w+.02)*70.)*inside*smoothstep(0.,.1,vLoc.x)*smoothstep(1.,.9,vLoc.x) : 0.;
    float g = uGain*face;
    c *= open*uInk; film *= open;

    vec3 em = vec3(.93)*c.r + ${h}*c.g*1.25;
    // frosted light: gathers in the corners and pools along the lower edge
    float inner = exp(min(d,0.)*16.)*inside;
    float low = pow(1.-vUv.y,3.);
    float corner = exp(-length(vUv*uSize)*1.3) + .9*exp(-length((1.-vUv)*uSize)*1.5) + .45*exp(-length((vUv-vec2(0.,1.))*uSize)*1.8);
    em += uTint*film*(.016 + .075*corner + .05*low + .13*inner*(.25+.9*low) + .03*pow(1.-nz,3.));
    em = em*g + ${h}*front*.35*step(.5,uFilm);
    float a = clamp(film*mix(uBase,.9,uDense) + c.b + c.r*.8, 0., .96)*clamp(g*1.2,0.,1.);
    gl_FragColor = vec4(em*uPower, a*min(uPower,1.));
  }`;function y(e,r,i,s={}){let c=new f({...g(),vertexShader:_,fragmentShader:v,uniforms:{...p,tMap:{value:i},uSize:{value:new t(e,r)},uGain:{value:1},uDense:{value:0},uBase:{value:s.base??.35},uTint:{value:new n(...s.tint??[.3,0,.66])},uFilm:{value:s.film??0},uEcho:{value:s.echo??.65},uBack:{value:s.back??.2},uSide:{value:+!!s.side},uWipe:{value:1},uInk:{value:1},uOwn:{value:new t(e,r)}}}),l=new o(new a(e,r),c);return l.frustumCulled=!1,l}var b=e=>`
  attribute float side; varying float vS, vHW, vSig, vAmp, vT; varying vec3 vP;
  uniform float uWidth,uFocus,uAp,uResH,uPx,uAspect;
  ${e}
  void main(){
    vec3 A,B; pts(A,B);
    vec4 ma = modelViewMatrix*vec4(A,1.), mb = modelViewMatrix*vec4(B,1.);
    vec4 a = projectionMatrix*ma, b = projectionMatrix*mb;
    vec2 d = b.xy/max(b.w,.01)-a.xy/max(a.w,.01); d.x*=uAspect;
    d = length(d)>1e-6 ? normalize(d) : vec2(1.,0.);
    float coc = clamp(abs(1./uFocus-1./max(-ma.z,.1))*uAp,0.,.6)*uResH/34.;
    float s0 = uWidth*uPx*.5;
    vSig = max(s0, coc*.5); vAmp = pow(s0/vSig,.75);
    vHW = vSig*3.+7.*uPx;
    a.xy += vec2(-d.y/uAspect,d.x)*side*vHW*2./uResH*a.w;
    vS = side; vP = A;
    gl_Position = a;
  }`,x=e=>`
  varying float vS, vHW, vSig, vAmp, vT; varying vec3 vP;
  uniform float uGain,uPower,uPx,uTime; uniform vec3 uColor;
  ${e}
  void main(){
    float d = abs(vS)*vHW;
    float core = exp(-d*d/(2.*vSig*vSig))*vAmp;
    float halo = exp(-d/(2.4*uPx))*.05*(1.-smoothstep(.6,1.,abs(vS)));
    gl_FragColor = vec4(tone()*(core+halo)*uGain*uPower, 0.);
  }`;function S(e,n,r,a={}){let l=[],u=(e,t,n)=>{let i=a.segs??10;for(let a=0;a<=i;a++){let o=n+a/i*Math.PI/2;l.push([e+Math.cos(o)*r,t+Math.sin(o)*r])}},d=e/2-r,m=n/2-r;u(d,m,0),u(-d,m,Math.PI/2),u(-d,-m,Math.PI),u(d,-m,Math.PI*1.5);let h=[];l.forEach((e,t)=>{let n=l[(t+1)%l.length],r=Math.hypot(n[0]-e[0],n[1]-e[1]),i=Math.max(1,Math.round(r/.15));for(let t=0;t<i;t++)h.push([e[0]+(n[0]-e[0])*t/i,e[1]+(n[1]-e[1])*t/i])});let _=h.length,v=[],y=[],S=[],C=[];for(let e=0;e<=_;e++){let t=h[e%_],n=h[(e+1)%_];for(let e of[-1,1])v.push(t[0],t[1],0),y.push(n[0],n[1],0),S.push(e);e<_&&C.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2)}let w=new i;w.setAttribute(`position`,new c(v,3)),w.setAttribute(`nxt`,new c(y,3)),w.setAttribute(`side`,new c(S,1)),w.setIndex(C);let T=new f({...g(),vertexShader:b(`attribute vec3 nxt; void pts(out vec3 A,out vec3 B){ A=position; B=nxt; vT=0.; }`),fragmentShader:x(a.tone??`
      uniform vec2 uSize; uniform float uWhite,uScan;
      vec3 tone(){
        vec2 q = vP.xy/uSize+.5;                       // lit from upper left
        float tl = exp(-length((q-vec2(0.,1.))*uSize)*1.4), bl = exp(-length(q*uSize)*1.2), br = exp(-length((q-vec2(1.,0.))*uSize)*1.2);
        float fl = exp(-pow((q.x-.46)*5.,2.))*smoothstep(.1,0.,q.y);
        float hot = clamp(tl+bl*.8+br+fl*1.2,0.,1.3);
        return mix(uColor*1.7, vec3(.95,.9,1.), clamp(uWhite+hot*.5,0.,1.))*(.34+.9*hot)*smoothstep(uScan+.01,uScan-.03,vP.x);
      }`),uniforms:{...p,uWidth:{value:a.width??1.1},uGain:{value:1},uColor:{value:new s().setRGB(.301,0,.658)},uWhite:{value:a.white??.5},uSize:{value:new t(e,n)}}}),E=new o(w,T);return E.frustumCulled=!1,E}function C(e,t={}){let r=24*(e-1),a=[],l=[],u=[],d=[];for(let e=0;e<=r;e++){for(let t of[-1,1])a.push(e/r),l.push(t),d.push(0,0,0);e<r&&u.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2)}let h=new i;h.setAttribute(`position`,new c(d,3)),h.setAttribute(`at`,new c(a,1)),h.setAttribute(`side`,new c(l,1)),h.setIndex(u);let _=Array.from({length:5},()=>new n),v=new f({...g(),vertexShader:b(`
      attribute float at; uniform vec3 uA[5]; uniform float uN;
      vec3 f(float t){
        float s = clamp(t,0.,1.)*(uN-1.); int k = int(min(floor(s),uN-2.)); float u = s-float(k);
        vec3 a = uA[k], b = uA[k+1];
        return uN>2.5 ? vec3(mix(a.xy,b.xy,smoothstep(.22,.78,u)), mix(a.z,b.z,u)) : mix(a,b,u);
      }
      void pts(out vec3 A,out vec3 B){ vT=at; if(at>.995){ B=f(at); A=f(at); B=f(at)+(f(at)-f(at-.01)); } else { A=f(at); B=f(at+.005); } }`),fragmentShader:x(`
      uniform float uBase;
      vec3 tone(){
        return vec3(.95)*uBase;
      }`),uniforms:{...p,uLive:m,uWidth:{value:t.width??.9},uGain:{value:1},uColor:{value:new s().setRGB(.301,0,.658)},uA:{value:_},uN:{value:e},uBase:{value:t.base??.16}}}),y=new o(h,v);return y.frustumCulled=!1,y.userData.A=_,y}var w=`
  uniform vec4 uWin; uniform vec3 uShape; uniform float uSpan,uDepthZ,uSeed,uTime,uLive,uPx,uDot,uPeak;
  varying vec2 vHit; varying float vH, vFar, vEye;
  float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
  float ridge(vec2 p){ float a=0.,k=.55; for(int i=0;i<3;i++){ float n=1.-abs(2.*noise(p)-1.); a+=n*n*k; p=p*2.07+3.1; k*=.5; } return a; }
  void main(){
    float u=position.x, v=position.y, t=uTime*uLive;
    float g(float x);
    float env = .95*exp(-(pow((u-uPeak)/.27,2.)+pow((v-.5)/.3,2.)))
              + .5*exp(-(pow((u-uPeak+.5)/.3,2.)+pow((v-.68)/.2,2.)))
              + .55*exp(-(pow((u-uPeak-.42)/.22,2.)+pow((v-.6)/.24,2.))) + .06;
    float r = ridge(vec2(u*2.1+uSeed, v*1.7+uSeed*1.7));
    float h = env*(.5+.75*r);
    h += (.035*sin(u*7.+t*.55+v*5.)+.022*sin(u*13.-t*.4+v*9.))*(1.-smoothstep(.1,.6,env));
    vec3 P = vec3(uWin.x+u*uSpan, uWin.y-uWin.w+uShape.x+v*uShape.y+h*uShape.z, -.03-v*uDepthZ);
    vec3 E = (inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    vec3 X = E+(P-E)*(E.z/max(E.z-P.z,.001));
    vHit = (X.xy-uWin.xy)/uWin.zw; vEye = E.z;
    vH = h; vFar = v;
    vec4 m = modelViewMatrix*vec4(P,1.);
    gl_Position = projectionMatrix*m;
    gl_PointSize = max(1.,uDot*uPx*(6./-m.z)*(1.15-.5*v));
  }`,T=`
  uniform float uGain,uPower,uWhite,uLineMode; varying vec2 vHit; varying float vH,vFar,vEye;
  void main(){
    if(vEye<0.) discard;
    vec2 e = smoothstep(vec2(1.),vec2(.97),abs(vHit)); float in1=e.x*e.y; if(in1<.01) discard;
    float s = uLineMode>.5 ? .11 : 1.-smoothstep(.25,.5,length(gl_PointCoord-.5));
    float lit = .3+1.3*smoothstep(.05,.8,vH);
    vec3 col = mix(${h}*1.5, vec3(.86,.62,1.), smoothstep(.2,1.,vH)*.75);
    col = mix(col, vec3(.8,.77,.85), uWhite);
    float edge = 1.-.55*smoothstep(.6,1.,vFar);
    gl_FragColor = vec4(col*lit*edge*s*in1*uGain*uPower, 0.);
  }`;function E(t,a={}){let o=a.nx??170,s=a.ny??64,l=[],u=[];for(let e=0;e<s;e++)for(let t=0;t<o;t++)l.push(t/(o-1)*2-1,e/(s-1),0);for(let e=0;e<s;e+=2)for(let t=0;t<o-1;t++)u.push(e*o+t,e*o+t+1);let h=()=>new i().setAttribute(`position`,new c(l,3)),_=(t[2]-t[0])/2,v=(t[3]-t[1])/2,y=e=>new f({...g(),vertexShader:w.replace(`    float g(float x);
`,``),fragmentShader:T,uniforms:{...p,uLive:m,uGain:{value:1},uLineMode:{value:+!!e},uWhite:{value:a.white??0},uWin:{value:new r((t[0]+t[2])/2,(t[1]+t[3])/2,_,v)},uShape:{value:new n(a.base??-.04,a.rise??.22,a.amp??v*1.15)},uSpan:{value:_*(a.span??1.5)},uDepthZ:{value:a.depth??.9},uSeed:{value:a.seed??2},uDot:{value:a.dot??1.5},uPeak:{value:a.peak??.3}}}),b=h();b.setIndex(u);let x=new d(h(),y(!1)),S=new e(b,y(!0));return[x,S].forEach(e=>{e.frustumCulled=!1,e.position.z=.002}),[x,S]}var D=`'ABC Repro','Host Grotesk Variable',Helvetica,Arial,sans-serif`,O=`'Geist Mono Variable',ui-monospace,Consolas,monospace`,k={w:`255,0,0`,p:`0,255,0`,b:`0,0,255`,wp:`255,255,0`},A=class{constructor([e,t,n,r],i){this.x0=e,this.y1=r,this.S=i,this.w=n-e,this.h=r-t,this.c=document.createElement(`canvas`),this.c.width=Math.round(this.w*i),this.c.height=Math.round(this.h*i);let a=this.g=this.c.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,this.c.width,this.c.height),a.globalCompositeOperation=`lighter`,a.lineCap=`round`,a.lineJoin=`round`}X(e){return(e-this.x0)*this.S}Y(e){return(this.y1-e)*this.S}col(e,t){return`rgba(${k[e]},${t})`}line(e,t=.004,n=`w`,r=1,i){let a=this.g;a.strokeStyle=this.col(n,r),a.lineWidth=t*this.S,a.setLineDash(i?i.map(e=>e*this.S):[]),a.beginPath(),e.forEach(([e,t],n)=>a[n?`lineTo`:`moveTo`](this.X(e),this.Y(t))),a.stroke(),a.setLineDash([])}bez(e,t,n,r,i,a,o){let s=this.g;s.strokeStyle=this.col(a,o),s.lineWidth=i*this.S,s.beginPath(),s.moveTo(this.X(e[0]),this.Y(e[1])),s.bezierCurveTo(this.X(t[0]),this.Y(t[1]),this.X(n[0]),this.Y(n[1]),this.X(r[0]),this.Y(r[1])),s.stroke()}box([e,t,n,r],i=.02){this.g.beginPath(),this.g.roundRect(this.X(e),this.Y(r),(n-e)*this.S,(r-t)*this.S,i*this.S)}stroke(e,t=.004,n=`w`,r=1,i=.02){this.box(e,i),this.g.strokeStyle=this.col(n,r),this.g.lineWidth=t*this.S,this.g.stroke()}fill(e,t,n,r=.02){this.box(e,r),this.g.fillStyle=this.col(t,n),this.g.fill()}clip(e,t,n){this.g.save(),this.box(e,t),this.g.clip(),n(),this.g.restore()}ring(e,t,n,r=.004,i=`w`,a=1){let o=this.g;o.strokeStyle=this.col(i,a),o.lineWidth=r*this.S,o.beginPath(),o.arc(this.X(e),this.Y(t),n*this.S,0,7),o.stroke()}dot(e,t,n,r=`w`,i=1){let a=this.g;a.fillStyle=this.col(r,i),a.beginPath(),a.arc(this.X(e),this.Y(t),n*this.S,0,7),a.fill()}text(e,t,n,r,i={}){let a=this.g,{ch:o=`w`,a:s=1,wt:c=400,font:l=D,align:u=`left`,track:d=0}=i;return a.font=`${c} ${r*this.S}px ${l}`,a.letterSpacing=`${d*r*this.S}px`,a.textAlign=u,a.fillStyle=this.col(o,s),a.fillText(e,this.X(t),this.Y(n)),a.measureText(e).width/this.S}logo(e,t,n,r){let i=r*e.height/e.width,a=document.createElement(`canvas`);a.width=e.width,a.height=e.height;let o=a.getContext(`2d`);o.drawImage(e,0,0),o.globalCompositeOperation=`source-in`,o.fillStyle=`#f00`,o.fillRect(0,0,a.width,a.height),this.g.imageSmoothingQuality=`high`,this.g.drawImage(a,this.X(t),this.Y(n)-i*this.S,r*this.S,i*this.S)}silk([e,t,n,r],i,a,o=0,s=`w`){let c=n-e,l=r-t;for(let n=0;n<i;n++){let r=n/i,u=[];for(let n=0;n<=90;n++){let i=n/90,a=.46+.3*Math.sin(i*4.1+o+r*1.5)*Math.cos(i*1.7-r*2.2+o*.6)+(r-.5)*.5*(.25+.75*Math.sin(i*3+o));u.push([e+c*i,t+l*a])}this.line(u,.0026,s,a*(.25+.75*Math.sin(r*Math.PI)**1.5))}}texture(){let e=new u(this.c);return e.colorSpace=``,e.anisotropy=16,e.generateMipmaps=!0,e.minFilter=l,e.onUpdate=()=>{this.c.width=this.c.height=1,e.onUpdate=null},e}};export{S as a,p as c,m as i,E as l,O as n,C as o,D as r,y as s,A as t};