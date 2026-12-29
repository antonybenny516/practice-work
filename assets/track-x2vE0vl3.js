import{G as e,Gs as t,Is as n,Mn as r,V as i,Vt as a,Zr as o,fn as s,jr as c,wo as l}from"./three.core-C3sDzZx_.js";var u=`
  vec3 sky(vec3 r, float b){
    float top=smoothstep(.5-b,.5+b,r.y*.86-r.x*.36+r.z*.2)*(1.-smoothstep(.17,.17+b,abs(r.x*.8+r.y*.1+.12)));
    float arc=smoothstep(.72-b,.72+b,-r.x+r.z*.15)*(1.-smoothstep(.1,.1+b,abs(r.y-.08)));
    float thin=smoothstep(.45,.95,r.x)*exp(-pow((r.y-.3-.3*r.z)*16.,2.));
    vec3 c=vec3(.95,.94,1.)*(top*1.15+arc*.55+thin*.6);
    c+=vec3(.36,.35,.4)*smoothstep(-.1,1.,r.y)*smoothstep(-.9,.8,r.z-r.x*.5)*.42;
    c+=vec3(.05,.045,.06)*exp(-abs(r.y+.04)*9.)+vec3(.1,.08,.14)*smoothstep(.1,1.,-r.z)*.25;
    return c+vec3(.006,.006,.008);
  }
  // the glass: what the room gives back, little head-on and nearly all at the edge; the lights stay sharp and white
  vec3 glass(vec3 R, float b, float fr){ vec3 s=sky(R,b); return s*mix(.16,1.,fr)+max(s-.5,0.)*.8+vec3(.62,.5,.78)*fr*.06; }
  // the light it carries: the cladding glows where the glass is seen edge-on (lit 0…1); the pulse is a thin front,
  // white at its heart and violet round it (front 0…1)
  vec3 carried(float nv, float lit, float front){
    float rim=pow(1.-nv,5.), line=pow(1.-nv,14.);
    return vec3(.42,.04,.85)*(rim*.35+line*.9)*lit+(vec3(1.,.93,1.)*.55*front+vec3(.42,.06,.9)*.5)*front*(.2+.8*pow(1.-nv,1.5));
  }`,d=.14,f=.112,p=.8,m=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,h=class{constructor(u){this.r=u;let d={type:r,depthBuffer:!1};this.full=new t(4,4,{type:r,samples:4,depthTexture:new a(4,4)}),this.half=new t(4,4,{...d,generateMipmaps:!0,minFilter:c}),this.bok=new t(4,4,d),this.u={tScene:{value:this.full.texture},tDepth:{value:this.full.depthTexture},tHalf:{value:this.half.texture},tBok:{value:this.bok.texture},near:{value:.1},far:{value:60},focus:{value:6},aperture:{value:0},px:{value:new n},res:{value:new n},maxR:{value:10},fade:{value:1},seed:{value:0},lensC:{value:new n(.5,.5)},lensK:{value:0},lensR:{value:.3},lensT:{value:0}};let f=e=>new l({uniforms:this.u,vertexShader:m,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1});this.mDown=f(`
      varying vec2 vUv; uniform sampler2D tScene,tDepth; uniform float near,far,focus,aperture; uniform vec2 px;
      float lin(float d){ return near*far/(far-d*(far-near)); }
      void main(){
        vec3 c=vec3(0.); float w=0.;
        for(int i=0;i<4;i++){
          vec2 o=vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5)*px;
          vec3 s=min(texture2D(tScene,vUv+o).rgb,vec3(14.));
          float k=1./(1.+max(s.r,max(s.g,s.b))*.25); c+=s*k; w+=k;
        }
        float d=texture2D(tDepth,vUv).r;
        float coc = d>=.9999 ? 0. : clamp(abs(1./focus-1./lin(d))*aperture,0.,1.);
        gl_FragColor=vec4(c/w,coc);
      }`),this.mBok=f(`
      varying vec2 vUv; uniform sampler2D tHalf; uniform vec2 px; uniform float maxR;
      void main(){
        vec4 c=textureLod(tHalf,vUv,0.); vec4 acc=vec4(c.rgb,1.); float cov=0.;
        for(int i=1;i<40;i++){
          float f=float(i), r=sqrt(f/40.), a=f*2.39996;
          vec4 s=textureLod(tHalf,vUv+vec2(cos(a),sin(a))*r*maxR*px*2.,0.);
          float w=smoothstep(r-.12,r+.12,s.a);          // a sample only reaches as far as its own disc
          acc+=vec4(s.rgb*w,w); cov+=w;
        }
        gl_FragColor=vec4(acc.rgb/acc.a, max(c.a, cov/39.));
      }`),this.mOut=f(`
      varying vec2 vUv; uniform sampler2D tScene,tHalf,tBok; uniform vec2 res,px,lensC; uniform float aperture,fade,seed,maxR,lensK,lensR,lensT;
      vec3 neutral(vec3 c){
        const float s=.8-.04, d=.15;
        float x=min(c.r,min(c.g,c.b)); float o=x<.08? x-6.25*x*x : .04; c-=o;
        float p=max(c.r,max(c.g,c.b)); if(p<s) return c;
        float e=1.-s; float n=1.-e*e/(p+e-s); c*=n/p;
        float g=1.-1./(d*(p-n)+1.); return mix(c,vec3(n),g);
      }
      float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){
        vec2 uv=vUv;
        // space drawn in toward a mass (the opening's ring): what lies near it is seen pulled toward it, and the field breathes
        if(lensK>0.){ float as=res.x/res.y; vec2 q=(uv-lensC)*vec2(as,1.); float r=length(q), R2=lensR*lensR;
          float k=lensK*R2/(r*r+R2*.6)+lensK*.05*sin(r/lensR*5.-lensT*.9)*exp(-r/lensR*.9);
          uv=lensC+q*(1.+k)/vec2(as,1.); }
        vec3 c=texture2D(tScene,uv).rgb;
        if(aperture>.001){ vec4 b=texture2D(tBok,vUv)*.3; for(int i=0;i<4;i++){ float a=float(i)*1.5708+.6; b+=texture2D(tBok,vUv+vec2(cos(a),sin(a))*px*2.2)*.175; } c=mix(c,b.rgb,smoothstep(.06,.22,b.a)); }
        vec3 gl=vec3(0.);
        for(int i=0;i<8;i++){ float a=float(i)*.785398; vec2 o=vec2(cos(a),sin(a));
          gl+=max(textureLod(tHalf,uv+o*px*14.,3.).rgb-.6,0.)+max(textureLod(tHalf,uv+o*px*48.,5.).rgb-.4,0.)*.8; }
        c+=gl*.011;
        vec2 q=(vUv-.5)*vec2(res.x/res.y,1.);
        c*=1.-.28*smoothstep(.35,1.1,length(q));
        c=neutral(max(c,0.)*fade);
        c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
        c=mix(vec3(8./255.),vec3(1.),c);                  // black is #080808
        float g=hash(gl_FragCoord.xy+seed)-.5;
        c+=g*.013*(1.-.6*c.g);
        gl_FragColor=vec4(c,1.);
      }`),this.quad=new o(new i,this.mOut),this.quad.geometry.setAttribute(`position`,new s([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad.geometry.setAttribute(`uv`,new s([0,0,2,0,0,2],2)),this.quad.frustumCulled=!1,this.cam=new e}setSize(e,t){this.full.setSize(e,t);let n=Math.max(e>>1,2),r=Math.max(t>>1,2);this.half.setSize(n,r),this.bok.setSize(n,r),this.u.px.value.set(1/e,1/t),this.u.res.value.set(e,t),this.u.maxR.value=t/78}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.quad,this.cam)}render(e,t,{focus:n,aperture:r}){this.u.near.value=t.near,this.u.far.value=t.far,this.u.focus.value=n,this.u.aperture.value=r,this.r.setRenderTarget(this.full),this.r.clear(),this.r.render(e,t),this.pass(this.mDown,this.half),r>.001&&this.pass(this.mBok,this.bok),this.pass(this.mOut,null)}};function g(e){let t=e.length,n=Object.keys(e[0]).filter(e=>e!==`at`),r=e.map(e=>e.at),i=n.map(n=>{let i=e.map((t,r)=>{for(let t=r;t>=0;t--)if(e[t][n]!==void 0)return e[t][n]}),a=[],o=[];for(let e=0;e<t-1;e++)a.push((i[e+1]-i[e])/(r[e+1]-r[e]));o[0]=0,o[t-1]=0;for(let e=1;e<t-1;e++)if(a[e-1]*a[e]<=0)o[e]=0;else{let t=r[e]-r[e-1],n=r[e+1]-r[e],i=2*n+t,s=n+2*t;o[e]=(i+s)/(i/a[e-1]+s/a[e])}return{y:i,m:o}});return(e,a={})=>{e=Math.min(Math.max(e,r[0]),r[t-1]);let o=0;for(;o<t-2&&e>r[o+1];)o++;let s=r[o+1]-r[o],c=(e-r[o])/s,l=c*c,u=l*c;return i.forEach(({y:e,m:t},r)=>{a[n[r]]=(2*u-3*l+1)*e[o]+(u-2*l+c)*s*t[o]+(-2*u+3*l)*e[o+1]+(u-l)*s*t[o+1]}),a}}var _=e=>Math.min(1,Math.max(0,e)),v=(e,t,n)=>_((e-t)/(n-t)),y=e=>e*e*e*(e*(e*6-15)+10),b=(e,t,n)=>y(v(e,t,n));export{g as a,u as c,y as i,d as l,b as n,h as o,v as r,p as s,_ as t,f as u};