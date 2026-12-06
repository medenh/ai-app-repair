import test from 'node:test';
import assert from 'node:assert/strict';
import { makeState, makeSaveStub } from '../site/demo/shared.mjs';
import { submitBefore } from '../site/demo/before.mjs';
import { submitAfter } from '../site/demo/after.mjs';

test('reproduces false success before repair: save failed, text lost, zero rows', async () => {
  const state = makeState(), api = makeSaveStub({ delay: 0 });
  await submitBefore(state, api.save);
  assert.equal(state.status, 'success');
  assert.equal(state.text, '');
  assert.equal(api.rows.length, 0);
});

test('failed save is visible and preserves the request', async () => {
  const state = makeState(), api = makeSaveStub({ delay: 0 }), original = state.text;
  await submitAfter(state, api.save);
  assert.equal(state.status, 'error');
  assert.equal(state.text, original);
  assert.equal(state.saved, null);
  assert.equal(api.rows.length, 0);
});

test('retry after failed save confirms one row before clearing the form', async () => {
  const state = makeState(), api = makeSaveStub({ delay: 0 }), original = state.text;
  await submitAfter(state, api.save);
  await submitAfter(state, api.save);
  assert.equal(state.status, 'success');
  assert.equal(api.rows.length, 1);
  assert.equal(api.rows[0].text, original);
  assert.equal(state.saved.id, 'DEMO-1');
  assert.equal(state.text, '');
});

test('rapid double submission and a completed form cannot create a duplicate', async () => {
  const state = makeState(), api = makeSaveStub({ failFirst: false, delay: 15 });
  const pending = submitAfter(state, api.save);
  assert.equal(state.status, 'pending');
  await submitAfter(state, api.save);
  await pending;
  await submitAfter(state, api.save);
  assert.equal(api.attempts, 1);
  assert.equal(api.rows.length, 1);
});

test('network exception keeps content and permits another attempt', async () => {
  const state = makeState(), original = state.text;
  await submitAfter(state, async () => { throw new Error('offline'); });
  assert.equal(state.status, 'error');
  assert.equal(state.text, original);
});

test('blank input never reaches the save function', async () => {
  const state = makeState(), api = makeSaveStub({ delay: 0 });
  state.text = '   ';
  await submitAfter(state, api.save);
  assert.equal(state.status, 'error');
  assert.equal(api.attempts, 0);
});

test('an OK-shaped response without confirmation ID is not a success', async () => {
  const state = makeState(), original = state.text;
  await submitAfter(state, async () => ({ ok: true, data: {} }));
  assert.equal(state.status, 'error');
  assert.equal(state.text, original);
});
