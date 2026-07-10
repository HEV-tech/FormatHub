import classes from "./CoreSection.module.css";
import ShieldSecurity from "../../public/icons/home/ShieldSecurity";
import Flash from "../../public/icons/home/Flash";
import PolygonMatic from "../../public/icons/home/PolygonMatic";

export default function CoreSection() {
    return (
        <section className={classes.coreSection}>
        <div className={classes.coreHeader}>
            <h2 className={classes.coreTitle}>Core Advantages</h2>
            <p className={classes.coreSubtitle}>
                Built for performance, privacy, and reliability.
            </p>
        </div>
        <div className={classes.coreCards}>
            <div className={classes.coreCard}>
            <ShieldSecurity className={classes.coreIcon} />
            <h3 className={classes.coreCardTitle}>Total Privacy</h3>
            <p className={classes.coreCardDescription}>
                Your files never leave your computer. We don't even
                <br />
                have a server to store them on.
            </p>
            </div>
            <div className={classes.coreCard}>
            <Flash className={classes.coreIcon} />
            <h3 className={classes.coreCardTitle}>Native Speed</h3>
            <p className={classes.coreCardDescription}>
                Utilizes your local CPU and GPU for hardware-
                <br />
                accelerated transcoding and rendering.
            </p>
            </div>
            <div className={classes.coreCard}>
            <PolygonMatic className={classes.coreIcon} />
            <h3 className={classes.coreCardTitle}>Open Format</h3>
            <p className={classes.coreCardDescription}>
                Powered by industry-standard FFmpeg and
                <br />
                WebAssembly for maximum reliability.
            </p>
            </div>
        </div>
        </section>
    );
}