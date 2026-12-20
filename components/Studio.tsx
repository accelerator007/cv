import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Drone,
  Network,
  ShieldCheck,
  ContactRound,
  Layers3,
  Box,
  Grid2X2,
  Cpu,
} from "lucide-react";
import { skills } from "@/data/content";

type Props = { ar: boolean };
const links = [
  [["biometric", "Biometric attendance", "الحضور البيومتري"]],
  [
    ["assistant", "Study assistant", "المساعد الجامعي"],
    ["potron", "Potron", "بوترون"],
  ],
  [
    ["khos", "Khos", "خوص"],
    ["biometric", "Biometric attendance", "الحضور البيومتري"],
  ],
  [
    ["soil", "Soil monitoring", "مراقبة التربة"],
    ["cor", "COR", "كور"],
    ["khos", "Khos", "خوص"],
  ],
  [
    ["logistics", "Autonomous logistics", "النقل الذاتي"],
    ["ratq", "Ratq", "رتق"],
  ],
  [["khos", "Khos", "خوص"]],
  [
    ["security", "Security dashboards", "لوحات الأمان"],
    ["potron", "Potron", "بوترون"],
  ],
];
const fields = [
  ...skills,
  [
    "Cybersecurity",
    "الأمن السيبراني",
    "Web application security and penetration testing",
    "أمان تطبيقات الويب واختبار الاختراق",
  ],
];
const logos = ["", "python", "", "arduino", "", "linux", ""];
const icons = [Network, Cpu, Grid2X2, Cpu, Drone, Layers3, ShieldCheck];
export function Toolkit({ ar }: Props) {
  const [i, set] = useState(2),
    l = +ar;
  return (
    <div className="toolkit">
      <div
        className="areas"
        role="group"
        aria-label={ar ? "اختر مجالاً" : "Choose a field"}
      >
        {fields.map((row, j) => {
          const Icon = icons[j];
          return (
            <button
              key={row[0]}
              onClick={() => set(j)}
              aria-pressed={i === j}
              aria-controls="connections"
            >
              {logos[j] ? (
                <img
                  width="21"
                  height="21"
                  src={"/media/" + logos[j] + ".svg"}
                  alt=""
                />
              ) : (
                <Icon size={21} />
              )}
              {row[l]}
              <ChevronRight size={16} />
            </button>
          );
        })}
      </div>
      <div id="connections" aria-live="polite">
        <div className="techbody" key={i}>
          <small>{ar ? "الأدوات والتقنيات" : "Tools & technologies"}</small>
          <h3>{fields[i][l]}</h3>
          <div className="techlist">
            {(fields[i][2 + l] || fields[i][2]).split(" · ").map((x) => {
              const key = (
                {
                  Python: "python",
                  JavaScript: "javascript",
                  Arduino: "arduino",
                  "Raspberry Pi 5": "raspberrypi",
                  Linux: "linux",
                  HTML: "html5",
                  CSS: "css",
                  ESP32: "espressif",
                } as Record<string, string>
              )[x];
              return (
                <span key={x}>
                  {key && (
                    <img
                      width="16"
                      height="16"
                      alt=""
                      src={"/media/" + key + ".svg"}
                    />
                  )}
                  {x}
                </span>
              );
            })}
          </div>
          <small>{ar ? "مشاريع مرتبطة" : "Related work"}</small>
          {links[i].map((v) => (
            <a key={v[0]} href={"#" + v[0]}>
              {v[1 + l]}
              <ArrowUpRight size={19} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
const milestones = [
  [
    "2022",
    "Sohar University",
    "جامعة صحار",
    "Started my degree in Networking and Database Systems.",
    "بدأت دراسة الشبكات وأنظمة قواعد البيانات.",
    "expertise",
  ],
  [
    "2025",
    "Smart systems",
    "الأنظمة الذكية",
    "Took second place in the Smart Systems Development Competition at Sohar University.",
    "حققت المركز الثاني في مسابقة تطوير الأنظمة الذكية بجامعة صحار.",
    "awards",
  ],
  [
    "04 / 2026",
    "Palm weevil research",
    "بحث سوسة النخيل",
    "Authored a paper on early detection and control with AI and IoT, supported by a separate OMR 1,500 research grant.",
    "ألّفت ورقة عن الكشف المبكر والمكافحة باستخدام الذكاء الاصطناعي وإنترنت الأشياء، بدعم من منحة بحثية بقيمة ١٬٥٠٠ ريال عُماني.",
    "research",
  ],
  [
    "10 / 2026",
    "Oman TV",
    "تلفزيون عُمان",
    "Presented the Khos system on Qahwat Al Sabah.",
    "عرضت نظام خوص لحماية النخيل في برنامج قهوة الصباح.",
    "media",
  ],
  [
    "12 / 2026",
    "AI agents",
    "وكلاء الذكاء الاصطناعي",
    "Won the AI Agent Development Challenge and placed third at Numu Entrepreneurship Bootcamp.",
    "فزت بالمركز الأول في تحدي تطوير وكلاء الذكاء الاصطناعي والثالث في معسكر نمو الريادي.",
    "awards",
  ],
];
export function Pathway({ ar }: Props) {
  const [index, set] = useState(0),
    v = milestones[index],
    l = +ar;
  return (
    <div id="journey">
      <h3 className="sub">{ar ? "محطات من مسيرتي" : "My journey"}</h3>
      <div className="dates">
        {milestones.map(([date], i) => (
          <button
            dir="ltr"
            aria-pressed={index === i}
            key={date}
            onClick={() => set(i)}
          >
            {date.replaceAll(" / ", "/")}
          </button>
        ))}
      </div>
      <div className="memory" aria-live="polite">
        <a key={index} href={"#" + v[5]}>
          <strong>
            {v[1 + l]} <ArrowUpRight size={19} />
          </strong>
          <p>{v[3 + l]}</p>
        </a>
      </div>
    </div>
  );
}
export function Focus({ ar }: Props) {
  return (
    <div className="now">
      <small>
        <i />
        {ar ? "أعمل حاليًا على" : "Currently building"}
      </small>
      <a href="#khos">
        {ar ? "خوص" : "Khos"} <ArrowUpRight size={15} />
      </a>
      <a href="#cor">
        {ar ? "كور" : "COR"} <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
export function Card({ ar }: Props) {
  return (
    <div className="business">
      <div>
        <strong>{ar ? "علي العجمي" : "Ali Al-Ajmi"}</strong>
        <small>
          {ar
            ? "مؤسس خوص وشريك مؤسس في كور"
            : "Founder of Khos · Co-founder of COR"}
        </small>
        <a href="/Ali-Al-Ajmi.vcf" download className="btn">
          <ContactRound size={18} />
          {ar ? "حفظ جهة الاتصال" : "Save contact"}
        </a>
      </div>
      <img
        loading="lazy"
        width="116"
        height="116"
        alt={ar ? "امسح الرمز لحفظ جهة الاتصال" : "Scan to save contact"}
        src="/contact.png"
      />
    </div>
  );
}
export function ViewControls({
  ar,
  mode,
  set,
}: {
  ar: boolean;
  mode: number;
  set: (m: number) => void;
}) {
  return (
    <div
      className="views"
      role="group"
      aria-label={ar ? "طريقة العرض" : "Model view"}
    >
      {[Box, Grid2X2, Layers3].map((Icon, i) => (
        <button key={i} aria-pressed={i === mode} onClick={() => set(i)}>
          <Icon size={15} />
          {
            (ar
              ? ["المجسّم", "المخطط", "تفكيك"]
              : ["Model", "Blueprint", "Explode"])[i]
          }
        </button>
      ))}
    </div>
  );
}
export function Reading({ n }: { n: number }) {
  return (
    <svg
      className={"reading reading" + n}
      viewBox="0 0 170 46"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {n === 0 ? (
        <>
          <path d="M64 6V40M57 6H73M57 40H73M60 12H68M60 34H68M61 23H67" />
          <path className="scan" d="M79 6H125" />
          <circle cx="100" cy="15" r="6" />
          <path d="M90 39V27Q100 19 110 27V39" />
        </>
      ) : n === 1 ? (
        <>
          <path d="M52 38A34 34 0 0 1 120 38M86 4V11M60 16L66 21M112 16L106 21" />
          <path className="needle" d="M86 38L86 15" />
          <circle cx="86" cy="38" r="3" />
        </>
      ) : n === 2 ? (
        <>
          <path d="M70 25V9a5 5 0 0 1 10 0V25a9 9 0 1 1-10 0M89 8H98M89 16H94M89 24H98" />
          <path className="heat" strokeWidth="4" d="M75 33V12" />
        </>
      ) : (
        <path
          className="signal"
          pathLength="1"
          d={
            n === 3
              ? "M2 37Q15 37 20 14T33 21Q38 32 44 26T58 36Q72 39 78 14T91 21Q96 32 102 26T116 36Q130 39 136 14T149 21Q156 33 168 33"
              : "M1 24H28Q36 13 43 24H60L69 32L78 3L88 43L96 24H110Q123 6 136 24H169"
          }
        />
      )}
    </svg>
  );
}
