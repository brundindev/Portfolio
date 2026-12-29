import { menu, $, $$, d, icono, rico, fuera, actividad, bucle, programa, calidad, selector, clamp, lerp, calma } from "../comun/base.js";

$("#app").innerHTML = `
<header class="barra">
  <a class="marca" href="#inicio">brundindev</a>
  <nav aria-label="Principal"><a href="#presentacion">Presentación</a><a href="#proyectos">Proyectos</a><a href="#sobre-mi">Sobre mí</a><a href="#curriculum">Currículum</a></nav>
  <p class="hora" aria-hidden="true"><b>07:10</b> Alicante</p>
</header>
<main>
  <section id="inicio" data-d="0">
    <h1><span class="oculto">¡Hola! Soy BRUNDINDEV</span><span aria-hidden="true">¡Hola! 👋🏻 Soy</span></h1>
    <p class="rol"><span class="oculto">${d.roles.join(", ")}</span><span aria-hidden="true" class="gira">${d.roles.map((r, i) => `<i${i ? "" : ' class="on"'}>${r}</i>`).join("")}</span></p>
  </section>

  <section id="presentacion" data-d="1">
    <h2>Permíteme presentarme</h2>
    <div class="prosa">${d.presentacion.map((p) => `<p>${rico(p)}</p>`).join("")}</div>
  </section>

  <section id="proyectos" data-d="2">
    <div class="cab"><h2>Mis proyectos recientes</h2><p>Aquí hay algunos proyectos en los que he trabajado recientemente.</p></div>
    <ol class="postales">${d.proyectos.map((p, i) => `
      <li style="--i:${i};--c:${p.color}"><article>
        <figure><img src="${p.img}" alt="Captura de ${p.titulo}" width="500" height="500" loading="lazy" decoding="async"></figure>
        <div class="txt"><h3>${p.titulo}</h3><p>${p.texto}</p>
          <p class="enlaces"><a class="btn" href="${p.demo}" ${fuera}>Demo</a><a href="${p.github}" ${fuera}>${icono("github")} GitHub</a></p></div>
      </article></li>`).join("")}</ol>
  </section>

  <section id="sobre-mi" data-d="3">
    <h2>Conoce quien soy</h2>
    <div class="dos"><div class="prosa">${d.sobreMi.map((p) => `<p>${rico(p)}</p>`).join("")}</div>
      <div><p>${d.aficionesIntro}</p><ul class="aficiones">${d.aficiones.map((a) => `<li>${a}</li>`).join("")}</ul></div></div>
    <blockquote>“${d.cita}”<footer>brundindev</footer></blockquote>
    <h3 class="sub">Habilidades profesionales</h3>
    <ul class="tec">${d.habilidades.map(([i, n]) => `<li>${icono(i)}${n}</li>`).join("")}</ul>
    <h3 class="sub">Herramientas que uso</h3>
    <ul class="tec">${d.herramientas.map(([i, n]) => `<li>${icono(i)}${n}</li>`).join("")}</ul>
  </section>

  <section id="curriculum" data-d="3.6">
    <div class="cab"><h2>Currículum</h2><a class="btn claro" href="${d.cv}" download>Descargar CV</a></div>
    <div class="cv">
      <h3>Experiencia laboral</h3>
      <div><h4>${d.experiencia.empresa}</h4><p class="meta">${d.experiencia.puesto}. ${d.experiencia.fecha}. ${d.experiencia.lugar}</p><p>${d.experiencia.texto}</p>
        <p class="meta">Conocimientos adquiridos</p><ul class="lista">${d.experiencia.aprendido.map((x) => `<li>${x}</li>`).join("")}</ul><p>${d.experiencia.cierre}</p></div>
      <h3>Educación</h3>
      <div class="edu">${d.educacion.map(([c, t, f, l]) => `<div><h4>${c}</h4><p>${t}</p><p class="meta">${f}. ${l}</p></div>`).join("")}</div>
      <h3>Skills técnicas</h3>
      <dl>${d.tecnicas.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section id="contacto" data-d="4">
    <div id="cielo" hidden><h2>Días que codifico</h2><div class="estrellas" role="img"></div><p class="total"></p></div>
    <div class="fin"><h2>Encuéntrame en</h2><p>Siéntete libre de conectar conmigo</p>
      <ul class="redes">${d.redes.map(([i, n, u]) => `<li><a href="${u}" ${fuera}>${icono(i)}${n}</a></li>`).join("")}</ul></div>
    <footer class="pie"><span>Designed and Developed by @brundindev</span><a href="${d.repo}" ${fuera}>Código de esta web</a><span>Copyright © ${new Date().getFullYear()} BD</span></footer>
  </section>
</main>`;
selector(1); menu($(".barra"));

