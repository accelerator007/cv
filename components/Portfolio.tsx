"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  MapPin,
  Menu,
  X,
  Pause,
  Play,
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
  ArrowRight,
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
  additionalWork,
  paper,
} from "@/data/content";
import Repositories from "./Repositories";
import Motion from "./Motion";
import s from "./Portfolio.module.css";
const icons = [Network, CodeXml, Cpu, Radio, Plane, Cloud];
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
    [selected, select] = useState(0),
    [copied, copy] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, pause] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let off = false;
      try {
        off = localStorage.getItem("motion") === "off";
      } catch {}
      pause(query.matches || off);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  function flip() {
    try {
      localStorage.setItem("motion", paused ? "on" : "off");
    } catch {}
    pause(!paused);
  }
  const dialog = useRef<HTMLDialogElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    anchor = useRef<[Element, number] | null>(null);
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const l = ar ? 1 : 0,
    p = projects[selected],
    k = projects[0];
  useEffect(() => {
    try {
      setAr(localStorage.getItem("language") === "ar");
    } catch {}
    const entries = nav.map(([id]) => document.getElementById(id)!);
    function scan() {
      let current = "top";
      entries.forEach((e) => {
        if (e.getBoundingClientRect().top <= 155) current = e.id;
      });
      mark(current);
      document.documentElement.style.setProperty(
        "--progress",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
    }
    function esc(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        !dialog.current?.open &&
        toggle.current?.getAttribute("aria-expanded") === "true"
      ) {
        open(false);
        toggle.current.focus();
      }
    }
    scan();
    addEventListener("scroll", scan, { passive: true });
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("scroll", scan);
      removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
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
      window.scrollBy({
        top: el.getBoundingClientRect().top - y,
        behavior: "instant",
      });
      anchor.current = null;
    }
  }, [ar]);
  function change() {
    const el = Array.from(
      document.querySelectorAll("main section,footer"),
    ).find((e) => e.getBoundingClientRect().bottom > 100);
    if (el) anchor.current = [el, el.getBoundingClientRect().top];
    try {
      localStorage.setItem("language", ar ? "en" : "ar");
    } catch {}
    setAr(!ar);
    open(false);
  }
  function show(i: number) {
    select(i);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  const download = (
    <a className="btn" href={cv} download>
      <Download size={17} />
      {t("Download CV", "تحميل السيرة")}
    </a>
  );
  const tags = (project: typeof k) => (
    <div className="tags">
      {project.tags.map((v) => (
        <span key={v}>{v}</span>
      ))}
    </div>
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
          </nav>
          <div className="controls">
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
      <link rel="preload" href="/orbit.webp" as="image" fetchPriority="high" />
      <main onClick={() => open(false)}>
        <section className={s.hero} id="top">
          <div className={s.stage}>
            <div className={s.intro} key={l}>
              <small className={s.status}>
                <i />
                {t("Available for collaboration", "متاح للتعاون")}
              </small>
              <h1>{t("Ali Al-Ajmi", "علي العجمي")}</h1>
              <div className={s.role}>
                {t("Engineer. Builder. Founder.", "مهندس. مبتكر. مؤسس.")}
              </div>
              <p>
                {t(
                  "Founder & CEO of Khos. Co-founder of COR.",
                  "المؤسس والرئيس التنفيذي لخوص، والشريك المؤسس لشركة كور.",
                )}
                <br />
                {t(
                  "I build smart farming systems and interactive health technology for children in Oman.",
                  "أطوّر في عُمان أنظمة للزراعة الذكية وتقنيات صحية تفاعلية للأطفال.",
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
            <div className={s.art} aria-hidden="true">
              <div className="orb">
                <canvas ref={canvas} />
              </div>
            </div>
          </div>
          <div className={s.bottom}>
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
            <button
              onClick={flip}
              aria-label={
                paused
                  ? t("Play animations", "تشغيل الحركة")
                  : t("Pause animations", "إيقاف الحركة")
              }
              title={
                paused
                  ? t("Play animations", "تشغيل الحركة")
                  : t("Pause animations", "إيقاف الحركة")
              }
            >
              {paused ? (
                <Play size={15} fill="currentColor" />
              ) : (
                <Pause size={15} fill="currentColor" />
              )}
            </button>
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
        <section id="projects" className="wrap">
          <div className="feature reveal">
            <div>
              {label("01", t("Featured project", "المشروع الرئيسي"))}
              <h2>
                {k.name[l]}
                <em>.</em>
              </h2>
              <h3>{k.desc[l]}</h3>
              <p>{k.detail[l]}</p>
              {tags(k)}
              <button className="btn" onClick={() => show(0)}>
                {t("Explore Khos", "استكشف خوص")}
                <ArrowUpRight size={17} />
              </button>
            </div>
            <button className="cover" onClick={() => show(0)}>
              {photo("khos", k.name[l])}
              <b>Khos</b>
            </button>
          </div>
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
          <article className="grant reveal" id="research">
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
          {label("02", t("Portfolio", "الأعمال"))}
          <h2>
            {t("Selected projects", "مشاريع مختارة")}
            <em>.</em>
          </h2>
          <article id="cor" className="cor reveal">
            <div>
              <small className="label">
                {t(
                  "Health technology · Ages 3–13",
                  "التقنية الصحية · من ٣ إلى ١٣ سنة",
                )}
              </small>
              <h3>
                {t("COR", "كور")}
                <em>.</em>
              </h3>
              <p>
                {t(
                  "I co-founded COR to build an interactive health kiosk for children. An AI agent and a 3D character guide each child through a series of measurements.",
                  "شاركت في تأسيس شركة كور لتطوير كشك صحي للأطفال. يرشد وكيل ذكاء اصطناعي وشخصية تفاعلية ثلاثية الأبعاد الطفل خلال خطوات القياس.",
                )}
              </p>
              <details>
                <summary>
                  {t("Sensors and hardware", "المستشعرات والأجهزة")}
                </summary>
                <p>
                  {t(
                    "Height (HC-SR04), weight (HX711), temperature (MLX90614), blood oxygen and pulse (MAX30102), and touch ECG. The kiosk uses ESP32, Arduino and Raspberry Pi 5.",
                    "الطول (HC-SR04)، والوزن (HX711)، والحرارة (MLX90614)، وأكسجين الدم والنبض (MAX30102)، وتخطيط القلب باللمس. يعتمد الكشك على ESP32 وArduino وRaspberry Pi 5.",
                  )}
                </p>
              </details>
            </div>
            <svg
              viewBox="0 0 400 200"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
            >
              {[50, 72, 94].map((r) => (
                <circle key={r} cx="200" cy="100" r={r} opacity=".28" />
              ))}
              <path
                strokeWidth="3"
                strokeLinejoin="round"
                d="M0 108H82Q97 108 108 91T131 108H159L174 134L194 35L214 172L232 108H259Q277 67 297 108H400"
              />
              <circle cx="297" cy="108" r="6" fill="white" />
            </svg>
          </article>
          <div className="projects">
            {projects.slice(1).map((v, i) => (
              <button
                key={v.key}
                className="card reveal"
                onClick={() => show(i + 1)}
              >
                {photo(v.key, v.name[l])}
                <b>{v.tags[0]}</b>
                <div>
                  <h3>
                    {v.name[l]} <ArrowUpRight />
                  </h3>
                  <p>{v.desc[l]}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="moreWork">
            {additionalWork.map((v) => (
              <details key={v[0]}>
                <summary>{v[l]}</summary>
                <p>{v[l + 2]}</p>
              </details>
            ))}
          </div>
        </section>
        <div className="paper">
          <section className="wrap" id="about">
            <div className="feature reveal">
              <div className="monogram">
                {photo("oman", "")}
                {logo}
              </div>
              <div>
                {label("03", t("About me", "عنّي"))}
                <h2>
                  {t("I'm Ali", "أنا علي")}
                  <em>.</em>
                </h2>
                <p>
                  {t(
                    "I’m a final-year Networking and Database Systems student at Sohar University. I founded Khos, where I serve as CEO, and co-founded COR.",
                    "أنا طالب في السنة الأخيرة بتخصص الشبكات وأنظمة قواعد البيانات في جامعة صحار. أسست خوص وأتولى رئاستها التنفيذية، وشاركت في تأسيس شركة كور.",
                  )}
                </p>
                <p>
                  {t(
                    "I work across hardware and software, from configuring flight controllers to managing the servers that process field data.",
                    "أعمل على الأجهزة والبرمجيات معًا، من ضبط متحكمات الطيران إلى إدارة الخوادم التي تعالج البيانات الميدانية.",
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
              {skills.map((v, i) => {
                const Icon = icons[i];
                return (
                  <article className="tile reveal" key={v[0]}>
                    <Icon />
                    <h3>{v[l]}</h3>
                    <p>{v[2 + l] || v[2]}</p>
                  </article>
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
          {label("05", t("Recognition", "التكريم"))}
          <h2>
            {t("Awards", "الجوائز")}
            <em>.</em>
          </h2>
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
        <section className="wrap">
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
            </article>
            <article className="tile">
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
            {t("Let's build something", "لنبنِ شيئًا معًا")}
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
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            aria-label={t("Close", "إغلاق")}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <div className="dialogArt" key={p.key}>
            {photo(p.key, p.name[l])}
          </div>
          <div>
            <h2 id="project-title">{p.name[l]}</h2>
            <h3>{p.desc[l]}</h3>
            <p>{p.detail[l]}</p>
            {tags(p)}
            <button
              className="link"
              onClick={() => {
                select((selected + 1) % projects.length);
                dialog.current?.scrollTo(0, 0);
              }}
            >
              {t("Next project", "المشروع التالي")} <ArrowRight size={18} />
            </button>
          </div>
        </article>
      </dialog>
      <Motion canvas={canvas} paused={paused} ar={ar} />
    </>
  );
}
