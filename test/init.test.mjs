// `init` package.json: the `gouache` key and the cookie-consent dependency.
// Runs the real command into a temp folder with every networked step skipped.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { run } from '../commands/init.mjs';

test('init — package.json declares only what the scaffold made', async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'w2f-init-'));
  await run({ target: tmp, yes: true, skipCrawl: true, skipGit: true }, []);
  const pkg = JSON.parse(await fs.readFile(path.join(tmp, 'package.json'), 'utf8'));

  assert.deepEqual(pkg.gouache, { schemaVersion: 1 });
  assert.ok(pkg.dependencies['@copperdesign/easy-cookie-consent']);
  // The day init writes either file, its key has to be declared with it.
  for (const file of ['src/content/schema.json', 'src/content/theme.json']) {
    await assert.rejects(fs.access(path.join(tmp, file)), file);
  }
});
