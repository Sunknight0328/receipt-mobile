import test from 'node:test';
import assert from 'node:assert/strict';
import { parseReceipt, sample, gbp } from '../lib/receipt.ts';

test('sample reconciles without adding the total as an item', () => {
  const receipt = parseReceipt(sample);
  assert.equal(receipt.canSave, true);
  assert.equal(receipt.items.length, 3);
  assert.equal(receipt.sum, 360);
});

test('works in integer pence and handles repeated items, blank lines and CRLF', () => {
  const receipt = parseReceipt('Tea 0.10\r\n\r\nTea £0.20\r\nTOTAL: 0.30');
  assert.equal(receipt.canSave, true);
  assert.equal(receipt.sum, 30);
  assert.equal(gbp(receipt.sum), '£0.30');
  assert.equal(receipt.items.length, 2);
});

test('optional total and a multiword product name', () => {
  const receipt = parseReceipt('Green beans 1.09');
  assert.equal(receipt.canSave, true);
  assert.deepEqual(receipt.items, [{ name: 'Green beans', pence: 109 }]);
});

test('blocks incomplete, inconsistent and unsupported lines', () => {
  for (const line of ['Tax 1.23', 'Milk', 'Tea 1,00', 'Tea -2.13', 'Bread 0.00',
    'Toast 0.001', 'Total 0.90', 'Total 1.00\nTotal 1.00']) {
    assert.equal(parseReceipt('Milk 1.00\n' + line).canSave, false, line);
  }
  assert.equal(parseReceipt(' \n').canSave, false);
  assert.equal(parseReceipt('Total 0.00').canSave, false);
});
