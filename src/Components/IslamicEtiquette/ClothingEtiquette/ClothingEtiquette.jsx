import React, { useState } from 'react';

const questions = [
    {
        id: 1,
        question: "هل يجوز للأولاد لبس ملابس البنات، والعكس؟",
        options: ["نعم", "لا", "حسب المناسبة"],
        answer: "لا"
    },
    {
        id: 2,
        question: "هل يجوز تطويل الثوب للرجال تحت الكعبين؟",
        options: ["يجوز إطالة الثوب تحت الكعبين", " لا يجوز إطالة الثوب تحت الكعبين", "حسب الموضة"],
        answer: " لا يجوز إطالة الثوب تحت الكعبين"
    },
    {
        id: 3,
        question: "بأي يد يُستحب أن تبدأ بلبس الثوب؟",
        options: ["باليسرى", "باليمنى", "حسب الراحة"],
        answer: "باليمنى"
    },
    {
        id: 4,
        question: "هل يجب التسمية عند خلع الملابس؟",
        options: ["لا", "نعم", "ليست ضرورية"],
        answer: "نعم"
    },
    {
        id: 5,
        question: "هل يجوز التشبه بلباس الكفار أو الفاسقين؟",
        options: ["يجوز", "لا يجوز", "يجوز إن كان اللباس أنيقًا"],
        answer: "لا يجوز"
    },
    {
        id: 6,
        question: "هل الأفضل خلع الملابس من اليمنى أم اليسرى؟",
        options: ["اليسرى أولاً", "اليمنى أولاً", "أي جهة"],
        answer: "اليسرى أولاً"
    },
    {
        id: 7,
        question: "ماذا أقول بعد الإنتهاء من لبس الثوب؟",
        options: ["بسم الله", "الحمد لله", "لا أقول شيئًا"],
        answer: "الحمد لله"
    },
    {
        id: 8,
        question: "ما هي أفضل صيغة للحمد بعد لبس الثوب ؟",
        options: ["الحمد لله على كل شيء", "الحمد لله الذي كساني هذا ورزقنيه من غير حول مني ولا قوة", "الحمد لله الذي أعطاني ثوبًا جديدًا"],
        answer: "الحمد لله الذي كساني هذا ورزقنيه من غير حول مني ولا قوة"
    },
];


export default function ClothingEtiquette() {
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
                أسئلة حول آداب اللباس 👕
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