// ---------- roles
const gira = $$(".gira i"); let g = 0;
if (!calma.matches) setInterval(() => { gira[g].className = "fuera"; g = (g + 1) % gira.length; gira[g].className = "on"; }, 2600);

// ---------- estrellas = días con commits
actividad().then((dias) => {
  if (!dias) return;
  const total = dias.reduce((s, x) => s + x.n, 0), off = new Date(dias[0].fecha + "T00:00Z").getUTCDay();
  const caja = $(".estrellas");
  caja.setAttribute("aria-label", `${total} contribuciones en GitHub en el último año`);
  caja.innerHTML = dias.map((x, i) => {
    const r = Math.sin(i * 91.7) * 43758.5, a = r - Math.floor(r), k = i + off;
    return `<i class="n${x.nivel}" title="${x.fecha}: ${x.n}" style="left:${((Math.floor(k / 7) + 0.2 + a * 0.6) / 53.6 * 100).toFixed(2)}%;top:${(((k % 7) + 0.2 + ((a * 7) % 1) * 0.6) / 7 * 100).toFixed(2)}%;animation-delay:${(-a * 5).toFixed(1)}s"></i>`;
  }).join("");
  $(".total").textContent = `Cada estrella es un día. ${total} contribuciones en el último año.`;
  $("#cielo").hidden = false; medir();
});

// ---------- hora del día según el scroll
const secs = $$("section[data-d]"), horas = [[0, 7.17], [1, 12.5], [2, 19.2], [3, 21.1], [3.6, 22.8], [4, 24.6]];
let paradas = [];
// altura del horizonte: la cámara mira al cielo mientras se lee y vuelve al mar entre medias
const mirada = [[0, 0.4], [1, -0.3], [2, 0.18], [2.5, -0.1], [3, -0.3], [3.6, -0.3], [4, 0.2]];
function medir() {
  const vh = innerHeight; paradas = [];
  for (const s of secs) {
    const r = s.getBoundingClientRect(), y = r.top + scrollY, v = +s.dataset.d;
    paradas.push([Math.max(0, y - vh * 0.35), v], [Math.max(0, y + r.height - vh * 1.1), v]);
  }
  paradas[0][0] = 0;
}
function interp(t, x) {
  for (let i = 1; i < t.length; i++) if (x < t[i][0]) { const [a, va] = t[i - 1], [b, vb] = t[i]; return b > a ? lerp(va, vb, clamp((x - a) / (b - a))) : vb; }
  return t.at(-1)[1];
}

