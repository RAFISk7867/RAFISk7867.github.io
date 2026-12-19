import { Skill } from '../models/Skill.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const CATEGORY_ORDER = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Database',
  'AI & Data Science',
  'SAP',
  'Tools',
];

export const getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find().sort({ order: 1, name: 1 }).lean();

  const groupedMap = new Map();
  for (const skill of skills) {
    if (!groupedMap.has(skill.category)) {
      groupedMap.set(skill.category, []);
    }
    groupedMap.get(skill.category).push(skill);
  }

  const grouped = Array.from(groupedMap.entries())
    .map(([category, items]) => ({ category, items }))
    .sort((a, b) => {
      const idxA = CATEGORY_ORDER.indexOf(a.category);
      const idxB = CATEGORY_ORDER.indexOf(b.category);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.category.localeCompare(b.category);
    });

  res.json({ success: true, count: skills.length, data: skills, grouped });
});
