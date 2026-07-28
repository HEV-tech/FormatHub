'use client';

import { useRef, useCallback, useState } from 'react';
import classes from './FileUploadArea.module.css';
import UploadCloudIcon from '../../public/icons/convert/UploadCloud';
import FromDeviceIcon from '../../public/icons/convert/FromDevice';
import DropboxIcon from '../../public/icons/convert/Dropbox';
import GoogleDriveIcon from '../../public/icons/convert/GoogleDrive';

interface FileInfo { name: string; size: number; type: string; file?: File }

interface FileUploadAreaProps {
    onFileSelected: (info: FileInfo) => void;
}

/* ── helpers ──────────────────────────────────────────── */

function loadScript(src: string, attrs?: Record<string, string>): Promise<void> {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error(`Failed to load ${src}`));
        if (attrs) {
            Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
        }
        document.head.appendChild(s);
    });
}

function guessMime(name: string): string {
    const ext = name.split('.').pop()?.toLowerCase();
    const map: Record<string, string> = {
        pdf: 'application/pdf',
        doc: 'application/msword',
        docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        xls: 'application/vnd.ms-excel',
        xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ppt: 'application/vnd.ms-powerpoint',
        pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        jpg: 'image/jpeg',
        jpeg: 'image/jpeg',
        png: 'image/png',
        gif: 'image/gif',
        webp: 'image/webp',
        svg: 'image/svg+xml',
        mp4: 'video/mp4',
        mov: 'video/quicktime',
        mp3: 'audio/mpeg',
        wav: 'audio/wav',
        zip: 'application/zip',
        rar: 'application/x-rar-compressed',
        txt: 'text/plain',
        csv: 'text/csv',
        json: 'application/json',
        html: 'text/html',
        css: 'text/css',
        js: 'text/javascript',
    };
    return map[ext || ''] || 'application/octet-stream';
}

/* ── component ────────────────────────────────────────── */

