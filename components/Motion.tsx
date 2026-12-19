import { useEffect, useRef, type RefObject } from "react";
import { sculpture } from "./sculpture";
export default function Motion({
  paused,
  canvas,
  ar,
}: {
  paused: boolean;
  canvas: RefObject<HTMLCanvasElement | null>;
  ar: boolean;
}) {
  const art = useRef<ReturnType<typeof sculpture>>(undefined);
  useEffect(() => () => art.current?.destroy(), []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("still", paused);
    if (!paused && !art.current && canvas.current)
      art.current = sculpture(canvas.current);
    art.current?.play(!paused);
    if (paused) return;
    function point(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const target = e.target.closest<HTMLElement>(".card,.tile,.grant");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width,
        y = (e.clientY - rect.top) / rect.height;
      target.style.setProperty("--mx", x * 100 + "%");
      target.style.setProperty("--my", y * 100 + "%");
      target.style.setProperty("--rx", (0.5 - y) * 7 + "deg");
      target.style.setProperty("--ry", (x - 0.5) * 7 + "deg");
    }
    document.addEventListener("pointermove", point, { passive: true });
    let disposed = false,
      clear = () => {};
    async function init() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const all = gsap.utils.toArray<HTMLElement>;
        all(
          ".wrap>h2, .sub, .moreWork details, .award, .grant, .outreach .tile, .grid .tile, .card, .cor",
        ).forEach((el) => {
          const group = el.closest(".grid,.projects,.outreach");
          const index = group ? Array.from(group.children).indexOf(el) : 0;
          gsap.from(el, {
            y: group ? 60 : 34,
            scale: group ? 0.95 : 1,
            duration: 0.95,
            delay: innerWidth > 760 ? 0.095 * index : 0,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 99%", once: true },
          });
        });
        gsap.to(".orb", {
          yPercent: 19,
          scale: 0.77,
          scrollTrigger: {
            trigger: "#top",
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
        gsap.from(".cover", {
          clipPath: "inset(12% 12% 12% 12% round 60px)",
          scrollTrigger: {
            trigger: ".cover",
            start: "top 97%",
            end: "top 24%",
            scrub: 0.55,
          },
        });
        all(".cover img,.monogram img").forEach((img) =>
          gsap.fromTo(
            img,
            { scale: 1.24, yPercent: -6 },
            {
              scale: 1.12,
              yPercent: 5,
              scrollTrigger: {
                trigger: img.parentElement!,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          ),
        );
        all(".feature>div:not(.monogram)").forEach((group) =>
          gsap.from(group.children, {
            y: 28,
            stagger: 0.085,
            duration: 0.82,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: group, start: "top 93%", once: true },
          }),
        );
        gsap.from(".monogram svg", {
          rotation: -14,
          scale: 0.4,
          opacity: 0.1,
          scrollTrigger: {
            trigger: ".monogram",
            start: "top 93%",
            end: "center 60%",
            scrub: 0.5,
          },
        });
        gsap.from(".stats>div", {
          y: 38,
          stagger: 0.09,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".stats", start: "top 95%", once: true },
        });
        all("[data-count]").forEach((el) => {
          const obj = { n: 0 };
          gsap.to(obj, {
            n: Number(el.dataset.count),
            duration: 1.65,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = Math.round(obj.n).toLocaleString("en-US");
            },
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
          });
        });
        gsap.to(".line", {
          scaleY: 1,
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ".timeline",
            start: "top 75%",
            end: "bottom 70%",
            scrub: true,
          },
        });
        gsap.from("footer .actions", {
          scale: 0.8,
          y: 26,
          scrollTrigger: {
            trigger: "footer",
            start: "top 95%",
            end: "bottom bottom",
            scrub: 0.45,
          },
        });
      });
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      resize.observe(document.body);
      clear = () => {
        resize.disconnect();
        ctx.revert();
        document
          .querySelectorAll<HTMLElement>("[data-count]")
          .forEach(
            (el) =>
              (el.textContent = Number(el.dataset.count).toLocaleString(
                "en-US",
              )),
          );
      };
    }
    init().catch(() => {});
    return () => {
      disposed = true;
      document.removeEventListener("pointermove", point);
      clear();
    };
  }, [paused, ar, canvas]);
  return null;
}
