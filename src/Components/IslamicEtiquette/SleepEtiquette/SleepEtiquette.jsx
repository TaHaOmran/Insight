import React, { useState } from 'react';

const questions = [
  {
    id: 1,
    question: "متى يجب أن تستيقظ وفقًا لآداب النوم؟",
    options: ["أنام حتى الظهر", "أستيقظ لصلاة الفجر", "أصليها بعد الشروق"],
    answer: "أستيقظ لصلاة الفجر",
  },
  {
    id: 2,
    question:
      "ما هو الذكر الذي يُقال عند النوم وبعد الاستيقاظ منه؟",
    options: [
      "عند النوم: سبحان الله، عند الاستيقاظ: الله أكبر",
      "عند النوم: لا إله إلا الله، عند الاستيقاظ: بسم الله",
      "عند النوم: باسمك اللهم أموت وأحيا، عند الاستيقاظ: الحمد لله الذي أحيانا بعدما أماتنا وإليه النشور",
    ],
    answer:
      "عند النوم: باسمك اللهم أموت وأحيا، عند الاستيقاظ: الحمد لله الذي أحيانا بعدما أماتنا وإليه النشور",
  },
  {
    id: 3,
    question: "ما هي وضعية النوم الصحيحة في الإسلام؟",
    options: [
      "أنام على ظهري",
      "أنام على بطني",
      "أنام على جنبي الأيمن، وأضع يدي اليمنى تحت خدي الأيمن",
    ],
    answer: "أنام على جنبي الأيمن، وأضع يدي اليمنى تحت خدي الأيمن",
  },
  {
    id: 4,
    question: "ما هو الشيء الذي يجب فعله للسرير قبل النوم؟",
    options: ["أنفض فراشي", "أرشه بالعطر فقط", "أضع الهاتف بجانبي"],
    answer: "أنفض فراشي",
  },
  {
    id: 5,
    question: "لماذا نؤمر بنفض الفراش قبل النوم؟ وما هي الحكمة من ذلك؟",
    options: [
      "لأنه ممتع",
      "للتأكد من نظافة الفراش وسنة عن النبي صلى الله عليه وسلم",
      "لأنه عادة منتشرة"
    ],
    answer: "للتأكد من نظافة الفراش وسنة عن النبي صلى الله عليه وسلم"
  },
  {
    id: 6,
    question: "ما هي أهمية قراءة أذكار النوم وآية الكرسي والمعوذات ثلاث مرات؟",
    options: [
      "للتسلية قبل النوم",
      "لتقوية الذاكرة",
      "للحماية والتحصين من الشرور والشياطين",
    ],
    answer: "للحماية والتحصين من الشرور والشياطين"
  },
  {
    id: 7,
    question: "لماذا يُنهى عن النوم على البطن تحديدًا؟",
    options: [
      "لأنه غير مريح",
      "لأنه قد يسبب ضررًا ويُعتبر من نوم أهل النار",
      "لأنه يجعلك تتأخر في الاستيقاظ"
    ],
    answer: "لأنه قد يسبب ضررًا ويُعتبر من نوم أهل النار"
  },
  {
    id: 8,
    question: "ما المقصود بالنوم على طهارة؟",
    options: [
      "أن أكون قد اغتسلت",
      "أن أكون متوضئًا قبل النوم",
      "أن أرتدي ملابس نظيفة فقط"
    ],
    answer: "أن أكون متوضئًا قبل النوم",
  },
  {
    id: 9,
    question: "ما الوضعية التي نهى عنها الإسلام أثناء النوم؟",
    options: ["النوم على الظهر", "النوم على الجنب الأيسر", "النوم على البطن"],
    answer: "النوم على البطن",
  },
  {
    id: 10,
    question: "ماذا يُستحب أن أقرأ من القرآن قبل النوم؟",
    options: [
      "سورة الكهف فقط",
      "آية الكرسي والإخلاص والمعوذتين",
      "سورة الفاتحة والمعوذات"
    ],
    answer: "آية الكرسي والإخلاص والمعوذتين",
  },
  {
    id: 11,
    question: "كم مرة يجب قراءة المعوذتين والإخلاص عند النوم؟",
    options: ["مرة واحدة", "مرتين", "ثلاث مرات"],
    answer: "ثلاث مرات",
  },
];

export default function SleepEtiquette() {
  const [userAnswers, setUserAnswers] = useState({});
  const [shownAnswers, setShownAnswers] = useState({});

  const handleOptionChange = (questionId, selectedOption) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: selectedOption }));
  };

  const toggleAnswer = (id) => {
    setShownAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return <>
    <div className="max-w-3xl mx-auto p-6 space-y-6 my-6" dir="rtl">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-4">
        أسئلة حول آداب النوم 😴
      </h1>

      {questions.map((q) => (
        <div
          key={q.id}
          className="bg-white rounded-2xl shadow-md border border-blue-100 p-5 transition-all duration-300"
        >
          <p className="text-xl font-semibold text-gray-800 mb-4">
            {q.id}. {q.question}
          </p>

          <div className="space-y-3 mb-4">
            {q.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center bg-gray-50 rounded-xl border px-4 py-2 cursor-pointer hover:bg-gray-100 transition ${
                  userAnswers[q.id] === option
                    ? 'border-blue-500 ring-2 ring-blue-200'
                    : 'border-gray-200'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${q.id}`}
                  value={option}
                  checked={userAnswers[q.id] === option}
                  onChange={() => handleOptionChange(q.id, option)}
                  className="ml-2"
                />
                {option}
              </label>
            ))}
          </div>

          <button
            onClick={() => toggleAnswer(q.id)}
            className={`mt-2 px-4 py-2 rounded-xl text-white font-medium transition ${
              !userAnswers[q.id]
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
            disabled={!userAnswers[q.id]}
          >
            {shownAnswers[q.id] ? 'إخفاء الإجابة' : 'عرض الإجابة'}
          </button>

          {shownAnswers[q.id] && (
            <div
              className={`mt-4 p-4 rounded-xl border shadow-inner transition-all duration-500 ease-in-out ${
                userAnswers[q.id] === q.answer
                  ? 'bg-green-50 border-green-300 text-green-700'
                  : 'bg-red-50 border-red-300 text-red-700'
              }`}
            >
              <p>
                <strong>إجابتك:</strong> {userAnswers[q.id]}
              </p>
              <p>
                <strong>الإجابة الصحيحة:</strong> {q.answer}
              </p>
              <p className="mt-2 font-bold">
                {userAnswers[q.id] === q.answer
                  ? 'إجابة صحيحة ✅'
                  : 'إجابة خاطئة ❌'}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  </>;
}
