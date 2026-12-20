import { ViewControls, Reading } from "./Studio";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Link2,
  Check,
  Radio,
  Bell,
  Activity,
  Ruler,
  Scale,
  Thermometer,
  HeartPulse,
} from "lucide-react";
import { projects } from "@/data/content";
type Props = { ar: boolean };
export function Share({ id, ar }: Props & { id: string }) {
  const [done, set] = useState(false);
  return (
    <button
      className="share"
      aria-label={ar ? "نسخ الرابط" : "Copy link"}
      onClick={async () => {
        const url = location.origin + "/#" + id;
        try {
          await navigator.clipboard.writeText(url);
          set(true);
          setTimeout(() => set(false), 1800);
        } catch {
          prompt(ar ? "انسخ الرابط" : "Copy link", url);
        }
      }}
    >
      {done ? <Check /> : <Link2 />}
    </button>
  );
}
export function Model({
  name,
  part = 0,
  mode = 0,
  children,
}: {
  name: string;
  part?: number;
  mode?: number;
  children?: React.ReactNode;
}) {
  return (
    <div data-model={name} data-mode={mode} data-part={part}>
      <img
        alt=""
        src={"/models/" + name + (mode === 2 ? "-parts" : "") + ".webp"}
        width="1100"
        height="1100"
        loading={name === "aa" ? "eager" : "lazy"}
      />
      {children}
    </div>
  );
}
const aa = [
  0, 100, 105, 100, 180, 100, 275, 4, 347, 91, 391, 53, 430, 100, 502, 100, 606,
  4, 721, 100, 795, 100, 940, 100, 1000, 100,
];
const flight = [
  0, 88, 105, 71, 180, 44, 275, 31, 347, 37, 391, 53, 430, 71, 502, 86, 606, 90,
  721, 72, 795, 43, 940, 29, 1000, 33,
];
const pulse = [
  0, 65, 280, 65, 333, 49, 374, 65, 439, 65, 466, 82, 495, 3, 526, 117, 550, 65,
  630, 65, 676, 39, 727, 65, 1000, 65,
];
export function pathFor(heart: boolean, p: number) {
  const start = heart ? flight : aa,
    end = heart ? pulse : flight;
  const coords = start.map((x, i) => x + (end[i] - x) * p);
  let path = "M" + coords.slice(0, 2).join(" ");
  const smooth = (heart ? 1 - p : p) / 6;
  for (let i = 2; i < coords.length; i += 2) {
    const control = (j: number, d: number) =>
      coords[j] +
      d * smooth * (coords[j + 2] ?? coords[j]) -
      d * smooth * (coords[j - 2] ?? coords[j]);
    path +=
      " C" +
      [
        control(i - 2, 1),
        control(i - 1, 1),
        control(i, -1),
        control(i + 1, -1),
        coords[i],
        coords[i + 1],
      ].join(" ");
  }
  return path;
}
export function Trace({ heart = false }) {
  return (
    <svg
      className="trace"
      data-heart={String(heart)}
      viewBox="0 0 1000 120"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path pathLength="1" d={pathFor(heart, 1)} />
    </svg>
  );
}
const layers = [
  [
    "UV light",
    "الأشعة فوق البنفسجية",
    "Light draws insects towards the inlet.",
    "يجذب الضوء الحشرات إلى مدخل المصيدة.",
  ],
  [
    "Pheromone fans",
    "مراوح الفرمونات",
    "Fans disperse the attractant around the trap.",
    "تنشر المراوح الفرمونات حول المصيدة.",
  ],
  [
    "Camera",
    "الكاميرا",
    "The camera captures insects as they enter.",
    "تلتقط الكاميرا صور الحشرات عند دخولها.",
  ],
  [
    "Raspberry Pi 5",
    "Raspberry Pi 5",
    "A local computer processes the images in the field.",
    "يعالج الحاسوب الصور محليًا في المزرعة.",
  ],
  [
    "YOLOv8",
    "YOLOv8",
    "Computer vision identifies red palm weevils.",
    "يميّز نموذج الرؤية الحاسوبية سوسة النخيل الحمراء.",
  ],
  [
    "IoT",
    "الاتصال",
    "The trap sends detections to the monitoring platform.",
    "ترسل المصيدة نتائج الرصد إلى منصة المتابعة.",
  ],
];
const sensors = [
  ["Height", "الطول", "HC-SR04"],
  ["Weight", "الوزن", "HX711"],
  ["Temperature", "الحرارة", "MLX90614"],
  ["Pulse & oxygen", "النبض والأكسجين", "MAX30102"],
  ["ECG", "تخطيط القلب", "Touch ECG"],
];
const guidance = [
  [
    "The overhead sensor measures height without contact.",
    "يقيس المستشعر العلوي الطول دون ملامسة الرأس.",
  ],
  [
    "The base reads weight through a load cell.",
    "تقرأ قاعدة الوقوف الوزن عبر خلية حمل.",
  ],
  [
    "An infrared sensor measures temperature without contact.",
    "يقيس مستشعر الأشعة تحت الحمراء الحرارة دون ملامسة.",
  ],
  [
    "A fingertip sensor measures pulse and blood oxygen.",
    "يقرأ مستشعر الإصبع النبض ونسبة الأكسجين.",
  ],
  [
    "Two contact pads pick up the heart’s electrical signal.",
    "تلتقط لوحتا اللمس الإشارة الكهربائية للقلب.",
  ],
];
function Options({
  list,
  l,
  n,
  set,
}: {
  list: string[][];
  l: number;
  n: number;
  set: (i: number) => void;
}) {
  return (
    <>
      <div className="options">
        {list.map((v, i) => (
          <button key={v[0]} aria-pressed={n === i} onClick={() => set(i)}>
            {v[l]}
          </button>
        ))}
      </div>
      <p className="answer" aria-live="polite">
        {list === sensors ? (
          <>
            <bdi>{list[n][2]}</bdi> · {guidance[n][l]}
          </>
        ) : (
          list[n][2 + l]
        )}
      </p>
    </>
  );
}
export function Khos({ ar }: Props) {
  const [flight, fly] = useState(0),
    [trap, split] = useState(0);
  const [part, set] = useState(0),
    l = +ar,
    t = (en: string, a: string) => (ar ? a : en);
  const [current, show] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current!;
    const mobile = matchMedia("(max-width: 999px), (pointer: coarse)");
    const watch = new IntersectionObserver(
      (entries) => {
        if (!mobile.matches) return;
        for (const e of entries)
          if (e.intersectionRatio > 0.52) {
            const index = Number((e.target as HTMLElement).dataset.step);
            selectedChapter.current = index;
            show(index);
          }
      },
      { root: el, threshold: [0.52] },
    );
    el.querySelectorAll(".chapter").forEach((c) => watch.observe(c));
    return () => watch.disconnect();
  }, []);
  // Keep the selected chapter when the page direction changes.
  const selectedChapter = useRef(0);
  useEffect(() => {
    const el = track.current!;
    const i = selectedChapter.current;
    const id = requestAnimationFrame(() =>
      el.scrollTo({
        left: (ar ? -1 : 1) * el.clientWidth * i,
        behavior: "instant",
      }),
    );
    return () => cancelAnimationFrame(id);
  }, [ar]);
  function choose(i: number) {
    const el = track.current!;
    if (el.classList.contains("pinned")) {
      const parent = el.parentElement!;
      window.scrollTo({
        top:
          parent.getBoundingClientRect().top +
          scrollY +
          ((parent.offsetHeight - innerHeight) * (i + 0.5)) / 5,
        behavior: "smooth",
      });
      return;
    }
    el.scrollTo({
      left: (ar ? -1 : 1) * el.clientWidth * i,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  const chapters = [
    [
      t("Khos.", "خوص."),
      t("Intelligence for every palm.", "رصد ذكي لكل نخلة."),
      projects[0].desc[l],
    ],
    [
      t("Early detection", "الكشف المبكر"),
      t("A threat hidden inside the trunk.", "خطر يختبئ داخل الجذع."),
      t(
        "Red palm weevils can damage a tree before the signs are visible. I founded Khos, originally Saaf, to give growers an earlier warning.",
        "قد تتلف السوسة الحمراء النخلة قبل ظهور علامات الإصابة. أسست خوص، المعروفة سابقًا بسعف، لتنبيه المزارعين مبكرًا.",
      ),
    ],
    [
      t("Smart trap", "المصيدة الذكية"),
      t("Inside the trap.", "داخل المصيدة."),
      t(
        "Explore the six parts of the detection system.",
        "اختر أحد مكوّنات نظام الكشف لتعرف دوره.",
      ),
    ],
    [
      t("Autonomous flight", "الطيران الذاتي"),
      t("Between the palms.", "بين النخيل."),
      t(
        "My drone carries and replaces traps using an electromagnetic gripper.",
        "تنقل طائرتي المصائد وتستبدلها بقابض كهرومغناطيسي.",
      ),
    ],
    [
      t("Monitoring", "المتابعة"),
      t("From trap to alert.", "من المصيدة إلى التنبيه."),
      t(
        "I built khos.om to bring trap activity, detections and alerts into one view.",
        "طوّرت منصة خوص لتجمع حالة المصائد وبيانات الرصد والتنبيهات في شاشة واحدة.",
      ),
    ],
  ];
  return (
    <section id="khos">
      <div
        className="chapters"
        aria-label={t("Khos chapters", "مشاهد خوص")}
        role="group"
      >
        {[
          t("Khos", "خوص"),
          t("Risk", "الخطر"),
          t("Trap", "المصيدة"),
          t("Flight", "النقل"),
          t("Alerts", "التنبيهات"),
        ].map((title, i) => (
          <button
            key={i}
            aria-pressed={i === current}
            onClick={() => choose(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <div
        className="scenes"
        ref={track}
        aria-label={t("Explore Khos", "استكشف خوص")}
        role="region"
      >
        {chapters.map(([name, title, body], i) => (
          <article data-step={i} className={"chapter step" + i} key={i}>
            <div className="frame">
              <div className="story">
                <small>
                  {i === 0
                    ? t("Founder & CEO", "المؤسس والرئيس التنفيذي")
                    : name}
                </small>
                {i === 0 ? (
                  <>
                    <h2>{name}</h2>
                    <h3>{title}</h3>
                  </>
                ) : (
                  <h3>{title}</h3>
                )}
                <p>{body}</p>
                {i === 0 && <Share id="khos" ar={ar} />}
                {i === 2 && <Options list={layers} n={part} l={l} set={set} />}
                {i === 3 && <small dir="ltr">JIYI K++ V2 · Hobbywing</small>}
                {i === 2 && <ViewControls ar={ar} mode={trap} set={split} />}
                {i === 3 && <ViewControls ar={ar} mode={flight} set={fly} />}
                {i === 4 && (
                  <a
                    className="btn"
                    href="https://khos.om"
                    target="_blank"
                    rel="noopener"
                  >
                    khos.om <ArrowUpRight />
                  </a>
                )}
              </div>
              <div className="visual">
                {i === 0 || i === 3 ? (
                  <>
                    <svg className="route" viewBox="0 0 500 300" aria-hidden>
                      <path
                        d="M-30 270C100 100 330 363 530 68"
                        pathLength="1"
                      />
                    </svg>
                    <Model mode={flight} name="drone" />
                  </>
                ) : i === 1 ? (
                  <div className="target">
                    <Radio />
                    {t("Trap location", "موقع المصيدة")}
                  </div>
                ) : i === 2 ? (
                  <Model mode={trap} name="trap" part={part} />
                ) : (
                  <div className="monitor">
                    <b dir="ltr">●　khos.om</b>
                    <p>
                      <Radio />
                      {t("Trap 04 · Online", "المصيدة ٠٤ · متصلة")}
                    </p>
                    <svg viewBox="0 0 330 90" aria-hidden>
                      {[
                        1, 2, 2, 4, 3, 1, 2, 3, 4, 7, 2, 3, 5, 8, 3, 4, 6, 2, 4,
                        7, 5, 6,
                      ].map((n, j) => (
                        <rect
                          key={j}
                          x={15 * j}
                          width="8"
                          y={90 - n * 10}
                          height={n * 10}
                          rx="4"
                          fill="currentColor"
                          opacity={0.35 + n / 14}
                        />
                      ))}
                    </svg>
                    <p>
                      <Bell />
                      {t("Weevil detected · 09:42", "رُصدت سوسة · 09:42")}
                    </p>
                  </div>
                )}
                <small>
                  {i === 4
                    ? t(
                        "Interface study · Sample data",
                        "واجهة تصوّرية · بيانات تجريبية",
                      )
                    : t("Concept illustration", "رسم تصوّري")}
                </small>
              </div>
            </div>
          </article>
        ))}
        <div className="sceneNav">
          <span dir="ltr">01 / 05</span>
          <div className="stops">
            {chapters.map(([title], i) => (
              <button
                key={i}
                title={title}
                aria-label={title}
                onClick={() => choose(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
          <a href="#research">{t("Skip to research ↓", "تخطَّ إلى البحث ↓")}</a>
        </div>
      </div>
    </section>
  );
}
const pins = [
  [18, 13, 50, 12],
  [79, 85, 50, 87],
  [82, 27, 50, 22],
  [84, 55, 50, 59],
  [16, 62, 36, 59],
];
export function Cor({ ar }: Props) {
  const [mode, view] = useState(0);
  const [n, set] = useState(0),
    l = +ar,
    t = (en: string, a: string) => (ar ? a : en);
  return (
    <section id="cor">
      <div className="corStage">
        <div className="frame">
          <div className="story">
            <small>{t("Co-founder of COR", "الشريك المؤسس لشركة كور")}</small>
            <h2>{t("COR.", "كور.")}</h2>
            <h3>{t("A kiosk for children.", "كشك صحي للأطفال.")}</h3>
            <p>
              {t(
                "The kiosk’s AI agent and 3D guide lead children aged 3–13 through each measurement.",
                "يرشد وكيل الكشك الذكي وشخصية ثلاثية الأبعاد الأطفال من ٣ إلى ١٣ سنة خلال القياس.",
              )}
            </p>
            <Options list={sensors} n={n} set={set} l={l} />
            <div className="hardware">
              <small dir="ltr">ESP32 · Arduino · Raspberry Pi 5</small>{" "}
              <Share id="cor" ar={ar} />
            </div>
            <div className="corTools">
              <ViewControls ar={ar} mode={mode} set={view} />
              <Reading n={n} key={n} />
            </div>
          </div>
          <div className="visual">
            <Activity className="heartbeat" aria-hidden />
            <Model mode={mode} name="cor" part={n}>
              <svg className="leaders" aria-hidden viewBox="0 0 100 100">
                {pins.map(([x, y, u, v], i) => (
                  <line
                    key={i}
                    x1={x}
                    y1={y}
                    x2={u}
                    y2={v}
                    opacity={n === i ? 1 : 0.45}
                  />
                ))}
              </svg>
              {pins.map(([x, y], i) => {
                const Icon = [Ruler, Scale, Thermometer, HeartPulse, Activity][
                  i
                ];
                return (
                  <button
                    key={i}
                    className="pin"
                    style={{ left: x + "%", top: y + "%" }}
                    aria-label={sensors[i][l]}
                    aria-pressed={n === i}
                    onClick={() => set(i)}
                  >
                    <Icon size={18} />
                  </button>
                );
              })}
            </Model>
            <small>
              {t(
                "Concept model · Illustrative measurements only",
                "نموذج تصوّري · القياسات للتوضيح فقط",
              )}
            </small>
          </div>
        </div>
        <div className="corProgress" />
      </div>
    </section>
  );
}
