// A parametric trefoil. Each ring uses the local tangent and a rotating elliptical section.
const vertex = `#version 300 es
precision highp float;
uniform vec4 pose;
out vec3 normal;
out vec3 point;
out vec2 uv;
const float tau=6.283185307;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 curve(float t){
 float r=1.72+.66*cos(3.*t);
 return vec3(r*cos(2.*t),r*sin(2.*t),.89*sin(3.*t));
}
vec3 at(float t,float v){
 vec3 c=curve(t);
 vec3 tangent=normalize(curve(t+.001)-curve(t-.001));
 vec3 b=normalize(cross(tangent,vec3(0,0,1)));
 vec3 n=cross(tangent,b);
 vec2 q=turn(3.*t+.45*sin(pose.x)) * vec2(.82*cos(v),.46*sin(v));
 vec3 p=c+b*q.x+n*q.y;
 p.yz=turn(.23+.19*sin(pose.x*.7)+pose.z)*p.yz;
 p.xz=turn(.21*cos(pose.x*.83)+pose.y)*p.xz;
 p.xy=turn(1.24+pose.x*.21+pose.w)*p.xy;
 return p;
}
void main(){
 float t=float(gl_VertexID/97)*tau/360.;
 float v=float(gl_VertexID%97)*tau/96.;
 point=at(t,v);
 normal=normalize(cross(at(t+.002,v)-at(t-.002,v),at(t,v+.002)-at(t,v-.002)));
 uv=vec2(t,v);
 gl_Position=vec4(point.xy/3.55,-point.z*.18,1.-.048*point.z);
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 point;
in vec2 uv;
out vec4 color;
uniform vec4 pose;
float band(float a,float w){return exp(-a*a/(w*w));}
void main(){
 vec3 n=normalize(normal);
 vec3 eye=normalize(vec3(-point.xy*.048,1.-point.z*.048));
 if(dot(n,eye)<0.)n=-n;
 vec3 r=reflect(-eye,n);
 float rim=1.-dot(eye,n);
 float u=r.y*.65+r.x*.25+.25*sin(r.z*3.+uv.x*3.+pose.x*.3);
 float l=.5+.5*cos(uv.x*3.+n.x*2.+n.z+pose.x*.4);
 vec3 tint=mix(vec3(.08,.39,1.),vec3(.63,.33,1.),l);
 tint=mix(tint,vec3(1.,.58,.38),smoothstep(.38,.97,n.x*.68-point.y*.21));
 vec3 c=vec3(.018,.026,.065)+tint*(.09+.36*pow(rim,1.4));
 c+=tint*(.84*band(u-.2,.28)+.7*band(u+.54,.12));
 c+=mix(tint,vec3(.86,.94,1.),.78)*(band(u-.38,.115)+.56*band(u+.67,.04));
 c+=vec3(.76,.86,1.)*(.6*band(u-.34,.026)+.54*band(u+.21,.013)+.42*band(u+.83,.015));
 c+=vec3(.86,.91,1.)*pow(rim,4.)*.9;
 float groove=uv.y*96.+uv.x*12.;
 c*=1.+(.067*cos(groove)+.035*cos(2.*groove))*(1.-smoothstep(1.,3.,fwidth(groove)));
 c*=.77+.23*smoothstep(-1.4,.6,point.z);
 color=vec4(c,1.);
}`;

export function sculpture(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return;
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const loc = gl.getUniformLocation(program, "pose");
  const indices = [];
  for (let i = 0; i < 360; i++)
    for (let j = 0; j < 96; j++) {
      const a = i * 97 + j;
      indices.push(a, a + 97, a + 1, a + 1, a + 97, a + 98);
    }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ELEMENT_ARRAY_BUFFER,
    new Uint16Array(indices),
    gl.STATIC_DRAW,
  );
  gl.enable(gl.DEPTH_TEST);
  const size = () => {
    const w = Math.min(Math.round(canvas.clientWidth * devicePixelRatio), 1250);
    canvas.width = canvas.height = w;
    gl.viewport(0, 0, w, w);
  };
  size();
  const resize = new ResizeObserver(size);
  resize.observe(canvas);
  let frame = 0,
    visible = true,
    running = false,
    last = 0,
    time = 0,
    x = 0,
    y = 0,
    dx = 0,
    dy = 0;
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse") {
      dx = (e.clientX / innerWidth - 0.5) * 0.86;
      dy = (e.clientY / innerHeight - 0.5) * 0.68;
    }
  };
  const draw = (now: number) => {
    if (!running || !visible || document.hidden) return;
    frame = requestAnimationFrame(draw);
    if (now - last < 23) return;
    time += Math.min(65, now - last) * 0.00065;
    last = now;
    x += (dx - x) * 0.062;
    y += (dy - y) * 0.062;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(loc, time, x, y, (scrollY / innerHeight) * 1.45);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    if (!canvas.hasAttribute("data-active")) {
      canvas.toggleAttribute("data-active", true);
      canvas.style.opacity = "1";
    }
  };
  function wake() {
    cancelAnimationFrame(frame);
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }
  const obs = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    wake();
  });
  obs.observe(canvas);
  window.addEventListener("pointermove", move);
  document.addEventListener("visibilitychange", wake);
  return {
    play(on: boolean) {
      running = on;
      if (!on) {
        canvas.toggleAttribute("data-active", false);
        canvas.style.opacity = "0";
      }
      wake();
    },
    destroy() {
      running = false;
      cancelAnimationFrame(frame);
      obs.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", wake);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
