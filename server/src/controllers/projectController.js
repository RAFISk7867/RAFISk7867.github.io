import { Project } from '../models/Project.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

export const getProjects = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.featured === 'true') {
    filter.featured = true;
  }
  const projects = await Project.find(filter).sort({ order: 1, createdAt: 1 }).lean();
  res.json({ success: true, count: projects.length, data: projects });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const project = await Project.findOne({ slug }).lean();
  if (!project) {
    throw new ApiError(404, `Project '${slug}' not found.`);
  }
  res.json({ success: true, data: project });
});
