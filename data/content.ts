export const email = "alialajmi524@gmail.com",
  phone = "+968 9670 9444",
  cv = "/Ali-Al-Ajmi-CV.pdf";
export const social = {
  LinkedIn: "https://www.linkedin.com/in/ali-alajmi-a79a9a350",
  GitHub: "https://github.com/accelerator007",
  Instagram: "https://www.instagram.com/1ul3g",
};
export const nav = [
  ["top", "Home", "الرئيسية"],
  ["projects", "Work", "المشاريع"],
  ["about", "About", "عنّي"],
  ["expertise", "Expertise", "المهارات"],
  ["recognition", "Awards", "الجوائز"],
];
export const grant = 1500;
export const projects = [
  {
    key: "khos",
    name: ["Khos", "خوص"],
    desc: [
      "Detecting red palm weevils in Oman’s date palms.",
      "الكشف المبكر عن سوسة النخيل الحمراء في مزارع عُمان.",
    ],
    detail: [
      "Infestations can go unnoticed inside a palm. At Khos, formerly Saaf, I lead the team integrating sensor networks, AI cameras and autonomous drones to detect signs of infestation and deploy traps.",
      "قد تمر الإصابة داخل جذع النخلة دون ملاحظة. في خوص، المعروفة سابقًا بسعف، أقود فريقًا يدمج شبكات المستشعرات والكاميرات الذكية والطائرات المسيّرة لرصد علامات الإصابة ونشر المصائد.",
    ],
    tags: ["IoT", "Edge AI", "Drones", "Computer Vision"],
  },
  {
    key: "logistics",
    name: ["Autonomous Logistics", "النقل الذاتي"],
    desc: [
      "A drone that carries and replaces palm weevil traps.",
      "طائرة مسيّرة لنقل مصائد سوسة النخيل واستبدالها.",
    ],
    detail: [
      "Moving traps between palms requires a controlled pickup and release. I integrate a JIYI K++ flight controller and Hobbywing components with electromagnetic grippers to carry traps to their deployment sites.",
      "يتطلب نقل المصائد بين النخيل تحكمًا دقيقًا في حملها وإفلاتها. أدمج متحكم الطيران JIYI K++ ومكونات Hobbywing مع قوابض كهرومغناطيسية لنقل المصائد إلى مواقعها.",
    ],
    tags: ["JIYI K++", "Hobbywing", "Robotics"],
  },
  {
    key: "biometric",
    name: ["Biometric Attendance", "الحضور البيومتري"],
    desc: [
      "Face recognition that runs on school premises.",
      "تعرّف على الوجوه داخل شبكة المدرسة.",
    ],
    detail: [
      "Schools need attendance records while protecting student information. I designed a system that matches faces and records attendance locally, keeping processing on site.",
      "تحتاج المدارس إلى تسجيل الحضور مع الحفاظ على خصوصية الطلاب. صممت نظامًا يطابق الوجوه ويسجّل الحضور محليًا داخل المدرسة.",
    ],
    tags: ["Computer Vision", "Databases", "On-premise"],
  },
  {
    key: "potron",
    name: ["Potron Web Audit", "تدقيق المواقع مع Potron"],
    desc: ["Automated checks for websites.", "فحوصات آلية لجودة المواقع."],
    detail: [
      "Reviewing a site usually involves several tools. I built a web interface that brings AI-assisted performance, accessibility, SEO and security checks into one place.",
      "تتطلب مراجعة المواقع عادة استخدام عدة أدوات. طوّرت واجهة تجمع فحوص الأداء وإمكانية الوصول والظهور في محركات البحث والأمان بمساعدة الذكاء الاصطناعي.",
    ],
    tags: ["JavaScript", "HTML", "CSS", "AI"],
  },
];
export const roles = [
  [
    "Founder & CEO, Khos",
    "المؤسس والرئيس التنفيذي لخوص",
    "I set the direction for Khos, formerly Saaf, and coordinate hardware, software and data teams.",
    "أحدد توجه خوص، المعروفة سابقًا بسعف، وأقود فرق الأجهزة والبرمجيات وتحليل البيانات.",
  ],
  [
    "Lead Systems Engineer",
    "مهندس الأنظمة الرئيسي",
    "I connect field sensors, AI cameras and drone flight systems for palm weevil control.",
    "أربط المستشعرات الميدانية والكاميرات الذكية بأنظمة الطيران لمكافحة سوسة النخيل.",
  ],
  [
    "Server management",
    "إدارة الخوادم",
    "I monitor Linux servers and optimize cloud environments on AWS and Oracle Cloud.",
    "أراقب خوادم لينكس وأحسّن أداء البيئات السحابية على AWS وOracle Cloud.",
  ],
];
export const skills = [
  [
    "Networks & databases",
    "الشبكات وقواعد البيانات",
    "SQL · Network troubleshooting · Database management",
    "SQL · تشخيص أعطال الشبكات · إدارة البيانات",
  ],
  ["Programming", "البرمجة", "Python · Java · JavaScript · HTML · CSS"],
  [
    "Edge AI",
    "الذكاء الاصطناعي الطرفي",
    "Computer vision · Learning NVIDIA Jetson Nano",
    "الرؤية الحاسوبية · أتعلّم استخدام NVIDIA Jetson Nano",
  ],
  [
    "IoT & embedded systems",
    "إنترنت الأشياء والأنظمة المدمجة",
    "Raspberry Pi · ESP32 · Sensors",
    "Raspberry Pi · ESP32 · المستشعرات",
  ],
  [
    "Drones & robotics",
    "الطائرات المسيّرة والروبوتات",
    "JIYI K++ · Hobbywing · Flight control",
    "JIYI K++ · Hobbywing · التحكم بالطيران",
  ],
  [
    "Cloud & infrastructure",
    "السحابة والبنية التحتية",
    "AWS · Oracle Cloud · Linux · Security fundamentals",
    "AWS · Oracle Cloud · Linux · أساسيات الأمن السيبراني",
  ],
];
export const awards = [
  [
    "2026",
    "ESG Forum Hackathon",
    "هاكاثون منتدى ESG",
    "College of Banking and Financial Studies",
    "كلية الدراسات المصرفية والمالية",
    1,
  ],
  ["2026", "CardioTech Competition", "مسابقة CardioTech", "", "", 1],
  [
    "2025",
    "Smart Systems Development Competition",
    "مسابقة تطوير الأنظمة الذكية",
    "Sohar University",
    "جامعة صحار",
    2,
  ],
  [
    "",
    "Entrepreneurship Competition",
    "مسابقة ريادة الأعمال",
    "University of Technology and Applied Sciences, Muscat",
    "جامعة التقنية والعلوم التطبيقية بمسقط",
    1,
  ],
  [
    "",
    "Riyada Award",
    "جائزة ريادة",
    "Authority for Small and Medium Enterprises Development",
    "هيئة تنمية المؤسسات الصغيرة والمتوسطة",
    1,
  ],
] as const;
