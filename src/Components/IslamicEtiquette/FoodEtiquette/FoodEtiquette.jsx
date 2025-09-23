import React, { useState } from 'react';

const questions = [
    {
        id: 1,
        question: "ما هو نيتك عند الأكل والشرب في الإسلام؟",
        options: ["أستمتع فقط", "أنوي التقوي على طاعة الله", "أسد جوعي فقط"],
        answer: "أنوي التقوي على طاعة الله"
    },
    {
        id: 2,
        question: "ماذا تقول إذا نسيت التسمية (البسملة) في بداية الطعام؟",
        options: ["لا أقول شيئًا", "أقول: بسم الله أولًا", "أقول: بسم الله أوله وآخره"],
        answer: "أقول: بسم الله أوله وآخره"
    },
    {
        id: 3,
        question: "هل يفضل أن تأكل كثيرًا أو قليلًا؟",
        options: ["آكل كثيرًا", "آكل حتى الشبع", "آكل بضع لقيمات"],
        answer: "آكل بضع لقيمات"
    },
    {
        id: 4,
        question: "ما هي آداب الشرب في الإسلام؟",
        options: ["أشرب واقفًا", "أشرب بسرعة", "أسمي الله وأشرب جالسًا وعلى ثلاث دفعات"],
        answer: "أسمي الله وأشرب جالسًا وعلى ثلاث دفعات"
    },
    {
        id: 5,
        question: "ما هي الحكمة من غسل اليدين قبل الأكل وبعده؟",
        options: [
        "للتأكد من حرارة الطعام",
        "للنظافة والتعقيم حسب السنة",
        "لأنها عادة مجتمعية"
        ],
        answer: "للنظافة والتعقيم حسب السنة"
    },
    {
        id: 6,
        question: "لماذا يُفضل الأكل مما يليك ولا تأكل من وسط الأطباق؟",
        options: [
        "لأنه ألذ",
        "احترامًا للآخرين وحفاظًا على البركة",
        "لأنها عادة مجتمعية"
        ],
        answer: "احترامًا للآخرين وحفاظًا على البركة"
    },
    {
        id: 7,
        question: "ما هو الدعاء المشروع بعد الانتهاء من الأكل؟",
        options: [
        "اللهم اجعل هذا في ميزان حسناتي",
        "الحمد لله الذي أطعمنا وسقانا وجعلنا من المسلمين",
        "سبحان الله والحمد لله والله أكبر"
        ],
        answer: "الحمد لله الذي أطعمنا وسقانا وجعلنا من المسلمين"
    },
    {
        id: 8,
        question: "لماذا نحرص على التسمية قبل الأكل؟",
        options: [
        " لأن الأطباء ينصحون بذلك ",
        "لأنها تمنع الشيطان من مشاركتنا الطعام",
        "لأن عادة مجتمعية"
        ],
        answer: "لأنها تمنع الشيطان من مشاركتنا الطعام"
    },
    {
        id: 9,
        question: "ماذا تقول قبل أن تبدأ بالأكل؟",
        options: ["لا أقول شيئًا", "بسم الله", "أبدأ بالأكل مباشرة"],
        answer: "بسم الله"
    },
    {
        id: 10,
        question: "أين يجب أن تأكل من الطبق؟",
        options: ["من وسط الطبق", "من أمام غيري", "مما يَلِيني"],
        answer: "مما يَلِيني"
    },
    {
        id: 11,
        question: "هل من آداب الطعام أن أجتمع مع غيري في الطعام؟",
        options: ["نعم، مع الأهل أو الضيف", "لا، أكل بمفردي أفضل", "ليس له علاقة"],
        answer: "نعم، مع الأهل أو الضيف"
    },
    {
        id: 12,
        question: "هل أبدأ بالطعام قبل من هو أكبر مني؟",
        options: [
        "نعم إذا كنت جائعًا جدًا",
        "لا، أبدأ بعد من هو أكبر مني",
        "لا يهم الترتيب"
        ],
        answer: "لا، أبدأ بعد من هو أكبر مني"
    },
    {
        id: 13,
        question: "ماذا تقول بعد الانتهاء من الطعام؟",
        options: [
        "الحمد لله",
        "أقول: شكرًا للطباخ",
        "لا أقول شيئًا"
        ],
        answer: "الحمد لله"
    }
];

export default function FoodEtiquette() {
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
                أسئلة حول آداب الطعام 🍴😋 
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
