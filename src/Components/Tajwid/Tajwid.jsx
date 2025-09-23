import React from 'react';
import { Link } from 'react-router-dom';
import style from './Tajwid.module.css';
import { FaMicrophone, FaStar } from 'react-icons/fa';

export default function Tajwid() {
    const items = [
        { title: 'مخارج الحروف', path: '/tajwid/makharij', icon: <FaMicrophone className={style.cardIcon} /> },
        { title: 'صفات الحروف', path: '/tajwid/sifat', icon: <FaStar className={style.cardIcon} /> },

        // { title: 'آداب اللباس', path: '/tajwid/clothingEtiquette', icon: <FaTshirt className={style.cardIcon} /> },
        // { title: 'آداب الركوب', path: '/tajwid/ridingEtiquette', icon: <FaCarSide className={style.cardIcon} /> },
        // { title: 'آداب الطريق', path: '/tajwid/roadEtiquette', icon: <FaRoad className={style.cardIcon} /> },


        // { title: 'آداب المسجد', path: '/tajwid/mosqueEtiquette', icon: <FaMosque className={style.cardIcon} /> },
        // { title: 'آداب الحديث', path: '/talk-etiquette', icon: <FaComments className={style.cardIcon} /> },
    ];

    return (
        <div className={style.container}>
            <h2 className={style.title}>مرحباً بك في صفحة أحكام التجويد 👋</h2>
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
