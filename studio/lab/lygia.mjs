import {readFileSync} from 'node:fs';
import {dirname, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../node_modules/lygia/', import.meta.url));

// Expand local, quoted shader includes at build time. Keep licence comments.
export function shader(name, dir = root, stack = []) {
  const file = resolve(dir, name);
  if (!file.startsWith(root.endsWith(sep) ? root : root + sep) ||
      !file.endsWith('.glsl') || stack.includes(file)) throw Error(name);
  return readFileSync(file, 'utf8').replace(
    /^[ \t]*#include\s+"([^"]+)"/gm,
    (_, sub) => shader(sub, dirname(file), [...stack, file])
  );
}

export const lygiaPlugin = {
  name: 'lygia',
  setup(build) {
    build.onResolve({filter: /^lygia\/.*\.glsl$/}, ({path}) =>
      ({path: path.slice(6), namespace: 'lygia'}));
    build.onLoad({filter: /.*/, namespace: 'lygia'}, ({path}) =>
      ({contents: shader(path), loader: 'text'}));
  }
};
