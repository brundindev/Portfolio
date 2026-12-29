export const PANTALLA = `#version 300 es
void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`;

// Física: cada píxel es una partícula. Muelle hacia su destino, remolinos al viajar, y el cursor que las aparta.
export const FISICA = `#version 300 es
precision highp float;precision highp sampler2D;
layout(location=0) out vec4 oP;layout(location=1) out vec4 oV;layout(location=2) out vec4 oC;
uniform sampler2D tP,tV,tC,pA,pB,cA,cB;uniform float P,dt,t,F,V,onda,salto,fase;uniform vec3 ro,rd,oc,cP,cR,cU,cF;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 rizo(vec3 p){vec3 a=p*1.7+t*.35;return vec3(sin(a.y+cos(a.z*1.3))-cos(a.z*.8+a.x),sin(a.z+cos(a.x*1.1))-cos(a.x*.9+a.y),sin(a.x+cos(a.y*1.2))-cos(a.y*.7+a.z));}
void main(){ivec2 i=ivec2(gl_FragCoord.xy);vec2 u=gl_FragCoord.xy/float(textureSize(tP,0).x);float s=h(u*91.7),s2=h(u.yx*57.3+3.);
 vec4 p0=texelFetch(tP,i,0);vec3 p=p0.xyz,v=texelFetch(tV,i,0).xyz;vec4 c=texelFetch(tC,i,0);
 float sale=.06+.88*(u.y*.55+s*.45);bool b=P>=sale;vec4 q=b?texelFetch(pB,i,0):texelFetch(pA,i,0);vec4 k=b?texelFetch(cB,i,0):texelFetch(cA,i,0);
 float s3=h(u*33.1+9.);
 if(s3<salto){ // hiperespacio: van con la cámara mientras se salta de un sitio a otro
  float d=fract(s+fase)*57.+.6,a=s2*6.2832,r=2.6+11.*h(u*71.3+5.);
  oP=vec4(cP+cF*d+(cR*cos(a)+cU*sin(a))*r,s);oV=vec4(0.,0.,0.,3.);oC=mix(c,k,.08);return;}
 if(q.w>0.){vec2 o=q.xz-vec2(0.,-532.);float a=t*q.w,cs=cos(a),sn=sin(a);q.xz=vec2(cs*o.x-sn*o.y,sn*o.x+cs*o.y)+vec2(0.,-532.);}
 vec3 d=q.xyz-p;float l=length(d);float lejos=smoothstep(.4,6.,l);
 vec3 a=d*(60.+34.*s)/(1.+min(l,35.)*.17);
 a+=rizo(p*.42)*(lejos*30.+.07+V*2.5)*(.4+s2);
 vec3 w=p-ro;float z=dot(w,rd);vec3 pe=w-rd*z;float rr=length(pe)+1e-4;float R=.055*z+.35;
 if(z>0.&&F>.004)a+=(pe/rr*1.5+cross(rd,pe/rr)*1.1)*F*90.*exp(-rr*rr/(R*R))*step(z,26.);
 if(onda<2.){vec3 e=p-oc;float le=length(e)+.01;a+=e/le*exp(-pow((le-onda*17.)*.75,2.))*150.*exp(-onda*2.4);}
 v=(v+a*dt)*exp(-dt*mix(10.5,3.4,lejos));p+=v*dt;
 oP=vec4(p,s);oV=vec4(v,l);oC=mix(c,k,1.-exp(-dt*3.6));}`;

export const PUNTO = `#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D tP,tV,tC;uniform int lado,cada;uniform float asp,T,H,tam,op,foco;uniform vec3 tinta,cP,cR,cU,cF;out vec4 c;
void main(){int n=gl_VertexID*cada+(cada>1?(gl_VertexID/5)%cada:0);ivec2 i=ivec2(n%lado,n/lado);vec4 p=texelFetch(tP,i,0),k=texelFetch(tC,i,0);
 vec3 w=p.xyz-cP;float z=dot(w,cF);gl_Position=vec4(dot(w,cR)/(T*asp),dot(w,cU)/T,0.,z);
 if(z<.15){gl_PointSize=1.;gl_Position=vec4(2.,2.,2.,1.);c=vec4(0.);return;}
 float px=H/z,des=clamp((foco*.42-z)/(foco*.42),0.,1.);float s=tam*px,b=clamp(s+des*des*px*.10,1.,46.);float viaja=smoothstep(.6,7.,texelFetch(tV,i,0).w);
 gl_PointSize=b;float a=op*clamp(s*s/(b*b),.018,1.)*mix(1.,.62,viaja)*smoothstep(75.,34.,z);c=vec4(mix(tinta,k.rgb,k.a),a);}`;
export const COLOR = `#version 300 es
precision highp float;in vec4 c;out vec4 o;
void main(){float a=c.a*smoothstep(.5,.36,length(gl_PointCoord-.5));if(a<.004)discard;o=vec4(c.rgb*a,a);}`;
