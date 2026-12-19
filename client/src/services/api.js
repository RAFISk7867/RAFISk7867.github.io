const RAW_BASE = import.meta.env.VITE_API_BASE_URL || '';
const API_BASE = RAW_BASE ? `${RAW_BASE.replace(/\/+$/, '')}/api` : '/api';

async function request(endpoint, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs || 10000);

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const error = new Error(data?.message || `Request failed (${response.status})`);
      error.status = response.status;
      error.details = data?.details || null;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Verify that the API server is running.');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export const portfolioApi = {
  getHealth: () => request('/health', { timeoutMs: 4000 }),
  getProfile: () => request('/profile'),
  getSkills: () => request('/skills'),
  getProjects: () => request('/projects'),
  getProjectBySlug: (slug) => request(`/projects/${encodeURIComponent(slug)}`),
  getCertifications: () => request('/certifications'),
  getExperiences: () => request('/experiences'),
  getAchievements: () => request('/achievements'),
  getEducation: () => request('/education'),
  submitContact: (payload) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
