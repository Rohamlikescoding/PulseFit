// Writes a test + coverage report to the GitHub Actions run page ($GITHUB_STEP_SUMMARY)
// and, with --badge <dir>, a shields.io "endpoint" JSON for the coverage badge.
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
const results = read('test-results.json');
const cov = read('coverage/coverage-summary.json')?.total;

const lines = ['## Test results', ''];
if (results) {
  const failed = results.numFailedTests, total = results.numTotalTests;
  lines.push(
    `${failed ? '❌' : '✅'} **${results.numPassedTests}/${total} tests passed** in ${results.testResults.length} files`,
    '',
    '| File | Passed | Failed |',
    '| --- | ---: | ---: |',
  );
  for (const f of results.testResults) {
    const name = f.name.replace(/^.*?\/src\/test\//, '');
    const p = f.assertionResults.filter((a) => a.status === 'passed').length;
    const x = f.assertionResults.filter((a) => a.status === 'failed').length;
    lines.push(`| ${x ? '❌' : '✅'} ${name} | ${p} | ${x} |`);
  }
  const failures = results.testResults.flatMap((f) => f.assertionResults.filter((a) => a.status === 'failed'));
  if (failures.length) lines.push('', '### Failures', ...failures.map((a) => `- ${a.fullName}`));
} else {
  lines.push('_No test-results.json found._');
}

if (cov) {
  lines.push('', '## Coverage', '', '| Metric | Covered | Total | % |', '| --- | ---: | ---: | ---: |');
  for (const k of ['statements', 'branches', 'functions', 'lines']) {
    lines.push(`| ${k} | ${cov[k].covered} | ${cov[k].total} | ${cov[k].pct}% |`);
  }
}

const md = lines.join('\n') + '\n';
console.log(md);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);

const i = process.argv.indexOf('--badge');
if (i > -1 && cov) {
  const dir = process.argv[i + 1];
  const pct = Math.round(cov.lines.pct);
  const color = pct >= 80 ? 'brightgreen' : pct >= 60 ? 'yellow' : 'red';
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, 'coverage-badge.json'),
    JSON.stringify({ schemaVersion: 1, label: 'coverage', message: `${pct}%`, color }) + '\n',
  );
  console.log(`Wrote ${join(dir, 'coverage-badge.json')} (${pct}%)`);
}
