/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#8b5cf6', // Violet
                secondary: '#ec4899', // Pink/Fuchsia
                dark: '#0f172a', // Slate 900 (Deep Blue-Black)
                'dark-lighter': '#1e293b', // Slate 800
                'glass-white': 'rgba(255, 255, 255, 0.1)',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
