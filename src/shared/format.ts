/** Turns a code such as NOT_AVAILABLE into "Not available". */
export const readable = (code: string) => code.slice(0, 1).toUpperCase() + code.slice(1).toLowerCase().replaceAll('_', ' ');
