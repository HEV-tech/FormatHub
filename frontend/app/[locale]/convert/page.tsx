'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import classes from '../page.module.css';
import localClasses from './page.module.css';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import FileUploadArea from '../../../components/convert/FileUploadArea';
import ConversionSettings from '../../../components/convert/ConversionSettings';
import ConvertProgress from '../../../components/convert/ConvertProgress';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const WS = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001';

type Step = 'select' | 'converting' | 'done' | 'error';

interface FileInfo { name: string; size: number; type: string; file?: File }

export default function ConvertPage() {
    const [selectedFile, setSelectedFile] = useState<FileInfo | null>(null);
    const [selectedFileData, setSelectedFileData] = useState<File | null>(null);
    const [selectedFormat, setSelectedFormat] = useState('');
    const [step, setStep] = useState<Step>('select');
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState('');
    const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
    const [downloadName, setDownloadName] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState('');
    const wsRef = useRef<WebSocket | null>(null);
    const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const doneRef = useRef(false);

    // Cleanup WS, timer, and polling interval on unmount
    useEffect(() => {
        return () => {
            if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) wsRef.current.close();
            if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
            if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
        };
    }, []);

    const handleFileSelected = async (info: FileInfo) => {
        setSelectedFile(info);
        setStep('select');
        setProgress(0);
        setDownloadUrl(null);

        if (info.file) {
            try {
                const buf = await info.file.arrayBuffer();
                setSelectedFileData(new File([buf], info.name, { type: info.type }));
            } catch {
                setSelectedFileData(info.file);
            }
        } else {
            setSelectedFileData(null);
        }
    };

    const handleProceed = async () => {
        if (!selectedFile || !selectedFormat) return;
        doneRef.current = false;

        setStep('converting');
        setProgress(0);
        setStatusText('Uploading...');

        try {
            if (!selectedFileData) {
                throw new Error(
                    'File data not available — please re-select the file using "From Device" or drag-and-drop',
                );
            }

            // Stage 1: Upload
            const formData = new FormData();
            formData.append('file', selectedFileData);

            let resp: Response;
            try {
                resp = await fetch(`${API}/upload`, { method: 'POST', body: formData });
            } catch (err: any) {
                throw new Error(`Upload failed: ${err.message}`);
            }

            if (!resp.ok) {
                const body = await resp.text().catch(() => '');
                throw new Error(`Upload failed (${resp.status}): ${body}`);
            }
            const uploadData = await resp.json();

            // Stage 2: Start conversion
            setStatusText('Starting conversion...');
            let convResp: Response;
            try {
                convResp = await fetch(`${API}/convert`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        fileId: uploadData.fileId,
                        targetFormat: selectedFormat,
                        originalFilename: selectedFile.name,
                    }),
                });
            } catch (err: any) {
                throw new Error(`Convert request failed: ${err.message}`);
            }

            if (!convResp.ok) {
                const body = await convResp.text().catch(() => '');
                throw new Error(`Convert failed (${convResp.status}): ${body}`);
            }
            const convData = await convResp.json();

            if (!convData.success) {
                throw new Error(convData.error || 'Conversion job not created');
            }

            // Stage 3: WebSocket progress (with polling fallback)
            setStatusText('Converting...');
            const ws = new WebSocket(WS);
            wsRef.current = ws;

            const markDone = () => { doneRef.current = true; };

            ws.onopen = () => {
                ws.send(JSON.stringify({ type: 'subscribe', jobId: convData.jobId }));
            };

            ws.onmessage = (e) => {
                if (doneRef.current) return;
                try {
                    const msg = JSON.parse(e.data);
                    if (msg.jobId === convData.jobId) {
                        setProgress(msg.progress || 0);
                        if (msg.status === 'completed') {
                            markDone();
                            setProgress(100);
                            setStatusText('Done!');
                            setStep('done');
                            const dUrl = `${API}/download/${convData.jobId}`;
                            setDownloadUrl(dUrl);
                            setDownloadName(uploadData.filename || selectedFile.name);
                            fetch(`${API}/history`, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                    fileName: uploadData.filename || selectedFile.name,
                                    sourceFormat: selectedFile.name.split('.').pop()?.toUpperCase() || '',
                                    targetFormat: selectedFormat.toUpperCase(),
                                    size: selectedFile.size,
                                    status: 'success',
                                    downloadUrl: dUrl,
                                }),
                            }).catch(() => {});
                            ws.close();
                        } else if (msg.status === 'failed') {
                            markDone();
                            setStep('error');
                            setErrorMsg(msg.error || 'Conversion failed on server');
                            ws.close();
                        } else {
                            setStatusText(msg.message || `Converting... ${msg.progress}%`);
                        }
                    }
                } catch {
                    /* ignore malformed ws frames */
                }
            };

            ws.onerror = () => {
                markDone();
                pollJobStatus(convData.jobId);
            };

            ws.onclose = () => {
                wsRef.current = null;
            };

            // Fallback to polling if WS is silent for 10s
            fallbackTimerRef.current = setTimeout(() => {
                if (!doneRef.current && ws.readyState !== WebSocket.CLOSED) {
                    markDone();
                    ws.close();
                    pollJobStatus(convData.jobId);
                }
            }, 10000);

        } catch (err: any) {
            const msg = err.message || 'Something went wrong';
            setStep('error');
            setErrorMsg(msg);
        }
    };

    const pollJobStatus = async (jId: string) => {
        const interval = setInterval(async () => {
            if (doneRef.current) { clearInterval(interval); return; }
            try {
                const resp = await fetch(`${API}/job/${jId}`);
                if (!resp.ok) {
                    throw new Error(`Job check failed (${resp.status})`);
                }
                const data = await resp.json();
                setProgress(data.progress || 0);
                if (data.status === 'completed') {
                    doneRef.current = true;
                    setStep('done');
                    setProgress(100);
                    setStatusText('Done!');
                    setDownloadUrl(`${API}/download/${jId}`);
                    setDownloadName(data.fileName || null);
                    clearInterval(interval);
                } else if (data.status === 'failed') {
                    doneRef.current = true;
                    setStep('error');
                    setErrorMsg(data.error || 'Conversion failed');
                    clearInterval(interval);
                } else {
                    setStatusText(data.message || `Converting... ${data.progress}%`);
                }
            } catch (err: any) {
                doneRef.current = true;
                clearInterval(interval);
                setStep('error');
                setErrorMsg(`Polling failed: ${err.message}`);
            }
        }, 500);
        pollIntervalRef.current = interval;
    };

    const handleReset = useCallback(() => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) wsRef.current.close();
        if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
        if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
        setSelectedFile(null);
        setSelectedFileData(null);
        setSelectedFormat('');
        setStep('select');
        setProgress(0);
        setStatusText('');
        setDownloadUrl(null);
        setDownloadName(null);
        setErrorMsg('');
        doneRef.current = false;
    }, []);

    const {
        convertContent,
        canvas,
        titleSection,
        title,
        subtitle,
        bentoGrid,
    } = localClasses;

    return (
        <div className={classes.homeBlack}>
            <Header />
            <div className={convertContent}>
                <div className={canvas}>
                    <div className={titleSection}>
                        <h1 className={title}>Format Conversion Tool</h1>
                        <p className={subtitle}>
                            Select a file and specify your target format.
                        </p>
                    </div>

                    <div className={bentoGrid}>
                        <FileUploadArea onFileSelected={handleFileSelected} />
                        <ConversionSettings
                            selectedFile={selectedFile}
                            selectedFormat={selectedFormat}
                            onFormatChange={setSelectedFormat}
                            onProceed={handleProceed}
                        />
                        <ConvertProgress
                            step={step}
                            progress={progress}
                            statusText={statusText}
                            downloadUrl={downloadUrl}
                            downloadName={downloadName}
                            errorMsg={errorMsg}
                            onReset={handleReset}
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
