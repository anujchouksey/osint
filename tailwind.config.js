// tailwind.config.js
module.exports = {
    content: ['./src/**/*.{js,jsx,ts,tsx,html}'],
    darkMode: 'class', // enable class-based dark mode
    theme: {
        extend: {
            colors: {
                background: '#0a0a0a',
                surface: '#171717',
                primary: '#6366f1',
                secondary: '#8b5cf6',
                accent: '#ec4899',
                // Additional warp-like accent colors
                warpPurple: '#7c3aed',
                warpPink: '#ec4899',
                warpBlue: '#0ea5e9',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                glow: '0 0 15px rgba(99,102,241,0.5)',
                glass: '0 4px 30px rgba(0,0,0,0.5)',
            },
        },
    },
    plugins: [],
};
