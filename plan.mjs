import { readFileSync } from 'node:fs';

const drills = JSON.parse(readFileSync(new URL('./drills.json', import.meta.url), 'utf8'));
const round = process.argv[2] ?? 'help';
if (round === 'help' || round === '--help') {
  console.log('Usage: node plan.mjs <round|all>\nRounds: ' + drills.map(d => d.round).join(', '));
} else {
  const selected = round === 'all' ? drills : drills.filter(d => d.round === round);
  if (!selected.length) {
    console.error('Unknown round. Run node plan.mjs help.');
    process.exitCode = 1;
  } else {
    for (const d of selected) {
      console.log(`\n${d.title} — ${d.minutes} minutes\n\nTask: ${d.task}\n\nClarify before starting:\n${d.clarify.map(x => '- ' + x).join('\n')}\n\nInterviewer probes (ask after the first answer):\n${d.probes.map(x => '- ' + x).join('\n')}\n\nEvidence to review:\n${d.review.map(x => '[ ] ' + x).join('\n')}\n\nAfter the drill: record one observed gap and a specific change for the next attempt.`);
    }
  }
}
