// World units are CSS pixels on the back wall (z = 0). y goes down like the page, z comes toward you.
// z = 0 never moves when the eye moves, so anything painted on the wall scrolls exactly with the page.
// Materials: 0 plain, 1 the red figure, 2 pale, 3 dark, 4 door leaf, 5 glowing screen.
const GL_PROJ = `
uniform vec4 uG; uniform vec3 uE; uniform vec2 uSun; uniform vec4 uS; uniform float uShadowPass;
out vec3 vN; flat out vec2 vM;
void place(vec3 P){
  if(uShadowPass>.5){ vec2 h=P.xy+vec2(uSun.x,-uSun.y)*P.z;
    gl_Position=vec4((h-uS.xy)/(uS.zw-uS.xy)*2.-1.,(P.z+400.)/1600.*2.-1.,1.); return; }
  float w=(uE.z-P.z)/uE.z; vec2 s=((uE.xy-uG.xy)*w+(P.xy-uE.xy))/(uG.zw-uG.xy)*2.-w;
  gl_Position=vec4(s.x,-s.y,(2.2/1.8)*w-(.8/1.8),w);
}`;
export const VS_CAP = `#version 300 es
precision highp float; layout(location=0) in vec4 aV; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; layout(location=3) in vec2 iM;${GL_PROJ}
void main(){ vec3 d=iB.xyz-iA.xyz; float l=length(d); vec3 y=l>.001?d/l:vec3(0,1,0);
  vec3 x=normalize(cross(y,abs(y.y)<.9?vec3(0,1,0):vec3(1,0,0))), z=cross(x,y);
  vec3 n=x*aV.x+y*aV.y+z*aV.z; vN=n; vM=iM; place(mix(iA.xyz+n*iA.w,iB.xyz+n*iB.w,aV.w)); }`;
export const VS_BOX = `#version 300 es
precision highp float; layout(location=0) in vec3 aV; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; layout(location=3) in vec2 iM; layout(location=4) in vec3 aN;${GL_PROJ}
void main(){ float c=cos(iA.w),s=sin(iA.w),k=cos(iB.w),q=sin(iB.w); vec3 p=aV*iB.xyz,n=aN;
  p.yz=vec2(k*p.y-q*p.z,q*p.y+k*p.z); n.yz=vec2(k*n.y-q*n.z,q*n.y+k*n.z);
  p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z); n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z);
  vN=n; vM=iM; place(iA.xyz+p); }`;
export const FS_G = `#version 300 es
precision highp float; in vec3 vN; flat in vec2 vM; out vec4 o; void main(){ vec3 n=normalize(vN); o=vec4(n.xy*.5+.5,vM.y/255.,vM.x/255.); }`;
export const FS_NONE = `#version 300 es
precision mediump float; void main(){}`;
export const VS_FULL = `#version 300 es
void main(){ gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1); }`;
export const FS_PRINT = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow;
#define NO 8
#define NR 3
uniform vec3 uE; uniform vec2 uSun; uniform vec4 uS; uniform float uP,uZf,uMix,uU; uniform int uCH,uY0;
uniform vec4 uO[NO]; uniform vec3 uGr[NO]; uniform vec3 uR[NR]; uniform vec3 uPA; uniform vec4 uPR; uniform float uPJ;
uniform vec3 uK[4]; uniform vec3 uK2[4];
uniform sampler2D uGb,uGd,uPaint,uBN; uniform sampler2DShadow uSh;
out vec4 o;
vec2 bd=vec2(-9999.,9999.);
float bayer(ivec2 p){ int x=p.x&7,y=p.y&7,v=0; for(int i=0;i<3;i++){ int a=(x>>i)&1,b=(y>>i)&1; v|=((a^b)<<(5-2*i))|(b<<(4-2*i)); } return (float(v)+.5)/64.; }
float bn(ivec2 p){ return (texelFetch(uBN,p&63,0).r*255.+.5)/256.; }
float h1(float n){ return fract(sin(n*12.9898)*43758.5453); }
float openAt(vec2 h,float s){ float r=0.; for(int i=0;i<NO;i++){ vec4 q=uO[i]; if(q.y<bd.x||q.w>bd.y||uGr[i].z<.01||h.x<q.x-s||h.x>q.z+s||h.y<q.y-s||h.y>q.w+s) continue;
  vec2 a=smoothstep(-s,s,h-q.xy)*smoothstep(-s,s,q.zw-h), c=(q.zw-q.xy)/uGr[i].xy, g=abs(fract((h-q.xy)/c+.5)-.5)*c;
  if(uGr[i].x*uGr[i].y>1.5){ vec2 b=smoothstep(2.2-s,2.2+s,g); a*=b; } r=max(r,a.x*a.y); } return r; }
