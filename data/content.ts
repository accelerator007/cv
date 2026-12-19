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
      "I founded Khos, originally Saaf, to detect red palm weevils early. Smart traps use ultraviolet light and fans to disperse pheromones. A Raspberry Pi 5 runs YOLOv8 to identify insects, and khos.om delivers alerts. Autonomous drones transport the traps.",
      "أسست خوص، المعروفة سابقًا بسعف، للكشف المبكر عن سوسة النخيل الحمراء. تجمع المصائد بين الأشعة فوق البنفسجية ومراوح لنشر الفرمونات. يتعرّف النظام على الحشرات باستخدام YOLOv8 على Raspberry Pi 5، وتصل التنبيهات عبر khos.om. تتولى الطائرات المسيّرة نقل المصائد.",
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
      "Moving traps between palms requires a controlled pickup and release. I integrated a JIYI K++ V2 flight controller and Hobbywing components with electromagnetic grippers to carry traps to their deployment sites.",
      "يتطلب نقل المصائد بين النخيل تحكمًا دقيقًا في حملها وإفلاتها. دمجت متحكم الطيران JIYI K++ V2 ومكونات Hobbywing مع قوابض كهرومغناطيسية لنقل المصائد إلى مواقعها.",
    ],
    tags: ["JIYI K++ V2", "Hobbywing", "Robotics"],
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
    "As CEO, I lead the hardware, software and data teams. Khos secured OMR 10,000 and incubation through Upgrade.",
    "بصفتي الرئيس التنفيذي، أقود فرق الأجهزة والبرمجيات وتحليل البيانات. حصلت خوص على تمويل بقيمة ١٠٬٠٠٠ ريال عُماني واحتضان من برنامج أبجريد.",
  ],
  [
    "Co-founder, COR",
    "الشريك المؤسس لشركة كور",
    "At COR, I bring together embedded hardware, an AI agent and an interactive 3D character for a children’s health kiosk.",
    "أشارك في تطوير كشك صحي للأطفال يجمع الأنظمة المدمجة ووكيل ذكاء اصطناعي وشخصية تفاعلية ثلاثية الأبعاد.",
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
    "YOLOv8 · Computer vision · Learning NVIDIA Jetson Nano",
    "YOLOv8 · الرؤية الحاسوبية · أتعلّم استخدام NVIDIA Jetson Nano",
  ],
  [
    "IoT & embedded systems",
    "إنترنت الأشياء والأنظمة المدمجة",
    "Raspberry Pi 5 · Arduino · ESP32 · RS-485 · Sensors",
    "Raspberry Pi 5 · Arduino · ESP32 · RS-485 · المستشعرات",
  ],
  [
    "Drones & robotics",
    "الطائرات المسيّرة والروبوتات",
    "Pixhawk · JIYI K++ V2 · Hobbywing · Flight control",
    "Pixhawk · JIYI K++ V2 · Hobbywing · التحكم بالطيران",
  ],
  [
    "Cloud & infrastructure",
    "السحابة والبنية التحتية",
    "AWS · Oracle Cloud · Linux · Web application penetration testing",
    "AWS · Oracle Cloud · Linux · اختبار اختراق تطبيقات الويب",
  ],
];
export const awards = [
  [
    "2026",
    "AI Agent Development Challenge",
    "تحدي تطوير وكلاء الذكاء الاصطناعي",
    "December",
    "ديسمبر",
    1,
  ],
  [
    "2026",
    "Numu Entrepreneurship Bootcamp",
    "معسكر نمو الريادي",
    "December",
    "ديسمبر",
    3,
  ],
  [
    "2026",
    "ESG Forum Hackathon",
    "هاكاثون منتدى الحوكمة البيئية والاجتماعية وحوكمة الشركات (ESG)",
    "College of Banking and Financial Studies",
    "كلية الدراسات المصرفية والمالية",
    1,
  ],
  [
    "2026",
    "Riyada Competition",
    "مسابقة ريادة",
    "Authority for Small and Medium Enterprises Development",
    "هيئة تنمية المؤسسات الصغيرة والمتوسطة",
    1,
  ],
  [
    "2026",
    "Entrepreneurship Hackathon",
    "هاكاثون ريادة الأعمال",
    "University of Technology and Applied Sciences, Muscat",
    "جامعة التقنية والعلوم التطبيقية بمسقط",
    1,
  ],
  ["2026", "CardioTech Competition", "مسابقة CardioTech", "", "", 1],
  [
    "2025",
    "Smart Systems Development and Innovation Competition",
    "مسابقة تطوير الأنظمة الذكية والابتكار",
    "Sohar University",
    "جامعة صحار",
    2,
  ],
] as const;
export const additionalWork = [
  [
    "Ratq / SANAD",
    "رتق / سَند",
    "A closed-loop system designed to detect and seal leaks in high-pressure oil and gas pipelines using IoT sensors and autonomous drones.",
    "نظام مغلق الحلقة يجمع مستشعرات إنترنت الأشياء والطائرات المسيّرة المستقلة لاكتشاف تسرّبات خطوط النفط والغاز عالية الضغط وإغلاقها.",
  ],
  [
    "Smart soil monitoring",
    "مراقبة التربة والزراعة الذكية",
    "Industrial RS-485 sensors measure NPK, pH, conductivity, temperature and wind speed. A SIM7600E sends readings over 4G for AI-based soil health classification.",
    "تقرأ مستشعرات صناعية عبر RS-485 مستويات المغذيات (NPK) والحموضة والتوصيل الكهربائي والحرارة وسرعة الرياح. ترسل وحدة SIM7600E البيانات عبر شبكة 4G لتصنيف صحة التربة بالذكاء الاصطناعي.",
  ],
  [
    "On-device study assistant",
    "المساعد الجامعي على iPad",
    "An iPad assistant that transcribes lectures and prepares study guides locally using Gemma 4 12B.",
    "مساعد يعمل محليًا على iPad لتفريغ المحاضرات وإعداد أدلة الدراسة باستخدام نموذج Gemma 4 12B.",
  ],
  [
    "Web platforms",
    "منصات الويب",
    "I built the Khos monitoring and alert platform, the Sterling Mens Grooming website and dashboards for reviewing web security findings.",
    "طوّرت منصة خوص للمراقبة والتنبيهات وموقع Sterling Mens Grooming ولوحات لمراجعة نتائج فحص أمان المواقع.",
  ],
];
export const paper =
  "AI and IoT-Based Solution for Early Detection and Control of Red Palm Weevil";
