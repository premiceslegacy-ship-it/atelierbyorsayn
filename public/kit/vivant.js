/* VIVANT, la matière et la lumière du kit Objet Vivant. Sans dépendance. Charger après objet-vivant.js.
   VIV.demarre(racine)              lumière du pointeur, inclinaison, curseurs, bascules, icônes, scènes déclarées
   VIV.scene(canvas, nom, options)  peint une scène en continu : aube · eau · lentilles · toile · brume · mosaique · vol · trame ; options communes : allure (vitesse), depart, densite, pixels, manuel (image posée, rien ne tourne)
                                    → { peint(t), regle(options), arrete() }. peint(t) est déterministe : c'est l'entrée des films.
   VIV.nombre(element, valeur)      les chiffres roulent, le vrai nombre reste lisible par un lecteur d'écran
   VIV.cadran(element, { v, max })  un cadran de traits   ·   VIV.collier(element, { v, max })   un anneau de perles
   VIV.geste(element)               le geste de ses icônes, une fois : à appeler quand un état change   ·   VIV.icones(racine)   pose les [data-icone] ajoutés après coup
   Déclaration en HTML : <canvas data-scene="aube" data-options='{"horizon":0.4}'></canvas>
   Couleurs lues dans la DA : --vf-a (fond de nuit), --vf-b (teinte), --vf-c (lumière), --vf-d (fond clair).
   Un seul contexte WebGL pour toute la page. Rien ne tourne hors de l'écran, onglet caché, ni en mouvement réduit (une image posée). */
