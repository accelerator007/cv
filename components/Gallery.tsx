import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  X,
  Search,
  ShieldCheck,
  Sprout,
  AudioLines,
  Scissors,
  Waypoints,
} from "lucide-react";
import { projects, additionalWork, cv, nav } from "@/data/content";
import { Share } from "./Journey";
const extra = (i: number, key: string, tags: string[], desc: string[]) => ({
  key,
  name: additionalWork[i].slice(0, 2),
  detail: additionalWork[i].slice(2),
  tags,
  desc,
});
const items = [
  extra(
    0,
    "ratq",
    ["IoT", "Drones", "Closed loop"],
    [
      "Responding to pipeline leaks under pressure.",
      "الاستجابة لتسرّبات الأنابيب عالية الضغط.",
    ],
  ),
  extra(
    1,
    "soil",
    ["RS-485", "SIM7600E", "4G"],
    [
      "Making sense of field measurements.",
      "تفسير قراءات الحقل لتقييم التربة.",
    ],
  ),
  projects[1],
  extra(
    2,
    "assistant",
    ["iPad", "Gemma 4 12B"],
    [
      "Turning lectures into private study notes.",
      "تحويل المحاضرات إلى مذكرات دراسية محلية.",
    ],
  ),
  projects[2],
  projects[3],
  {
    key: "sterling",
    name: ["Sterling Mens Grooming", "Sterling Mens Grooming"],
    desc: [
      "A digital home for a grooming brand.",
      "واجهة رقمية لعلامة متخصصة في العناية بالرجال.",
    ],
    detail: [
      "I developed the Sterling Mens Grooming website to present the brand and its services online.",
      "طوّرت موقع Sterling Mens Grooming للتعريف بالعلامة وخدماتها على الويب.",
    ],
    tags: ["Web"],
  },
  {
    key: "security",
    name: ["Web security dashboards", "لوحات أمان الويب"],
    desc: [
      "Reviewing security findings in one place.",
      "متابعة نتائج فحوص الأمان في مكان واحد.",
    ],
    detail: [
      "I built dashboards to organise and review findings from web application security assessments.",
      "طوّرت لوحات تنظّم نتائج فحوص أمان تطبيقات الويب وتسهّل مراجعتها.",
    ],
    tags: ["Web", "Security"],
  },
];
const symbols = [
  Waypoints,
  Sprout,
  null,
  AudioLines,
  null,
  null,
  Scissors,
  ShieldCheck,
];
function Art({ i }: { i: number }) {
  const Icon = symbols[i],
    k = items[i].key;
  return (
    <div className={"artwork art" + i} aria-hidden>
      {Icon ? (
        <>
          <svg viewBox="0 0 400 260" fill="none">
            {Array.from({ length: 32 }, (_, j) => (
              <ellipse
                key={j}
                cx="200"
                cy="130"
                rx={79 + j * 5}
                ry={73 + j * 1.9}
                stroke="currentColor"
                opacity={0.8 - j * 0.022}
                transform={"rotate(" + j * (i + 2) + " 200 130)"}
              />
            ))}
          </svg>
          <Icon strokeWidth={1.15} />
        </>
      ) : (
        <img
          alt=""
          loading="lazy"
          src={"/media/" + k + "640.webp"}
          srcSet={
            "/media/" + k + "640.webp 640w, /media/" + k + "1400.webp 1400w"
          }
          sizes="(max-width:760px) 90vw, 440px"
        />
      )}
    </div>
  );
}
const motion = () => !matchMedia("(prefers-reduced-motion:reduce)").matches;
export function Gallery({ ar }: { ar: boolean }) {
  const [index, set] = useState(0),
    l = +ar,
    v = items[index];
  const rail = useRef<HTMLDivElement>(null),
    modal = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLElement | null>(null);
  function animate(reverse = false) {
    const dialog = modal.current!,
      src = origin.current;
    if (!src || !motion()) return;
    const a = src.getBoundingClientRect(),
      b = dialog.getBoundingClientRect();
    const transform =
      "translate(" +
      (a.left + a.width / 2 - b.left - b.width / 2) +
      "px," +
      (a.top + a.height / 2 - b.top - b.height / 2) +
      "px) scale(" +
      Math.min(1, a.width / b.width, a.height / b.height) +
      ")";
    return dialog.animate(
      [
        { opacity: 0, transform },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: reverse ? 210 : 360,
        easing: "cubic-bezier(.2,.75,.3,1)",
        direction: reverse ? "reverse" : "normal",
      },
    );
  }
  useEffect(() => {
    const dialog = modal.current!;
    function sync() {
      const i = items.findIndex((v) => "#" + v.key === location.hash);
      if (i < 0) {
        if (dialog.open) dialog.close();
        return;
      }
      const card = rail.current!.children[i] as HTMLElement;
      origin.current = card;
      if (document.activeElement !== card)
        requestAnimationFrame(() =>
          card.scrollIntoView({
            block: "center",
            inline: "center",
            behavior: "instant",
          }),
        );
      set(i);
      dialog.showModal();
      dialog.scrollTop = 0;
      animate();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  async function close() {
    const d = modal.current!;
    await animate(true)?.finished;
    if (!d.open) return;
    d.close();
    origin.current?.focus({ preventScroll: true });
    if (history.state?.gallery) history.back();
    else history.replaceState(history.state, "", "#gallery");
  }
  function slide(dir: number) {
    const el = rail.current!;
    el.scrollBy({
      left: (ar ? -1 : 1) * dir * (el.children[0].clientWidth + 20),
      behavior: motion() ? "smooth" : "instant",
    });
  }
  return (
    <section className="wrap" id="gallery">
      <h2>
        {ar ? "مشاريع مختارة" : "Selected work"}
        <em>.</em>
      </h2>
      <div className="rail" ref={rail}>
        {items.map((item, i) => (
          <button
            className="project"
            key={item.key}
            aria-haspopup="dialog"
            onClick={(e) => {
              e.currentTarget.focus({ preventScroll: true });
              history.pushState(
                { ...history.state, gallery: true },
                "",
                "#" + item.key,
              );
              window.dispatchEvent(new HashChangeEvent("hashchange"));
            }}
          >
            <Art i={i} />
            <span>{item.tags[0]}</span>
            <strong>{item.name[l]}</strong>
            <Plus />
          </button>
        ))}
      </div>
      <div className="pager">
        {[-1, 1].map((d) => (
          <button
            key={d}
            aria-label={
              d === 1 ? (ar ? "التالي" : "Next") : ar ? "السابق" : "Previous"
            }
            onClick={() => slide(d)}
          >
            {(ar ? -d : d) > 0 ? <ArrowRight /> : <ArrowLeft />}
          </button>
        ))}
      </div>
      <dialog
        ref={modal}
        aria-labelledby="projectName"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === modal.current) close();
        }}
      >
        <article>
          <button
            className="close"
            onClick={close}
            aria-label={ar ? "إغلاق" : "Close"}
          >
            <X />
          </button>
          <Art i={index} />
          <div className="detail">
            <small>{ar ? "رسم توضيحي" : "Concept illustration"}</small>
            <h2 id="projectName">{v.name[l]}</h2>
            <h3>{v.desc[l]}</h3>
            <p>{v.detail[l]}</p>
            <div className="options">
              {v.tags.map((x) => (
                <span key={x}>{x}</span>
              ))}
              <Share id={v.key} ar={ar} />
            </div>
          </div>
        </article>
      </dialog>
    </section>
  );
}
export function Commands({
  ar,
  change,
  hide,
}: {
  ar: boolean;
  change: () => void;
  hide: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    [q, set] = useState("");
  function open() {
    set("");
    dialog.current!.showModal();
    dialog.current!.querySelector("input")?.focus();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]")) open();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const links = [
    ["khos", "Explore Khos", "استكشف خوص"],
    ["cor", "Explore COR", "استكشف كور"],
    [cv, "Download CV", "تحميل السيرة الذاتية"],
    ["awards", "Awards", "الجوائز"],
    ["contact", "Contact Ali", "تواصل معي"],
    ["switch", "Switch language", "تغيير اللغة"],
    ["research", "Research", "البحث"],
    ["gallery", "Selected work", "مشاريع مختارة"],
    ...nav.slice(0, -1),
    ...items.map((v) => [v.key, ...v.name]),
    ["media", "Media", "الإعلام"],
    ["github", "GitHub", "جيت هب"],
  ].filter((v) => v.join(" ").toLowerCase().includes(q.toLowerCase().trim()));
  const title = ar ? "ابحث في الموقع" : "Search portfolio";
  return (
    <>
      <button
        aria-label={title}
        aria-keyshortcuts="Meta+k Control+k"
        onClick={open}
      >
        <Search size={18} />
      </button>
      <dialog
        className="commands"
        ref={dialog}
        aria-label={title}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          const d = dialog.current!,
            entries = [
              ...Array.from(d.querySelectorAll<HTMLElement>("input,a")),
            ];
          const i = entries.indexOf(document.activeElement as HTMLElement);
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            entries[
              (i + (e.key === "ArrowDown" ? 1 : -1) + entries.length) %
                entries.length
            ].focus();
          }
          if (e.key === "Enter" && i === 0) {
            e.preventDefault();
            e.stopPropagation();
            entries[1]?.click();
          }
        }}
      >
        <div>
          <div className="row">
            <input
              type="search"
              aria-label={title}
              placeholder={title}
              value={q}
              onChange={(e) => set(e.target.value)}
            />
            <button
              aria-label={ar ? "إغلاق" : "Close"}
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          {links.map(([id, en, a]) => (
            <a
              key={id}
              download={id === cv}
              href={id === cv ? cv : "#" + id}
              onClick={(e) => {
                dialog.current!.close();
                hide();
                if (id === "switch") {
                  e.preventDefault();
                  change();
                }
              }}
            >
              {ar ? a : en} ↗
            </a>
          ))}
          {!links.length && <p>{ar ? "لا توجد نتائج" : "No matches"}</p>}
        </div>
      </dialog>
    </>
  );
}
