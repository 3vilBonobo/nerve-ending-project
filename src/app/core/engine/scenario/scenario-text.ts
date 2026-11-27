import { SCENE_MESSAGES } from '../../content/scenario-records';
export const text = (s: string): string[] => s.split("\n");
export const message = (id: string, n = 0): string[] => text(SCENE_MESSAGES[id][n]);
export { normalizeWords as normal } from '../../interpretation/normalization';
