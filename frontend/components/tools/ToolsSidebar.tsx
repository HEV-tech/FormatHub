'use client';

import { useState, type SVGProps } from 'react';
import classes from './ToolsSidebar.module.css';
import ImagesIcon from '../../public/icons/formats/Images';
import VideoIcon from '../../public/icons/formats/Video';
import PdfIcon from '../../public/icons/formats/Pdf';
import ArchivesIcon from '../../public/icons/formats/Archives';
import CodeIcon from '../../public/icons/tools/Code';
import OcrIcon from '../../public/icons/tools/Ocr';
import BatchIcon from '../../public/icons/tools/Batch';

interface NavItem {
    id: string;
    label: string;
    Icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
}

const navItems: NavItem[] = [
    { id: 'images', label: 'Images', Icon: ImagesIcon },
    { id: 'video', label: 'Video', Icon: VideoIcon },
    { id: 'pdf', label: 'PDF', Icon: PdfIcon },
    { id: 'archives', label: 'Archives', Icon: ArchivesIcon },
    { id: 'code', label: 'Code', Icon: CodeIcon },
    { id: 'ocr', label: 'OCR', Icon: OcrIcon },
    { id: 'batch', label: 'Batch', Icon: BatchIcon },
];

export default function ToolsSidebar() {
    const [active, setActive] = useState('images');

    const {
        sidebar,
        marginBlock,
        sectionTitle,
        sectionLabel,
        nav,
        navItem,
        navItemActive,
        navItemInactive,
        navIconBox,
        navIcon,
        navIconActive,
        navLabel,
        navLabelActive,
    } = classes;

    return (
        <aside className={sidebar}>
            <div className={marginBlock}>
                <div className={sectionTitle}>
                    <p className={sectionLabel}>CATEGORIES</p>
                </div>
            </div>
            <nav className={nav}>
                {navItems.map((item) => {
                    const isActive = active === item.id;
                    const IconComponent = item.Icon;
                    return (
                        <button
                            key={item.id}
                            className={`${navItem} ${
                                isActive ? navItemActive : navItemInactive
                            }`}
                            onClick={() => setActive(item.id)}
                            type="button"
                        >
                            <div className={navIconBox}>
                                <IconComponent
                                    className={`${navIcon} ${
                                        isActive ? navIconActive : ''
                                    }`}
                                />
                            </div>
                            <p
                                className={`${navLabel} ${
                                    isActive ? navLabelActive : ''
                                }`}
                            >
                                {item.label}
                            </p>
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}
