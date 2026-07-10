import classes from "./GridSection.module.css";

import VideoIcon from "../../public/icons/formats/Video";
import ImageIcon from "../../public/icons/formats/Images";
import PdfIcon from "../../public/icons/formats/Pdf";
import DocumentsIcon from "../../public/icons/formats/Documents";
import LayerIcon from "../../public/icons/home/Layer";

export default function GridSection() {
  return (
    <section className={classes.gridSection}>
      {/* Хедер секции */}
      <div className={classes.gridHeader}>
        <div className={classes.gridHeaderLeft}>
          <h2 className={classes.gridTitle}>Powerful Tools</h2>
          <p className={classes.gridSubtitle}>
            Everything you need, built right into the browser.
          </p>
        </div>
        <button className={classes.gridHeaderButton}>All Formats</button>
      </div>

      {/* Сетка карточек */}
      <div className={classes.gridContainer}>
        {/* Видео */}
        <div className={`${classes.card} ${classes.cardVideo}`}>
          <div className={classes.glow} />
          <div className={classes.cardContent}>
            <div className={classes.iconWrapper}>
              <VideoIcon className={classes.cardIcon} />
            </div>
            <h3 className={classes.cardTitle}>Video Production</h3>
            <p className={classes.cardDescription}>
              Professional grade encoding with WebAssembly powered
              <br />
              hardware acceleration directly in your browser.
            </p>
          </div>
          <div className={classes.cardTags}>
            <span className={classes.tag}>PRORES</span>
            <span className={classes.tag}>H.265</span>
            <span className={classes.tag}>AV1</span>
            <span className={classes.tag}>WEBM</span>
          </div>
        </div>

        {/* Изображения */}
        <div className={`${classes.card} ${classes.cardImage}`}>
          <div className={classes.glow} />
          <div className={classes.cardContent}>
            <div className={classes.iconWrapper}>
              <ImageIcon className={classes.cardIcon} />
            </div>
            <h3 className={classes.cardTitle}>Image Engine</h3>
            <p className={classes.cardDescription}>
              Lossless compression & next-gen
              <br />
              formats.
            </p>
          </div>
        </div>

        {/* PDF */}
        <div className={`${classes.card} ${classes.cardPdf}`}>
          <div className={classes.glow} />
          <div className={classes.cardContent}>
            <div className={classes.iconWrapper}>
              <PdfIcon className={classes.cardIcon} />
            </div>
            <h3 className={classes.cardTitle}>PDF Tools</h3>
            <p className={classes.cardDescription}>
              Merge, split, and optimize secure
              <br />
              documents.
            </p>
          </div>
        </div>

        {/* Документы – три блика */}
        <div className={`${classes.card} ${classes.cardDocuments}`}>
          <div className={`${classes.glow} ${classes.glowDocuments1}`} />
          <div className={`${classes.glow} ${classes.glowDocuments2}`} />
          <div className={`${classes.glow} ${classes.glowDocuments3}`} />
          <div className={classes.cardContent}>
            <div className={classes.iconWrapper}>
              <DocumentsIcon className={classes.cardIcon} />
            </div>
            <h3 className={classes.cardTitle}>Multiple formats</h3>
            <p className={classes.cardDescription}>
              Flawless conversion between Word, Excel, PowerPoint and
              <br />
              open formats without losing formatting.
            </p>
          </div>
        </div>

        {/* Enterprise – три блика */}
        <div className={`${classes.card} ${classes.cardEnterprise}`}>
          <div className={`${classes.glow} ${classes.glowEnterprise1}`} />
          <div className={`${classes.glow} ${classes.glowEnterprise2}`} />
          <div className={`${classes.glow} ${classes.glowEnterprise3}`} />
          <div className={classes.cardContent}>
            <div className={classes.iconWrapper}>
              <LayerIcon className={classes.cardIcon} />
            </div>
            <h3 className={classes.cardTitle}>Enterprise Batch Support</h3>
            <p className={classes.cardDescription}>
              Process thousands of files simultaneously.
            </p>
          </div>
          <div className={classes.progressBar}>
            <div className={classes.progressTrack}>
              <div className={classes.progressFill} style={{ width: "32.96%" }} />
            </div>
            <span className={classes.progressLabel}>32%</span>
          </div>
        </div>
      </div>
    </section>
  );
}