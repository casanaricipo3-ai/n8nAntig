/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            colors: {
                neon: {
                    400: '#4ade80', // Green-400 equivalent for now, can adjust
                    500: '#22c55e',
                },
                cyan: {
                    400: '#22d3ee',
                    500: '#06b6d4',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
