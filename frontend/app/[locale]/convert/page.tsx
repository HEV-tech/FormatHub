'use client';

import { useState } from 'react';
import classes from '../page.module.css';
import localClasses from './page.module.css';
import Header from '../../../components/layout/Header';
import Footer from '../../../components/layout/Footer';
import FileUploadArea from '../../../components/convert/FileUploadArea';
import ConversionSettings from '../../../components/convert/ConversionSettings';

export default function ConvertPage() {
    const [selectedFile, setSelectedFile] = useState<{
        name: string;
        size: number;
        type: string;
    } | null>(null);
    const [selectedFormat, setSelectedFormat] = useState('');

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
                        <FileUploadArea onFileSelected={setSelectedFile} />
                        <ConversionSettings
                            selectedFile={selectedFile}
                            selectedFormat={selectedFormat}
                            onFormatChange={setSelectedFormat}
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
