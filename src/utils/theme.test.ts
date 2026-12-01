import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextThemeMode, resolveIsDark, getThemeMeta } from './theme';

test('getNextThemeMode cycles dark -> light -> auto -> dark', () => {
  assert.equal(getNextThemeMode('dark'), 'light');
  assert.equal(getNextThemeMode('light'), 'auto');
  assert.equal(getNextThemeMode('auto'), 'dark');
});

test('resolveIsDark handles dark, light, and auto modes', () => {
  assert.equal(resolveIsDark('dark', false), true);
  assert.equal(resolveIsDark('dark', true), true);
  assert.equal(resolveIsDark('light', true), false);
  assert.equal(resolveIsDark('light', false), false);
  assert.equal(resolveIsDark('auto', true), true);
  assert.equal(resolveIsDark('auto', false), false);
});

test('getThemeMeta maps icons and accessible labels accurately', () => {
  const darkMeta = getThemeMeta('dark');
  assert.equal(darkMeta.iconName, 'moon');
  assert.equal(darkMeta.label, 'Dark');
  assert.equal(darkMeta.nextLabel, 'Light');

  const lightMeta = getThemeMeta('light');
  assert.equal(lightMeta.iconName, 'sun');
  assert.equal(lightMeta.label, 'Light');
  assert.equal(lightMeta.nextLabel, 'Auto');

  const autoMeta = getThemeMeta('auto');
  assert.equal(autoMeta.iconName, 'monitor');
  assert.equal(autoMeta.label, 'Auto');
  assert.equal(autoMeta.nextLabel, 'Dark');
});
