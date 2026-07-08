import classes from "./CtaSectionSubsection.module.css";

export const CtaSectionSubsection = (): JSX.Element => {
    return (
        <div className={classes.section}>
            <div className={classes.content}>
                <div className={classes.headingWrapper}>
                    <div className={classes.heading}>Ready to begin?</div>
                </div>
                <div className={classes.descriptionWrapper}>
                    <p className={classes.description}>
                        Drop your files and experience the fastest, most secure conversion
                        progress
                        <br />
                        avaible on the web.
                    </p>
                </div>
                <button className={classes.button}>
                    <div className={classes.buttonLabel}>Start Converting Now</div>
                </button>
            </div>
        </div>

    )
}