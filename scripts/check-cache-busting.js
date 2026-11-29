#!/usr/bin/env node
// Usage : node scripts/check-cache-busting.js <base_sha> <head_sha>
const { execFileSync } = require('node:child_process');
const { posix } = require('node:path');

// xlsxstyle.js est demandé par chargerScriptUneFois depuis admin_app.js.
// NextStep le précharge aussi dans admin.html ; cette référence est découverte
// avec les autres balises. Le chargeur conserve son URL de secours versionnée.
// Autres chargements à la demande dans shared.js, hors contrôle : html2canvas,
// jsPDF et qrcode ont leur version dans le chemin vendor/. NEWGEN charge aussi
// SheetJS à la demande via vendor/xlsx-0.18.5/ (NextStep le précharge).
const deferredFile = 'xlsxstyle.js';
const deferredLoader = 'admin_app.js';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

function referencesAt(revision) {
  const references = new Map();

  function add(file, page, version) {
    if (!references.has(file)) references.set(file, new Map());
    const pages = references.get(file);
    if (!pages.has(page)) pages.set(page, new Set());
    pages.get(page).add(version);
  }

  const files = git('ls-tree', '--name-only', '-z', revision).split('\0');
  for (const page of files.filter(file => file.endsWith('.html'))) {
    const content = git('show', `${revision}:${page}`);
    // Ignorer les commentaires et le contenu des scripts et styles inline.
    const tags = /<!--[\s\S]*?-->|<([a-z][^\s/>]*)(?=[\s/>])((?:"[^"]*"|'[^']*'|[^'">])*)>/gi;
    for (let tag; (tag = tags.exec(content));) {
      if (!tag[1]) continue;
      const name = tag[1].toLowerCase();
      if (name === 'script' || name === 'style') {
        const end = new RegExp(`</${name}\\s*>`, 'gi');
        end.lastIndex = tags.lastIndex;
        const closing = end.exec(content);
        if (closing) tags.lastIndex = end.lastIndex;
      }
      if (name !== 'script' && name !== 'link') continue;
      const attribute = name === 'script' ? 'src' : 'href';
      const attributes = /([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
      for (const [, key, doubleQuoted, singleQuoted, unquoted] of tag[2].matchAll(attributes)) {
        if (key.toLowerCase() !== attribute) continue;
        const url = (doubleQuoted ?? singleQuoted ?? unquoted ?? '').trim();
        const match = /^([^?#]+)\?v=([^&#\s]+)/.exec(url);
        if (match && !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(match[1])) {
          const file = posix.normalize(match[1].replace(/^\//, ''));
          add(file, page, match[2]);
        }
        break;
      }
    }
  }

  if (files.includes(deferredLoader)) {
    const source = git('show', `${revision}:${deferredLoader}`);
    for (const [, version] of source.matchAll(/\bchargerScriptUneFois\(\s*['"]xlsxstyle\.js\?v=([^&#"'\s]+)/g)) {
      add(deferredFile, deferredLoader, version);
    }
  }
  return references;
}

function main() {
  const base = process.argv[2] || '';
  const head = process.argv[3] || 'HEAD';

  if (!base || /^0+$/.test(base)) {
    console.log('check-cache-busting: pas de base à comparer (premier push ou déclenchement manuel) — ignoré.');
    return;
  }

  const changed = git('diff', '--name-only', '-z', base, head, '--').split('\0').filter(Boolean);
  const problems = [];

  if (changed.length) {
    const oldReferences = referencesAt(base);
    const newReferences = referencesAt(head);
    for (const file of changed) {
      for (const [html, versions] of newReferences.get(file) ?? []) {
        const oldVersions = oldReferences.get(file)?.get(html);
        for (const newV of versions) {
          if (oldVersions?.has(newV)) {
            problems.push(`${file} a changé mais ${html} référence toujours ?v=${newV} (inchangé) — incrémenter le ?v= de ${file} dans ${html}.`);
          }
        }
      }
    }
  }

  if (problems.length) {
    console.error('❌ Cache-busting manquant :\n' + problems.map(p => '  - ' + p).join('\n'));
    process.exit(1);
  }
  console.log('check-cache-busting: OK.');
}

main();
