/** @type {import('tailwindcss').Config} */
const rtl = require('tailwindcss-rtl');
module.exports = {
    content: ['./components/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                poppins: ['Poppins', 'sans-serif'],
            },
            colors: {
                white: '#fff',
                green: {
                    450: '#17A25F',
                    850: '#056335',
                },
                gray: {
                    400: '#CBCBCB',
                    450: '#707070',
                    600: '#313131',
                    800: '#15151A',
                    850: '#2e2d30',
                    900: '#1F1F21',
                    950: '#100F14',
                },
                neutral: {
                    600: '#464646',
                    850: '#282624',
                    875: '#141317',
                    900: '#070710',
                    925: '#1A1A1A',
                    950: '#1D1C23',
                    975: '#12121B',
                },
                blue: {
                    500: '#3B82F6',
                    900: '#07070f',
                },
                amber: {
                    750: '#A27117',
                },
                red: {
                    750: '#A22C17',
                },
                zinc: {
                    900: '#141318',
                },
            },
            screens: {
                xs: '480px',
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
                xxl: '1130px',
                '2xl': '1536px',
            },
            fontSize: {
                xs: [
                    '12px',
                    {
                        lineHeight: '14px',
                        fontWeight: 400,
                    },
                ],
                sm: [
                    '14px',
                    {
                        lineHeight: '17px',
                        fontWeight: 400,
                    },
                ],
                lg: [
                    '18px',
                    {
                        lineHeight: '22px',
                        fontWeight: 700,
                    },
                ],
                '2xl': [
                    '24px',
                    {
                        lineHeight: '29px',
                        fontWeight: 700,
                    },
                ],
                '3xl': [
                    '27px',
                    {
                        lineHeight: '32px',
                        fontWeight: 400,
                    },
                ],
            },
        },
    },
    plugins: [rtl],
};
