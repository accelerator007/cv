import { useEffect } from "react";
export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {},
      id = 0;
    async function init() {
      const token = ++id;
      dispose();
      if (reduce.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (token !== id) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>(".reveal,.award")
          .forEach((el) =>
            gsap.from(el, {
              y: 22,
              duration: 0.55,
              scrollTrigger: { trigger: el, start: "top 98%", once: true },
            }),
          );
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const final = Number(el.dataset.count);
          const obj = { n: 0 };
          gsap.to(obj, {
            n: final,
            duration: 1.2,
            ease: "power2.out",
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
      });
      dispose = () => {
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
    reduce.addEventListener("change", init);
    return () => {
      id++;
      dispose();
      reduce.removeEventListener("change", init);
    };
  }, []);
  return null;
}
