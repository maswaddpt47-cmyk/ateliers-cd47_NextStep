const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');

const guard = join(__dirname, 'check-cache-busting.js');

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'cache-busting-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  function git(...args) {
    return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  }

  git('init', '--quiet');
  git('config', 'user.name', 'Test fictif');
  git('config', 'user.email', 'fixture@example.invalid');

  function commit(files) {
    for (const [name, contents] of Object.entries(files)) {
      writeFileSync(join(cwd, name), contents);
    }
    git('add', '.');
    git('commit', '--quiet', '--no-gpg-sign', '-m', 'Fixture fictive');
    return git('rev-parse', 'HEAD');
  }

  const base = commit({
    'index.html': '<script src="utils.js?v=1"></script>',
    'ts.html': "<SCRIPT defer SRC='./utils.js?v=1'></SCRIPT>\n<link href=\"/page.css?v=1\" rel=\"stylesheet\">",
    'external.html': '<script src="//example.invalid/utils.js?v=1"></script>'
      + '<script src="https://example.invalid/utils.js?v=1"></script>'
      + '<!-- <script src="utils.js?v=1"></script> -->'
      + '<script>const sample = \'<link href="page.css?v=1">\';</script>',
    'utils.js': '// fictif v1',
    'page.css': '/* fictif v1 */',
    'admin_app.js': "chargerScriptUneFois('xlsxstyle.js?v=1');",
    'xlsxstyle.js': '// fictif v1',
  });

  function check(...revisions) {
    const result = spawnSync(process.execPath, [guard, ...revisions], { cwd, encoding: 'utf8' });
    assert.ifError(result.error);
    return result;
  }

  return { base, commit, check };
}

test('détecte une page oubliée même si le script est bumpé ailleurs', t => {
  const { base, commit, check } = fixture(t);
  const head = commit({
    'index.html': '<script src="utils.js?v=2"></script>',
    'utils.js': '// fictif v2',
    'page.css': '/* fictif v2 */',
  });
  const result = check(base, head);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.equal(result.stderr.trim(), [
    '❌ Cache-busting manquant :',
    '  - page.css a changé mais ts.html référence toujours ?v=1 (inchangé) — incrémenter le ?v= de page.css dans ts.html.',
    '  - utils.js a changé mais ts.html référence toujours ?v=1 (inchangé) — incrémenter le ?v= de utils.js dans ts.html.',
  ].join('\n'));
});

test('accepte les bumps de toutes les références et ignore les fichiers inchangés', t => {
  const { base, commit, check } = fixture(t);
  const head = commit({
    'index.html': '<script src="utils.js?v=2"></script>',
    'ts.html': '<script src="utils.js?v=2"></script>\n<link href="page.css?v=1">',
    'utils.js': '// fictif v2',
  });
  const result = check(base, head);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /OK/);
});

test('contrôle le chargement différé de xlsxstyle.js', t => {
  const { base, commit, check } = fixture(t);
  const withoutBump = commit({ 'xlsxstyle.js': '// fictif v2' });
  const rejected = check(base, withoutBump);
  assert.equal(rejected.status, 1, rejected.stdout + rejected.stderr);
  assert.match(rejected.stderr, /xlsxstyle\.js a changé mais admin_app\.js référence toujours \?v=1/);
  const withBump = commit({ 'admin_app.js': "chargerScriptUneFois('xlsxstyle.js?v=2');" });
  const accepted = check(base, withBump);
  assert.equal(accepted.status, 0, accepted.stderr);
});

test('accepte une plage vide et ignore une base absente, vide ou tout-zéro', t => {
  const { base, check } = fixture(t);
  const emptyRange = check(base, base);
  assert.equal(emptyRange.status, 0, emptyRange.stderr);
  assert.match(emptyRange.stdout, /OK/);
  for (const args of [[], ['', 'inexistant'], ['0'.repeat(40), 'inexistant']]) {
    const result = check(...args);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /pas de base à comparer/);
  }
});
