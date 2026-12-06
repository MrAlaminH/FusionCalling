import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    future: {
      hoverOnlyWhenSupported: true
    },
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		screens: {
  			xxs: '360px'
  		},
  		fontFamily: {
  			display: ['var(--font-geist-sans)', 'Geist', 'sans-serif'],
  			body: ['var(--font-geist-sans)', 'Geist', 'sans-serif'],
  			sans: ['var(--font-geist-sans)', 'Geist', 'sans-serif'],
  			mono: ['var(--font-geist-mono)', '"Geist Mono"', 'monospace'],
  			pixel: ['var(--font-geist-pixel-square)', '"Geist Pixel Square"', 'monospace'],
  			accent: ['var(--font-instrument)', '"Instrument Serif"', 'serif']
  		},
  		colors: {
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
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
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
   			brand: {
   				DEFAULT: 'hsl(var(--brand))',
   				foreground: 'hsl(var(--brand-foreground))',
   				strong: 'hsl(var(--brand-strong))',
   				light: 'hsl(var(--brand-light))'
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
   		borderRadius: {
   			lg: 'var(--radius)',
   			md: 'calc(var(--radius) - 2px)',
   			sm: 'calc(var(--radius) - 4px)',
   			card: '1rem',
   			btn: '0.75rem',
   			pill: '9999px'
   		},
  		/* Bare `transition` utilities use the house curve instead of Tailwind's
  		   weak default, matching the tokens in globals.css. */
  		transitionTimingFunction: {
  			DEFAULT: 'var(--ease-out)'
  		},
  		keyframes: {
  			'logo-cloud': {
  				from: {
  					transform: 'translateX(0)'
  				},
  				to: {
  					transform: 'translateX(calc(-100% - 4rem))'
  				}
  			},
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			marquee: {
  				from: {
  					transform: 'translateX(0)'
  				},
  				to: {
  					transform: 'translateX(calc(-100% - var(--gap)))'
  				}
  			},
  			marquee2: {
  				'0%': {
  					transform: 'translateX(100%)'
  				},
  				'100%': {
  					transform: 'translateX(0%)'
  				}
  			},
  			'border-beam': {
  				'100%': {
  					'offset-distance': '100%'
  				}
  			},
  			'background-position-spin': {
  				'0%': {
  					backgroundPosition: 'top center'
  				},
  				'100%': {
  					backgroundPosition: 'bottom center'
  				}
  			},
  			'shiny-text': {
  				'0%, 90%, 100%': {
  					'background-position': 'calc(-100% - var(--shiny-width)) 0'
  				},
  				'30%, 60%': {
  					'background-position': 'calc(100% + var(--shiny-width)) 0'
  				}
  			},
  			'marquee-vertical': {
  				from: {
  					transform: 'translateY(0)'
  				},
  				to: {
  					transform: 'translateY(calc(-100% - var(--gap)))'
  				}
  			},
  			/* Voice-activity bars for the call-UI mockups: scaleY around the
  			   bar's center, so only transform is animated. */
  			waveform: {
  				'0%, 100%': {
  					transform: 'scaleY(0.3)'
  				},
  				'50%': {
  					transform: 'scaleY(1)'
  				}
  			},
  			'fade-in': {
  				from: {
  					opacity: '0'
  				},
  				to: {
  					opacity: '1'
  				}
  			},
  			'fade-in-up': {
  				from: {
  					opacity: '0',
  					transform: 'translateY(12px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			'fade-in-left': {
  				from: {
  					opacity: '0',
  					transform: 'translateX(-12px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateX(0)'
  				}
  			},
  			'fade-in-right': {
  				from: {
  					opacity: '0',
  					transform: 'translateX(12px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateX(0)'
  				}
  			},
  			'scale-in': {
  				from: {
  					opacity: '0',
  					transform: 'scale(0.95)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'scale(1)'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'logo-cloud': 'logo-cloud 30s linear infinite',
  			marquee: 'marquee var(--duration) infinite linear',
  			marquee2: 'marquee2 25s linear infinite',
  			'border-beam': 'border-beam calc(var(--duration)*1s) infinite linear',
  			'background-position-spin': 'background-position-spin 6000ms infinite alternate',
  			/* Constant motion reads as linear; the per-segment `ease` default
  			   made the shine sweep visibly surge and pause. */
  			'shiny-text': 'shiny-text 8s linear infinite',
  			'marquee-vertical': 'marquee-vertical var(--duration) linear infinite',
  			waveform: 'waveform 1.1s ease-in-out infinite',
  			'fade-in': 'fade-in 0.2s var(--ease-out) both',
  			'fade-in-up': 'fade-in-up 0.5s var(--ease-out) both',
  			'fade-in-left': 'fade-in-left 0.5s var(--ease-out) both',
  			'fade-in-right': 'fade-in-right 0.5s var(--ease-out) both',
  			'scale-in': 'scale-in 0.25s var(--ease-out) both'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
