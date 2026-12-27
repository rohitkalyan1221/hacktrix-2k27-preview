export const BRAND_COLORS = {
  void: '#07070a',
  specOrange: '#fc7a04',
  specOrangeSoft: '#ff9d42',
  specMaroon: '#770a13',
  specMaroonLifted: '#b8212f',
  specNavy: '#0c0e31',
  clustrixInk: '#111111',
  clustrixSilver: '#9aa0a6',
} as const

export const REGISTRATION_URL = 'https://hacktrix.tech/#register'

export const MOTION_CONFIG = {
  desktop: {
    particleCount: 1100,
    pixelRatio: [1, 2] as [number, number],
  },
  mobile: {
    particleCount: 340,
    pixelRatio: [1, 1.5] as [number, number],
  },
} as const
