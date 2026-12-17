/** Turns a code such as NOT_AVAILABLE into "Not available". */
export const readable = code => (code ? code[0].toUpperCase() + code.slice(1).toLowerCase().replaceAll('_', ' ') : null);
