import classes from '../page.module.css';
import localClasses from './page.module.css';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import AboutHero from '../../../components/about/AboutHero';
import CoreConceptSection from '../../../components/about/CoreConceptSection';
import AudienceSection from '../../../components/about/AudienceSection';
import TechStackSection from '../../../components/about/TechStackSection';
import ProcessorsSection from '../../../components/about/ProcessorsSection';
import RoadmapSection from '../../../components/about/RoadmapSection';
import RiskTable from '../../../components/about/RiskTable';
import AboutCta from '../../../components/about/AboutCta';

export default function AboutPage() {
    return (
        <div className={classes.homeBlack}>
            <Header />
            <div className={localClasses.aboutContent}>
                <AboutHero />
                <CoreConceptSection />
                <AudienceSection />
                <TechStackSection />
                <ProcessorsSection />
                <RoadmapSection />
                <RiskTable />
                <AboutCta />
            </div>
            <Footer />
        </div>
    );
}
