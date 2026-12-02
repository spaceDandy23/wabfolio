export const theme = {
  cream: '#fbf1e5', burgundy: '#a64b27', charcoal: '#362b24', rose: '#d6a07a', lavender: '#c4ac87',
  wood: '#a27348', lightWood: '#c79a68', darkWood: '#6b4b32', wall: '#ead8bf', metal: '#38322c', brass: '#bd9147',
  sparkle: '#cb872b',
}
export const placement = {
  writing: [-4.8, 0, -1.8], gallery: [1.8, 0, -2.5], closing: [8.6, 0, -1.5],
  production: [15, 0, -1.8], equipment: [17, 0, -0.8],
} satisfies Record<string, [number, number, number]>
export const performance = { desktopDpr: [1, 1.4] as [number, number], mobileDpr: [1, 1.15] as [number, number], shadowSize: 1024, initializationTimeout: 30000 }
