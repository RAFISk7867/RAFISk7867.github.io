import { useCallback, useEffect, useState } from 'react';
import { STATIC_PORTFOLIO_DATA } from '../data/portfolioData';
import { portfolioApi } from '../services/api';

const HAS_EXTERNAL_API = Boolean((import.meta.env.VITE_API_BASE_URL || '').trim());
const SHOULD_USE_API = HAS_EXTERNAL_API || import.meta.env.DEV;

export function usePortfolioData() {
  const [data, setData] = useState(STATIC_PORTFOLIO_DATA);
  const [loading, setLoading] = useState(false);
  const [apiConnected, setApiConnected] = useState(false);
  const [staticMode, setStaticMode] = useState(!SHOULD_USE_API);
  const [dbError, setDbError] = useState('');
  const [mailConfigured, setMailConfigured] = useState(false);

  const loadAll = useCallback(async () => {
    if (!SHOULD_USE_API) {
      setData(STATIC_PORTFOLIO_DATA);
      setApiConnected(false);
      setStaticMode(true);
      setDbError('');
      setLoading(false);
      return;
    }

    setLoading(false);
    setDbError('');
    try {
      const health = await portfolioApi.getHealth().catch(() => null);
      if (health?.mailConfigured !== undefined) {
        setMailConfigured(Boolean(health.mailConfigured));
      }

      const [profileRes, skillsRes, projectsRes, certsRes, expRes, achRes, eduRes] =
        await Promise.all([
          portfolioApi.getProfile(),
          portfolioApi.getSkills(),
          portfolioApi.getProjects(),
          portfolioApi.getCertifications(),
          portfolioApi.getExperiences(),
          portfolioApi.getAchievements(),
          portfolioApi.getEducation(),
        ]);

      setData({
        profile: profileRes.data || STATIC_PORTFOLIO_DATA.profile,
        skills: skillsRes.data?.length ? skillsRes.data : STATIC_PORTFOLIO_DATA.skills,
        skillsGrouped: skillsRes.grouped?.length
          ? skillsRes.grouped
          : STATIC_PORTFOLIO_DATA.skillsGrouped,
        projects: projectsRes.data?.length ? projectsRes.data : STATIC_PORTFOLIO_DATA.projects,
        certifications: certsRes.data?.length
          ? certsRes.data
          : STATIC_PORTFOLIO_DATA.certifications,
        experiences: expRes.data?.length ? expRes.data : STATIC_PORTFOLIO_DATA.experiences,
        achievements: achRes.data?.length ? achRes.data : STATIC_PORTFOLIO_DATA.achievements,
        education: eduRes.data?.length ? eduRes.data : STATIC_PORTFOLIO_DATA.education,
      });
      setApiConnected(true);
      setStaticMode(false);
    } catch (err) {
      // Keep the verified portfolio snapshot visible and switch contact form to direct email mode
      setApiConnected(false);
      setStaticMode(true);
      setDbError(
        err.message ||
          'Backend API unreachable — displaying built-in portfolio snapshot.'
      );
      if (import.meta.env.DEV) {
        console.warn('[Portfolio] Falling back to static snapshot:', err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return {
    ...data,
    loading,
    apiConnected,
    staticMode,
    dbError,
    mailConfigured,
    refresh: loadAll,
  };
}
