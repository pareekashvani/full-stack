/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'gray-15': '#262626',
                'gray-666': '#666',
                'bg-dark': '#141414',
                'bg-card': '#1A1A1A',
                'header-bg': '#1A1A1A',
                'header-top-bg': '#1A1A1A',
                'text-primary': '#FFFFFF',
                'text-secondary': '#999999',
                'accent-purple': '#9572FC',
                'accent-purple-hover': '#7A52E0',
                'accent-gold': '#FFD700',
            },
            spacing: {
                'section': '60px',
                'card-gap': '30px',
            },
            fontSize: {
                'stat': '32px',
            },
            fontFamily: {
                sans: [
                    "Inter",
                    "system-ui",
                    "Avenir",
                    "Helvetica",
                    "Arial",
                    "sans-serif",
                ],
            },
        },
    },
    plugins: [],
}
