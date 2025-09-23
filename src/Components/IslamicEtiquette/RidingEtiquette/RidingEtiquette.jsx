import React, { useState } from 'react';

const questions = [
    {
        id: 1,
        question: "ما هو الذكر الذي يُقال عند الركوب؟",
        options: [
            "بسم الله، سبحان ربي العظيم",
            "بسم الله، الحمد لله، سبحان الذي سخر لنا هذا وما كنا له مقرنين وإنا إلى ربنا لمنقلبون",
            "الحمد لله، الله أكبر"
        ],
        answer: "بسم الله، الحمد لله، سبحان الذي سخر لنا هذا وما كنا له مقرنين وإنا إلى ربنا لمنقلبون"
    },
    {
        id: 2,
        question: "ماذا أفعل إذا مررت بمسلم وأنا راكب؟",
        options: ["أتجاهله", "أنظر إليه فقط", "ألقي عليه السلام"],
        answer: "ألقي عليه السلام"
    },

];


export default function RidingEtiquette() {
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
                أسئلة حول آداب الركوب 🚗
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
