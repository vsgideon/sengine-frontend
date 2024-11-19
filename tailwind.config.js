/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',

    // Or if using `src` directory:
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  mode: 'jit',
  darkMode: ['class', 'class'],
  theme: {
  	container: {
  		center: 'true',
  		padding: {
  			DEFAULT: '15px',
  			sm: '15px',
  			lg: '15px',
  			xl: '0',
  			'2xl': '0'
  		},
  		screens: {
  			sm: '640px',
  			md: '768px',
  			lg: '1024px',
  			xl: '1280px',
  			'2xl': '1280px'
  		}
  	},
  	extend: {
  		colors: {
  			primary: {
  				'50': '#EEF2FF',
  				'100': '#E0E7FF',
  				'200': '#C7D2FE',
  				'300': '#A5B4FC',
  				'400': '#818CF8',
  				'500': '#6366F1',
  				'600': '#4F46E5',
  				'700': '#4338CA',
  				'800': '#3730A3',
  				'900': '#312E81',
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				'50': '#F8FAFC',
  				'100': '#F1F5F9',
  				'200': '#E2E8F0',
  				'300': '#CBD5E1',
  				'400': '#94A3B8',
  				'500': '#64748B',
  				'600': '#475569',
  				'700': '#334155',
  				'800': '#1E293B',
  				'900': '#0F172A',
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			danger: {
  				'50': '#FEF2F2',
  				'100': '#FEE2E2',
  				'200': '#FECACA',
  				'300': '#FCA5A5',
  				'400': '#F87171',
  				'500': '#EF4444',
  				'600': '#DC2626',
  				'700': '#B91C1C',
  				'800': '#991B1B',
  				'900': '#7F1D1D'
  			},
  			success: {
  				'50': '#ECFDF5',
  				'100': '#D1FAE5',
  				'200': '#A7F3D0',
  				'300': '#6EE7B7',
  				'400': '#34D399',
  				'500': '#10B981',
  				'600': '#059669',
  				'700': '#047857',
  				'800': '#065F46',
  				'900': '#064E3B'
  			},
  			warning: {
  				'50': '#FFFBEB',
  				'100': '#FEF3C7',
  				'200': '#FDE68A',
  				'300': '#FCD34D',
  				'400': '#FBBF24',
  				'500': '#F59E0B',
  				'600': '#D97706',
  				'700': '#B45309',
  				'800': '#92400E',
  				'900': '#78350F'
  			},
  			info: {
  				'50': '#EFF6FF',
  				'100': '#DBEAFE',
  				'200': '#BFDBFE',
  				'300': '#93C5FD',
  				'400': '#60A5FA',
  				'500': '#3B82F6',
  				'600': '#2563EB',
  				'700': '#1D4ED8',
  				'800': '#1E40AF',
  				'900': '#1E3A8A'
  			},
  			gray: {
  				'50': '#F9FAFB',
  				'100': '#F3F4F6',
  				'200': '#E5E7EB',
  				'300': '#D1D5DB',
  				'400': '#9CA3AF',
  				'500': '#6B7280',
  				'600': '#4B5563',
  				'700': '#374151',
  				'800': '#1F2937',
  				'900': '#111827'
  			},
  			black: {
  				'50': '#FAFAFA',
  				'100': '#F4F4F5',
  				'200': '#E4E4E7',
  				'300': '#D4D4D8',
  				'400': '#A1A1AA',
  				'500': '#18181B',
  				'600': '#27272A',
  				'700': '#3F3F46',
  				'800': '#52525B',
  				'900': '#71717A'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontFamily: {
  			inter: ['Inter', 'sans-serif']
  		},
  		boxShadow: {
  			base: '0px 0px 1px rgba(40, 41, 61, 0.08), 0px 0.5px 2px rgba(96, 97, 112, 0.16)',
  			base2: '0px 2px 4px rgba(40, 41, 61, 0.04), 0px 8px 16px rgba(96, 97, 112, 0.16)',
  			base3: '16px 10px 40px rgba(15, 23, 42, 0.22)',
  			deep: '-2px 0px 8px rgba(0, 0, 0, 0.16)',
  			dropdown: '0px 4px 8px rgba(0, 0, 0, 0.08)',
  			testi: '0px 4px 24px rgba(0, 0, 0, 0.06)',
  			todo: 'rgba(235 233 241, 0.6) 0px 3px 10px 0px'
  		},
  		keyframes: {
  			zoom: {
  				'0%, 100%': {
  					transform: 'scale(0.5)'
  				},
  				'50%': {
  					transform: 'scale(1)'
  				}
  			},
  			tada: {
  				'0%': {
  					transform: 'scale3d(1, 1, 1)'
  				},
  				'10%, 20%': {
  					transform: 'scale3d(1, 1, 0.95) rotate3d(0, 0, 1, -10deg)'
  				},
  				'30%, 50%, 70%, 90%': {
  					transform: 'scale3d(1, 1, 1) rotate3d(0, 0, 1, 10deg)'
  				},
  				'40%, 60%, 80%': {
  					transform: 'rotate3d(0, 0, 1, -10deg)'
  				},
  				'100%': {
  					transform: 'scale3d(1, 1, 1)'
  				}
  			}
  		},
  		animation: {
  			'spin-slow': 'spin 3s linear infinite',
  			zoom: 'zoom 1s ease-in-out infinite',
  			tada: 'tada 1.5s ease-in-out infinite'
  		},
  		scale: {
  			'102': '1.02'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
