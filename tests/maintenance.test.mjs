import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  logLevel: 'silent',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null },
  appType: 'custom',
});
const { useGetEquipment } = await server.ssrLoadModule(
  '/src/hooks/useGetEquipment.tsx',
);
const { addDays, toLocalDateString } = await server.ssrLoadModule(
  '/src/utils/date.ts',
);
after(() => server.close());

function makeStorage(initial = null) {
  let stored = initial;
  return {
    getItem: () => stored,
    setItem: (_key, value) => {
      stored = value;
    },
    get stored() {
      return stored;
    },
  };
}

function renderHook(storage) {
  globalThis.localStorage = storage;
  let result;
  function Probe() {
    result = useGetEquipment();
    return null;
  }
  renderToStaticMarkup(React.createElement(Probe));
  return result;
}

function equipment(id, maintenanceHistory, interval = 1) {
  return {
    id,
    name: id,
    category: 'regulator',
    maintenanceIntervalDays: interval,
    maintenanceHistory,
  };
}

test('uses saved data, including an empty list, without replacing it', () => {
  for (const list of [[], [equipment('saved', ['2020-01-01'])]]) {
    const storage = makeStorage(JSON.stringify(list));
    const state = renderHook(storage);
    assert.deepEqual(state.data, list);
    assert.equal(state.isLoading, false);
    assert.equal(state.error, null);
    assert.equal(storage.stored, JSON.stringify(list));
  }
});

test('starts loading when there is no saved list', () => {
  const storage = makeStorage();
  const state = renderHook(storage);
  assert.equal(state.data, null);
  assert.equal(state.isLoading, true);
  assert.equal(storage.stored, null);
});

test('reports invalid or inaccessible saved data without overwriting it', () => {
  for (const saved of ['{', JSON.stringify([{ id: 'invalid' }])]) {
    const storage = makeStorage(saved);
    const state = renderHook(storage);
    assert.match(state.error.message, /Failed to load saved equipment/);
    assert.equal(state.isLoading, false);
    assert.equal(storage.stored, saved);
  }
  const state = renderHook({
    getItem() {
      throw new Error('Storage unavailable');
    },
  });
  assert.match(state.error.message, /Failed to load saved equipment/);
  assert.equal(state.isLoading, false);
});

test('completes due maintenance once, preserves other items, and reloads it', () => {
  const today = toLocalDateString(new Date());
  const yesterday = addDays(today, -1);
  const list = [
    equipment('today', [yesterday]),
    equipment('other', ['2000-01-01']),
  ];
  const storage = makeStorage(JSON.stringify(list));
  const state = renderHook(storage);
  state.completeMaintenance('today');
  state.completeMaintenance('today');

  const saved = JSON.parse(storage.stored);
  assert.deepEqual(saved[0].maintenanceHistory, [yesterday, today]);
  assert.deepEqual(saved[1], list[1]);
  assert.deepEqual(renderHook(storage).data, saved);
});

test('does not complete future or unscheduled maintenance', () => {
  const today = toLocalDateString(new Date());
  const list = [equipment('future', [today]), equipment('empty', [])];
  const storage = makeStorage(JSON.stringify(list));
  const state = renderHook(storage);
  state.completeMaintenance('future');
  state.completeMaintenance('empty');
  assert.equal(storage.stored, JSON.stringify(list));
});

test('does not update the current list when a storage write fails', () => {
  const list = [equipment('due', ['2000-01-01'])];
  const storage = makeStorage(JSON.stringify(list));
  const save = storage.setItem;
  storage.setItem = () => {
    throw new Error('Storage full');
  };
  const state = renderHook(storage);
  state.completeMaintenance('due');
  assert.deepEqual(state.data, list);
  assert.equal(storage.stored, JSON.stringify(list));

  storage.setItem = save;
  state.completeMaintenance('due');
  assert.deepEqual(JSON.parse(storage.stored)[0].maintenanceHistory, [
    '2000-01-01',
    toLocalDateString(new Date()),
  ]);
});

test('records the local calendar date on both sides of UTC', () => {
  const previousZone = process.env.TZ;
  try {
    for (const zone of ['Pacific/Honolulu', 'Pacific/Kiritimati']) {
      process.env.TZ = zone;
      assert.equal(toLocalDateString(new Date(2026, 11, 10, 0, 5)), '2026-12-10');
    }
  } finally {
    if (previousZone === undefined) delete process.env.TZ;
    else process.env.TZ = previousZone;
  }
});
