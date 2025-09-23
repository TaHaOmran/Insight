import React from 'react';
import { Link } from 'react-router-dom';
import style from './IslamicEtiquette.module.css';
import { FaBed, FaCarSide, FaComments, FaMosque, FaRoad, FaTshirt, FaUtensils  } from 'react-icons/fa';

export default function IslamicEtiquette() {
    const items = [
        { title: 'آداب النوم', path: '/islamicEtiquette/sleepEtiquette', icon: <FaBed className={style.cardIcon} /> },
        { title: 'آداب الطعام', path: '/islamicEtiquette/foodEtiquette', icon: <FaUtensils className={style.cardIcon} /> },
        { title: 'آداب اللباس', path: '/islamicEtiquette/clothingEtiquette', icon: <FaTshirt className={style.cardIcon} /> },
        { title: 'آداب الركوب', path: '/islamicEtiquette/ridingEtiquette', icon: <FaCarSide className={style.cardIcon} /> },
        { title: 'آداب الطريق', path: '/islamicEtiquette/roadEtiquette', icon: <FaRoad className={style.cardIcon} /> },


        // { title: 'آداب المسجد', path: '/islamicEtiquette/mosqueEtiquette', icon: <FaMosque className={style.cardIcon} /> },
        // { title: 'آداب الحديث', path: '/talk-etiquette', icon: <FaComments className={style.cardIcon} /> },
    ];

    return (
        <div className={style.container}>
            <h2 className={style.title}>مرحباً بك في صفحة الآداب الإسلامية 👋</h2>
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
