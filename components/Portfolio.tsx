"use client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  Play,
  ArrowUpRight,
  ArrowDown,
  Download,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Copy,
  Check,
  ArrowUp,
  Network,
  CodeXml,
  Cpu,
  Radio,
  Plane,
  Cloud,
  Trophy,
  GraduationCap,
  FlaskConical,
} from "lucide-react";
import {
  email,
  phone,
  cv,
  social,
  nav,
  projects,
  roles,
  skills,
  awards,
  grant,
  paper,
} from "@/data/content";
import Repositories from "./Repositories";
import Motion from "./Motion";
import { Model, Khos, Cor, Trace } from "./Journey";
import { Commands, Gallery } from "./Gallery";
import { ShieldCheck } from "lucide-react";
const icons = [Network, CodeXml, Cpu, Radio, Plane, Cloud, ShieldCheck];
const logo = (
  <svg width="54" height="39" viewBox="0 0 54 36" aria-hidden="true">
    <path d="M0 34 18 1l9 17-5 9-4-9-9 16Z" fill="currentColor" />
    <path d="M15 34 33 1l18 33H41l-8-16-9 16Z" fill="#90baff" />
  </svg>
);
function photo(key: string, alt: string) {
  return (
    <img
      width="1400"
      height="900"
      loading="lazy"
      src={"/media/" + key + "1400.webp"}
      srcSet={
        "/media/" + key + "640.webp 640w, /media/" + key + "1400.webp 1400w"
      }
      sizes="(max-width:760px) 100vw, 60vw"
      alt={alt}
    />
  );
}
function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const tick = () =>
      set(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Muscat",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    tick();
    const h = setInterval(tick, 15000);
    return () => clearInterval(h);
  }, []);
  return <bdi>{time} GMT+4</bdi>;
}
export default function Portfolio() {
  const [ar, setAr] = useState(false),
    [menu, open] = useState(false),
    [active, mark] = useState("top"),
    [copied, copy] = useState(0);

  const [paused, pause] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => pause(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  const toggle = useRef<HTMLButtonElement>(null),
    anchor = useRef<[Element, number] | null>(null);
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const l = +ar;
  useEffect(() => {
    try {
      setAr(localStorage.getItem("language") === "ar");
    } catch {}
    function esc(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        toggle.current?.getAttribute("aria-expanded") === "true"
      ) {
        open(false);
        toggle.current.focus();
      }
    }

    addEventListener("keydown", esc);
    return () => {
      removeEventListener("keydown", esc);
    };
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dir = ar ? "rtl" : "ltr";
    root.lang = ar ? "ar" : "en";
    document.title = ar
      ? "علي العجمي | مؤسس خوص ورئيسها التنفيذي وشريك مؤسس في كور"
      : "Ali Al-Ajmi | Founder & CEO of Khos · Co-founder of COR";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        ar
          ? "مشاريع علي العجمي في الطائرات المسيّرة والذكاء الاصطناعي والزراعة في سلطنة عُمان وإنجازاته البحثية."
          : "Explore Ali Al-Ajmi’s work in Oman, from the COR health kiosk to smart palm weevil traps, autonomous drones and edge AI.",
      );
    if (anchor.current) {
      const [el, y] = anchor.current;
      requestAnimationFrame(() =>
        window.scrollBy({
          top: el.getBoundingClientRect().top - y,
          behavior: "instant",
        }),
      );
      anchor.current = null;
    }
  }, [ar]);
  function change() {
    const el = Array.from(
      document.querySelectorAll(
        "main section:not(#khos),.chapter:not([data-visible=false]),footer",
      ),
    ).find((e) => e.getBoundingClientRect().bottom > 100);
    if (el) anchor.current = [el, el.getBoundingClientRect().top];
    try {
      localStorage.setItem("language", ar ? "en" : "ar");
    } catch {}
    setAr(!ar);
    open(false);
  }
  const download = (
    <a className="btn" href={cv} download>
      <Download size={17} />
      {t("Download CV", "تحميل السيرة")}
    </a>
  );
  const label = (_n: string, text: string) => (
    <small className="label">{text}</small>
  );
  const place = t("Muscat, Oman", "مسقط، عُمان");
  return (
    <>
      <header>
        <div className="bar">
          <a
            href="#top"
            aria-label={t("Ali Al-Ajmi", "علي العجمي")}
            onClick={() => open(false)}
          >
            {logo}
          </a>
          <nav id="navigation" className={menu ? "open" : ""}>
            {nav.map(([id, en, a]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => open(false)}
              >
                {t(en, a)}
              </a>
            ))}
            <i className="cursor" />
            <a
              className="mobileMedia"
              href="#media"
              onClick={() => open(false)}
            >
              {t("TV interview", "المقابلة التلفزيونية")}
            </a>
          </nav>
          <div className="controls">
            <Commands ar={ar} change={change} hide={() => open(false)} />
            <button
              onClick={change}
              aria-label={t("AR · Switch to Arabic", "EN · Switch to English")}
            >
              {t("AR", "EN")}
            </button>
            <a
              href="#contact"
              className="btn small"
              onClick={() => open(false)}
            >
              {t("Let's talk", "تواصل معي")} <ArrowUpRight size={16} />
            </a>
            <button
              className="hamb"
              ref={toggle}
              aria-expanded={menu}
              aria-controls="navigation"
              aria-label={t("Menu", "القائمة")}
              onClick={() => open(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <link
        rel="preload"
        href="/models/aa.webp"
        as="image"
        fetchPriority="high"
      />
      <main onClick={() => open(false)}>
        <section className="hero" id="top">
          <div className="stage">
            <div className="intro">
              <small className="status">
                <i />
                {t("Available for collaboration", "متاح للتعاون")}
              </small>
              <h1>
                {t("Ali Al-Ajmi", "علي العجمي")}
                <em>.</em>
              </h1>
              <div className="role">
                {t("Engineer. Builder. Founder.", "مهندس. مبتكر. مؤسس.")}
              </div>
              <p>
                {t(
                  "Founder & CEO of Khos. Co-founder of COR.",
                  "المؤسس والرئيس التنفيذي لخوص، والشريك المؤسس لشركة كور.",
                )}
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  {t("Explore my work", "استكشف أعمالي")}{" "}
                  <ArrowDown size={17} />
                </a>
                {download}
              </div>
            </div>
            <div className="art" aria-hidden="true">
              <Model name="aa" />
            </div>
          </div>
          <div className="bottom">
            <small>
              <MapPin size={16} />
              {place}
            </small>
            <a
              href="#stats"
              aria-label={t("Scroll to explore", "مرّر للاستكشاف")}
            >
              <ChevronDown size={22} />
            </a>
          </div>
        </section>
        <section id="stats" className="wrap stats">
          {[
            [awards.length, "", t("Competition awards", "جوائز في المسابقات")],
            [
              awards.filter((a) => a[5] === 1).length,
              "×",
              t("First place", "المركز الأول"),
            ],
            [10000, " OMR", t("Upgrade funding", "تمويل أبجريد")],
            [grant, " OMR", t("Research grant", "منحة بحثية")],
          ].map(([n, suffix, title]) => (
            <div key={title}>
              <strong dir="ltr">
                <span data-count={n}>{n.toLocaleString("en-US")}</span>
                <em>{suffix}</em>
              </strong>
              <p>{title}</p>
            </div>
          ))}
        </section>
        <Trace />
        <div id="projects">
          <Khos ar={ar} />
        </div>
        <section className="wrap" id="research">
          <article className="grant reveal funding">
            <div>
              <small>{t("Upgrade · Khos", "أبجريد · خوص")}</small>
              <strong dir="ltr">
                <span data-count="10000">10,000</span> <em>OMR</em>
              </strong>
            </div>
            <div>
              <h3>{t("Funding and incubation", "تمويل واحتضان")}</h3>
              <p>
                {t(
                  "Khos received funding and incubation through the Research and Innovation Authority’s Upgrade programme.",
                  "حصل مشروع خوص على تمويل بقيمة ١٠٬٠٠٠ ريال عُماني واحتضان ضمن برنامج «أبجريد» من هيئة البحث العلمي والابتكار.",
                )}
              </p>
            </div>
          </article>
          <article className="grant reveal">
            <div>
              <small>
                <FlaskConical />
                {t("Research grant", "منحة بحثية")}
              </small>
              <strong dir="ltr">
                <span data-count={grant}>1,500</span> <em>OMR</em>
              </strong>
            </div>
            <div>
              <small>
                {t("Research paper · April 2026", "ورقة بحثية · أبريل ٢٠٢٦")}
              </small>
              <h3 lang="en" dir="ltr">
                {paper}
              </h3>
              <p>
                {t(
                  "I authored this paper on detecting and controlling red palm weevils with AI and IoT, with support from the Research and Innovation Authority.",
                  "ألّفت هذه الورقة عن الكشف المبكر عن سوسة النخيل الحمراء ومكافحتها باستخدام الذكاء الاصطناعي وإنترنت الأشياء، بدعم من هيئة البحث العلمي والابتكار.",
                )}
              </p>
            </div>
          </article>
        </section>
        <Trace heart />
        <Cor ar={ar} />
        <Gallery ar={ar} />
        <div className="paper">
          <section className="wrap" id="about">
            <div className="feature reveal">
              <div className="monogram">
                {photo("oman", "")}
                <div className="location">
                  <MapPin size={19} />
                  {place}
                </div>
              </div>
              <div>
                {label("03", t("About me", "عنّي"))}
                <h2>
                  {t("I'm Ali", "أنا علي")}
                  <em>.</em>
                </h2>
                <p>
                  {t(
                    "I work on two very different questions in Oman. How can a grower spot a weevil before a palm shows damage? How can a child feel at ease taking a health measurement?",
                    "أشتغل في عُمان على سؤالين مختلفين. كيف ننبّه المزارع قبل أن يظهر ضرر السوسة على النخلة؟ وكيف نجعل الطفل أكثر ارتياحًا أثناء الفحص؟",
                  )}
                </p>
                <p>
                  {t(
                    "Those questions guide my work at Khos and COR. I’m also in my final year studying Networking and Database Systems at Sohar University.",
                    "هذان السؤالان يوجّهان عملي في خوص وكور. وأنا حاليًا في السنة الأخيرة بتخصص الشبكات وأنظمة قواعد البيانات في جامعة صحار.",
                  )}
                </p>
                <div className="actions">
                  {download}
                  <a href={social.LinkedIn} className="link">
                    LinkedIn <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </div>
            <h3 className="sub">
              {t("Experience & leadership", "الخبرة والقيادة")}
            </h3>
            <div className="grid">
              {roles.map((r) => (
                <article className="tile reveal" key={r[0]}>
                  <h3>{r[l]}</h3>
                  <p>{r[2 + l]}</p>
                </article>
              ))}
            </div>
          </section>
          <section id="expertise" className="wrap">
            {label("04", t("Toolkit", "الأدوات"))}
            <h2>
              {t("Technical expertise", "المهارات التقنية")}
              <em>.</em>
            </h2>
            <div className="grid">
              {[
                ...skills,
                [
                  "Cybersecurity",
                  "الأمن السيبراني",
                  "Web application security",
                  "أمان تطبيقات الويب",
                ],
              ].map((v, i) => {
                const Icon = icons[i];
                return (
                  <details className="tile reveal" key={v[0]}>
                    <summary>
                      <Icon />
                      <h3>{v[l]}</h3>
                    </summary>
                    <p>{v[2 + l] || v[2]}</p>
                    {[
                      ["biometric"],
                      ["assistant", "potron"],
                      ["khos", "cor"],
                      ["soil", "cor"],
                      ["logistics", "ratq"],
                      ["khos"],
                      ["security", "potron"],
                    ][i].map((id) => (
                      <a className="link" key={id} href={"#" + id}>
                        {
                          (
                            {
                              khos: ["Khos", "خوص"],
                              cor: ["COR", "كور"],
                              assistant: ["Study assistant", "المساعد الجامعي"],
                              biometric: projects[2].name,
                              logistics: projects[1].name,
                              ratq: ["Ratq", "رتق"],
                              soil: ["Smart soil", "التربة الذكية"],
                              security: ["Web security", "أمان الويب"],
                              potron: ["Potron", "بوترون"],
                            } as Record<string, string[]>
                          )[id][l]
                        }{" "}
                        ↗
                      </a>
                    ))}
                  </details>
                );
              })}
            </div>
            <h3 className="sub">
              {t("Education & training", "التعليم والتدريب")}
            </h3>
            <div className="grid">
              {[
                [
                  t("Sohar University", "جامعة صحار"),
                  t(
                    "BSc in Networking and Database Systems · Final year · 2022 – Present",
                    "بكالوريوس الشبكات وقواعد البيانات · السنة الأخيرة · ٢٠٢٢ حتى الآن",
                  ),
                ],
                ["AWS Academy", "AWS Academy Graduate – Cloud Foundations"],
                [
                  "Red Hat Academy",
                  t(
                    "Red Hat System Administration I (RH124) · August 2025",
                    "Red Hat System Administration I (RH124) · أغسطس ٢٠٢٥",
                  ),
                ],
                [
                  "Cisco Networking Academy",
                  t(
                    "Internet of Things, cybersecurity and network simulation",
                    "إنترنت الأشياء والأمن السيبراني ومحاكاة الشبكات",
                  ),
                ],
              ].map(([name, info]) => (
                <article className="tile" key={name}>
                  <GraduationCap />
                  <h3>{name}</h3>
                  <p>{info}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
        <section className="wrap" id="recognition">
          <div id="awards" />
          {label("05", t("Recognition", "التكريم"))}
          <h2>
            {t("7 awards", "٧ جوائز")}
            <em>.</em>
          </h2>
          <div className="medals">
            {["#E5C68D", "#bfcfe0", "#ce875b"].map((color, i) => (
              <div key={color}>
                <svg viewBox="0 0 120 120" aria-hidden>
                  <defs>
                    <linearGradient id={"m" + i} x2=".9" y2=".6">
                      <stop stopColor={color} />
                      <stop offset=".32" stopColor="#fff" />
                      <stop offset=".55" stopColor={color} />
                      <stop offset=".8" stopColor="#412e22" />
                      <stop offset="1" stopColor={color} />
                    </linearGradient>
                  </defs>
                  <g fill={"url(#m" + i + ")"}>
                    <circle cx="60" cy="60" r="56" />
                    <circle
                      cx="60"
                      cy="60"
                      r="51"
                      fill="#171515"
                      opacity=".55"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      stroke={color}
                      strokeDasharray="1 3"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path d="M25 79 49 34 60 55 54 67 49 57 37 79ZM45 79 69 34 94 79H81L69 57 57 79Z" />
                  </g>
                </svg>
                <strong>
                  {[5, 1, 1][i]}{" "}
                  {ar
                    ? ["ذهبية", "فضية", "برونزية"][i]
                    : ["Gold", "Silver", "Bronze"][i]}
                </strong>
              </div>
            ))}
          </div>
          <div className="timeline">
            <div className="line" />
            {awards.map((a) => (
              <article className="award" key={a[1]}>
                <div>
                  <small
                    style={{
                      color:
                        a[5] === 1
                          ? "#e8c477"
                          : a[5] === 3
                            ? "#eba47a"
                            : "#d5d9e0",
                    }}
                  >
                    <Trophy size={17} />
                    {a[5] === 1
                      ? t("1st place", "المركز الأول")
                      : a[5] === 2
                        ? t("2nd place", "المركز الثاني")
                        : t("3rd place", "المركز الثالث")}
                  </small>
                  <h3>{a[1 + l]}</h3>
                  {a[3] && <p>{a[3 + l]}</p>}
                </div>
                <strong>{a[0]}</strong>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap" id="media">
          <h2>
            {t("Media & workshops", "الإعلام والورش")}
            <em>.</em>
          </h2>
          <div className="outreach">
            <article className="tile">
              <small>
                {t(
                  "Oman TV · October 2026",
                  "تلفزيون سلطنة عُمان · أكتوبر ٢٠٢٦",
                )}
              </small>
              <h3>{t("Qahwat Al Sabah", "قهوة الصباح")}</h3>
              <p>
                {t(
                  "I joined the morning programme to explain how Khos uses smart traps to protect date palms from red palm weevils.",
                  "استضافني برنامج «قهوة الصباح» لشرح آلية عمل مصائد خوص الذكية لحماية النخيل من السوسة الحمراء.",
                )}
              </p>
              <a
                className="btn interview"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.instagram.com/reel/De8jH9rMv4_/"
              >
                <Play size={16} fill="currentColor" />
                {t("Watch on Instagram", "شاهد المقابلة على إنستغرام")}
                <ArrowUpRight size={16} />
              </a>
            </article>
            <article className="tile">
              <div className="instruments">
                <Cpu />
                <GraduationCap />
                <Plane />
              </div>
              <small>{t("Hands-on workshops", "ورش تطبيقية")}</small>
              <h3>
                {t(
                  "From sensors to drones",
                  "من المستشعرات إلى الطائرات المسيّرة",
                )}
              </h3>
              <p>
                {t(
                  "I organise and lead workshops on IoT, graduation projects and integrating AI into drones.",
                  "أنظّم وأقدّم ورشًا تطبيقية في إنترنت الأشياء ومشاريع التخرج ودمج الذكاء الاصطناعي بالطائرات المسيّرة.",
                )}
              </p>
            </article>
          </div>
        </section>
        <Repositories ar={ar} />
      </main>
      <footer id="contact">
        <div className="wrap">
          {label("06", t("Contact", "التواصل"))}
          <h2>
            {t("Let’s create something meaningful", "لنبنِ معًا شيئًا له أثر")
              .split(" ")
              .map((word) => (
                <span key={word}>{word} </span>
              ))}
            <em>.</em>
          </h2>
          <div className="actions">
            <a className="btn primary" href={"mailto:" + email}>
              {t("Start a conversation", "راسلني")}
              <ArrowUpRight size={18} />
            </a>
            {download}
          </div>
          <div className="contacts">
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  copy(1);
                } catch {
                  copy(-1);
                }
                setTimeout(() => copy(0), 3000);
              }}
            >
              {email}
              {copied === 1 ? <Check /> : <Copy />}
              <span aria-live="polite">
                {copied === 1
                  ? t("Copied", "تم النسخ")
                  : copied === -1
                    ? t("Select to copy", "حدد للنسخ")
                    : ""}
              </span>
            </button>
            <a dir="ltr" href={"tel:" + phone.replaceAll(" ", "")}>
              {phone}
            </a>
            {Object.entries(social).map(([name, url]) => (
              <a key={name} href={url}>
                {name} ↗
              </a>
            ))}
          </div>
          {logo}
          <div className="row end">
            <small>
              © {new Date().getFullYear()}{" "}
              {t("Ali Hussein Ali Al-Ajmi", "علي حسين علي العجمي")}
            </small>
            <small>
              {place} · <Clock />
            </small>
            <a href="#top" aria-label={t("Back to top", "إلى الأعلى")}>
              <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
      <Motion mark={mark} paused={paused} ar={ar} />
    </>
  );
}
