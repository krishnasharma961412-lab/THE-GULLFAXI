/* =============================================
   RegisterKaro — Tailwind CSS Configuration
   ============================================= */
tailwind.config = {
    theme: {
        extend: {
            fontFamily: { 
                sans: ['Manrope', 'system-ui', 'sans-serif'] 
            },
            colors: {
                primary: '#F97316',
                'primary-dark': '#EA580C',
                navy: '#1E293B',
                'bg-main': '#F0F4FF',
                'bg-card': '#FFFFFF',
                'accent-border': '#E2E8F0',
            },
            borderRadius: {
                'theme': '0.75vw',
                'theme-lg': '1.25vw',
                'theme-xl': '2.6vw',
            }
        }
    }
}
