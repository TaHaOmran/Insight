import React from 'react';
import style from './Tafsir.module.css';
import { GiOpenBook } from 'react-icons/gi';
import { Link } from 'react-router-dom';

    const surahs = [
        { title: 'سورة الناس', number: 114, path: '/tafsir/alnaas' },
        { title: 'سورة الفلق', number: 113, path: '/tafsir/alfalaq' },
        { title: 'سورة الإخلاص', number: 112, path: '/tafsir/alIikhlas' },
        { title: 'سورة المسد', number: 111, path: '/tafsir/almasad' },
        { title: 'سورة النصر', number: 110, path: '/tafsir/alnasr' },
        { title: 'سورة الكافرون', number: 109, path: '/tafsir/alkafirun' },
        { title: 'سورة الكوثر', number: 108, path: '/tafsir/alkawthar' },
        { title: 'سورة الماعون', number: 107, path: '/tafsir/almaehon' },
        { title: 'سورة قريش', number: 106, path: '/tafsir/quraysh' },
        { title: 'سورة الفيل', number: 105, path: '/tafsir/alfil' },
        { title: 'سورة الهمزة', number: 104, path: '/tafsir/alhamza' },
        { title: 'سورة العصر', number: 103, path: '/tafsir/aleasr' },
        { title: 'سورة التكاثر', number: 102, path: '/tafsir/altakathur' },
    ];

export default function Tafsir() {
    return <>
        <div className={style.container}>
            <h2 className={style.title}>مرحباً بك في صفحة تفسير القرآن الكريم 📖</h2>
            <div className={style.grid}>
                {surahs.map((item, index) => (
                    <Link to={item.path} key={index} className={style.card}>
                        <div className={style.badge}>﴿ {item.number} ﴾</div>
                        <GiOpenBook className={style.cardIcon} />
                        <span>{item.title}</span>
                    </Link>
                ))}
            </div>
        </div>
    </>
}
