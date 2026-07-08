import classes from "./HeroSectionSubsection.module.css";

const {
    container,
    badgeWrapper,
    badge,
    badgeDot,
    badgeText,
    headingWrapper,
    headingInner,
    heading,
    headingPrimary,
    headingSecondary,
    descriptionWrapper,
    description,
    actions,
    primaryButton,
    primaryButtonLabel,
    secondaryButton,
    secondaryButtonLabel,
} = classes;

export const HeroSectionSubsection = (): JSX.Element => {
    return (
        <div className={container}>
            <div className={badgeWrapper}>
                <div className={badge} />
                    <div className={badgeDot}>
                    <p className={badgeText}>v2.0 Native Engine is live</p>
                </div>
            </div>
            <div className={headingWrapper}>
                <div className={headingInner}>
                    <p className={heading}>
                        <span className={headingPrimary}>
                            Convert in a second
                            <br />
                        </span>
                        <span className={headingSecondary}>Trust it for life</span>
                    </p>
                </div>
            </div>
            <div className={descriptionWrapper}>
                <p className={description}>
                    The ultimate format manipulation hub. Locally processed, lightning
                    fast, and meticulously designed for professionals.
                </p>
            </div>
            <div className={actions}>
                <button className={primaryButton}>
                    <div className={primaryButtonLabel}>Launch App</div>
                </button>
                <button className={secondaryButton}>
                    <div className={secondaryButtonLabel}>Explore Tools</div>
                </button>
            </div>
        </div>
    )
}
