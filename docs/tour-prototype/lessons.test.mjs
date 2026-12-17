import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import test from 'node:test';
import { lessons } from './lessons.mjs';

test('the first-run path is ordered and every page has usable content', () => {
  assert.deepEqual(lessons.map(({ id }) => id), [
    'check', 'find', 'install', 'configure', 'run',
  ]);
  for (const lesson of lessons) {
    for (const field of ['chapter', 'title', 'goal', 'explanation', 'command', 'expect', 'linkText', 'link']) {
      assert.ok(lesson[field]?.trim(), `${lesson.id}: ${field} is empty`);
    }
    const here = path.dirname(fileURLToPath(import.meta.url));
    if (lesson.link.startsWith('http')) {
      assert.ok(lesson.link.startsWith('https://privateerproj.com/'), `${lesson.id}: unexpected source host`);
    } else {
      assert.ok(existsSync(path.resolve(here, lesson.link.split('#')[0])), `${lesson.id}: source link is missing`);
    }
  }
});

test('the guided commands follow the documented CLI flow', () => {
  assert.match(lessons[1].command, /pvtr list --installable/);
  assert.match(lessons[2].command, /pvtr install openssf\/github-repo/);
  assert.match(lessons[3].command, /--applicability 'Maturity Level 1'/);
  assert.match(lessons[3].expect, /pvtr config validate/);
  assert.match(lessons[3].expect, /vars: \{\}/);
  assert.match(lessons[4].command, /pvtr run -l info/);
  assert.ok(lessons.find(({ id }) => id === 'configure').explanation.includes('never commit it'));
});
