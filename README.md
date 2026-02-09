# firstlevel.in 🚀

A minimal, production-ready fintech education website explaining Indian payment systems (UPI, IMPS, NEFT) and international transfers.

## Features
- 📱 Mobile-responsive design
- 💸 Simple explanations for complex payment methods
- ⚡ Fast, static frontend built with Vite & React
- 🎨 Clean, trust-building fintech UI using Tailwind CSS

## Tech Stack
- **Frontend**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM v7
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd firstlevel
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist/` directory. You can preview it locally using:

```bash
npm run preview
```

## Folder Structure

```
firstlevel/
├── src/
│   ├── components/       # Reusable UI components (Navbar, Footer, Layout)
│   ├── pages/            # Page components (Home, UPI, IMPS, etc.)
│   ├── App.jsx           # Main routing configuration
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles & Tailwind
├── public/               # Static assets
└── index.html            # HTML entry point
```

## Disclaimer
This project is for educational purposes only. It does not process any real payments.