// ---------- mar
const FS = `precision highp float;
uniform vec2 R,M; uniform float T,D,H,N,P,G; uniform sampler2D S;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 k(vec3 a,vec3 b,vec3 c,vec3 d,vec3 e){return D<1.?mix(a,b,D):D<2.?mix(b,c,D-1.):D<3.?mix(c,d,D-2.):mix(d,e,min(D-3.,1.));}
vec2 sol(){float a=R.x/R.y;return D<1.?mix(vec2(.16*a,.10),vec2(.30*a,1.24),D):D<2.?mix(vec2(.30*a,1.24),vec2(-.24*a,.25),D-1.):mix(vec2(-.24*a,.25),vec2(-.34*a,-.14),D-2.);}
vec2 luna(){float a=R.x/R.y;return a<.8?vec2(.3*a,1.22-.72*max(D-3.6,0.)):mix(vec2(-.30*a,.75),vec2(.36*a,.68),smoothstep(3.65,3.95,D));}
float monte(float x){float a=R.x/R.y,q=(x-.30*a)/min(1.,a*.8);
 float m=.17*smoothstep(-.42,-.02,q)*smoothstep(.17,.09,q)+.05*smoothstep(-.8,-.2,q)*smoothstep(.7,.1,q);
 m+=(noise(vec2(q*26.,3.))-.5)*.022*smoothstep(0.,.05,m);
 m+=.022*step(abs(q+.005),.045)+.016*step(abs(q-.03),.010)+.012*step(abs(q+.075),.022);
 return m;}
vec3 arriba(vec2 p){
 float y=max(p.y,0.),a=R.x/R.y;
 vec3 z=k(vec3(.40,.60,.78),vec3(.33,.68,.93),vec3(.33,.52,.76),vec3(.17,.12,.33),vec3(.020,.035,.115));
 vec3 h=k(vec3(1.,.77,.62),vec3(.80,.94,.98),vec3(1.,.74,.42),vec3(.78,.27,.31),vec3(.07,.11,.27));
 vec3 c=mix(h,z,smoothstep(-.08,.62,y));
 vec2 s=sol();float l=length(p-s);
 vec3 sc=k(vec3(1.,.93,.80),vec3(1.),vec3(1.,.90,.66),vec3(1.,.55,.36),vec3(0.));
 float f=1.-smoothstep(2.9,3.3,D);
 c+=sc*(.34*exp(-l*4.2)+.18*exp(-l*13.))*f; c=mix(c,sc,smoothstep(.066,.0625,l)*f);
 float noche=smoothstep(2.7,3.8,D);
 vec2 lu=luna();float b=length(p-lu);c+=noche*vec3(.35,.42,.6)*.25*exp(-b*7.);
 c=mix(c,vec3(.95,.95,.90)-.09*noise(p*46.),noche*smoothstep(.040,.0375,b));
 float n=noise(vec2(p.x*1.6-T*.012,y*7.))*.6+noise(vec2(p.x*4.-T*.02,y*17.))*.4;
 c=mix(c,mix(h,vec3(1.),.45),smoothstep(.56,.86,n)*.55*smoothstep(.02,.2,y)*(1.-noche*.93));
 float m=monte(p.x);
 if(y<m){vec3 r=mix(h*.62,vec3(.04,.09,.20),.52+.3*noche);r=mix(r,h,.24*(1.-y/.2)*(1.-noche));
  vec2 g=vec2(p.x*88.,y*105.);float w=step(.80,hash(floor(g)))*step(abs(fract(g.x)-.5),.20)*step(abs(fract(g.y)-.5),.22)*step(y,m-.012)*smoothstep(.13,.0,y);
  r+=noche*w*vec3(1.,.76,.40); c=r;}
 float an=.94*a, al=an*P; vec2 q=vec2(p.x/an+.5,(p.y+N*al)/al);
 if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&N<1.){float t=texture2D(S,q).a;c=mix(c,mix(vec3(.035,.13,.27),vec3(.075,.24,.42),q.y),t);}
 return c;}
void main(){
 vec2 f=gl_FragCoord.xy/R.y;float a=R.x/R.y;vec2 p=vec2(f.x-.5*a,f.y-H);vec3 c;
 if(p.y>=0.)c=arriba(p);
 else{
  float e=-p.y/max(H,.05),z=1./(e+.045);
  vec2 w=vec2(p.x*z*5.,z*7.);
  float n1=noise(w+vec2(T*.35,T*.9)),n2=noise(w*2.1+vec2(-T*.5,T*1.1)),n3=noise(w*4.3+vec2(T*.7,-T*.6));
  float o=n1*.55+n2*.3+n3*.15;
  vec2 r=p-vec2(M.x*a*.5,M.y*.5+.5-H);r.y*=2.6;float l=length(r),an=sin(l*70.-T*7.)*exp(-l*9.)*G*step(M.y*.5+.5,H+.02);
  float dx=(n2-.5)*.10*e+an*.02,dy=(o-.5)*.36*e+an*.06;
  vec3 q=arriba(vec2(p.x+dx,max(-p.y*1.12+dy,.0015)));
  vec3 h=k(vec3(.05,.27,.38),vec3(.0,.42,.56),vec3(.04,.25,.38),vec3(.10,.09,.24),vec3(.012,.03,.09));
  c=mix(q,h,clamp(.30+.62*e+(o-.5)*.45,0.,.93));
  vec2 s=sol();float noche=smoothstep(3.,3.8,D);
  float col=exp(-abs(p.x+dx*2.-s.x)/(.035+e*.20))*(1.-smoothstep(2.8,3.2,D))+noche*.55*exp(-abs(p.x+dx*2.-luna().x)/(.02+e*.12));
  c+=mix(vec3(1.,.86,.62),vec3(.75,.82,1.),noche)*smoothstep(.56,.80,o+.07*(1.-e))*col*.95;
  c+=vec3(1.)*smoothstep(.70,.84,o)*.12*(1.-noche)*e;
  c=mix(c,k(vec3(1.,.77,.62),vec3(.80,.94,.98),vec3(1.,.74,.42),vec3(.78,.27,.31),vec3(.07,.11,.27)),.38*smoothstep(.05,0.,e));
 }
 c+=(hash(gl_FragCoord.xy+fract(T))-.5)*.012;
 gl_FragColor=vec4(c,1.);}`;

