import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { Profile } from '../models/Profile.js';
import { Skill } from '../models/Skill.js';
import { Project } from '../models/Project.js';
import { Certification } from '../models/Certification.js';
import { Experience } from '../models/Experience.js';
import { Achievement } from '../models/Achievement.js';
import { Education } from '../models/Education.js';
import {
  profileSeed,
  skillsSeed,
  projectsSeed,
  certificationsSeed,
  experiencesSeed,
  achievementsSeed,
  educationSeed,
} from '../data/seedData.js';

const shouldReset = process.argv.includes('--reset');

const seed = async () => {
  const connected = await connectDatabase();
  if (!connected) {
    console.error('[Seed] Aborting: could not connect to MongoDB.');
    process.exit(1);
  }

  try {
    if (shouldReset) {
      console.log('[Seed] Reset flag detected — clearing portfolio collections (preserving contact messages)...');
      await Promise.all([
        Profile.deleteMany({}),
        Skill.deleteMany({}),
        Project.deleteMany({}),
        Certification.deleteMany({}),
        Experience.deleteMany({}),
        Achievement.deleteMany({}),
        Education.deleteMany({}),
      ]);
    }

    await Profile.findOneAndUpdate(
      { slug: 'primary' },
      { $setOnInsert: profileSeed },
      { upsert: true, new: true }
    );

    for (const skill of skillsSeed) {
      await Skill.findOneAndUpdate(
        { category: skill.category, name: skill.name },
        { $setOnInsert: skill },
        { upsert: true }
      );
    }

    for (const project of projectsSeed) {
      await Project.findOneAndUpdate(
        { slug: project.slug },
        { $setOnInsert: project },
        { upsert: true }
      );
    }

    for (const cert of certificationsSeed) {
      await Certification.findOneAndUpdate(
        { title: cert.title },
        { $setOnInsert: cert },
        { upsert: true }
      );
    }

    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      await Experience.insertMany(experiencesSeed);
    }

    const achCount = await Achievement.countDocuments();
    if (achCount === 0) {
      await Achievement.insertMany(achievementsSeed);
    }

    const eduCount = await Education.countDocuments();
    if (eduCount === 0) {
      await Education.insertMany(educationSeed);
    }

    console.log('[Seed] Portfolio database seeded successfully (existing edits preserved).');
  } catch (err) {
    console.error('[Seed] Failed:', err);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
};

seed();
