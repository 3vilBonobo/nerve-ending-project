/** Shared conversational words; command/path parsing keeps its separate grammar. */
export const normalizeWords = (s: string): string => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
