import classes from '../page.module.css';
import localClasses from './page.module.css';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import ToolsSidebar from '../../../components/tools/ToolsSidebar';
import ToolsMain from '../../../components/tools/ToolsMain';

export default function ToolsPage() {
    return (
        <div className={classes.homeBlack}>
            <Header />
            <div className={localClasses.toolsContent}>
                <ToolsSidebar />
                <ToolsMain />
            </div>
            <Footer />
        </div>
    );
}
