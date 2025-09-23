import React, { useState } from 'react';

const questions = [
    {
        id: 1,
        question: "اذكر كيف تمشي في الطريق حسب آداب الطريق؟",
        options: [
            "أعتدل وأتواضع في مشيتي، وأمشي على يمين الطريق",
            "أمشي بسرعة دون انتباه",
            "أمشي في منتصف الطريق"
        ],
        answer: "أعتدل وأتواضع في مشيتي، وأمشي على يمين الطريق"
    },
    {
        id: 2,
        question: "ماذا تفعل عند مقابلة أحد في الطريق؟",
        options: [
            "أنظر له فقط",
            "ألقي السلام عليه",
            "أتجاهله"
        ],
        answer: "ألقي السلام عليه"
    },
    {
        id: 3,
        question: "من آداب الطريق: غض البصر وإماطة...؟",
        options: [
            "الإسراع في المشي",
            "الأذى",
            "الكلام"
        ],
        answer: "الأذى"
    },
    {
        id: 4,
        question: "ما التصرف الصحيح عند رؤية منكر في الطريق؟",
        options: [
            "أمر بالمعروف وأنهى عن المنكر",
            "أتجاهل الأمر",
            "أغير طريقي"
        ],
        answer: "أمر بالمعروف وأنهى عن المنكر"
    },
    {
        id: 5,
        question: "ما معنى (أميط الأذى عن الطريق)؟",
        options: [
            "أزيح الأشياء المؤذية من الطريق",
            "أمشي بعيدًا عنها فقط",
            "أتركها لغيري"
        ],
        answer: "أزيح الأشياء المؤذية من الطريق"
    },
    {
        id: 6,
        question: "أين يُستحب أن تمشي في الطريق؟",
        options: [
            "في منتصف الطريق",
            "على يسار الطريق",
            "على يمين الطريق"
        ],
        answer: "على يمين الطريق"
    },
    {
        id: 7,
        question: "هل يجوز رمي القمامة في الطريق؟",
        options: [
            "نعم، إن لم يراني أحد",
            "لا يجوز، لأنه يُؤذي الناس",
            "يجوز إن كانت صغيرة"
        ],
        answer: "لا يجوز، لأنه يُؤذي الناس"
    },
    {
        id: 8,
        question: "من أدب الطريق أن...؟",
        options: [
            "أصرخ بصوت عالٍ",
            "أتكلم بصوت واطي لكي لا أزعج المارة",
            "أدفع الناس لأمشي بسرعة"
        ],
        answer: "أتكلم بصوت واطي لكي لا أزعج المارة"
    },
    {
        id: 9,
        question: "إذا رأيت شخصًا كبيرًا في الطريق، ماذا تفعل؟",
        options: [
            "أُساعده إن احتاج",
            "أتركه وامشي",
            "أنظر إليه فقط"
        ],
        answer: "أُساعده إن احتاج"
    },
    {
        id: 10,
        question: "ما هو أول شيء تفعله عند رؤية زميلك في الطريق؟",
        options: [
            "أضربه بالمزاح",
            "ألقي عليه السلام",
            "أتجاهله"
        ],
        answer: "ألقي عليه السلام"
    },
    {
        id: 11,
        question: "هل يجوز إيذاء الحيوانات في الطريق؟",
        options: [
            "نعم إذا كانت مؤذية",
            "لا يجوز أبدًا",
            "يجوز إن لم يرانا أحد"
        ],
        answer: "لا يجوز أبدًا"
    },
    {
        id: 12,
        question: "إذا رأيت حجرًا يؤذي الناس في الطريق، ماذا تفعل؟",
        options: [
            "أُميطه عن الطريق",
            "أتجاهله",
            "أمر من فوقه"
        ],
        answer: "أُميطه عن الطريق"
    }
];



export default function RoadEtiquette() {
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
                أسئلة حول آداب الطريق 🛣️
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
