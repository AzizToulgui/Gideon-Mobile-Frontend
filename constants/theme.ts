export const Colors = {
  // Primary - Cyan
  primary: '#dbfcff',
  onPrimary: '#00363a',
  primaryContainer: '#00f0ff',
  onPrimaryContainer: '#006970',
  primaryFixed: '#7df4ff',
  primaryFixedDim: '#00dbe9',
  onPrimaryFixed: '#002022',
  onPrimaryFixedVariant: '#004f54',
  inversePrimary: '#006970',

  // Secondary - Gold
  secondary: '#fff9ef',
  onSecondary: '#3a3000',
  secondaryContainer: '#ffdb3c',
  onSecondaryContainer: '#725f00',
  secondaryFixed: '#ffe16d',
  secondaryFixedDim: '#e9c400',
  onSecondaryFixed: '#221b00',
  onSecondaryFixedVariant: '#544600',

  // Tertiary - White
  tertiary: '#f5f5f5',
  onTertiary: '#2f3131',
  tertiaryContainer: '#d9d9d9',
  onTertiaryContainer: '#5d5f5f',

  // Error
  error: '#ffb4ab',
  onError: '#690005',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',

  // Surface / Background
  background: '#0c1324',
  onBackground: '#dce1fb',
  surface: '#0c1324',
  onSurface: '#dce1fb',
  surfaceDim: '#0c1324',
  surfaceBright: '#33394c',
  surfaceContainerLowest: '#070d1f',
  surfaceContainerLow: '#151b2d',
  surfaceContainer: '#191f31',
  surfaceContainerHigh: '#23293c',
  surfaceContainerHighest: '#2e3447',
  onSurfaceVariant: '#b9cacb',
  inverseSurface: '#dce1fb',
  inverseOnSurface: '#2a3043',
  outline: '#849495',
  outlineVariant: '#3b494b',
  surfaceTint: '#00dbe9',
  surfaceVariant: '#2e3447',

  // Aliases
  cyan: '#00f0ff',
  cyanDim: '#00dbe9',
  gold: '#ffd700',
  void: '#020617',
};

export const Typography = {
  displayLg: { fontSize: 48, fontWeight: '700' as const, lineHeight: 53 },
  headlineLg: { fontSize: 32, fontWeight: '600' as const, lineHeight: 38 },
  headlineLgMobile: { fontSize: 24, fontWeight: '600' as const, lineHeight: 29 },
  bodyMd: { fontSize: 16, fontWeight: '400' as const, lineHeight: 26 },
  labelSm: { fontSize: 12, fontWeight: '500' as const, lineHeight: 18, letterSpacing: 1.2 },
  dataNum: { fontSize: 14, fontWeight: '700' as const, lineHeight: 14, letterSpacing: 0.7 },
};

export const Spacing = {
  unit: 4,
  gutter: 24,
  marginMobile: 20,
  safeArea: 32,
};
