<div align="center">
  <img src="./assets/readme/hero.svg" alt="FormatHub Hero" width="100%" />
  <br/>
  <img src="https://img.shields.io/badge/status-active-5BBD72?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/license-MIT-9747FF?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/node-%3E%3D20-58A65E?style=flat-square&logo=node.js&logoColor=white" alt="Node" />
  <img src="https://img.shields.io/badge/next.js-16-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/express-4.21-2A2A2A?style=flat-square&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/typescript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/conversions-120%2B-FF6B35?style=flat-square" alt="Conversions" />
  <br/><br/>
  <a href="#-quick-start">Quick Start</a> • <a href="#-features">Features</a> • <a href="#-architecture">Architecture</a> • <a href="#-supported-formats">Supported Formats</a> • <a href="#-project-structure">Project Structure</a> • <a href="#-stack">Stack</a>
  <br/><br/>
</div>

---

<img src="./assets/readme/section-quick-start.svg" alt="Quick Start" width="100%" />

```bash
# Clone the repository
git clone https://github.com/your-username/formathub.git

# Install dependencies (single command for monorepo)
cd formathub && npm install

# Launch both servers simultaneously
npm run dev
```

| Service | URL |
|---------|-----|
| 🖥 **Frontend** (Next.js 16) | [`http://localhost:3000`](http://localhost:3000) |
| ⚙️ **Backend** (Express 4.21) | [`http://localhost:3001`](http://localhost:3001) |
| 🔌 **WebSocket** (real-time) | `ws://localhost:3001` |

> 🔒 **Privacy first.** All file processing happens entirely on your machine. No data is ever uploaded to external servers.

---

<img src="./assets/readme/section-features.svg" alt="Features" width="100%" />

| Area                    | Capabilities                                                |
| ----------------------- | ----------------------------------------------------------- |
| **File Upload**         | Drag & drop, file picker                                    |
| **Text Conversion**     | TXT, HTML, CSS, JS, TS, MD, JSON, XML, YAML, INI…           |
| **Document Conversion** | PDF, DOCX, XLSX, PPTX, ODT, RTF                             |
| **Image Processing**    | JPEG, PNG, WebP, GIF, TIFF, AVIF, HEIC — convert, ASCII art |
| **Audio/Video**         | MP3, WAV, OGG, FLAC, MP4, AVI, MOV, MKV — via FFmpeg        |
| **Archive Handling**    | ZIP create/extract, TAR, GZ                                 |
| **EBooks & Subtitles**  | EPUB, FB2, MOBI, SRT, VTT, ASS                              |
| **3D & CAD**            | STL, OBJ, FBX, GLB, DXF, STEP — passthrough ready           |
| **Real-time Progress**  | WebSocket-powered job queue with live status                |
| **Conversion History**  | Full operation log                                          |
| **i18n**                | English · Русский                                           |

---

<img src="./assets/readme/section-architecture.svg" alt="Architecture" width="100%" />

```
┌────────────────────────────────────────────────────────────────┐
│                          B R O W S E R                         │
│        Next.js 16 · App Router · Zustand · Framer Motion       │
└──────────────┬──────────────────────────────┬──────────────────┘
               │                              │
               │ POST /upload                 │ ws://connect
               ▼                              ▼
┌────────────────────────────────────────────────────────────────┐
│                     E X P R E S S  4 . 2 1                     │
│                   WebSocket (ws) · Job Queue                   │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────────┐   │
│  │ POST /upload  │  │ POST /convert │  │ Parser Dispatcher │   │
│  │ GET /download │  │   GET /job    │  │  ┌─────────────┐  │   │
│  │ GET /history  │  │  GET /health  │  │  │   txt, pdf  │  │   │
│  │ POST /history │  │               │  │  │  docx, xlsx │  │   │
│  └──────┬────────┘  └──────┬────────┘  │  │   pptx, md  │  │   │
│         │                  │           │  │   csv, jso  │  │   │
│         ▼                  ▼           │  │   xml, yaml │  │   │
│  ┌─────────────────────────────┐       │  │   +20 more  │  │   │
│  │     uploads/{uuid}.ext      │       │  └─────────────┘  │   │
│  │     outputs/{name}.{fmt}    │       └───────────────────┘   │
│  └─────────────────────────────┘                               │
└────────────────────────────────────────────────────────────────┘

                          Conversion Pipeline
    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
    │ UPLOAD   │ -> │ VALIDATE │ -> │ CONVERT  │ -> │ DOWNLOAD │
    │ multer   │    │ size>0   │    │ parser   │    │ sendFile │
    │ 0-byte   │    │ ext ok   │    │ 4 stages │    │ download │
    └──────────┘    └──────────┘    └──────────┘    └──────────┘
                                          │
                                          ▼
                                     ┌─────────┐
                                     │ HISTORY │
                                     │ record  │
                                     └─────────┘
```

---

<img src="./assets/readme/section-formats.svg" alt="Supported Formats" width="100%" />

| Category | Formats | Engine | What it does |
|----------|---------|--------|-------------|
| **Documents** | TXT, LOG, DOC, DOCX, ODT, RTF, WPD, WPS | Mammoth · PDF-lib · JSZip · TextParser | DOCX → TXT/HTML · ODT → TXT/HTML · RTF → TXT · PDF → TXT/JSON · TXT → MD/JSON/XML/YAML |
| **Spreadsheets** | XLSX, XLS, ODS, CSV, TSV, XLSM, XLTX, XLTM | SheetJS · CsvParser | XLSX → CSV/JSON/HTML/XML · CSV → JSON/HTML/MD |
| **Images** | JPEG, PNG, WebP, GIF, BMP, TIFF, AVIF, HEIC | Sharp · BmpParser | PNG↔JPG/WebP/GIF/TIFF/AVIF · → ASCII art · BMP → PPM/PGM/PBM |
| **Audio** | MP3, WAV, OGG, FLAC, AAC, M4A, WMA, AIFF | FFmpeg · WavParser | MP3↔WAV/OGG/FLAC/AAC · WAV ↔ PCM/RAW · Spectrogram |
| **Video** | MP4, AVI, MOV, MKV, WEBM, WMV, FLV, 3GP | FFmpeg | MP4↔AVI/MOV/MKV/WEBM/WMV · Extract audio |
| **Archives** | ZIP, RAR, 7z, TAR, GZ, BZ2, XZ | Archiver · TarParser · GzParser | ZIP create/extract · TAR · GZip |
| **EBooks** | EPUB, MOBI, AZW3, FB2, AZW, PRC, SNB | JSZip | EPUB extract (zip+HTML) |
| **Subtitles** | SRT, VTT, ASS, SSA, TTML, DFXP, SCC | TxtParser | Text passthrough |
| **3D / CAD** | STL, OBJ, FBX, GLB, DXF, STEP, IGES | Passthrough | Format-ready, copy passthrough |
| **Disk** | ISO, IMG, DMG, BIN, CUE, NRG, MDS | Passthrough | Format-ready, copy passthrough |
| **Vector** | SVG, AI, EPS, CDR, EMF, WMF, CGM | TxtParser / Passthrough | SVG text, rest passthrough |
| **Code** | JS, TS, Python, Java, Go, Rust, SQL, 30+ | TxtParser | Read and convert as plain text |
| **Config** | JSON, YAML, XML, INI, TOML, ENV | JsonParser · YamlParser · IniParser · TxtParser | Structured ↔ text |
| **Archival** | JSON5, TOPOJSON, Markdown, LaTeX | JsonParser · MdParser · TxtParser | Specialized text formats |

---

<img src="./assets/readme/section-structure.svg" alt="Project Structure" width="100%" />

```
FormatHub/
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── package.json               # Root workspace (npm workspaces)
├── CLAUDE.md                  # AI development guide
├── TS.md                      # Technical specification
├── README.md                  # This file
│
├── backend/                   # Express API server
│   ├── package.json
│   └── src/
│       ├── server.ts          # Express + WebSocket + routes
│       └── parsers/           # 20+ parsers in category folders
│           ├── Documents/     # txt, docx, odt, rtf
│           ├── Spreadsheets/  # csv, xlsx
│           ├── Slides/        # pptx
│           ├── Images/        # bmp, ppm, pgm, pbm, sharp
│           ├── Audio/         # wav, pcm, raw, ffmpeg
│           ├── Video/         # ffmpeg
│           ├── Archives/      # tar, gz, zip
│           ├── PDF/           # pdf
│           ├── Markdown/      # md
│           ├── JSON/          # json
│           ├── Web/           # xml
│           └── Config/        # ini, yaml
│
└── frontend/                  # Next.js 16 application
    ├── package.json
    ├── proxy.ts               # Locale redirect
    ├── app/[locale]/          # convert-test, history-test, about, tools
    ├── components/            # per-feature components
    ├── hooks/                 # useConversion, usePerformance
    ├── lib/                   # formatCategories.ts
    └── public/icons/          # SVG icon library
```

---

<img src="./assets/readme/section-stack.svg" alt="Stack" width="100%" />

| Backend           | Frontend                |
| ----------------- | ----------------------- |
| Express 4.21      | Next.js 16 (App Router) |
| WebSocket (ws)    | TypeScript 5.6          |
| Multer · Mammoth  | Zustand · Framer Motion |
| SheetJS · PDF-lib | next-intl (EN/RU)       |
| Sharp · FFmpeg    | CSS Modules             |
| JSZip · Archiver  |                         |

---

<div align="center">
  <br/>
  <p><b>MIT Licensed</b> — feel free to use, fork, and contribute.</p>
  <br/>
</div>