vec2 toWall(vec3 P){ return P.xy+vec2(uSun.x,-uSun.y)*P.z; }
float shadow(vec3 P,float r,float n){ vec2 h=toWall(P),k=uS.zw-uS.xy; float d=(P.z-5.+400.)/1600.; 
  if(r<.5) return texture(uSh,vec3((h-uS.xy)/k,d));
  float a=n*6.283,s=0.; for(int i=0;i<4;i++){ s+=texture(uSh,vec3((h+vec2(cos(a),sin(a))*r-uS.xy)/k,d)); a+=1.5708; } return s*.25; }
float sun(vec3 P,float n){ float s=.5+max(P.z,0.)*.013; return openAt(toWall(P),s)*shadow(P,s*.7,n); }
// skylight: what each opening gives a point on a surface with normal N
float sky(vec3 P,vec3 N){ float e=0.; for(int i=0;i<NO;i++){ if(uGr[i].z<.01) continue; vec4 q=uO[i]; if(q.y<bd.x||q.w>bd.y) continue; vec3 c=vec3((q.xy+q.zw)*.5,0)-P;
  float d2=dot(c,c)+2500., A=(q.z-q.x)*(q.w-q.y); vec3 l=c/sqrt(d2); e+=A*max(dot(N,l),0.)*max(-l.z,0.)/d2; }
  if(uPJ>.01&&uPR.y>bd.x&&uPR.w<bd.y){ vec3 c=vec3((uPR.xy+uPR.zw)*.5,0)-P; float d2=dot(c,c)+2500.; vec3 l=c/sqrt(d2); e+=.75*uPJ*(uPR.z-uPR.x)*(uPR.w-uPR.y)*max(dot(N,l),0.)*max(-l.z,0.)/d2; } return e; }
// sunlit boards throw light back up: this is what models people standing in the shade
float bounce(vec3 P,vec3 N){ float e=0.; for(int i=0;i<NO;i++){ if(uGr[i].z<.01) continue; vec4 q=uO[i]; if(q.y<bd.x||q.w>bd.y) continue;
  float z=clamp((bd.y-(q.y+q.w)*.5)/uSun.y,0.,uZf); vec3 c=vec3((q.x+q.z)*.5-uSun.x*z,bd.y,z)-P; float d2=dot(c,c)+uU*uU*1.2; e+=(q.z-q.x)*(q.w-q.y)*max(dot(N,c/sqrt(d2)),0.)/d2; } return e; }
