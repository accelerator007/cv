import { useState } from "react";
import { ChevronRight } from "lucide-react";

// Each bilingual sequence traces the system from input to output.
const cases: Record<string, string[][]> = {
  ratq: [
    ["Prototype · Systems design", "نموذج أولي · تصميم النظام"],
    [
      "Sense",
      "الرصد",
      "IoT sensors monitor the pipeline for signs of a leak.",
      "تراقب المستشعرات خط الأنابيب لرصد مؤشرات التسرب.",
    ],
    [
      "Locate",
      "الموقع",
      "The detected leak sets the destination for the drone.",
      "يحدد موضع التسرب وجهة الطائرة المسيّرة.",
    ],
    [
      "Respond",
      "التدخل",
      "The prototype links detection to a proposed sealing step in one control loop.",
      "يربط النموذج الرصد بخطوة مقترحة لإغلاق موضع التسرب في حلقة تحكم واحدة.",
    ],
  ],
  soil: [
    ["Field instrumentation & integration", "ربط مستشعرات الحقل"],
    [
      "Measure",
      "القياس",
      "A single field bus collects soil chemistry and weather readings.",
      "يجمع ناقل واحد قراءات كيمياء التربة والطقس.",
    ],
    [
      "Transmit",
      "الإرسال",
      "The cellular link carries readings beyond the farm’s wired network.",
      "ينقل الاتصال الخلوي القراءات خارج نطاق الشبكة السلكية للمزرعة.",
    ],
    [
      "Classify",
      "التصنيف",
      "The model uses the combined readings to classify soil health.",
      "يجمع النموذج القراءات لتصنيف صحة التربة.",
    ],
  ],
  logistics: [
    ["Khos · Flight systems integration", "خوص · دمج أنظمة الطيران"],
    [
      "Pick up",
      "الحمل",
      "The electromagnetic gripper engages the trap.",
      "يثبّت القابض الكهرومغناطيسي المصيدة.",
    ],
    [
      "Fly",
      "الطيران",
      "The controller coordinates the motors during transport between palms.",
      "ينسّق متحكم الطيران عمل المحركات أثناء النقل بين النخيل.",
    ],
    [
      "Release",
      "الإفلات",
      "The gripper releases the trap at its destination for deployment or replacement.",
      "يفلت القابض المصيدة في موقعها لوضعها أو استبدالها.",
    ],
  ],
  assistant: [
    ["On-device AI development", "تطوير الذكاء الاصطناعي المحلي"],
    [
      "Lecture",
      "المحاضرة",
      "The lecture audio stays on the iPad.",
      "يبقى صوت المحاضرة على جهاز iPad.",
    ],
    [
      "Transcript",
      "التفريغ",
      "Speech becomes text for the local language model.",
      "يتحوّل الصوت إلى نص يعالجه نموذج اللغة المحلي.",
    ],
    [
      "Study",
      "المراجعة",
      "The assistant turns the transcript into a study guide.",
      "ينظّم المساعد النص في دليل للمذاكرة.",
    ],
  ],
  biometric: [
    ["Local recognition system design", "تصميم نظام التعرّف المحلي"],
    [
      "Capture",
      "الإدخال",
      "The school device collects a face image for matching.",
      "يلتقط جهاز المدرسة صورة الوجه للمطابقة.",
    ],
    [
      "Match",
      "المطابقة",
      "Face matching runs inside the school network.",
      "تجري مطابقة الوجه داخل شبكة المدرسة.",
    ],
    [
      "Record",
      "التسجيل",
      "The result feeds the local attendance register.",
      "تُستخدم نتيجة المطابقة في سجل الحضور المحلي.",
    ],
  ],
  potron: [
    ["Web interface development", "تطوير واجهة الويب"],
    [
      "Website",
      "الموقع",
      "A single website is the starting point for all four checks.",
      "تبدأ الفحوص الأربعة من موقع واحد.",
    ],
    [
      "Audit",
      "الفحص",
      "The review covers speed, accessibility, search visibility and security.",
      "تشمل المراجعة السرعة وسهولة الوصول والظهور في البحث والأمان.",
    ],
    [
      "Review",
      "المراجعة",
      "One interface brings the findings together for comparison.",
      "تعرض الواجهة نتائج الفحوص معًا لتسهيل المقارنة.",
    ],
  ],
  sterling: [
    ["Website design & development", "تصميم الموقع وتطويره"],
    [
      "Identity",
      "الهوية",
      "Visitors first meet the grooming brand.",
      "يتعرّف الزائر على علامة العناية بالرجال.",
    ],
    [
      "Services",
      "الخدمات",
      "The service descriptions explain what Sterling offers.",
      "يستعرض الزائر وصف الخدمات التي تقدمها Sterling.",
    ],
    [
      "Choice",
      "الاختيار",
      "Visitors can identify the service that suits them before a visit.",
      "يستطيع الزائر تحديد الخدمة المناسبة قبل زيارته.",
    ],
  ],
  security: [
    ["Dashboard development", "تطوير لوحات المتابعة"],
    [
      "Findings",
      "النتائج",
      "Individual assessment findings form the input.",
      "تبدأ اللوحة بنتائج تقييم أمان التطبيق.",
    ],
    [
      "Organise",
      "التنظيم",
      "The dashboard collects related findings in one view.",
      "تجمع اللوحة النتائج المرتبطة في عرض واحد.",
    ],
    [
      "Review",
      "المراجعة",
      "The reviewer can examine individual findings in context.",
      "يمكن للمراجع دراسة كل نتيجة ضمن سياق الفحص.",
    ],
  ],
};
export function CaseStudy({
  ar,
  id,
  solution,
}: {
  ar: boolean;
  id: string;
  solution: string;
}) {
  const [n, set] = useState(0),
    l = +ar,
    [role, ...steps] = cases[id];
  return (
    <div className="caseStudy">
      <small>
        {ar ? "دوري" : "My role"} · {role[l]}
      </small>
      <p>{solution}</p>
      <div className="process">
        <strong>{ar ? "كيف يعمل؟" : "How it works"}</strong>
        <div>
          {steps.map((v, i) => (
            <button key={i} aria-pressed={n === i} onClick={() => set(i)}>
              <small>0{i + 1}</small>
              {v[l]}
              {i < 2 && <ChevronRight size={16} />}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <span key={n}>{steps[n][2 + l]}</span>
        </p>
      </div>
    </div>
  );
}
