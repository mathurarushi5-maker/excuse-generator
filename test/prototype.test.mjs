import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function app(initial = {}, { failWrites = false, clipboard, fallback = false } = {}) {
  const elements = new Map();
  const storage = new Map(Object.entries(initial));
  const intervals = new Map();
  let timer = 0;
  function element(id) {
    if (!elements.has(id)) {
      const classes = new Set();
      elements.set(id, {
        id, style: {}, parentElement: { setAttribute() {} }, value: '3',
        textContent: '', innerHTML: '', hidden: true, disabled: false,
        attributes: {}, classList: {
          add: name => classes.add(name),
          remove: name => classes.delete(name),
          toggle(name, force) { force ? classes.add(name) : classes.delete(name); },
          contains: name => classes.has(name),
        },
        setAttribute(name, value) { this.attributes[name] = value; },
        addEventListener() {}, focus() {}, select() {}, remove() {},
      });
    }
    return elements.get(id);
  }
  const context = vm.createContext({
    document: {
      getElementById: element,
      querySelectorAll: () => ['micromanager', 'chill', 'passive'].map(p => element('pers-' + p)),
      createElement: () => element('textarea'),
      body: { appendChild() {} },
      execCommand: () => fallback,
    },
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem(key, value) {
        if (failWrites) throw new Error('Quota exceeded');
        storage.set(key, value);
      },
    },
    navigator: { clipboard },
    window: { matchMedia: () => ({ matches: true }) },
    structuredClone,
    console: { error() {} },
    setTimeout: () => ++timer,
    setInterval: callback => { intervals.set(++timer, callback); return timer; },
    clearTimeout() {},
    clearInterval: id => intervals.delete(id),
  });
  vm.runInContext(script, context);
  return {
    run: code => vm.runInContext(code, context),
    element, storage,
    finishRoll() {
      for (let tick = 0; tick < 6; tick++) {
        for (const callback of intervals.values()) callback();
      }
    },
  };
}

test('logging retains the generated tier even after the slider changes', () => {
  const a = app();
  a.run('generate(3)');
  a.element('level').value = '10';
  a.run('logExcuse()');
  assert.equal(a.run('getState().xp'), 10);
  assert.equal(a.run('getState().trust'), 92);
  assert.equal(a.run('getLog()[0].tier'), 'low');
  assert.equal(a.run('getState().unlocked.includes("first")'), true);
});

test('all desperation levels use the correct pool and avoid consecutive duplicates', () => {
  const a = app();
  for (let level = 1; level <= 10; level++) {
    a.run(`generate(${level})`);
    const tier = level <= 3 ? 'low' : level <= 7 ? 'mid' : 'high';
    assert.equal(a.run(`excuses.${tier}.some(e => e.text === currentExcuse.text)`), true);
    const first = a.run('currentExcuse.text');
    a.run(`generate(${level})`);
    assert.notEqual(a.run('currentExcuse.text'), first);
  }
  assert.match(a.run('getBadgeLabel(7)'), /needs selling/i);
});

test('reduced-motion rolls finish independently of animation events', () => {
  const a = app();
  a.run('rollDice(); rollDice()');
  assert.equal(a.element('dice-btn').disabled, true);
  a.element('level').value = '10';
  a.finishRoll();
  assert.equal(a.element('dice-btn').disabled, false);
  assert.equal(a.element('copy-btn').disabled, false);
  assert.equal(a.run('currentExcuse.level'), 3);
});

test('outcomes can be corrected and a new use clears the previous outcome', () => {
  const a = app();
  a.run('generate(4); logExcuse(); recordOutcome(0, "won")');
  assert.match(a.element('tracker-meta').textContent, /100% success/);
  a.run('recordOutcome(0, "lost")');
  assert.match(a.element('tracker-meta').textContent, /0% success/);
  a.run('logExcuse()');
  assert.equal(a.run('getLog()[0].count'), 2);
  assert.equal(a.run('getLog()[0].outcome'), undefined);
});

test('fired reactions remain visible after generating and changing personality; recovery persists', () => {
  const a = app();
  a.run('generate(10); logExcuse(); logExcuse(); logExcuse(); generate(3); setPersonality("chill")');
  assert.equal(a.run('getState().trust'), 0);
  assert.match(a.element('speech').textContent, /relieving letter/);
  a.run('recover()');
  assert.equal(a.run('getState().trust'), 30);
  assert.equal(a.run('getState().unlocked.includes("comeback")'), true);
  const restored = app(Object.fromEntries(a.storage));
  assert.equal(restored.run('getState().trust'), 30);
  assert.equal(restored.run('getLog()[0].count'), 3);
});

test('legacy progress migrates and malicious tracker content is rendered as text', () => {
  const a = app({
    'excuse-state': JSON.stringify({ xp: 50, trust: 70, unlocked: ['first'] }),
    'excuse-log': JSON.stringify([{ text: '<img src=x onerror=alert(1)>', emoji: '<svg>', count: 1, tier: 'low' }]),
  });
  assert.equal(a.run('getState().xp'), 50);
  assert.match(a.element('tracker-tbody').innerHTML, /&lt;img/);
  assert.doesNotMatch(a.element('tracker-tbody').innerHTML, /<img/);
  a.run('generate(3); logExcuse()');
  assert.equal(JSON.parse(a.storage.get('excuse-prototype')).state.xp, 60);
});

test('invalid storage is disclosed and failed writes do not award XP or claim a successful log', () => {
  const invalid = app({ 'excuse-prototype': '{broken' });
  assert.equal(invalid.element('storage-warning').hidden, false);
  assert.equal(invalid.run('getState().xp'), 0);
  const a = app({}, { failWrites: true });
  a.run('generate(3); logExcuse()');
  assert.equal(a.run('getState().xp'), 0);
  assert.equal(a.run('getLog().length'), 0);
  assert.match(a.element('storage-warning').textContent, /not saved/);
  assert.doesNotMatch(a.element('log-toast').textContent, /Logged/);
});

test('clipboard success and blocked fallback have distinct feedback', async () => {
  let copied;
  const a = app({}, { clipboard: { writeText: async text => { copied = text; } } });
  a.run('generate(3)');
  await a.run('copyExcuse()');
  assert.equal(copied, a.run('currentExcuse.text'));
  assert.match(a.element('copy-btn').textContent, /Copied/);
  const blocked = app({}, { clipboard: { writeText: async () => { throw new Error('Denied'); } } });
  blocked.run('generate(3)');
  await blocked.run('copyExcuse()');
  assert.match(blocked.element('log-toast').textContent, /blocked/);
  assert.doesNotMatch(blocked.element('copy-btn').textContent, /Copied/);
});
