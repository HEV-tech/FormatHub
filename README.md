# FormatHub

Local web service and open platform for file parsing, format-aware conversion, and lightweight editing.

## What is FormatHub

FormatHub is designed as a local-first tool where file processing happens on your machine. The backend is parser-driven: files are analyzed, their content is extracted in a structured form, and the data is laid into a target format.

This project intentionally avoids heavy conversion libraries in the backend. The current implementation uses a clean minimal stack and supports future format conversion based on parsed structure.

## Key Features

- **Parser-driven format handling**: determine file type and metadata from extensions and MIME data
- **File upload**: drag & drop / browser upload
- **Task queue**: background job handling and progress tracking
- **Live progress**: WebSocket updates for active operations
- **Localization**: English / Russian UI support
- **Responsive UI**: adaptive design and low-performance mode
- **Icons**: modern UI icons with `iconsax-react`, `lucide-react` kept as fallback
- **Local-first**: no external upload; all file processing remains on your device

## Current Project Structure

```
FormatHub/
├── backend/          # Node.js + Express backend, parser-driven file handling
├── frontend/         # Next.js frontend application
├── .env.example      # Example environment variables
├── .gitignore        # Git ignore rules
├── package.json      # Root npm workspace configuration
├── README.md         # Project documentation
└── TS.md             # Technical specification
```

### Frontend UI placeholders

- `frontend/components/Header.tsx` — top navigation, branding, locale and theme controls
- `frontend/components/Footer.tsx` — bottom site info, version, support links

## Backend Stack

- `express` — API server
- `ws` — WebSocket progress channel
- `multer` — file uploads
- `dotenv` — environment configuration
- `cors` — cross-origin support
- `uuid` — job and file IDs

Dev dependencies:

- `typescript`, `ts-node`, `tsx`
- Node type definitions and Express/WebSocket/Multer types

## Frontend Stack

- `next` — React framework
- `react`, `react-dom`
- `next-intl` — internationalization
- `axios` — API client
- `zustand` — state management
- `framer-motion` — animations
- `lucide-react` — icon fallback
- `iconsax-react` — modern icon set
- `classnames` — className helpers
- `date-fns` — date utilities

Dev dependencies:

- `typescript`
- `tailwindcss`, `postcss`, `autoprefixer`
- `eslint`, `eslint-config-next`

## Installation

Use the root workspace install from the project root:

```bash
npm install
```

## Development

Start frontend and backend together:

```bash
npm run dev
```

Frontend: `http://localhost:3000`
Backend: `http://localhost:3001`

## Available Scripts

- `npm run dev` — start frontend and backend in development mode
- `npm run build` — build backend and frontend
- `npm run frontend:dev` — start only frontend
- `npm run backend:dev` — start only backend
- `npm run frontend:build` — build only frontend
- `npm run backend:build` — build only backend

## Notes

- Backend conversion logic is intentionally minimal and parser-centered.
- Heavy conversion libraries are removed from the backend stack.
- The project is being built as a clean local-first platform with open processing.

## License

MIT
