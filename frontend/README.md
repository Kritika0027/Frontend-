# PRATT Frontend

React frontend for the PRATT - IDCC Requirements Assistant application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (or copy from `.env.example`):
```
VITE_API_BASE_URL=http://localhost:8000
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── api/              # API service files
├── components/       # Reusable React components
├── context/          # React context providers
├── pages/            # Page components
├── App.jsx           # Main app component with routing
└── main.jsx          # Entry point
```

## Features

- JWT-based authentication
- Requirements management
- Sub-requirements
- Checklist items
- File uploads (documents and images with OCR)
- Analytics dashboard
- Modern UI with Tailwind CSS

