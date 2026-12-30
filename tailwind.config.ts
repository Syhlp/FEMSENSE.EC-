import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Nunito Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        roseBg: '#FFF8FA',
        roseSurface: '#FCEEF3',
        roseSurfaceHigh: '#F9E2EB',
        roseSurfaceLowest: '#FFFFFF',
        rosePrimary: '#C85A82',
        rosePrimaryPressed: '#B1476E',
        roseSoft: '#F4B8CE',
        roseText: '#5C1D36',
        roseTextMuted: '#7D495D',
        roseOutline: '#E9C2D1',
        trafficGreenBg: '#E8F6EE',
        trafficGreenAccent: '#2E7D4F',
        trafficAmberBg: '#FFF5E2',
        trafficAmberAccent: '#B26B00',
        trafficRedBg: '#FDE9EE',
        trafficRedAccent: '#C22749',
        manchesterOrangeBg: '#FFF2E8',
        manchesterOrangeAccent: '#D95B16',
        manchesterBlueBg: '#EAF3FD',
        manchesterBlueAccent: '#2465B0',
        whatsappGreen: '#1F9D55',
      },
    },
  },
  plugins: [],
} satisfies Config
