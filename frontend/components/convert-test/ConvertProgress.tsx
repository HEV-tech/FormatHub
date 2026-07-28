'use client';

import classes from './ConvertProgress.module.css';

interface ConvertProgressProps {
    step: 'select' | 'converting' | 'done' | 'error';
    progress: number;
    statusText: string;
    downloadUrl: string | null;
    downloadName?: string | null;
    errorMsg: string;
    onReset: () => void;
}

export default function ConvertProgress({
    step,
    progress,
    statusText,
    downloadUrl,
    downloadName,
    errorMsg,
    onReset,
}: ConvertProgressProps) {
    const { wrapper, barTrack, barFill, statusText: st, btnRow, downloadBtn, againBtn, errorText } = classes;

    if (step === 'select') return null;

    return (
        <div className={wrapper}>
            <div className={barTrack}>
                <div
                    className={barFill}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                    role="progressbar"
                    aria-valuenow={Math.min(progress, 100)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Conversion progress"
                />
            </div>

            {step === 'converting' && <p className={st}>{statusText || 'Converting...'}</p>}

            {step === 'error' && (
                <>
                    <p className={errorText}>{errorMsg || 'Conversion failed'}</p>
                    <button className={againBtn} onClick={onReset}>Try Again</button>
                </>
            )}

            {step === 'done' && (
                <>
                    <p className={st}>
                        {statusText || 'Conversion complete!'}
                        {downloadName && <> — <strong>{downloadName}</strong></>}
                    </p>
                    <div className={btnRow}>
                        {downloadUrl && (
                            <a href={downloadUrl} className={downloadBtn} download={downloadName || undefined}>
                                Download
                            </a>
                        )}
                        <button className={againBtn} onClick={onReset}>
                            Convert Again
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
