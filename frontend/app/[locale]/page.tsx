import classes from "./page.module.css";
import Header from "../../components/layout/Header.tsx";
import CtaSection from "../../components/home/CtaSection.tsx";
import HeroSection from "../../components/home/HeroSection.tsx"
import CoreSection from "../../components/home/CoreSection.tsx";
import GridSection from "../../components/home/GridSection.tsx";
import StatsSection from "../../components/home/StatsSection.tsx";
import Footer from "../../components/layout/Footer.tsx";

export default function HomeBlack(): JSX.Element {
    return (
        <div className={classes.homeBlack} data-model-id="271:1732">
            <div className={classes.glowTop} />
            <div className={classes.glowBottom} />
            <Header />
            <div className={classes.content}>
                <HeroSection />
                <StatsSection />
                <GridSection />
                <CoreSection />
                <CtaSection />
            </div>
            <Footer />
        </div>
    )
}
