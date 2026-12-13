// Types de scripts/changelog-notes.mjs (script Node lancé tel quel par la release), pour les tests.
export declare const CHANGELOGS: { file: string; language: string }[];
export declare function extractSection(text: string, version: string): string | null;
export declare function buildReleaseNotes(version: string, options?: { root?: string }): string;
