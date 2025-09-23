import React from 'react';
import { Link } from 'react-router-dom';
import style from './Home.module.css';
import { FaBook, FaBookOpen  } from 'react-icons/fa';
import { GiOpenBook } from 'react-icons/gi';

export default function Home() {
    const items = [
        { title: 'أحكام تجويد', path: '/tajwid', icon: <FaBookOpen className={style.cardIcon} /> },
        { title: 'تفسير', path: '/tafsir', icon: <GiOpenBook  className={style.cardIcon} /> },
        { title: 'آداب إسلامية', path: '/islamicEtiquette', icon: <FaBook className={style.cardIcon} /> },
    ];

    return (
        <div className={style.container}>
            <h2 className={style.title}>مرحباً بك 👋</h2>
            <div className={style.grid}>
                {items.map((item, index) => (
                <Link to={item.path} key={index} className={style.card}>
                    {item.icon}
                    <span>{item.title}</span>
                </Link>
                ))}
            </div>
        </div>
    );
}
