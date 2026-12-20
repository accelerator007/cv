import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pathFor } from "./Journey";
import { nav } from "@/data/content";
const all = (s: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(s));
const one = (s: string) => document.querySelector<HTMLElement>(s)!;
const cinema =
  "(min-width:1000px) and (min-height:690px) and (pointer:fine) and (prefers-reduced-motion:no-preference)";
export default function Motion({
  paused,
  ar,
  mark,
}: {
  paused: boolean;
  ar: boolean;
  mark: (s: string) => void;
}) {
  useEffect(() => {
    const initial = location.hash;
    const target = document.getElementById(initial.slice(1));
    if (!target) return;
    let cancelled = false;
    const position = () => {
      if (!cancelled && location.hash === initial)
        target.scrollIntoView({ block: "start", behavior: "instant" });
    };
    const stop = () => {
      cancelled = true;
    };
    addEventListener("wheel", stop, { passive: true });
    addEventListener("touchstart", stop, { passive: true });
    const id = requestAnimationFrame(() => {
      position();
      document.fonts.ready.then(position);
    });
    return () => {
      stop();
      cancelAnimationFrame(id);
      removeEventListener("wheel", stop);
      removeEventListener("touchstart", stop);
    };
  }, []);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let stop: (() => void) | undefined,
      cancelled = false;
    if (typeof WebGL2RenderingContext !== "undefined")
      import("./sculpture")
        .then((m) => {
          if (!cancelled) stop = m.start();
        })
        .catch(() => {});
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [paused]);
  useEffect(() => {
    const head = one("header"),
      cursor = one(".cursor"),
      steps = all(".chapter"),
      stage = one(".scenes");
    const context = one(".context"),
      stops = all(".stops button");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting) {
            context.hidden = false;
            context.setAttribute("href", "#" + id);
            context.textContent =
              id === "cor" ? (ar ? "كور" : "COR") : ar ? "خوص" : "Khos";
          } else if (context.getAttribute("href") === "#" + id)
            context.hidden = true;
        }
        current = -1;
        scroll();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    all("#khos,#cor").forEach((el) => observer.observe(el));
    const desktop = matchMedia(cinema),
      links = all("nav a"),
      light = all("#cor,.paper");
    let points: number[] = [],
      ranges: number[][] = [],
      max = 1,
      raf = 0,
      current = -1,
      measure = 0;
    function update() {
      raf = 0;
      const y = scrollY + 110;
      const i = Math.max(0, points.filter((v) => v <= y).length - 1);
      if (i !== current) {
        current = i;
        mark(nav[i][0]);
        const a = links[i];
        cursor.style.width = a.offsetWidth + "px";
        cursor.style.transform = "translateX(" + a.offsetLeft + "px)";
      }
      head.classList.toggle("compact", scrollY > 36);
      head.classList.toggle(
        "day",
        ranges.some(([a, b]) => scrollY + 40 >= a && scrollY + 40 < b),
      );
      head.style.setProperty("--progress", String(Math.min(1, scrollY / max)));
    }
    // A refresh during native anchor scrolling can cancel the browser's animation.
    let pendingRefresh = 0;
    function scheduleRefresh() {
      clearTimeout(pendingRefresh);
      pendingRefresh = window.setTimeout(() => {
        pendingRefresh = 0;
        ScrollTrigger.refresh();
      }, 140);
    }
    function scroll() {
      if (pendingRefresh) scheduleRefresh();
      if (!raf) raf = requestAnimationFrame(update);
    }
    function read() {
      points = nav.map(
        ([id]) => one("#" + id).getBoundingClientRect().top + scrollY,
      );
      ranges = light.map((el) => {
        const r = el.getBoundingClientRect();
        return [r.top + scrollY, r.bottom + scrollY];
      });
      max = Math.max(1, document.body.scrollHeight - innerHeight);
      current = -1;
      update();
    }
    head.addEventListener("transitionend", align);
    function align(e: TransitionEvent) {
      if (e.propertyName === "max-width") read();
    }
    const obs = new ResizeObserver(() => {
      cancelAnimationFrame(measure);
      measure = requestAnimationFrame(() => {
        read();
        scheduleRefresh();
      });
    });
    obs.observe(document.body);
    addEventListener("scroll", scroll, { passive: true });
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (paused || matchMedia("(prefers-reduced-motion:reduce)").matches)
        return;
      const mm = gsap.matchMedia();
      mm.add(cinema, () => {
        stage.classList.add("pinned");
        const panels = steps.map((step) => ({
          step,
          art: step.querySelector<HTMLElement>("[data-model]"),
          story: step.querySelector<HTMLElement>(".story")!,
          visual: step.querySelector<HTMLElement>(".visual")!,
        }));
        const number = one(".sceneNav span");
        let last = -1;
        // Each boundary spans a fraction of the scroll distance, in either direction.
        function chapter(p: number) {
          const position = p * panels.length;
          const n = Math.min(panels.length - 1, Math.floor(position));
          if (n !== last) {
            number.textContent = "0" + (n + 1) + " / 05";
            stops.forEach((b, i) =>
              b.setAttribute("aria-pressed", String(i === n)),
            );
          }
          panels.forEach(({ step, art, story, visual }, i) => {
            const u = position - i;
            const phase =
              i === 0
                ? 1 - u
                : i === panels.length - 1
                  ? u
                  : Math.min(u, 1 - u);
            const a = gsap.utils.clamp(0, 1, 0.5 + phase * 2.25);
            const alpha = a * a * (3 - 2 * a);
            if (n !== last) {
              step.inert = n !== i;
              if (art) art.dataset.visible = String(i === n);
            }
            if (n !== last) step.dataset.visible = String(i === n);
            if (i !== n) return;
            const direction = u < 0.5 ? 1 : -1;
            const travel = gsap.utils.clamp(0, 1, u);
            story.style.opacity = String(0.72 + 0.28 * alpha);
            story.style.transform =
              "translateY(" + direction * (1 - alpha) * 30 + "px)";
            visual.style.opacity = String(
              0.3 + 0.7 * Math.max(0, alpha * 2 - 1),
            );
            stage.style.setProperty("--relay", String(2 * (1 - alpha)));
            visual.style.transform = "scale(" + (1 + (1 - alpha) * -0.32) + ")";
            step.style.setProperty("--travel", String(travel));
            if (art) art.dataset.scroll = String(travel);
          });
          last = n;
          stage.style.setProperty("--scene", String(p));
        }
        chapter(0);
        ScrollTrigger.create({
          trigger: "#khos",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => chapter(self.progress),
        });
        return () => {
          stage.classList.remove("pinned");
          steps.forEach((step) => {
            step.inert = false;
            delete step.dataset.visible;
            step.style.removeProperty("--travel");
            step
              .querySelectorAll<HTMLElement>(".story,.visual")
              .forEach((el) => {
                el.style.removeProperty("opacity");
                el.style.removeProperty("transform");
              });
          });
          all(".chapter [data-model]").forEach(
            (el) => delete el.dataset.visible,
          );
        };
      });
      all("[data-model]").forEach((el) => {
        const cor = el.dataset.model === "cor";
        ScrollTrigger.create({
          trigger: cor ? "#cor" : el,
          start: () => (cor && desktop.matches ? "top top" : "top bottom"),
          end: () => (cor && desktop.matches ? "bottom bottom" : "bottom top"),
          scrub: true,
          onUpdate: ({ progress }) => {
            if (desktop.matches && el.closest(".chapter")) return;
            el.dataset.scroll = String(progress);
            el.closest<HTMLElement>(".chapter")?.style.setProperty(
              "--travel",
              String(progress),
            );
            if (cor)
              one(".corStage").style.setProperty("--scene", String(progress));
          },
        });
      });
      all(".trace").forEach((svg) => {
        const heart = svg.dataset.heart === "true",
          line = svg.querySelector("path")!;
        function draw(p: number) {
          line.setAttribute("d", pathFor(heart, p));
          svg.style.color = heart
            ? "rgb(" +
              [48 + 41 * p, 217 - 17 * p, 139 + 116 * p].join(",") +
              ")"
            : "rgb(" +
              [148 - 100 * p, 103 + 114 * p, 255 - 116 * p].join(",") +
              ")";
        }
        draw(0);
        if (heart) {
          ScrollTrigger.create({
            trigger: svg,
            start: "top 95%",
            end: "bottom 34%",
            scrub: true,
            onUpdate: (self) => draw(self.progress),
          });
        } else {
          const art = one(".art");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              endTrigger: "#stats",
              end: "bottom 46%",
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => draw(Math.min(1, self.progress * 1.24)),
            },
          });
          tl.fromTo(
            svg,
            {
              opacity: 0,
              x: () => art.offsetLeft + art.offsetWidth / 2 - innerWidth / 2,
              y: () =>
                art.offsetTop +
                art.offsetHeight / 2 -
                svg.clientHeight / 2 -
                one("#top").offsetHeight -
                one("#stats").offsetHeight,
              scaleX: () => (art.offsetWidth / innerWidth) * 0.86,
              scaleY: () => (art.offsetWidth * 0.58) / svg.clientHeight,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              duration: 1,
              ease: "power1.out",
            },
            0,
          ).to(
            art,
            { opacity: 0, scale: 0.84, duration: 0.67, ease: "none" },
            0,
          );
        }
      });
      gsap.from(".line", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 78%",
          end: "bottom 60%",
          scrub: true,
        },
      });
      gsap.from(".medals svg", {
        rotationY: 100,
        opacity: 0,
        stagger: 0.14,
        duration: 0.95,
        scrollTrigger: { trigger: ".medals", start: "top 90%", once: true },
      });
      gsap.from("footer h2 span", {
        opacity: 0,
        y: 26,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: { trigger: "footer h2", once: true },
      });
      all(".reveal,.award,.instruments svg").forEach((el) =>
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.48,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 99%", once: true },
        }),
      );
      all("[data-count]").forEach((el, i) => {
        if (el.dataset.done) return;
        const state = { n: 0 },
          end = Number(el.dataset.count);
        gsap.to(state, {
          n: end,
          duration: 1,
          delay: i < 4 ? i * 0.075 : 0,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(state.n).toLocaleString("en-US");
          },
          onComplete: () => {
            el.dataset.done = "1";
          },
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        });
      });
    });
    const focus = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("lit", e.isIntersecting),
        ),
      { rootMargin: "-31% 0px -41%" },
    );
    all(".award").forEach((el) => focus.observe(el));
    function pointer(e: PointerEvent) {
      if (e.pointerType !== "mouse" || paused) return;
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        "footer,.actions .btn",
      );
      if (!target) return;
      const r = target.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top;
      if (target.tagName === "FOOTER") {
        target.style.setProperty("--x", x + "px");
        target.style.setProperty("--y", y + "px");
      } else {
        target.style.translate =
          (x - r.width / 2) * 0.08 + "px " + (y - r.height / 2) * 0.15 + "px";
        target.onpointerleave = () => {
          target.style.translate = "";
        };
      }
    }
    addEventListener("pointermove", pointer, { passive: true });
    read();
    return () => {
      observer.disconnect();
      head.removeEventListener("transitionend", align);
      ctx.revert();
      focus.disconnect();
      obs.disconnect();
      clearTimeout(pendingRefresh);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(measure);
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", pointer);
      all("[data-count]").forEach(
        (el) =>
          (el.textContent = Number(el.dataset.count).toLocaleString("en-US")),
      );
    };
  }, [ar, paused, mark]);
  return null;
}