bool beam(vec3 P,out float k){ k=uPA.z/max(uPA.z-P.z,1.); if(uPJ<.01||P.z>=uPA.z-2.) return false; vec2 h=uPA.xy+(P.xy-uPA.xy)*k; return h.x>uPR.x&&h.x<uPR.z&&h.y>uPR.y&&h.y<uPR.w; }
float wOf(ivec2 c){ float z=texelFetch(uGd,c,0).r; return z>=1.?9.:(.8/1.8)*1./((2.2/1.8)-(z*2.-1.)); }
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy), pg=ivec2(c.x,uCH-1-c.y); c.y-=uY0;
  vec2 G=(vec2(pg)+.5)*uP; vec3 d=vec3(G-uE.xy,-uE.z); float nb=bn(pg), by=bayer(pg);
  float tf=1.-uZf/uE.z, yF=uE.y+d.y*tf; int rm=-1; for(int i=0;i<NR;i++) if(yF>uR[i].y&&yF<uR[i].z) rm=i;
  float A=0.,B=0.,t=tf; int kind=0; vec3 P;
  float seam=0., fl=0., R=0.; if(rm>=0) bd=vec2(uR[rm].x-1.,uR[rm].z+1.);
  if(rm<0){ // the cut through the floor: solid ink, one lit lip where the boards end
    for(int i=0;i<NR;i++){ float y=yF-uR[i].z; if(y>=0.&&y<uP*tf*2.) { bd=vec2(uR[i].x-1.,uR[i].z+1.); P=uE+d*tf; A=1.; B=openAt(toWall(P),9.)*shadow(P,3.,nb); } }
  } else {
    fl=uR[rm].z; float cw=uR[rm].x,cf=uR[rm].y; t=1.; kind=1;
    if(d.y>0.){ float q=(fl-uE.y)/d.y; if(q<1.){t=q;kind=2;} }
    if(G.y<cw){ float m=(cf-cw)/uZf*uE.z; t=(cw+m-uE.y)/(d.y+m); kind=3; }
    if(kind==1&&openAt(G,.4)>.5){ kind=4; t=8.; if(d.y>0.) t=min(8.,(fl-uE.y)/d.y); }
    P=uE+d*t;
    if(kind==2){
      float px=uP*t, bw=uU*.34, bi=floor(P.x/bw), bx=abs(fract(P.x/bw+.5)-.5)*bw, bl=uU*2.6, bz=abs(fract(P.z/bl+h1(bi)+.5)-.5)*bl;
      float sm=step(bx,px*.55)*step(px*7.,bw), sj=step(bz,uP*t*t*uE.z/max(fl-uE.y,1.)*.55)*step(px*7.,bw); seam=max(sm,sj);
      B=sun(P,nb); A=.02+sky(P,vec3(0,-1,0))*1.05+(h1(bi+7.)-.5)*.06;
      vec2 m=vec2(G.x,2.*fl-G.y); m.y+=(nb-.5)*(G.y-fl)*.22; m.x+=(by-.5)*(G.y-fl)*.05; // polished boards: the doorway hangs upside down in them
      float rf=openAt(m,1.+(G.y-fl)*.05)*exp(-(G.y-fl)/(uU*2.4)); A+=rf*.42; R+=rf*rf*.22;
      float pr=0.; if(uPJ>.01){ vec2 q=abs(m-(uPR.xy+uPR.zw)*.5)/((uPR.zw-uPR.xy)*.5); pr=smoothstep(1.25,.7,pow(pow(q.x,5.)+pow(q.y,5.),.2))*exp(-(G.y-fl)/(uU*1.3))*uPJ; } A+=pr*.42;
    } else if(kind==1){
      for(int i=0;i<NO;i++){ if(uGr[i].z<.01) continue; vec4 q=uO[i]; if(q.w<cw||q.y>fl) continue; float dx=max(max(q.x-G.x,G.x-q.z),0.);
        A+=.15*exp(-dx/(uU*1.1))*exp(-(fl-G.y)/(uU*1.1)); vec2 f=max(q.xy-G,G-q.zw); if(max(f.x,f.y)<uP*2.) A=1.; }
      if(fl-G.y<uU*.13) A=fl-G.y>uU*.13-uP*1.01?.75:A*.4;
      if(uPJ>.01){ vec2 f=max(uPR.xy-G,G-uPR.zw); float r=max(f.x,f.y); vec2 m=(uPR.xy+uPR.zw)*.5,q=abs(G-m)/((uPR.zw-uPR.xy)*.5); float v=pow(pow(q.x,7.)+pow(q.y,7.),1./7.); B=max(B,uPJ*smoothstep(1.03,.86,v)*1.15); A+=uPJ*(.95*smoothstep(1.22,.94,v)+.30*exp(-max(r,0.)/(uU*.8))); }
    } else if(kind==3){ // joists
      float q=fract(P.z/(uU*.82)); float e=exp(-P.z/(uU*4.5)); A=(q<.24?.62:.05)*e+bounce(P,q<.24?vec3(0,.7,-.7):vec3(0,1,0))*.55+sky(P,vec3(0,1,0))*.8;
    } else { // outside: bleached, a tree line in shade ink
      if(G.y>uE.y){ A=1.; B=t<7.9?.6+.4*shadow(P,2.,nb):1.; B=min(B,.35+(G.y-uE.y)/(uU*.55)); }
      else { float x=G.x/uU, tr=uE.y-uU*(.10+.16*abs(sin(x*2.1+.4))+.10*abs(sin(x*5.3))+.05*abs(sin(x*13.)));
        B=G.y>tr?0.:1.; A=1.; }
    }
  }
  // people and furniture
  float w=wOf(c); bool ob=w<t-.0005&&w<8.; bool you=false; bool rim=false; float bgB=B,bgA=A;
  if(rm<0&&w>=tf) ob=false;
  if(ob){
    vec4 g=texelFetch(uGb,c,0); vec3 N=vec3(g.xy*2.-1.,0); N.z=sqrt(max(0.,1.-dot(N.xy,N.xy))); int mt=int(g.a*255.+.5); you=mt==1; float id=g.b;
    P=uE+d*w; vec3 L=normalize(vec3(uSun.x,-uSun.y,-1.));
    float nl=dot(N,L); B=smoothstep(.05,.45,nl)*sun(P+N*3.,nb); if(P.z<0.) B=smoothstep(.05,.45,nl)*shadow(P+N*3.,0.,nb);
    if(mt==4) N=vec3(N.xy*.3,.9); float al=mt==2?1.5:mt==3?.35:.75+.5*fract(id*37.);
    A=(.03+sky(P,N)*1.5+bounce(P,N)*.62+.10*max(-N.y,0.))*al+(mt==4?.16:0.); if(P.z<0.) A=.10+.2*max(-N.y,0.);
    if(you){ A=.40+.45*max(-N.y,0.)+.40*max(N.x,0.)+.12*N.z+A; }
    if(mt==5){ A=1.; B=.82; } // a laptop screen makes its own light
    for(int i=0;i<4;i++){ ivec2 q=c+ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0); float wn=wOf(q); if(wn>w+.012&&(texelFetch(uGb,q,0).b!=id||wn>8.)) rim=true; else if(wn>w+.05) rim=true; }
    seam=0.; t=w; kind=5;
  }
  // light in the air
  float V=0.,V2=0.; const int NS=12; float t1=min(t,1.); for(int i=0;i<NS;i++){ float q=mix(tf,t1,(float(i)+nb)/float(NS)); vec3 S=uE+d*q; float k;
    V+=openAt(toWall(S),1.+S.z*.02)*shadow(S,0.,nb); if(beam(S,k)) V2+=min(k*k*.16,2.5); }
  float len=(t1-tf)/(1.-tf); V*=len/float(NS); V2*=len/float(NS)*uPJ;
  if(rm<0){V=0.;V2=0.;} if(kind==5){V*=.45;V2*=.7;} if(kind==4) V=0.;
  // print: one plate per light. Hard surfaces take the Bayer screen, air takes blue noise.
  float a=clamp((A-.07)*1.22,0.,1.), nb2=bn(pg+ivec2(23,41));
  int ink=0; if(a>by||(max(V-.11,0.)*.85+V2*1.5-.03)>nb2) ink=1;
  if(you) ink=a>by?3:0;
  bool lit=B>by*.94+.03||(kind!=4&&(V*.24+V2*.9+R*(1.-B)-.06)>nb);
  if(you&&kind==5) lit=B>by*.94+.03;
  if(lit) ink=2;
  if(seam>.5) ink=ink==2?(((pg.x+pg.y)&1)==0?1:2):0;
  if(rim){ bool dk=bgB>.5; ink=you?(dk?0:3):(dk?0:(B>.5?2:1)); }
  // paint on the wall
  if(kind==1){ vec4 pt=texelFetch(uPaint,pg,0); if(pt.a>.5) ink=pt.r>.6?2:pt.g>.6?1:0; else if(uPJ>.01&&G.x>uPR.x&&G.x<uPR.z&&G.y>uPR.y&&G.y<uPR.w){}
    else { float s=0.; for(int i=0;i<4;i++) s+=texelFetch(uPaint,pg+ivec2(i<2?i*4-2:0,i>1?i*4-10:0),0).a; if(s>.5) ink=0; } }
  o=vec4((uMix<1.&&nb>=uMix)?uK2[ink]:uK[ink],1);
}`;
