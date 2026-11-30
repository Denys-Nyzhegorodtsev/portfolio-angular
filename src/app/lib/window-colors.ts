/** The three buttons of a macOS window. */
export const WINDOW_COLORS = { close: '#ff5f57', min: '#febc2e', max: '#28c840' } as const;

export type WindowAction = keyof typeof WINDOW_COLORS;