(function () {
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)], calme = matchMedia("(prefers-reduced-motion:reduce)"), borne = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), NS = "http://www.w3.org/2000/svg";

  /* 1. SCÈNES --------------------------------------------------------------------------------------------------- */
  const COMMUN = `#version 300 es
precision highp float;uniform vec2 R;uniform float T,E;uniform vec3 P,A,B,C,D;uniform vec4 K,Q;uniform sampler2D I;uniform vec2 J;out vec4 O;
float ha(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*no(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float lu(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
void fin(vec3 c,float a){c+=(ha(gl_FragCoord.xy+fract(T)*0.)-.5)/160.;O=vec4(clamp(c,0.,1.)*a,a);}
`;
  // P.xy : pointeur (0 à 1, y vers le haut), P.z : sa présence. E : pixels par px CSS. K : réglages de la scène.
  const SCENES = {
    /* Un horizon courbe, la nuit au-dessus, le jour dessous, des pixels qui s'allument dans la bascule. K : horizon, courbe, trame (px), halo */
    aube: { k: o => [o.horizon ?? .42, o.courbe ?? .22, o.pas ?? 6, o.halo ?? 1], corps: `
vec3 ciel(vec2 u,out float z){float x=abs(u.x-.5)*2.,y=u.y-(K.x+K.y*pow(x,2.3))+.012*sin(T*.35+u.x*3.);z=y;
 float ht=exp(-(pow((u.x-.5)*2.1,2.)+pow((1.-u.y)*2.,2.))*2.6)*K.w*(.9+.1*sin(T*.5));
 vec3 c=mix(B*.42+A*.58,A,smoothstep(.02,.34,y));c=mix(B,c,smoothstep(-.09,.13,y));c=mix(C,c,smoothstep(-.21,-.035,y));c=mix(D,c,smoothstep(-.46,-.15,y));
 return mix(c,B*1.06,ht*smoothstep(-.02,.3,y)*.92);}
void main(){vec2 u=gl_FragCoord.xy/R;float z;vec3 c=ciel(u,z);
 float m=K.z*E;vec2 g=floor(gl_FragCoord.xy/m),f=fract(gl_FragCoord.xy/m),v=(g+.5)*m/R;float zz;vec3 cc=ciel(v,zz);
 float bord=smoothstep(.16,.62,abs(v.x-.5)*2.),amas=smoothstep(.36,.64,fb(v*vec2(R.x/R.y,1.)*5.+vec2(T*.03,-T*.02)));
 float zone=exp(-pow((zz-.05)/.13,2.))*bord,main_=P.z*exp(-dot((v-P.xy)*vec2(R.x/R.y,1.),(v-P.xy)*vec2(R.x/R.y,1.))*46.);
 float s=ha(g+3.),clig=.62+.38*sin(T*(.6+s*1.4)+s*40.),p=step(1.-(zone*(.12+amas*1.1)+main_*.55),s);
 vec2 k=step(vec2(.12),f)*step(f,vec2(.88));c=mix(c,mix(cc,C,.55),p*k.x*k.y*clig*.46);fin(c,1.);}` },
    /* Le fond d'un bassin vu d'au-dessus : carreaux déviés par l'eau, caustiques, rides sous le pointeur. K : carreaux, force, lignes, vitesse */
    eau: { k: o => [o.carreaux ?? 11, o.force ?? 1, o.joints ?? 1, o.vitesse ?? 1], corps: `
float vague(vec2 p){float t=T*.5*K.w;vec2 w=vec2(no(p*.9+t*.3),no(p*.9+9.-t*.25))*1.6;return .5*sin(p.x*2.1+p.y*1.1+w.x*3.+t*1.6)+.34*sin(p.y*3.3-p.x*1.2+w.y*3.4-t*1.9)+.16*sin(p.x*5.2+p.y*3.6+w.x*5.+t*2.7)+.09*sin(p.y*9.-p.x*4.+w.y*7.-t*3.4);}
float caus(vec2 u){float t=T*.42*K.w+23.;vec2 p=mod(u*6.2832,6.2832)-250.,i=p;float c=1.;for(int n=0;n<5;n++){float q=t*(1.-3.5/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}c=1.17-pow(c/5.,1.4);return pow(abs(c),8.);}
void main(){vec2 u=gl_FragCoord.xy/R,a=vec2(R.x/R.y,1.),p=u*a;float d=length((u-P.xy)*a),r=P.z*sin(d*46.-T*7.)*exp(-d*7.)*.16;
 float e=.01,h=vague(p*3.),hx=vague((p+vec2(e,0))*3.),hy=vague((p+vec2(0,e))*3.);vec2 n=vec2(hx-h,hy-h)/e*K.y+(d>.001?(u-P.xy)*a/d:vec2(0))*r*3.;
 vec2 q=p+n*.0068;q=mat2(.985,-.174,.174,.985)*q;vec2 t=q*K.x,f=abs(fract(t)-.5),w=vec2(fwidth(t));float j=smoothstep(.5-.045-max(w.x,w.y),.5-.03,max(f.x,f.y))*K.z;
 float s=ha(floor(t)),prof=smoothstep(1.15,-.1,u.y+.25*(u.x-.5));vec3 c=mix(B,mix(B,C,.42),prof);c*=.93+.1*s;c=mix(c,mix(c,A,.34),j*.75);
 float k=caus(q*.5)+.4*caus(q*.33+3.7);c+=mix(C,vec3(1),.45)*k*(.2+.26*prof);c=mix(c,A,smoothstep(.45,1.25,u.y+.2*abs(u.x-.5))*.55);
 float sp=pow(max(0.,dot(normalize(vec3(-n*.09,1.)),normalize(vec3(-.3,.5,.9)))),60.);c+=sp*.3;fin(c,1.);}` },
    /* Une rangée de lentilles de verre dans le noir, une seule prend la lumière. K : x, taille, active (-1 = suit le pointeur), écart */
    lentilles: { k: o => [o.x ?? .66, o.taille ?? .8, o.active ?? -1, o.ecart ?? .62], corps: `
float toile(vec2 p){float v=0.;for(int i=0;i<3;i++){float k=float(i);p+=vec2(sin(p.y*1.9+T*.23+k*2.1),cos(p.x*1.7-T*.19+k))*.42;v+=pow(1.-abs(sin(p.x*1.25+p.y*.75+k)),9.);}return v;}
void main(){vec2 u=gl_FragCoord.xy/R,q=(gl_FragCoord.xy-R*vec2(K.x,.53))/R.y*2.35/K.y;q+=(P.xy-.5)*vec2(.1,.06)*P.z;
 vec3 ro=vec3(0,0,6.),rd=normalize(vec3(q,-6.)),N=normalize(vec3(.83,.17,.55)),X=normalize(cross(vec3(0,1,0),N)),Y=cross(N,X);vec3 c=mix(A*.75,A,u.y);
 float bas=smoothstep(.62,-.02,u.y-.34*pow(abs(u.x-.42)*1.35,2.2));c=mix(c,B*.8,bas*bas*.75);float act=K.z<0.?mix(1.5+1.5*sin(T*.22),clamp((P.x-K.x)*8.+3.,0.,6.),P.z)*1.:K.z;
 for(int i=0;i<7;i++){float k=float(i),pr=exp(-pow(k-act,2.)*2.4),L=.15;vec3 o=(k-3.)*K.w*vec3(1.42,.23,-.36);o.y+=.05*sin(T*.5+k*.9);float Rr=.93+.07*pr;
  float t1=dot(o+N*L*.5-ro,N)/dot(rd,N),t2=dot(o-N*L*.5-ro,N)/dot(rd,N);vec3 a=ro+rd*t1-o,b=ro+rd*t2-o;vec2 a2=vec2(dot(a,X),dot(a,Y)),b2=vec2(dot(b,X),dot(b,Y));float r1=length(a2),r2=length(b2),px=min(fwidth(r1)*1.2+.002,.03);if(t1<0.||r1>1.6)continue;
  float f1=smoothstep(Rr+px,Rr-px,r1),f2=smoothstep(Rr+px,Rr-px,r2),mur=clamp(max(f1,f2)-min(f1,f2),0.,1.),g=f1*f2;
  float an=atan(a2.y,a2.x),lum=.5+.5*cos(an-2.3),lum2=pow(max(0.,cos(an-2.3)),12.),lum3=pow(max(0.,cos(an+.95)),5.);
  vec3 vt=mix(B,C,.22);float fres=exp(-(Rr-r1)*9.)*f1,filet=smoothstep(px*2.6,0.,abs(r1-Rr))+.55*smoothstep(px*2.,0.,abs(r2-Rr));
  float w=toile(a2*1.55+k*3.);vec3 v=vt*(.05+.10*lum)*g+vt*mur*(.22+.65*lum+.5*lum3)*(.35+pr)+mix(vt,C,.5)*fres*(.10+.3*lum)*(.5+pr)+mix(C,vec3(1),.35)*filet*(.18+.75*lum2+.4*lum3+.25*pr);
  v+=pr*g*(B*(.62+.5*r1)+mix(B,C,.72)*(.10+.62*w)*(.5+.7*r1)+vec3(1)*pow(w*.52,3.)*.8);
  v+=mix(C,vec3(1),.5)*pow(max(0.,1.-abs(dot(a2,vec2(.62,-.78))+.22)*2.2),3.)*g*.07;c=c*(1.-g*.28-pr*g*.3-mur*.35)+v;
  vec2 e2=vec2(cos(2.3),sin(2.3))*Rr;vec3 ep=o+N*L*.5+X*e2.x+Y*e2.y;vec2 s=q-ep.xy*6./(6.-ep.z);float et=exp(-dot(s,s)*900.)+.5*exp(-abs(s.x)*90.-abs(s.y)*9.)+.5*exp(-abs(s.y)*90.-abs(s.x)*9.);c+=pr*et*(.8+.2*sin(T*1.7))*mix(C,vec3(1),.7);}
 c=1.-exp(-c*1.18);fin(c,1.);}` },
    /* Une toile légère dans le vent, avec son quadrillage de fils. K : échelle, vent, quadrillage (px), sens */
    toile: { k: o => [o.echelle ?? 1, o.vent ?? 1, o.maille ?? 13, o.sens ?? .55], corps: `
float hh(vec2 p){float t=T*.55*K.y;mat2 m=mat2(cos(K.w),-sin(K.w),sin(K.w),cos(K.w));p=m*p*K.x;float w=no(p*vec2(.34,.6)+vec2(-t*.35,t*.06))+.28*no(p*vec2(.9,1.3)+vec2(-t*.6,4.));
 float g=sin(p.x*3.1+w*4.4-t*1.25)*.5+.5;float f=pow(g,1.55)*.66+.15*sin(p.x*6.4-p.y*.7+w*5.2-t*1.9)+.045*sin(p.x*13.-p.y*1.1+w*8.-t*2.9);
 return f+w*.35;}
void main(){vec2 a=vec2(R.x/R.y,1.),u=gl_FragCoord.xy/R,p=u*a*1.9;float e=.006,h=hh(p),hx=hh(p+vec2(e,0)),hy=hh(p+vec2(0,e));vec2 g=vec2(hx-h,hy-h)/e;
 vec2 d=(u-P.xy)*a;float l=dot(d,d);g+=d*P.z*exp(-l*26.)*13.;vec3 n=normalize(vec3(-g*.5,1.)),L=normalize(vec3(-.55,.66,.52)),V=vec3(0,0,1);
 float di=dot(n,L),dw=clamp(di*.62+.38,0.,1.),creux=smoothstep(-.1,.95,h),tr=pow(clamp(dot(n,normalize(vec3(.6,-.4,.6))),0.,1.),2.);
 vec3 c=mix(A,B,smoothstep(.05,.72,dw)*(.45+.55*creux));c=mix(c,C,smoothstep(.62,1.02,dw)*.72);c+=B*tr*.16;
 vec2 q=(gl_FragCoord.xy/E+g*2.2)/K.z;vec2 f=abs(fract(q)-.5);float fil=max(smoothstep(.445,.485,f.x),smoothstep(.445,.485,f.y));c*=1.-fil*.13;c+=C*fil*pow(dw,3.)*.13;
 vec2 y=(gl_FragCoord.xy/E+g*1.2);float ar=sin(y.x*3.1416)*sin(y.y*3.1416);c*=1.+ar*.028;
 float sp=pow(max(0.,dot(reflect(-L,n),V)),26.);c+=mix(C,vec3(1),.5)*sp*.26;fin(c,1.);}` },
    /* Une brume de couleurs qui se déplacent, pour une lumière derrière du verre. K : échelle, contraste, grain, vitesse */
    brume: { k: o => [o.echelle ?? 1, o.contraste ?? 1, o.grain ?? .05, o.vitesse ?? 1], corps: `
void main(){vec2 u=gl_FragCoord.xy/R,p=(u-.5)*vec2(R.x/R.y,1.)*K.x;float t=T*.16*K.w;p+=(P.xy-.5)*P.z*-.12;vec2 w=p+.38*vec2(sin(p.y*3.4+t*1.7)+.5*sin(p.y*6.1-t),cos(p.x*3.1-t*1.3)+.5*cos(p.x*5.7+t*1.1));
 float a=smoothstep(.1,.9,.5+.5*sin(w.x*3.4+t)),b=smoothstep(.42,1.,.5+.5*sin(w.y*4.-t*1.2+w.x*1.6)),k=smoothstep(.55,1.,.5+.5*sin((w.x-w.y)*3.4-t*.9+1.7));
 vec3 c=mix(D,C,a);c=mix(c,B,b*.85*K.y);c=mix(c,A,k*.6*K.y);c+=(ha(floor(gl_FragCoord.xy/E))-.5)*K.z;fin(c,1.);}` },
    /* Une image en carrés, dont la taille suit la lumière, et qui nage. K : pas (px), nage, 1 = sujet clair sur fond noir, contraste */
    mosaique: { k: o => [o.pas ?? 6, o.nage ?? 1, o.clair ?? 1, o.contraste ?? 1.15], corps: `
void main(){float m=K.x*E;vec2 g=floor(gl_FragCoord.xy/m),f=fract(gl_FragCoord.xy/m)-.5,u=(g+.5)*m/R,s=u-.5;float ri=R.x/R.y,ii=J.x/J.y;s*=ri>ii?vec2(ri/ii,1.):vec2(1.,ii/ri);
 float y=.5-s.y;s.x+=K.y*.017*sin(y*7.-T*1.1)*smoothstep(.1,1.,y);s.y+=K.y*.008*sin(T*.9+s.x*4.);vec2 d=(u-P.xy)*vec2(ri,1.);float l=dot(d,d);s+=d*P.z*exp(-l*30.)*-.22;
 vec2 q=vec2(s.x+.5,.5-s.y);float dans=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);vec3 t=texture(I,q).rgb;float v=pow(clamp(lu(t)*K.w,0.,1.),.62);v=K.z>.5?v:1.-v;v*=dans;v*=.94+.06*sin(T*1.6+ha(g)*30.);
 float c=.5*smoothstep(.05,.8,v)*.92,a=step(max(abs(f.x),abs(f.y)),c)*step(.05,v);vec3 k=mix(C,B,smoothstep(.1,.62,v));k=mix(k,A,smoothstep(.6,1.,v)*.85);fin(k,a*smoothstep(.04,.3,v));}` },
    /* Le même oiseau, vivant : les ailes battent autour de leurs épaules, la pointe suit avec un temps de retard, le corps monte quand elles descendent.
       Plus un point va vite, plus il devient caractère et laisse un sillage. Trois coups d'aile, puis il plane. Image attendue : vivants/hibou.webp ; pour une autre, régler les deux
       épaules et les zones aile(). K : pas (px), amplitude, élan (1 = bat sans s'arrêter), contraste */
    vol: { k: o => [o.pas ?? 6, o.amplitude ?? 1, o.elan ?? 0, o.contraste ?? 1.35], corps: `
const vec2 EG=vec2(.405,.44),ED=vec2(.6,.425);
float gly(float v,vec2 f){int n=v<.15?4194304:v<.28?131200:v<.42?4357252:v<.56?18157905:v<.7?15255086:v<.84?22511061:11512810;ivec2 q=ivec2(floor(f*6.));if(q.x>4||q.y<1)return 0.;return float((n>>((5-q.y)*5+q.x))&1);}
float ang(float t){float c=mod(t,6.8),e=max(K.z,smoothstep(0.,.5,c)*(1.-smoothstep(3.8,4.7,c))),a=t*4.6;return K.y*(e*(.2+.54*sin(a+.45*sin(a)))+(1.-e)*.045*sin(t*1.7));}
float aile(vec2 q,float g){return g<0.?step(q.x,.425)*step(q.y,q.x<.375?.62+(.375-q.x)*.55:.62-(q.x-.375)*3.):step(q.y<.5?.597:.597-(q.y-.5)*.3,q.x)*step(q.y,.68);}
float lit(vec2 q){return step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*pow(clamp(lu(texture(I,q).rgb)*K.w,0.,1.),.62);}
float plume(vec2 q,vec2 e,float g,float t){vec2 a=vec2(J.x/J.y,1.),d=(q-e)*a;float r=length(d),w=ang(t-r*.24)*g*(.72+.42*r);d=mat2(cos(w),-sin(w),sin(w),cos(w))*d/(1.-.1*max(0.,-sin(t*4.6))*step(.01,abs(w)));vec2 s=e+d/a;return lit(s)*aile(s,g);}
void main(){float m=K.x*E;vec2 g=floor(gl_FragCoord.xy/m),f=fract(gl_FragCoord.xy/m),u=(g+.5)*m/R,s=u-.5;float ri=R.x/R.y,ii=J.x/J.y;s*=(ri>ii?vec2(ri/ii,1.):vec2(1.,ii/ri))*1.1;
 vec2 d=(u-P.xy)*vec2(ri,1.);float l=dot(d,d);s+=d*P.z*exp(-l*30.)*-.2;float w=ang(T),mo=(w-.12*K.y)*.055;vec2 q=vec2(s.x+.5,.5-s.y+mo+.006*sin(T*1.3));
 float corps=lit(q)*max(1.-max(aile(q,-1.),aile(q,1.)),1.-smoothstep(.07,.1,min(distance(q,EG),distance(q,ED)))),v=corps,vite=0.,tr=0.;
 for(int i=0;i<2;i++){float c=i==0?-1.:1.;vec2 e=i==0?EG:ED;float a=plume(q,e,c,T),b=plume(q,e,c,T-.035),z=plume(q,e,c,T-.07);v=max(v,a*.55+b*.28+z*.17);tr=max(tr,max(plume(q,e,c,T-.17)*.75,plume(q,e,c,T-.3)*.5));
  float r=length((q-e)*vec2(ii,1.));vite=max(vite,step(.02,a+b+z)*abs(ang(T-r*.24)-ang(T-.05-r*.24))*r*9.);}
 float h=ha(g),n=ha(g+floor(T*9.)*3.7);v*=.94+.06*sin(T*1.6+h*30.);
 float sil=step(v,.06)*step(.12,tr)*step(1.-tr*.34,n);float car=max(sil,step(h,clamp(vite*1.15,0.,.92))*step(.06,v));float k=sil>0.?tr*.6:v;
 float carre=step(max(abs(f.x-.5),abs(f.y-.5)),.46*smoothstep(.05,.8,v))*step(.05,v)*smoothstep(.04,.3,v),a=mix(carre,gly(k,f)*smoothstep(.04,.2,k),car);
 vec3 co=mix(C,B,smoothstep(.1,.62,k));co=mix(co,A,smoothstep(.6,1.,k)*.85*(1.-car*.55));fin(co,a);}` },
    /* La silhouette exacte d'un signe (image transparente) gonflée en matière brillante, sans la déformer. K : pouls (0 à 1), épaisseur, brillance.
       A : ombre, B : couleur du signe, C : lumière. Le contour est repris de l'image : il reste net et juste à toute taille. */
    relief: { k: o => [o.pouls ?? 0, o.epaisseur ?? 1, o.brillance ?? 1, 0], corps: `
float bo(vec2 p,vec2 c,vec2 d,float f){vec2 q=abs(p-c)-d;return smoothstep(f,-f,max(q.x,q.y));}
void main(){vec2 u=gl_FragCoord.xy/R,s=u-.5;float ri=R.x/R.y,ii=J.x/J.y;s*=ri>ii?vec2(ri/ii,1.):vec2(1.,ii/ri);vec2 q=vec2(s.x+.5,.5-s.y);vec4 d=texture(I,q);
 vec3 n=normalize(vec3(d.xy*K.y,1.));vec2 pt=(P.xy-.5)*P.z;vec3 L=normalize(vec3(-.42+pt.x*1.5,.78+pt.y*.9,.62));float di=dot(n,L)*.5+.5,fr=pow(1.-n.z,2.4);
 vec3 c=mix(A,B,smoothstep(.12,.78,di));c=mix(c,mix(B,C,.62),smoothstep(.66,1.,di)*.62);
 c+=mix(B,C,.35)*pow(clamp(dot(n,normalize(vec3(.42,-.8,.3))),0.,1.),2.2)*.62;                         // la lumière ressort en bas, à travers la matière
 vec3 r=reflect(vec3(0,0,-1),n);r.xy-=pt*.12;float b1=bo(r.xy,vec2(-.5,.62),vec2(.12,.05),.2),b2=bo(r.xy,vec2(.7,-.42),vec2(.02,.12),.2);
 c+=mix(C,vec3(1),.75)*(b1*.86+b2*.34)*K.z;c+=C*fr*.42*(.4+.6*smoothstep(-.6,.8,n.y));
 c+=mix(B,C,.6)*K.x*(.16+.4*exp(-dot(s-vec2(0,.04),s-vec2(0,.04))*9.));fin(c,1.);}` },
    /* Des collines de pixels au pied d'une carte ou d'un bouton : elles montent avec K.x. K : niveau, pas (px), vitesse, étendue */
    trame: { k: o => [o.niveau ?? .6, o.pas ?? 3, o.vitesse ?? 1, o.etendue ?? 7], corps: `
void main(){float m=K.y*E;vec2 g=floor(gl_FragCoord.xy/m),f=fract(gl_FragCoord.xy/m),u=(g+.5)*m/R;float x=u.x*K.w,h=K.x*(.16+.95*pow(no(vec2(x-T*.22*K.z,T*.16*K.z)),1.7)+.12*sin(T*2.*K.z+x*2.));
 h+=P.z*.4*exp(-pow((u.x-P.x)*7.,2.));float q=1.-u.y/max(h,.001),s=ha(g+floor(T*.0)),a=step(s,pow(clamp(q,0.,1.),1.25)*1.08);vec2 k=step(vec2(.14),f)*step(f,vec2(.86));fin(mix(B,C,s*.5),a*k.x*k.y*(.35+.65*s));}` }
  };

  let G; const progs = {};
  // Un contexte perdu (veille, trop d'onglets, pilote relancé) se refait tout seul : sans cela, toutes les scènes resteraient vides jusqu'au rechargement.
  function perdu(e) { e.preventDefault(); G = null; setTimeout(() => { G = undefined; for (const k in progs) delete progs[k]; if (gl()) actives.forEach(s => s.renait()); }, 300); }
  function gl() { if (G !== undefined) return G; const c = document.createElement("canvas"); G = c.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true, powerPreference: "low-power" }); if (!G) return G = null; const b = G.createBuffer(); G.bindBuffer(G.ARRAY_BUFFER, b); G.bufferData(G.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), G.STATIC_DRAW); G.enableVertexAttribArray(0); G.vertexAttribPointer(0, 2, G.FLOAT, false, 0, 0); G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, false); c.addEventListener("webglcontextlost", perdu, { once: true }); return G; }
  // Relief d'une silhouette : on résout la forme d'une membrane gonflée, puis ses normales (x, y, hauteur), assez lisses pour porter un reflet.
  function membrane(im) { const w = 176, h = Math.round(w * im.naturalHeight / im.naturalWidth), c = new OffscreenCanvas(w, h).getContext("2d", { willReadFrequently: true }); c.imageSmoothingQuality = "high"; c.drawImage(im, 0, 0, w, h); const a = c.getImageData(0, 0, w, h).data, M = new Uint8Array(w * h), U = new Float32Array(w * h), N = new Float32Array(w * h * 4); for (let i = 0; i < M.length; i++) M[i] = a[4 * i + 3] > 110;
    for (let t = 0; t < 260; t++) for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (M[i]) U[i] += 1.9 * ((U[i - 1] + U[i + 1] + U[i - w] + U[i + w] + 1) / 4 - U[i]); }
    const Z = U.map(v => Math.sqrt(Math.max(0, v)) * 1.35), z = (x, y) => Z[Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = 4 * (y * w + x); N[i] = (z(x - 2, y) - z(x + 2, y)) / 4; N[i + 1] = (z(x, y + 2) - z(x, y - 2)) / 4; N[i + 2] = Z[y * w + x]; N[i + 3] = 1; } return [w, h, N]; }
  function prog(n) { if (progs[n]) return progs[n]; const p = G.createProgram(), s = (t, x) => { const o = G.createShader(t); G.shaderSource(o, x); G.compileShader(o); if (!G.getShaderParameter(o, G.COMPILE_STATUS)) throw Error(`scène ${n} : ${G.getShaderInfoLog(o)}`); G.attachShader(p, o); }; s(G.VERTEX_SHADER, "#version 300 es\nlayout(location=0) in vec2 a;void main(){gl_Position=vec4(a,0,1);}"); s(G.FRAGMENT_SHADER, COMMUN + SCENES[n].corps); G.linkProgram(p); const u = {}; for (const k of ["R", "T", "E", "P", "A", "B", "C", "D", "K", "Q", "I", "J"]) u[k] = G.getUniformLocation(p, k); return progs[n] = { p, u }; }

  // Toute couleur CSS (oklch, color-mix, variables imbriquées) devient trois nombres : le navigateur la résout, un pixel la lit.
  const px = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); px.canvas.width = px.canvas.height = 1;
  function rvb(c) { px.clearRect(0, 0, 1, 1); px.fillStyle = c; px.fillRect(0, 0, 1, 1); const d = px.getImageData(0, 0, 1, 1).data; return [d[0] / 255, d[1] / 255, d[2] / 255]; }
  function couleurs(el) { const s = document.createElement("i"); s.style.cssText = "display:none;transition:none"; el.append(s); const r = ["a", "b", "c", "d"].map(k => { s.style.color = `var(--vf-${k})`; return rvb(getComputedStyle(s).color); }); s.remove(); return r; }

  // Qualité : si la page ne tient pas 40 images par seconde pendant une demi-seconde, toutes les scènes perdent un quart de définition, trois fois au plus.
  const actives = new Set; let boucle = 0, dernier = 0, qualite = 1, lentes = 0, pair = 0;
  function tour(t) { boucle = 0; if (document.hidden) return; const dt = t - dernier; pair ^= 1; if (dt > 25 && dt < 400) { if (++lentes > 18 && qualite > .45) { qualite *= .75; lentes = 0; actives.forEach(s => s.vu && s.refait()); } } else lentes = Math.max(0, lentes - .5); const V = [...actives].filter(s => s.vu && !s.manuel); V.forEach((s, i) => s.avance(t, Math.min(.1, dt / 1000), V.length > 2 && i % 2 !== pair)); dernier = t; if (V.length) boucle = requestAnimationFrame(tour); }
  const relance = () => { if (!boucle && !calme.matches) { dernier = performance.now(); boucle = requestAnimationFrame(tour); } };
  document.addEventListener("visibilitychange", relance);

  const locale = u => window.OV?.locale ? OV.locale(u) : Promise.resolve(u);   // en double-clic, la jumelle de l'image (objet-vivant.js)
  function scene(T, nom, o = {}) {
    const S = SCENES[nom]; if (!S) throw Error("scène inconnue : " + nom); if (!gl()) return null;
    const c = T.getContext("2d"), s = { vu: false, pres: false, t: o.depart ?? 8 + Math.random() * 6 * !calme.matches }, main = [.5, .5, 0], cible = [.5, .5, 0]; let W = 0, H = 0, E = 1, coul, tex = null, im = null, dims = [1, 1], saute = 0, manuel = s.manuel = !!o.manuel;
    const lent = nom === "trame" || nom === "brume", imagee = nom === "mosaique" || nom === "vol" || nom === "relief", fin = imagee || nom === "trame";
    function taille() { const w = T.clientWidth, h = T.clientHeight; if (!w || !h) return false; let k = o.densite ?? Math.min(fin ? 2 : 1.5, devicePixelRatio || 1); const max = o.pixels ?? 1.3e6; if (w * h * k * k > max) k = Math.sqrt(max / w / h); if (!fin) k *= qualite; E = k; W = Math.round(w * k); H = Math.round(h * k); if (T.width !== W || T.height !== H) { T.width = W; T.height = H; } coul = couleurs(T); return true; }
    s.peint = t => { if (!G || (imagee && !tex) || (!W && !taille())) return; const { p, u } = prog(nom), cv = G.canvas; if (cv.width < W || cv.height < H) { cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); } G.viewport(0, 0, W, H); G.enable(G.SCISSOR_TEST); G.scissor(0, 0, W, H); G.clearColor(0, 0, 0, 0); G.clear(G.COLOR_BUFFER_BIT); G.useProgram(p); G.uniform2f(u.R, W, H); G.uniform1f(u.T, t); G.uniform1f(u.E, E); G.uniform3f(u.P, ...main); ["A", "B", "C", "D"].forEach((k, i) => G.uniform3f(u[k], ...coul[i])); G.uniform4f(u.K, ...S.k(o)); if (imagee) { G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, tex); G.uniform1i(u.I, 0); G.uniform2f(u.J, ...dims); } G.drawArrays(G.TRIANGLES, 0, 3); c.clearRect(0, 0, W, H); c.drawImage(cv, 0, cv.height - H, W, H, 0, 0, W, H);
      if (nom === "relief") { const k = Math.min(W / dims[0], H / dims[1]), l = dims[0] * k, m = dims[1] * k; c.globalCompositeOperation = "destination-in"; c.imageSmoothingQuality = "high"; c.drawImage(im, (W - l) / 2, (H - m) / 2, l, m); c.globalCompositeOperation = "source-over"; } if (!s.peinte) { s.peinte = true; T.dataset.peinte = ""; } };
    s.avance = (_, dt, passe) => { if (manuel) return; s.t += dt * (o.allure ?? 1); for (let i = 0; i < 3; i++) main[i] += (cible[i] - main[i]) * Math.min(1, dt * (i === 2 ? 4 : 7)); if (passe || (lent && (saute ^= 1))) return; s.peint(s.t); };
    s.regle = n => { Object.assign(o, n); if ((s.pres || manuel) && (!s.vu || calme.matches)) s.peint(s.t); }; s.pose = (x, y, z = 1) => { cible[0] = main[0] = x; cible[1] = main[1] = y; cible[2] = main[2] = z; };
    // une scène loin de l'écran ne compile ni ne peint rien : elle se prépare à un écran de distance
    s.refait = () => { if (!s.pres && !manuel) { W = 0; return; } if (taille()) s.peint(s.t); }; s.arrete = () => { actives.delete(s); ro.disconnect(); io.disconnect(); ip.disconnect(); };
    const zone = o.zone ? T.closest(o.zone) : T.parentElement, bouge = e => { if (e.pointerType === "touch" && e.type === "pointermove" && !e.isPrimary) return; const r = T.getBoundingClientRect(); cible[0] = (e.clientX - r.left) / r.width; cible[1] = 1 - (e.clientY - r.top) / r.height; if (cible[2] === 0) { main[0] = cible[0]; main[1] = cible[1]; } cible[2] = 1; };
    if (!calme.matches && !manuel) { zone.addEventListener("pointermove", bouge, { passive: true }); zone.addEventListener("pointerdown", bouge, { passive: true }); zone.addEventListener("pointerleave", () => cible[2] = 0); }
    const ro = new ResizeObserver(() => s.refait()), io = new IntersectionObserver(([e]) => { s.vu = e.isIntersecting; if (s.vu) relance(); }, { rootMargin: "80px" }), ip = new IntersectionObserver(([e]) => { if (e.isIntersecting && !s.pres) { s.pres = true; charge(); s.refait(); } }, { rootMargin: "100% 0px" }); actives.add(s); T.VIV = s;
    const charge = () => { if (!imagee || tex) return s.pret; im = new Image; im.crossOrigin = "anonymous"; return s.pret = locale(o.image).then(u => { im.src = u; return im.decode(); }).then(() => { if (!gl()) return; tex = G.createTexture(); G.bindTexture(G.TEXTURE_2D, tex); if (nom === "relief") { const [w, h, N] = membrane(im); G.texImage2D(G.TEXTURE_2D, 0, G.RGBA16F, w, h, 0, G.RGBA, G.FLOAT, N); } else G.texImage2D(G.TEXTURE_2D, 0, G.RGBA, G.RGBA, G.UNSIGNED_BYTE, im); for (const [k, v] of [[G.TEXTURE_MIN_FILTER, G.LINEAR], [G.TEXTURE_MAG_FILTER, G.LINEAR], [G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE], [G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE]]) G.texParameteri(G.TEXTURE_2D, k, v); dims = [im.naturalWidth, im.naturalHeight]; s.refait(); }); };
    s.renait = () => { tex = null; if (s.pres || manuel) { charge(); s.refait(); } }; s.pret = Promise.resolve(); if (manuel) charge(); ro.observe(T); io.observe(T); ip.observe(T);
    return s;
  }
  // La DA change : toutes les scènes relisent leurs couleurs.
  new MutationObserver(() => requestAnimationFrame(() => actives.forEach(s => s.refait()))).observe(document.documentElement, { attributes: true, attributeFilter: ["data-ov-da", "style"], subtree: false });

  /* 2. LUMIÈRE DU POINTEUR : une surface éclairée, et ses voisines, reçoivent la position dans leurs propres coordonnées ------------- */
  const CARTES = ".v,.ov-carte,.vf-carte", LUEUR = ".ov-bouton.signature,[data-lueur]"; let evt = null, touche = [];
  function eclaire() { const e = evt; evt = null; if (!e) return; const seul = e.target.closest?.(LUEUR), g = e.target.closest?.(".vf-groupe,.v-grille"), L = g ? $$(CARTES, g) : seul ? [seul] : []; touche.filter(x => !L.includes(x)).forEach(x => x.style.removeProperty("--mz")); touche = L; const R = L.map(x => x.getBoundingClientRect()); L.forEach((x, i) => { const r = R[i]; x.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px"); x.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px"); x.style.setProperty("--mz", 1); });
    const n = e.target.closest?.("[data-incline]"); if (n) { const r = n.getBoundingClientRect(), f = +n.dataset.incline || 5; n.style.setProperty("--ry", ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3) * f + "deg"); n.style.setProperty("--rx", ((e.clientY - r.top) / r.height * -2 + 1).toFixed(3) * f + "deg"); } }

  /* 3. COMMANDES ------------------------------------------------------------------------------------------------------------ */
  // Un vrai <input type=range> ; le bouton de verre montre dessous la piste agrandie, floue, teintée par ce qui est rempli.
  function curseur(e) { const i = e.querySelector("input"); if (!i || e.querySelector(".vf-prise")) return; i.insertAdjacentHTML("afterend", '<span class="vf-piste" aria-hidden="true"><i></i></span><span class="vf-prise" aria-hidden="true"><i></i></span>'); const va = () => { const p = (i.value - i.min) / (i.max - i.min || 1); e.style.setProperty("--v", p.toFixed(4)); }; i.addEventListener("input", va); va(); e.VIV = va; }
  function nombre(e, v) { const t = String(v); if (e.dataset.n === t) return; const avant = e.querySelectorAll("span[data-c]").length; e.dataset.n = t; e.setAttribute("aria-label", t); if (!e.matches("[role]")) e.setAttribute("role", "text"); const L = [...t], anciens = $$("span[data-c]", e).reverse(), neuf = L.map(c => /\d/.test(c) ? null : c); const frag = document.createDocumentFragment(), N = []; L.forEach((c, k) => { const s = document.createElement("span"); s.setAttribute("aria-hidden", "true"); if (neuf[k] !== null) { s.textContent = c; s.className = "vf-sep"; } else { s.dataset.c = c; s.className = "vf-rouleau"; const r = document.createElement("i"); r.innerHTML = "0123456789".split("").map(x => `<b>${x}</b>`).join(""); s.append(r); N.push([s, r, +c]); } frag.append(s); }); N.reverse().forEach(([s, r, c], k) => { const a = anciens[k]; r.style.setProperty("--c", a ? a.dataset.c : avant ? 0 : c); requestAnimationFrame(() => requestAnimationFrame(() => r.style.setProperty("--c", c))); }); e.replaceChildren(frag); }
  const svg = (vb, h, a = "") => `<svg viewBox="${vb}" ${a}>${h}</svg>`;
  // Traits d'un cadran ; un trait long tous les dix. v peut changer : VIV.cadran(e, { v }) rejoue la différence.
  function cadran(e, { v = 0, max = 100, traits = 72, ouvert = 236 } = {}) { let L = $$("line", e); if (!L.length) { const a0 = -90 - ouvert / 2; e.insertAdjacentHTML("afterbegin", svg("-100 -100 200 172", Array.from({ length: traits }, (_, i) => { const a = (a0 + ouvert * i / (traits - 1)) * Math.PI / 180, l = i % 12 ? 78 : 73; return `<line x1="${(Math.cos(a) * l).toFixed(2)}" y1="${(Math.sin(a) * l).toFixed(2)}" x2="${(Math.cos(a) * 92).toFixed(2)}" y2="${(Math.sin(a) * 92).toFixed(2)}"/>`; }).join(""), 'aria-hidden="true"')); L = $$("line", e); } const n = Math.round(borne(v / max) * L.length); L.forEach((l, i) => { l.classList.toggle("la", i < n); l.style.setProperty("--i", i); }); }
  function collier(e, { v = 0, max = 24, perles = 36 } = {}) { const p = borne(v / max); if (!e.querySelector("svg")) e.insertAdjacentHTML("afterbegin", svg("-60 -60 120 120", `<circle class="fil" r="50" pathLength="1"/><circle class="fait" r="50" pathLength="1" transform="rotate(-90)"/>${Array.from({ length: perles }, (_, i) => { const a = i / perles * 6.28319 - 1.5708; return `<circle class="perle" r="1.700" cx="${(Math.cos(a) * 50).toFixed(2)}" cy="${(Math.sin(a) * 50).toFixed(2)}"/>`; }).join("")}<g class="tete"><circle r="6" cy="-50"/><circle class="coeur" r="3.600" cy="-50"/></g>`, 'aria-hidden="true"')); e.style.setProperty("--p", p.toFixed(4)); $$(".perle", e).forEach((c, i) => c.classList.toggle("la", i / perles <= p)); }
  // signe par défaut ; objet si data-rendu="objet", ou dans une tuile de 40 px et plus : en couleur sur la tuile claire, en blanc sur la tuile pleine
  function icones(r) { if (!window.ICONES) return; $$("[data-icone]", r).forEach(e => { if (e.firstElementChild) return; const n = e.dataset.icone, t = e.closest(".vf-tuile"); e.innerHTML = e.dataset.rendu === "signe" || (t ? t.offsetWidth < 40 : e.dataset.rendu !== "objet") ? ICONES.svg(n) : ICONES.objet(n, "", e.dataset.matiere || (t?.matches(".pleine") ? "blanc" : "couleur")); }); }
  const geste = (e, posture = true) => { if (window.ICONES) (e.matches(".ic") ? [e] : $$(".ic", e)).forEach(x => ICONES.joue(x, { posture })); }, GESTE = "a,button,label,summary,.vf-geste";

  let branche = false;
  function demarre(r) {
    icones(r); $$(".vif .ov-bouton.signature", r).forEach(b => b.querySelector(".vf-grains") || b.insertAdjacentHTML("beforeend", '<span class="vf-grains" aria-hidden="true"></span>')); $$(".vf-pile", r).forEach(p => p.addEventListener("click", () => p.toggleAttribute("data-ouvert"))); $$(".vf-curseur", r).forEach(curseur); $$("[data-cadran]", r).forEach(e => cadran(e, JSON.parse(e.dataset.cadran))); $$("[data-collier]", r).forEach(e => collier(e, JSON.parse(e.dataset.collier)));
    $$("canvas[data-scene]", r).forEach(T => { if (!T.VIV) try { scene(T, T.dataset.scene, JSON.parse(T.dataset.options || "{}")); } catch (x) { console.error(x); } });
    if (branche) return; branche = true;
    addEventListener("pointermove", e => { if (e.pointerType === "touch") return; if (!evt) requestAnimationFrame(eclaire); evt = e; }, { passive: true });
    document.addEventListener("pointerout", e => { const n = e.target.closest?.("[data-incline]"); if (n && !n.contains(e.relatedTarget)) { n.style.removeProperty("--rx"); n.style.removeProperty("--ry"); } });
    // une icône joue son geste une fois à l'entrée du pointeur ou du focus ; au doigt, à l'appui, posture comprise
    document.addEventListener("pointerover", e => { const b = e.target.closest?.(GESTE); if (b && e.pointerType !== "touch" && !b.contains(e.relatedTarget)) geste(b, false); }, { passive: true }); document.addEventListener("focusin", e => { const b = e.target.closest?.(GESTE); if (b?.matches(":focus-visible")) geste(b, false); }); document.addEventListener("pointerdown", e => { const b = e.target.closest?.(GESTE); if (b && e.pointerType === "touch") geste(b); }, { passive: true });
    // au doigt, l'appui allume la surface touchée, le relâché l'éteint
    addEventListener("pointerdown", e => { if (e.pointerType === "touch") { evt = e; eclaire(); } }, { passive: true }); for (const n of ["pointerup", "pointercancel"]) addEventListener(n, e => { if (e.pointerType === "touch") { touche.forEach(x => x.style.removeProperty("--mz")); touche = []; } }, { passive: true });
    // une vidéo de fond ne joue que visible, jamais en mouvement réduit
    const io = new IntersectionObserver(E => E.forEach(({ target: v, isIntersecting: i }) => i && !calme.matches ? v.play().catch(() => {}) : v.pause())); $$("video[data-fond]", r).forEach(v => { v.muted = true; v.loop = true; v.playsInline = true; io.observe(v); });
  }
  window.VIV = { demarre, scene, icones, geste, nombre, cadran, collier, couleurs, SCENES: Object.keys(SCENES), refait: () => actives.forEach(s => s.refait()) };
})();
