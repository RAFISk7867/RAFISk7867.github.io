import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  profileSeed,
  skillsSeed,
  projectsSeed,
  certificationsSeed,
  experiencesSeed,
  achievementsSeed,
  educationSeed,
} from '../data/seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientRoot = path.resolve(__dirname, '../../../client');
const outputPath = path.join(clientRoot, 'src/data/portfolioData.js');
const publicRoot = path.join(clientRoot, 'public');

const CATEGORY_ORDER = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Database',
  'AI & Data Science',
  'SAP',
  'Tools',
];

function groupSkills(skills) {
  const sorted = [...skills].sort((a, b) => (a.order || 0) - (b.order || 0) || a.name.localeCompare(b.name));
  const groupedMap = new Map();
  for (const skill of sorted) {
    if (!groupedMap.has(skill.category)) {
      groupedMap.set(skill.category, []);
    }
    groupedMap.get(skill.category).push(skill);
  }

  return Array.from(groupedMap.entries())
    .map(([category, items]) => ({ category, items }))
    .sort((a, b) => {
      const idxA = CATEGORY_ORDER.indexOf(a.category);
      const idxB = CATEGORY_ORDER.indexOf(b.category);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.category.localeCompare(b.category);
    });
}

function collectAssetPaths(value, acc = new Set()) {
  if (typeof value === 'string' && value.startsWith('/uploads/')) {
    acc.add(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectAssetPaths(item, acc);
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) collectAssetPaths(v, acc);
  }
  return acc;
}

async function verifyCaseSensitiveExists(relativeWebPath) {
  const segments = relativeWebPath.replace(/^\/+/, '').split('/');
  let current = publicRoot;
  for (const seg of segments) {
    const entries = await fs.readdir(current);
    if (!entries.includes(seg)) {
      throw new Error(`Missing or case-mismatched public asset: ${relativeWebPath} (failed at "${seg}" in ${current})`);
    }
    current = path.join(current, seg);
  }
}

const byOrder = (a, b) => (a.order || 0) - (b.order || 0);

const snapshot = {
  profile: profileSeed,
  skills: [...skillsSeed].sort(byOrder),
  skillsGrouped: groupSkills(skillsSeed),
  projects: [...projectsSeed].sort(byOrder),
  certifications: [...certificationsSeed].sort(byOrder),
  experiences: [...experiencesSeed].sort(byOrder),
  achievements: [...achievementsSeed].sort(byOrder),
  education: [...educationSeed].sort(byOrder),
};

const assetPaths = Array.from(collectAssetPaths(snapshot)).sort();
for (const assetPath of assetPaths) {
  await verifyCaseSensitiveExists(assetPath);
}

const banner = `// Auto-generated static snapshot of server/src/data/seedData.js
// Run \`npm run sync:static\` after updating seedData.js so GitHub Pages stays in sync.
`;

const content = `${banner}export const STATIC_PORTFOLIO_DATA = ${JSON.stringify(snapshot, null, 2)};\n`;

await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(outputPath, content, 'utf8');

console.log(`Synced static portfolio snapshot -> ${outputPath}`);
console.log(`Verified ${assetPaths.length} case-sensitive /uploads/ asset paths in client/public.`);