export default function FileUploadArea({ onFileSelected }: FileUploadAreaProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState<string | null>(null);
    const [dragging, setDragging] = useState(false);

    /* From Device */
    const handleFromDevice = useCallback(() => {
        fileInputRef.current?.click();
    }, []);

    /* Click on entire area opens file picker */
    const handleAreaClick = useCallback(
        (e: React.MouseEvent) => {
            // Don't trigger if clicking on a button
            if ((e.target as HTMLElement).closest('button')) return;
            fileInputRef.current?.click();
        },
        [],
    );

    const handleFileChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) {
                onFileSelected({
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    file,
                });
            }
        },
        [onFileSelected],
    );

    /* Dropbox */
    const handleDropbox = useCallback(async () => {
        if (typeof window === 'undefined') return;
        const appKey = process.env.NEXT_PUBLIC_DROPBOX_APP_KEY;
        if (!appKey) {
            alert(
                'Dropbox App Key не настроен.\n\n' +
                'Добавьте в .env.local:\n' +
                'NEXT_PUBLIC_DROPBOX_APP_KEY=ваш_ключ\n\n' +
                'Получить ключ: https://www.dropbox.com/developers/apps',
            );
            return;
        }

        try {
            setLoading('dropbox');
            // @ts-expect-error Dropbox global
            if (!window.Dropbox) {
                await loadScript('https://www.dropbox.com/static/api/2/dropins.js', {
                    id: 'dropboxjs',
                    'data-app-key': appKey,
                });
            }
            setLoading(null);

            // @ts-expect-error Dropbox global
            window.Dropbox.choose({
                success: (files: Array<{ name: string; bytes: number; link: string }>) => {
                    if (files.length > 0) {
                        const f = files[0];
                        onFileSelected({
                            name: f.name,
                            size: f.bytes,
                            type: guessMime(f.name),
                        });
                    }
                },
                cancel: () => {},
                linkType: 'direct',
                multiselect: false,
            });
        } catch {
            setLoading(null);
            alert('Не удалось загрузить Dropbox SDK. Проверьте подключение к интернету.');
        }
    }, [onFileSelected]);

    /* Google Drive */
    /* Drag & Drop */
    const handleDragEnter = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.currentTarget === e.target) {
            setDragging(false);
        }
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const el = e.currentTarget as HTMLElement;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--glow-x', `${x}px`);
        el.style.setProperty('--glow-y', `${y}px`);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            setDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) {
                onFileSelected({
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    file,
                });
            }
        },
        [onFileSelected],
    );

    const handleGoogleDrive = useCallback(async () => {
        if (typeof window === 'undefined') return;
        const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
        if (!clientId) {
            alert(
                'Google Client ID не настроен.\n\n' +
                'Добавьте в .env.local:\n' +
                'NEXT_PUBLIC_GOOGLE_CLIENT_ID=ваш_клиент_id\n\n' +
                'Получить: https://console.cloud.google.com/apis/credentials',
            );
            return;
        }

        try {
            setLoading('gdrive');
            // @ts-expect-error gapi global
            if (!window.gapi) {
                await loadScript('https://apis.google.com/js/api.js');
            }

            // @ts-expect-error gapi global
            await new Promise<void>((resolve) => window.gapi.load('picker', resolve));

            // @ts-expect-error gapi auth2
            await window.gapi.auth2.init({ client_id: clientId });

            setLoading(null);

            // @ts-expect-error google global
            const token = window.gapi.auth2
                .getAuthInstance()
                .currentUser.get()
                .getAuthResponse().access_token;

            // @ts-expect-error google picker
            const Builder = window.google.picker.PickerBuilder;
            // @ts-expect-error google picker ViewId
            const ViewId = window.google.picker.ViewId;
            const picker = new Builder()
                .setTitle('Выберите файл')
                .addView(ViewId.DOCS)
                .setOAuthToken(token)
                .setCallback(
                    (data: {
                        action: string;
                        docs?: Array<{
                            name: string;
                            sizeBytes: number;
                            mimeType: string;
                        }>;
                    }) => {
                        if (data.action === 'picked' && data.docs?.length) {
                            const doc = data.docs[0];
                            onFileSelected({
                                name: doc.name,
                                size: doc.sizeBytes,
                                type: doc.mimeType,
                            });
                        }
                    },
                )
                .build();
            picker.setVisible(true);
        } catch {
            setLoading(null);
            alert('Не удалось загрузить Google Picker. Проверьте настройки.');
        }
    }, [onFileSelected]);

    const {
        uploadArea,
        iconWrapper,
        heading,
        textGroup,
        subtext,
        buttonsRow,
        uploadBtn,
        uploadBtnIcon,
        uploadBtnLabel,
        hiddenInput,
    } = classes;

    const handleAreaKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
            }
        },
        [],
    );

    return (
        <div
            className={`${uploadArea} ${dragging ? classes.dragging : ''}`}
            role="region"
            aria-label="File upload area"
            tabIndex={0}
            onClick={handleAreaClick}
            onKeyDown={handleAreaKeyDown}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            <div className={iconWrapper}>
                <UploadCloudIcon className={classes.uploadSvg} />
            </div>
            <div className={textGroup}>
                <h2 className={heading}>Choose files</h2>
                <p className={subtext}>
                    Drag &amp; drop files here, or click to browse
                </p>
            </div>
            <div className={buttonsRow}>
                <button
                    className={uploadBtn}
                    type="button"
                    onClick={handleFromDevice}
                    disabled={loading !== null}
                >
                    <FromDeviceIcon className={uploadBtnIcon} />
                    <span className={uploadBtnLabel}>From Device</span>
                </button>
                <button
                    className={uploadBtn}
                    type="button"
                    onClick={handleDropbox}
                    disabled={loading !== null}
                >
                    <DropboxIcon className={uploadBtnIcon} />
                    <span className={uploadBtnLabel}>
                        {loading === 'dropbox' ? 'Loading...' : 'Dropbox'}
                    </span>
                </button>
                <button
                    className={uploadBtn}
                    type="button"
                    onClick={handleGoogleDrive}
                    disabled={loading !== null}
                >
                    <GoogleDriveIcon className={uploadBtnIcon} />
                    <span className={uploadBtnLabel}>
                        {loading === 'gdrive' ? 'Loading...' : 'Google Drive'}
                    </span>
                </button>
            </div>
            <input
                ref={fileInputRef}
                type="file"
                className={hiddenInput}
                onChange={handleFileChange}
                accept="*/*"
                aria-label="Choose a file to upload"
            />
        </div>
    );
}
