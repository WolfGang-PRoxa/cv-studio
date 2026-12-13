import fs from 'node:fs';
import ts from 'typescript';
import type { Plugin } from 'vite';

const SUFFIX = '?script';

/**
 * Compile a browser script written in TypeScript into plain JavaScript, kept readable
 * (comments and layout preserved, no minification), so it can be embedded as is in a page.
 * The source is a module only for type checking: its `export {}` line is removed.
 */
export function compileScript(source: string, fileName = 'script.ts'): string {
  const { outputText } = ts.transpileModule(source, {
    fileName,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      removeComments: false,
      verbatimModuleSyntax: false,
    },
  });
  return outputText.replace(/^export \{\};\s*$/m, '').trimEnd() + '\n';
}

/** `import code from './file.ts?script'`: the compiled script, as a string. */
export function scriptPlugin(): Plugin {
  return {
    name: 'cv-studio:script',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!source.endsWith(SUFFIX)) return null;
      const resolved = await this.resolve(source.slice(0, -SUFFIX.length), importer, { skipSelf: true });
      return resolved ? resolved.id + SUFFIX : null;
    },
    load(id) {
      if (!id.endsWith(SUFFIX)) return null;
      const file = id.slice(0, -SUFFIX.length);
      this.addWatchFile(file);
      return `export default ${JSON.stringify(compileScript(fs.readFileSync(file, 'utf8'), file))};`;
    },
  };
}
