import classes from "./StatsSection.module.css";

export default function StatsSection() {
    return (
        <div className={classes.stats}>
        {/* Первая колонка — с приглушённым цветом значения */}
        <div className={classes.statItem}>
            <div className={`${classes.statValue} ${classes.statValueMuted}`}>
            12.4M+
            </div>
            <div className={classes.statLabel}>FILES PROCESSED</div>
        </div>

        {/* Вторая колонка — с боковыми границами */}
        <div className={`${classes.statItem} ${classes.statItemMiddle}`}>
            <div className={classes.statValue}>0.00</div>
            <div className={classes.statLabel}>PRIVACY LEAKS</div>
        </div>

        {/* Третья колонка */}
        <div className={classes.statItem}>
            <div className={classes.statValue}>100%</div>
            <div className={classes.statLabel}>LOCAL PROCESSING</div>
        </div>
        </div>
    );
}