"use client";

import classes from "./HeroSection.module.css";

const {
    hero,
    badge,
    badgeDot,
    badgeText,
    title,
    titlePrimary,
    titleSecondary,
    description,
    actions,
    primaryButton,
    secondaryButton,
} = classes;

export default function HeroSection() {
    return (
        <section className={hero}>
            {/* Бейдж */}
            <div className={badge}>
                <span className={badgeDot} />
                <span className={badgeText}>v2.0 Native Engine is live</span>
            </div>

            {/* Заголовок */}
            <h1 className={title}>
                <span className={titlePrimary}>Convert in a second<br /></span>
                <span className={titleSecondary}>Trust it for life</span>
            </h1>

            {/* Описание */}
            <p className={description}>
                The ultimate format manipulation hub. Locally processed, lightning fast,
                and meticulously designed for professionals.
            </p>

            {/* Кнопки */}
            <div className={actions}>
                <button className={primaryButton}>Launch App</button>
                <button className={secondaryButton}>Explore Tools</button>
            </div>
        </section>
    );
}