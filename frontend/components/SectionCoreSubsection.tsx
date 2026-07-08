import classes from "./SectionCoreSubsection.module.css"
import ShieldSecurity from "../public/icons/ShieldSecurity"
import Flash from "../public/icons/Flash"
import PolygonMatic from "../public/icons/PolygonMatic"

export const SectionCoreSubsection = (): JSX.Element => {
    return (
        <div className={classes.section}>
            <div className={classes.header}>
                <div className={classes.title}>Core Advantages</div>
                <p className={classes.subtitle}>
                    Built for perfomance, privacy, and reliability.
                </p>
            </div>
            <div className={classes.cards}>
                <div className={classes.card}>
                    <ShieldSecurity className={classes.icon} />
                    <div className={classes.cardTitle}>Total Privacy</div>
                    <p className={classes.cardDescription}>
                        Your files never leave your computer. We don't even
                        <br />
                        have a server to store them on.
                    </p>
                </div>
                <div className={classes.card}>
                    <Flash className={classes.icon} />
                    <div className={classes.cardTitle}>Native Speed</div>
                    <p className={classes.cardDescription}>
                        Utilizes your local CPU and GPU for hardware-
                        <br />
                        accelerated transcoding and rendering.
                    </p>
                </div>
                <div className={classes.card}>
                    <PolygonMatic className={classes.icon} />
                    <div className={classes.cardTitle}>Open Format</div>
                    <p className={classes.cardDescription}>
                        Powered by industry-standard FFmpeg and
                        <br />
                        WebAssembly for maximum reliability.
                    </p>
                </div>
            </div>
        </div>
    )
}