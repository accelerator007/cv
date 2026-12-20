import {
  WebGLRenderer,
  OrthographicCamera,
  Scene,
  Group,
  Mesh,
  Material,
  MeshStandardMaterial,
  ShaderMaterial,
  Vector3,
  Box3,
  DoubleSide,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Softbox lighting in view space. No environment texture, transmission pass or post-processing.
const vertexShader = `
varying vec3 N,P;
void main(){
vec4 p=modelViewMatrix*vec4(position,1.);
N=normalMatrix*normal; P=p.xyz;
gl_Position=projectionMatrix*p;
}`;
const fragmentShader = `
varying vec3 N,P;
uniform vec3 base;
uniform float metal,glow,t,hero,blue,detail,focus,blueprint;
float band(float x,float s){return exp(-x*x/(s*s));}
void main(){
vec3 n=normalize(N);if(n.z<0.)n=-n;
vec3 r=reflect(vec3(0.,0.,-1.),n);
float f=pow(1.-abs(n.z),2.);
float y=r.y+.48*r.x+.19*P.x+.26*P.y+.18*sin(t*.75);
float window=band(y-.22,.22)+.74*band(y+.6,.092)+.34*band(y-.89,.055);
vec3 light=vec3(.38+.49*max(0.,dot(n,normalize(vec3(-.55,.75,.62))))+.17*max(0.,n.x));
vec3 c=base*light+vec3(.43,.56,.81)*f*.33+(.032+metal*.34)*window;
c+=glow*base*.58;
if(hero>.5){
 float v=r.x*.57+r.y*.75+P.x*.18+P.y*.34+.23*cos(t*.72);
 vec3 titanium=mix(vec3(.32,.36,.48),vec3(.94,.98,1.),.5+.5*sin(5.*v+.55));
 vec3 glass=mix(vec3(.055,.13,.52),vec3(.29,.75,1.),.5+.5*cos(v*5.8));
 glass=mix(glass,vec3(.51,.24,.95),smoothstep(.2,.82,v));
 c=mix(titanium,glass,blue)*(.62+.35*n.z);
 c+=vec3(.72,.87,1.)*(.41*band(v+.31,.17)+.36*band(v-.64,.088)+.38*band(v+.9,.05));
 c+=mix(vec3(.38,.26,.86),vec3(.31,.77,1.),.5+.5*r.x)*f*.54;
 c+=detail*(vec3(.61,.86,1.)*(.32*band(v-.3,.021)+.24*band(v+.79,.012))+.013*sin(P.y*640.));
 c+=vec3(.51,.7,1.)*band(P.x+P.y*.4+4.-t*6.,.48);
 c+=detail*vec3(.22,.32,.51)*band(v-.58*sin(.62*t),.045);
 c+=vec3(.56,.8,1.)*(.28*band(v+.16*sin(.8*t)-.33,.025)+.13*f);
 c=mix(c,vec3(.77,.86,1.),.18*focus);
}
c+=vec3(.14,.52,.36)*focus*(1.-hero)*(.87+.13*cos(t*4.));
if(hero<.5) c+=vec3(.09,.14,.19)*band(y-.48,.09)*detail;
if(blueprint>.001){
 vec2 uv=P.xy*5.;
 vec2 g=abs(fract(uv-.5)-.5)/max(fwidth(uv),vec2(.001));
 float line=1.-smoothstep(.25,1.25,min(g.x,g.y));
 vec3 ink=vec3(.012,.10,.23)+vec3(.17,.64,.88)*(.13*line+.21*n.y+.31*glow+.47*focus+f+.38*length(fwidth(n)));
 c=mix(c,ink,blueprint);
}
gl_FragColor=vec4(c,1.-.12*blue*hero);
}`;
export async function loadModel(key: string) {
  const res = await fetch("/models/" + key + ".glb.gz");
  if (!res.ok) throw Error(key);
  let buf = await res.arrayBuffer();
  if (new Uint8Array(buf)[0] === 31)
    buf = await new Response(
      new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer();
  const obj = (await new GLTFLoader().parseAsync(buf, "")).scene;
  const box = new Box3().setFromObject(obj),
    center = box.getCenter(new Vector3()),
    size = box.getSize(new Vector3());
  obj.position.sub(center);
  const holder = new Group();
  holder.add(obj);
  holder.scale.setScalar(
    (key === "aa" ? 5.32 : key === "trap" ? 2.97 : 5.05) /
      Math.max(size.x, size.y, size.z),
  );
  const meshes: Mesh[] = [];
  const old = new Set<Material>();
  const blueprint = { value: 0 },
    clock = { value: 0 },
    detail = { value: 1 };
  obj.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    meshes.push(node);
    const mat = node.material as MeshStandardMaterial;
    old.add(mat);
    node.userData.origin = node.position.clone();
    const blue = /blue|indigo/.test(mat.name);
    node.material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: key === "aa" && blue,
      side: DoubleSide,
      uniforms: {
        base: { value: mat.color.clone().convertLinearToSRGB() },
        metal: { value: mat.metalness },
        glow: { value: +/ice|mint|uv/.test(mat.name) },
        hero: { value: +(key === "aa") },
        blue: { value: +blue },
        blueprint,
        t: clock,
        detail,
        focus: { value: 0 },
      },
    });
  });
  old.forEach((m) => m.dispose());
  const sensors =
    key === "cor"
      ? ["height", "scale", "thermal", "pulse", "pad"].map((name) =>
          holder.getObjectByName(name),
        )
      : [];
  return {
    blueprint,
    explode: 0,
    baseScale: holder.scale.x,
    holder,
    meshes,
    clock,
    detail,
    sensors,
  };
}
type Model = Awaited<ReturnType<typeof loadModel>>;
export function pose(
  model: Model,
  key: string,
  t: number,
  x: number,
  y: number,
  s: number,
  index: number,
  tier: number,
) {
  const { holder, meshes, clock, detail } = model;
  const spread = model.explode;
  holder.scale.setScalar(model.baseScale * (1 - 0.2 * spread));
  clock.value = t;
  detail.value = tier > 1 ? 1 : 0;
  holder.rotation.set(0.17, 0.32 + 0.13 * Math.sin(t * 0.65) + x * 0.3, 0);
  holder.position.set(0, 0.055 * Math.sin(t * 1.4), 0);
  if (key === "aa")
    holder.rotation.set(
      -0.12 + 0.09 * Math.cos(t * 0.89) + y * 0.24,
      -0.29 +
        0.16 * Math.sin(t * 0.83) +
        x * 0.5 +
        s * 0.4 -
        0.55 * Math.exp(-4 * t),
      0.036 * Math.sin(t * 0.72) + x * 0.065,
    );
  if (key === "drone") {
    holder.rotation.set(
      0.25 + 0.065 * Math.cos(t),
      -0.5 + 0.28 * Math.sin(t * 0.53) + x * 0.25,
      0.045 * Math.sin(t * 1.4) + 0.11 * Math.sin(s * 6.28),
    );
    holder.position.x = 0.42 * Math.sin((s - 0.5) * 3.14);
    holder.position.y += 0.28 * Math.sin(s * 3.14);
  }
  if (key === "cor")
    holder.rotation.set(
      0.16,
      -0.42 + 0.8 * s + x * 0.22 + 0.06 * Math.sin(t),
      0,
    );
  holder.rotation.y +=
    (key === "cor" ? -0.85 - holder.rotation.y : -0.28) * spread;
  for (const m of meshes) {
    const q = m.userData.origin;
    if (key === "trap" && m.name.startsWith("part"))
      m.visible =
        tier > 1 ||
        m.geometry.attributes.position.count > 300 ||
        m.name.length === 5;
    if (key === "cor" && m.name.startsWith("voice"))
      m.visible = tier > 1 || Math.abs(Math.round(q.x / 0.064)) % 2 === 0;
    if (key === "aa")
      m.position.x =
        q.x +
        (m.name.startsWith("alpha") ? -1 : 1) *
          Math.pow(Math.max(0, 1 - t / 0.92), 3) *
          2;
    if (m.name.startsWith("rotor"))
      m.rotation.y = t * 18 * (q.x * q.z < 0 ? -1 : 1);
    if (key === "drone") {
      m.position.y =
        q.y +
        spread *
          (m.name.startsWith("rotor")
            ? 1.25
            : /^(motor|axle|band)/.test(m.name)
              ? 0.64
              : /^(leg|foot)/.test(m.name)
                ? -0.58
                : m.name.startsWith("magnet")
                  ? -0.45
                  : 0);
    }
    if (m.name.startsWith("load"))
      m.position.y = q.y - 1.4 * spread - 0.23 * Math.max(0, 1 - s * 4);
    if (m.name.startsWith("part")) {
      const id = +m.name[4];
      m.position.y = q.y + (2.5 - id) * (0.07 + 0.13 * s + 0.5 * spread);
      (m.material as ShaderMaterial).uniforms.focus.value = +(id === index);
    }
    if (key === "cor") {
      m.position.copy(q);
      if (/^(height|arch)/.test(m.name)) m.position.y += 0.55 * spread;
      if (/^(plinth|foot|scale)/.test(m.name)) m.position.y -= 0.54 * spread;
      if (/^(column|edge|mast)/.test(m.name)) m.position.z -= 1.15 * spread;
      if (
        /^(bezel|display|thermal|blink|ear|face|mask|smile|voice)/.test(m.name)
      )
        m.position.z += spread;
      if (/^(tray|ecg|pad|pulse)/.test(m.name)) {
        m.position.z += 1.5 * spread;
        m.position.y -= 0.48 * spread;
      }
      if (/^(blink|ear|face|mask|smile)/.test(m.name)) {
        m.position.x = q.x + 0.052 * Math.sin(t * 0.93) + 0.045 * (index - 2);
        m.position.y = q.y + 0.035 * Math.sin(t * 1.7);
      }
      if (m.name.startsWith("smile"))
        m.position.y +=
          (0.12 + index * 0.025) * Math.abs(q.x) * Math.sin(t * 2.3);
      if (m.name.startsWith("blink"))
        m.scale.y = 1 - 0.88 * Math.pow(Math.max(0, Math.cos(t * 2)), 90);
      if (m.name.startsWith("voice"))
        m.scale.y = 0.75 + 0.35 * Math.sin(t * 5 + q.x * 22);
      (m.material as ShaderMaterial).uniforms.focus.value = +m.name.startsWith(
        ["height", "scale", "thermal", "pulse", "pad"][index] || "none",
      );
    }
  }
}
export function studio(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const camera = new OrthographicCamera(-3, 3, 3, -3, 0.01, 40);
  camera.position.z = 10;
  const scene = new Scene();
  let current: Group | undefined;
  return {
    renderer,
    draw(model: Model) {
      if (model.holder !== current) {
        scene.clear();
        scene.add(model.holder);
        current = model.holder;
      }
      renderer.render(scene, camera);
    },
  };
}
export function start() {
  const canvas = document.createElement("canvas");
  if (
    !canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    })
  )
    return () => {};
  const { renderer, draw } = studio(canvas);
  const assets = new Map<string, Promise<Model>>(),
    loaded = new Map<string, Model>();
  const hosts = Array.from(
    document.querySelectorAll<HTMLElement>("[data-model]"),
  );
  const lines = Array.from(
    document.querySelectorAll<SVGLineElement>("#cor .leaders line"),
  );
  const point = new Vector3();
  const visible = new Map<HTMLElement, number>();
  const small = matchMedia("(max-width:760px)");
  let tier = small.matches ? 1 : 2,
    active: HTMLElement | undefined,
    frame = 0,
    last = 0,
    clock = 0,
    w = 0,
    dx = 0,
    dy = 0,
    x = 0,
    y = 0,
    slow = 0,
    fast = 0,
    lost = false,
    disposed = false;
  let target = 16.67;
  let modalOpen = false;
  const dialogs = new MutationObserver(() => {
    modalOpen = Boolean(document.querySelector("dialog[open]"));
    last = 0;
    wake();
  });
  document
    .querySelectorAll("dialog")
    .forEach((d) =>
      dialogs.observe(d, { attributes: true, attributeFilter: ["open"] }),
    );
  const resize = new ResizeObserver(() => {
    w = active?.clientWidth || 0;
  });
  function prepare(key: string) {
    if (!assets.has(key)) {
      const task = loadModel(key);
      assets.set(key, task);
      task
        .then((model) => {
          if (disposed) free(model);
          else {
            loaded.set(key, model);
            wake();
          }
        })
        .catch(() => {});
    }
  }
  const endpoints = lines.map((line) => [
    line.getAttribute("x2")!,
    line.getAttribute("y2")!,
  ]);
  function resetPins() {
    lines.forEach((line, i) => {
      line.setAttribute("x2", endpoints[i][0]);
      line.setAttribute("y2", endpoints[i][1]);
    });
  }
  function assign() {
    const next = [...visible]
      .filter(([el]) => el.dataset.visible !== "false")
      .sort((a, b) => b[1] - a[1])[0]?.[0];
    if (next === active) {
      wake();
      return;
    }
    resize.disconnect();
    canvas.remove();
    resetPins();
    active = next;
    last = slow = fast = clock = 0;
    if (next) {
      w = next.clientWidth;
      resize.observe(next);
      prepare(next.dataset.model!);
    }
    wake();
  }
  function wake() {
    if (
      !frame &&
      !document.hidden &&
      !modalOpen &&
      !lost &&
      !disposed &&
      active &&
      loaded.has(active.dataset.model!)
    )
      frame = requestAnimationFrame(loop);
  }
  function loop(now: number) {
    frame = 0;
    if (!active || lost || disposed || document.hidden || modalOpen) return;
    const key = active.dataset.model!,
      model = loaded.get(key);
    if (!model) return;
    const dt = last ? now - last : 16;
    last = now;
    if (dt > 7 && dt < 10) target = 8.33;
    else if (dt >= 10 && dt < 13) target = 11.11;
    else if (dt >= 15 && dt < 18) target = 16.67;
    if (dt > target * 1.65) {
      slow += dt;
      fast = 0;
    } else {
      fast += dt;
      slow = Math.max(0, slow - dt * 0.22);
    }
    if (slow > 2000 && tier > 0) {
      tier--;
      slow = fast = 0;
    }
    if (fast > 10000 && tier < 3) {
      tier++;
      slow = fast = 0;
    }
    if (!tier) {
      canvas.remove();
      resetPins();
      last = 0;
      fast = 0;
      return;
    }
    const size = Math.max(
      1,
      Math.floor(Math.min(w * devicePixelRatio, [0, 630, 960, 1280][tier])),
    );
    if (canvas.width !== size) renderer.setSize(size, size, false);
    clock += Math.min(70, dt) * 0.001;
    const mix = 1 - Math.exp(-dt * 0.009);
    x += (dx - x) * mix;
    y += (dy - y) * mix;
    const mode = Number(active.dataset.mode || 0);
    model.blueprint.value += (Number(mode === 1) - model.blueprint.value) * mix;
    model.explode += (Number(mode === 2) - model.explode) * mix;
    pose(
      model,
      key,
      clock,
      x,
      y,
      Number(active.dataset.scroll || 0),
      Number(active.dataset.part || 0),
      tier,
    );
    draw(model);
    if (key === "cor") {
      // Track actual sensor meshes in the orthographic camera's six-unit view.
      model.sensors.forEach((node, i) => {
        if (!node || !lines[i]) return;
        node.getWorldPosition(point);
        lines[i].setAttribute("x2", ((0.5 + point.x / 6) * 100).toFixed(2));
        lines[i].setAttribute("y2", ((0.5 - point.y / 6) * 100).toFixed(2));
      });
    }
    if (key === "aa" && !small.matches) {
      const light = active.parentElement!;
      const mx = (x * 19).toFixed(1) + "%",
        my = (y * 19).toFixed(1) + "%";
      if (light.style.getPropertyValue("--mx") !== mx)
        light.style.setProperty("--mx", mx);
      if (light.style.getPropertyValue("--my") !== my)
        light.style.setProperty("--my", my);
    }
    if (canvas.parentElement !== active) {
      active.append(canvas);
      canvas.dataset.active = "";
    }
    wake();
  }
  const pre = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          prepare((e.target as HTMLElement).dataset.model!);
          pre.unobserve(e.target);
        }
      }),
    { rootMargin: "420px" },
  );
  const obs = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) visible.set(el, e.intersectionRatio);
        else visible.delete(el);
      }
      assign();
    },
    { threshold: [0, 0.15, 0.4, 0.65, 0.9] },
  );
  const changes = new MutationObserver(assign);
  hosts.forEach((host) => {
    pre.observe(host);
    obs.observe(host);
    changes.observe(host, {
      attributes: true,
      attributeFilter: ["data-visible"],
    });
  });
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse") {
      dx = e.clientX / innerWidth - 0.5;
      dy = e.clientY / innerHeight - 0.5;
    }
  };
  const visibility = () => {
    last = 0;
    wake();
  };
  const loss = (e: Event) => {
    e.preventDefault();
    lost = true;
    canvas.remove();
    resetPins();
  };
  const restore = () => {
    lost = false;
    last = 0;
    wake();
  };
  function free(model: Model) {
    model.meshes.forEach((m) => {
      m.geometry.dispose();
      (m.material as ShaderMaterial).dispose();
    });
  }
  const retry = setInterval(() => {
    if (!tier && active && !document.hidden) {
      tier = 1;
      slow = 0;
      wake();
    }
  }, 10000);
  canvas.addEventListener("webglcontextlost", loss);
  canvas.addEventListener("webglcontextrestored", restore);
  document.addEventListener("visibilitychange", visibility);
  window.addEventListener("pointermove", move, { passive: true });
  return () => {
    disposed = true;
    clearInterval(retry);
    cancelAnimationFrame(frame);
    changes.disconnect();
    dialogs.disconnect();
    obs.disconnect();
    pre.disconnect();
    resize.disconnect();
    document.removeEventListener("visibilitychange", visibility);
    window.removeEventListener("pointermove", move);
    canvas.removeEventListener("webglcontextlost", loss);
    canvas.removeEventListener("webglcontextrestored", restore);
    canvas.remove();
    resetPins();
    loaded.forEach(free);
    renderer.dispose();
  };
}
