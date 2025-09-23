import { motion } from 'framer-motion';
import React from 'react';
import { Card } from '../../ui/card';
import style from './Makharij.module.css';

export default function Makharij() {
    return <>
        <div className="p-6 max-w-5xl mx-auto text-gray-800 font-[Cairo] ">
            <h1 className="text-3xl font-bold text-center text-green-700 mb-6">📚 عدد مخارج الحروف</h1>

            <section className="mb-8">
                <p className="mb-4 leading-7">
                اختلف العلماء في عدد مخارج الحروف إلى ثلاثة مذاهب:
                </p>

                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 shadow-sm">
                    <h2 className="text-xl font-semibold text-green-700 mb-2">📌 المذهب الأول</h2>
                    <p className="mb-2">
                        مذهب <strong>الخليل بن أحمد الفراهيدي</strong> وتابعه <strong>ابن الجزري</strong>: عدد المخارج العامة هو <strong>خمسة</strong>، والمخارج الخاصة <strong>سبعة عشر</strong>، وهو مذهب الجمهور.
                    </p>
                    <div className="bg-white rounded-lg p-3 shadow text-green-900 border border-green-100 italic">
                        <p className="mb-1">قال السمنودي في لآلئ البيان:</p>
                        <p className="text-center font-medium">قَدْ عَدَّها الخلَيِـلُ: سَبْعَة عَشــرْ … وَذَاكَ مِنْ بيِـن الْمَذَاهِـــبِ اشْتَهَــرْ</p>
                        <p className="mt-2">وقال ابن الجزري في الجزرية:</p>
                        <p className="text-center font-medium">مَخَارِجُ الحُرُوفِ سَبْـعَـةَ عَـشَـرْ … عَلَى الَّذِي يَخْتَارُهُ مَــنِ اخْتَـبَـرْ</p>
                    </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4 shadow-sm">
                    <h2 className="text-xl font-semibold text-blue-700 mb-2">📌 المذهب الثاني</h2>
                    <p>
                        مذهب <strong>سيبويه</strong> وتابعه <strong>الشاطبي</strong>: عدد المخارج العامة <strong>أربعة</strong>، والخاصة <strong>ستة عشر</strong>.
                    </p>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-4 shadow-sm">
                    <h2 className="text-xl font-semibold text-purple-700 mb-2">📌 المذهب الثالث</h2>
                    <p>
                        مذهب <strong>قطرب</strong> وتابعه <strong>الفراء</strong>: كالمذهب الثاني، لكن اعتبر اللام والنون والراء من مخرج واحد (طرف اللسان).
                    </p>
                    <div className="bg-white rounded-lg p-3 shadow text-purple-900 border border-purple-100 italic mt-3">
                        <p className="text-center font-medium">اختَلَـفَ القُـــــرَّاءُ فــــــي المَخـــارجِ … علَي مَذاهِـــــبٍ ثَلاثَـــــــــــةٍ تَجِي</p>
                        <p className="text-center font-medium">فَهـي عِنْدَ قُطْـــــرُبٍ أربَع عَّشَـــــــرْ … وعِنْــــــدَ سِيبَوَيْهِ سِتَّـــــةَ عَشَـــــرْ</p>
                        <p className="text-center font-medium">وَمذْهَبُ الخَليــــلِ وابنِ الجَــــــزَري … قَـــــدَّرَها بسَبْعَــــــــةٍ وَعَشَـــــــــرِ</p>
                        <p className="text-center font-medium">وَهْــــوَ الــذي جَــــرَى عَلَيْـــــهِ الآنا … مُعْظَـــمُ مَــــــنْ يُجَــــــوِّدُ القُرءانَا</p>
                    </div>
                </div>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">📊 مقارنة بين المذاهب الثلاثة</h2>
                <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                    <table className="min-w-full divide-y divide-gray-200 text-center">
                        <thead className="bg-gray-200 text-gray-700 font-semibold">
                            <tr>
                                <th className="px-4 py-2">المخرج العام</th>
                                <th className="px-4 py-2 text-green-700">المذهب الأول</th>
                                <th className="px-4 py-2 text-blue-700">المذهب الثاني</th>
                                <th className="px-4 py-2 text-purple-900">المذهب الثالث</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                        {[
                            ['الجوف', 1, 0, 0],
                            ['الحلق', 3, 3, 3],
                            ['الشفتان', 2, 2, 2],
                            ['الخيشوم', 1, 1, 1],
                            ['اللسان', 10, 10, 8],
                        ].map(([label, a, b, c], idx) => (
                            <tr key={idx} className="bg-white hover:bg-gray-50">
                            <td className="px-4 py-2 font-medium">{label}</td>
                            <td className="px-4 py-2 text-green-700">{a}</td>
                            <td className="px-4 py-2 text-blue-700">{b}</td>
                            <td className="px-4 py-2 text-purple-900">{c}</td>
                            </tr>
                        ))}
                        <tr className="bg-gray-200 font-bold">
                            <td className="px-4 py-2">المجموع</td>
                            <td className="px-4 py-2 text-green-700">17</td>
                            <td className="px-4 py-2 text-blue-700">16</td>
                            <td className="px-4 py-2 text-purple-900">14</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
        <motion.div dir="rtl" className="max-w-5xl mx-auto px-4 py-8 space-y-6 text-right">
            <h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-green-800 text-center"
            >
                مخارج الحروف
            </h1>

            <Card className="p-6 leading-loose text-lg space-y-4 scroll-smooth">
                <h2 className="text-2xl font-semibold text-blue-800">فهرس حسب المخارج الرئيسية</h2>
                <ul className="list-disc pr-6 text-gray-800 space-y-1">
                    <li><a href="#الجوف" className={`text-blue-700 hover:!text-blue-900 cursor-pointer `}>الجوف (مخرج واحد)</a></li>
                    <li><a href="#الحلق" className="text-blue-700 cursor-pointer">الحلق (ثلاثة مخارج)</a></li>
                    <li><a href="#اللسان" className="text-blue-700 cursor-pointer">اللسان (عشرة مخارج)</a></li>
                    <li><a href="#الشفتان" className="text-blue-700 cursor-pointer">الشفتان (مخرجان)</a></li>
                    <li><a href="#الخيشوم" className="text-blue-700 cursor-pointer">الخيشوم (مخرج واحد)</a></li>
                </ul>


                <h3 id="الجوف" className="text-xl font-bold text-green-700 pt-6">المخرج الأول: الجوف</h3>
                <p>
                الجوف هو الخلاء أو الفراغ الممتد مما وراء الحلق إلى الفم. وهو مخرج حروف المد الثلاثة:
                <br />- الألف الساكنة المفتوح ما قبلها (ـَا)
                <br />- الواو الساكنة المضموم ما قبلها (ـُو)
                <br />- الياء الساكنة المكسور ما قبلها (ـِي)
                </p>
                <p>
                وهذه الحروف الثلاثة مجموعة في كلمة <strong className="text-green-700">نُوحِيهَا</strong> في قوله تعالى:
                ﴿تِلْكَ مِنْ أَنبَاءِ الغَيبِ نُوحِيهَا إِلَيْكَ﴾.
                </p>
                <p>
                وهذا المخرج تقديري حيث لا يمكن تحديد حيز معين تخرج منه هذه الحروف.
                </p>

                <h3 id="الحلق"  className="text-xl font-bold text-green-700 pt-6">المخرج الثاني: الحلق</h3>
                <p>
                في الحلق ثلاثة مخارج لستة حروف:
                </p>
                <ul className="list-decimal pr-6 space-y-1">
                <li>أقصى الحلق: الهمزة والهاء (ء - هـ)</li>
                <li>وسط الحلق: العين والحاء (ع - ح)</li>
                <li>أدنى الحلق: الغين والخاء (غ - خ)</li>
                </ul>

                <h3 id="اللسان" className="text-xl font-bold text-green-700 pt-6">المخرج الثالث: اللسان</h3>
                <p>في اللسان عشرة مخارج لثمانية عشر حرفًا، منها:</p>
                <ul className="list-decimal pr-6 space-y-1">
                <li>أقصى اللسان: القاف (ق)</li>
                <li>بعده: الكاف (ك)</li>
                <li>وسط اللسان: الجيم، الشين، الياء غير المدية</li>
                <li>حافة اللسان: الضاد</li>
                <li>حافتا اللسان: اللام</li>
                <li>طرف اللسان مع لثة الأسنان العليا: النون</li>
                <li>طرف اللسان مع ظهره: الراء</li>
                <li>أصول الثنايا العليا: الطاء، الدال، التاء</li>
                <li>فوق الثنايا السفلى: الصاد، السين، الزاي</li>
                <li>أطراف الثنايا العليا: الظاء، الذال، الثاء</li>
                </ul>

                <h3 id="الشفتان" className="text-xl font-bold text-green-700 pt-6">المخرج الرابع: الشفتان</h3>
                <ul className="list-decimal pr-6 space-y-1">
                <li>
                    ما بين الشفتين:
                    <br />- الباء والميم (بانطباق)
                    <br />- الواو غير المدية (بانفتاح)
                </li>
                <li>بطن الشفة السفلى مع أطراف الثنايا العليا: الفاء (ف)</li>
                </ul>

                <h3 id="الخيشوم" className="text-xl font-bold text-green-700 pt-6">المخرج الخامس: الخيشوم</h3>
                <p>
                الخيشوم هو الفتحة المتصلة من أعلى الأنف إلى الحلق. وتخرج منه الغنة، وهي صفة لازمة للميم والنون.
                </p>
                <p>للغنة خمس مراتب أبرزها عند التشديد والإدغام.</p>

                <blockquote className="border-r-4 pr-4 text-purple-700 italic">
                مَخَـارِجُ الحُـرُوفِ سَبْـعَـةَ عَـشَـرْ *** عَلَـى الَّـذِي يَخْتَـارُهُ مَــنِ اخْتَـبَـرْ
                </blockquote>
            </Card>
        </motion.div>
    </>
}
