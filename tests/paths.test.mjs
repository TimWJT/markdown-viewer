import test from 'node:test';
import assert from 'node:assert/strict';
import { createHarness } from './helpers/source-harness.mjs';

test('joinPath stops at the drive or POSIX root', () => {
  const h = createHarness();
  assert.equal(h.call('joinPath', 'C:\\docs', '..\\..\\..\\x.md'), 'C:\\x.md');
  assert.equal(h.call('joinPath', 'C:\\docs\\sub', '..\\x.md'), 'C:\\docs\\x.md');
  assert.equal(h.call('joinPath', '/home/tim', '../../../x.md'), '/x.md');
  assert.equal(h.call('joinPath', '/home/tim', 'notes/./a.md'), '/home/tim/notes/a.md');
});

test('dirOf finds the folder of a file at a root', () => {
  const h = createHarness();
  assert.equal(h.call('dirOf', '/README.md', 'README.md'), '/');
  assert.equal(h.call('dirOf', 'C:\\README.md', 'README.md'), 'C:\\');
  assert.equal(h.call('dirOf', '/home/tim/a.md', 'a.md'), '/home/tim');
});

test('app controls are never looked up inside the rendered document', () => {
  const h = createHarness();
  const doc = h.element('#doc');
  const real = h.element('#settings');
  const fake = h.document.createElement('div');
  doc.appendChild(fake);
  /* What a browser returns for #settings when the document holds its own: the
     author's copy comes first, because #doc precedes the dialog in the page. */
  h.document.querySelectorAll = sel => (sel === '#settings' ? [fake, real] : [h.element(sel)]);
  assert.equal(h.call('$', '#settings'), real);
  assert.equal(h.call('$', '#doc'), doc);
});