const lienzo = $("#mar"), gl = lienzo.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
let u, q = 1;
const talla = () => {
  const e = Math.min(devicePixelRatio || 1, 1.5) * q;
  lienzo.width = Math.round(innerWidth * e); lienzo.height = Math.round(lienzo.clientHeight * e);
  gl?.viewport(0, 0, lienzo.width, lienzo.height); medir();
};
async function nombre() {
  await document.fonts.load('900 200px "Mona"');
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.width = 2048; const f = (t) => { x.font = `900 ${t}px Mona`; x.fontStretch = "expanded"; x.letterSpacing = `${-t * 0.03}px`; };
  f(200); const px = 200 * 2020 / x.measureText("BRUNDINDEV").width;
  f(px); const m = x.measureText("BRUNDINDEV"); c.height = Math.ceil(m.actualBoundingBoxAscent) + 6;
  f(px); x.fillStyle = "#fff"; x.fillText("BRUNDINDEV", 14, c.height - 2);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  return c.height / c.width;
}
if (gl) {
  ({ u } = programa(gl, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}", FS));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const aspecto = await nombre();
  talla(); addEventListener("resize", talla);
  let sy = scrollY, hz = 0.4, mx = 0, my = -1, tx = 0, ty = -1, fuerza = 0;
  addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth * 2 - 1; ty = 1 - e.clientY / innerHeight * 2; fuerza = 1; }, { passive: true });
  const cal = calidad(1, 0.45, (v) => { q = v; talla(); }), hora = $(".hora b"); let ultima = "", tono = "";
  bucle((t, dt) => {
    cal(dt);
    const s = 1 - Math.exp(-dt * 9);
    sy = lerp(sy, scrollY, s); mx = lerp(mx, tx, s); my = lerp(my, ty, s); fuerza *= Math.exp(-dt * 0.8);
    const D = interp(paradas, sy), entrada = calma.matches ? 0 : Math.pow(1 - clamp((t - t0) / 1.8), 3);
    hz = lerp(hz, interp(mirada, D), s);
    gl.uniform2f(u.R, lienzo.width, lienzo.height); gl.uniform2f(u.M, mx, my);
    gl.uniform1f(u.T, t % 1000); gl.uniform1f(u.D, D); gl.uniform1f(u.H, hz); gl.uniform1f(u.P, aspecto);
    gl.uniform1f(u.N, Math.max(entrada, 0.03 + sy / innerHeight * 1.9)); gl.uniform1f(u.G, fuerza);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const hh = interp(horas, D), txt = `${String(Math.floor(hh) % 24).padStart(2, "0")}:${String(Math.floor(hh % 1 * 60)).padStart(2, "0")}`;
    if (txt !== ultima) hora.textContent = ultima = txt;
    const n = D > 2.55 ? "noche" : "dia"; if (n !== tono) document.documentElement.dataset.tono = tono = n;
  });
}
var t0 = performance.now() / 1000;
