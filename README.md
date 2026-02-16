# Handyman Website

A modern, responsive website for handyman services detailed with service listings, appointment requests, and more. Built with Reac, Vite, and TailwindCSS.

## Features

- **Service Listing**: Detailed pages for various handyman services.
- **Request Quote**: Easy-to-use form for users to request service quotes.
- **Request Appointment**: Streamlined appointment scheduling.
- **Hiring Page**: Information for potential employees.
- **Contact Form**: Direct line of communication for general inquiries.
- **Responsive Design**: optimized for all devices using TailwindCSS.

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

Ensure you have Node.js installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd project-by-design
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── assets/         # Static assets
├── components/     # Reusable UI components (Navbar, Footer, etc.)
├── pages/          # Application pages (Home, Services, Contact, etc.)
├── styles/         # Global styles
├── App.jsx         # Main application component
└── main.jsx        # Entry points
```

## License

[MIT](LICENSE)
