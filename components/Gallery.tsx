import { CaseStudy } from "./Cases";
import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  X,
  Search,
  ShieldCheck,
  Sprout,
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
function Illustration({ i }: { i: number }) {
  const grid = (count: number) => Array.from({ length: count }, (_, n) => n);
  return (
    <svg
      viewBox="0 0 400 260"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden
    >
      {i === 0 ? (
        <g>
          {grid(19).map((j) => (
            <path
              key={j}
              opacity=".22"
              d={"M-10 " + (100 + j * 8) + " q88 -73 177 -18 t245 -40"}
            />
          ))}
          <path
            d="M-10 211L110 146H181L222 105H284L410 42"
            strokeWidth="24"
            stroke="#244761"
          />
          <path d="M-10 207L110 142H181L222 101H284L410 38" strokeWidth="2.5" />
          <path
            d="M-10 217L110 152H181L222 111H284L410 48"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          {[19, 41, 69].map((r) => (
            <circle key={r} cx="201" cy="125" r={r} opacity={18 / r} />
          ))}
          <circle cx="201" cy="125" r="7" fill="white" />
          <Waypoints x={84} y={53} width={40} height={40} strokeWidth={1.2} />
          <path d="M105 100V129M301 83V37H258" strokeDasharray="3 5" />
        </g>
      ) : i === 1 ? (
        <g>
          {grid(14).map((j) => (
            <path
              key={j}
              opacity={1 - j * 0.061}
              d={
                "M-5 " +
                (151 + j * 8) +
                " C68 " +
                (115 + j * 8) +
                " 92 " +
                (196 + j * 8) +
                " 207 " +
                (145 + j * 8) +
                " S342 " +
                (97 + j * 8) +
                " 410 " +
                (142 + j * 8)
              }
            />
          ))}
          <Sprout x={152} y={52} width={96} height={96} strokeWidth={0.85} />
          <path
            d="M200 141L190 180L173 199M193 163L216 191L226 190M282 73V186"
            strokeWidth="2"
          />
          <rect x="268" y="51" width="28" height="49" rx="8" fill="#144a39" />
          {[0, 1, 2].map((j) => (
            <path
              key={j}
              d={
                "M" +
                (272 - 8 * j) +
                " " +
                (40 - 7 * j) +
                "q" +
                (10 + 8 * j) +
                " -10 " +
                (20 + 16 * j) +
                " 0"
              }
            />
          ))}
        </g>
      ) : i === 3 ? (
        <g>
          <rect
            x="74"
            y="35"
            width="252"
            height="190"
            rx="22"
            strokeWidth="2"
          />
          <rect x="82" y="43" width="236" height="174" rx="16" opacity=".4" />
          {grid(39).map((j) => {
            const v =
              6 +
              Math.pow(Math.sin(j * 0.24), 2) *
                (14 + 27 * Math.abs(Math.cos(j * 0.57)));
            return (
              <path
                key={j}
                strokeWidth={3}
                d={"M" + (105 + j * 5) + " " + (107 - v) + "v" + 2 * v}
              />
            );
          })}
          <path
            d="M112 169H256M112 182H211M112 195H244"
            opacity=".65"
            strokeWidth="3"
          />
          <circle cx="284" cy="183" r="13" />
          <path d="M278 183L283 188L291 177" />
        </g>
      ) : i === 6 ? (
        <g>
          {grid(10).map((j) => (
            <path
              key={j}
              opacity=".25"
              d={"M" + 28 * j + " 0l-146 260M" + (425 + 28 * j) + " 0l-146 260"}
            />
          ))}
          <circle cx="200" cy="130" r="100" strokeWidth="2" />
          <circle cx="200" cy="130" r="91" strokeDasharray="1 5" />
          <Scissors x={148} y={78} width={104} height={104} strokeWidth={0.8} />
          <path d="M172 63H228M172 197H228" />
        </g>
      ) : (
        <g>
          {grid(9).map((j) => (
            <g
              key={j}
              transform={"translate(0 " + (j * 24 + 32) + ")"}
              opacity={0.25 + j * 0.07}
            >
              <path d="M0 0H79L99 -12H127 M400 0H321L301 12H273" />
              <circle cx="127" cy="-12" r="3" />
              <circle cx="273" cy="12" r="3" />
            </g>
          ))}
          <ShieldCheck
            x={123}
            y={53}
            width={154}
            height={154}
            strokeWidth={0.65}
          />
          <circle cx="200" cy="130" r="102" strokeDasharray="1 8" />
        </g>
      )}
    </svg>
  );
}
function Art({ i }: { i: number }) {
  const k = items[i].key;
  return (
    <div className={"artwork art" + i} aria-hidden>
      {[0, 1, 3, 6, 7].includes(i) ? (
        <Illustration i={i} />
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
            <span>
              {item.key === "ratq"
                ? ar
                  ? "نموذج أولي"
                  : "Prototype"
                : item.tags[0]}
            </span>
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
            <CaseStudy key={v.key} id={v.key} ar={ar} solution={v.detail[l]} />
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
    ["journey", "My journey", "محطات من مسيرتي"],
    ["/Ali-Al-Ajmi.vcf", "Save contact", "حفظ جهة الاتصال"],
    [cv, "Download CV", "تحميل السيرة الذاتية"],
    ["awards", "Awards", "الجوائز"],
    ["contact", "Contact Ali", "تواصل معي"],
    ["switch", "Switch language", "تغيير اللغة"],
    ["research", "Research", "البحث"],
    ["gallery", "Selected work", "مشاريع مختارة"],
    ...nav.slice(0, -1),
    ...items.map((v) => [v.key, ...v.name]),
    ["media", "Media · Oman TV interview", "الإعلام · مقابلة قهوة الصباح"],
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
              download={id.startsWith("/")}
              href={id.startsWith("/") ? id : "#" + id}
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
