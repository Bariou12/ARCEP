import type {Config} from 'tailwindcss'

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                oran: '#FF7300',
                primary: '#084F60',
                secondary: '#00667E',
                tertiary: '#6B7280',
                text: 'var(--foreground, #000000)',
                background: 'var(--background, #ffffff)',
                textWhite: '#FFFFFF',
                textBlue: '#00567A',
            },
            fontFamily: {
                sans: ['Poppins', 'Karla', 'sans-serif'],
            },
            typography: {
                DEFAULT: {
                    css: {
                        maxWidth: 'none',
                        color: 'var(--foreground, #000000)',
                        a: {
                            color: '#00667E',
                            '&:hover': {
                                color: '#084F60',
                            },
                        },
                    },
                },
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ]
}

export default config