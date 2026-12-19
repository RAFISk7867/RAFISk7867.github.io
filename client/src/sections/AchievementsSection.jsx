import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Images, Lightbulb, Sparkles, Trophy, Users } from 'lucide-react';
import { SectionShell } from '../components/SectionShell';
import { TiltCard } from '../components/TiltCard';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { EASE_CINEMATIC } from '../animations/motionVariants';

function getAchievementMeta(title = '') {
  const lower = title.toLowerCase();
  if (lower.includes('guinness')) {
    return { Icon: Trophy, label: 'World Record Achievement', isFeatured: true };
  }
  if (lower.includes('patent')) {
    return { Icon: Lightbulb, label: 'Patent Recognition', isFeatured: false };
  }
  if (lower.includes('agentathon') || lower.includes('finalist')) {
    return { Icon: Award, label: 'Hackathon Finalist', isFeatured: false };
  }
  if (lower.includes('team lead')) {
    return { Icon: Users, label: 'Leadership', isFeatured: false };
  }
  return { Icon: Sparkles, label: 'Achievement', isFeatured: false };
}

const ADDITIONAL_HIGHLIGHTS = [
  'Technology hackathon participation',
  'AI & Computer Vision project development',
  'Full Stack Application Development',
  'SAP enterprise technology certifications',
];

export function AchievementsSection({ achievements = [], loading, onOpenGallery }) {
  return (
    <SectionShell
      id="achievements"
      indexLabel="06"
      eyebrow="Recognition"
      title="Achievements & Recognition"
      description="World record recognition, hackathon milestones, and leadership highlights."
    >
      {loading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass-panel h-64 animate-pulse rounded-3xl" />
          ))}
        </div>
      ) : achievements.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-zinc-400">
          Achievements are currently unavailable. Please check back shortly.
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2">
            {achievements.map((item, idx) => {
              const { Icon, label, isFeatured } = getAchievementMeta(item.title);
              const galleryImages = Array.from(
                new Set([item.image, item.awardImage, ...(item.images || [])].filter(Boolean))
              );
              const mediaSrc = galleryImages[0] || '';
              const nonFeaturedWithPhoto = achievements.filter((a) => {
                const meta = getAchievementMeta(a.title);
                if (meta.isFeatured) return false;
                return Boolean(a.image || a.awardImage || (a.images && a.images.length > 0));
              }).length;
              const makeWide = !isFeatured && (!mediaSrc || nonFeaturedWithPhoto === 1);

              if (isFeatured) {
                return (
                  <motion.div
                    key={item._id || `${item.title}-${idx}`}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.72, ease: EASE_CINEMATIC }}
                    className="relative md:col-span-2"
                  >
                    {/* Soft luxury gold & violet outer ambient glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 rounded-[2rem] opacity-65 blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle at 22% 45%, rgba(139,92,246,0.32), transparent 56%), radial-gradient(circle at 78% 50%, rgba(212,175,55,0.28), transparent 56%)',
                      }}
                    />

                    {/* Rotating champagne gold + royal violet spotlight card (no chunky border frame) */}
                    <div className="conic-ring-gold relative overflow-hidden rounded-[1.55rem] shadow-[0_28px_80px_-18px_rgba(212,175,55,0.35),0_0_48px_-14px_rgba(124,58,237,0.4)]">
                      <TiltCard
                        maxTilt={2.5}
                        className="sheen-surface relative overflow-hidden rounded-[1.55rem] p-6 md:p-9"
                      >
                        {/* Subtle dark velvet scrim so the rotating gold/violet light shines cleanly AND text stays crisp */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-0 rounded-[1.55rem]"
                          style={{
                            background:
                              'linear-gradient(125deg, rgba(14,10,24,0.52) 0%, rgba(8,6,14,0.34) 55%, rgba(12,8,20,0.42) 100%)',
                          }}
                        />

                        <div className="relative z-10 grid items-center gap-7 lg:grid-cols-12">
                          <div className="lg:col-span-7">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="badge-glow-gold inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-400/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-200">
                                <Icon className="h-3.5 w-3.5 text-amber-300" />
                                {label}
                              </span>
                              {item.date && (
                                <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-100/75">
                                  <Calendar className="h-3.5 w-3.5" />
                                  {item.date}
                                </span>
                              )}
                            </div>

                            <h3 className="mt-4 font-display text-3xl font-bold tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)] md:text-4xl">
                              <span className="text-gradient-gold">{item.title}</span>
                            </h3>

                            {item.eventDetails && (
                              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-champagne-100 drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)]">
                                {item.eventDetails}
                              </p>
                            )}

                            {item.description && (
                              <p className="mt-4 text-sm leading-relaxed text-[#f8f5ef] drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)] md:text-[15px]">
                                {item.description}
                              </p>
                            )}

                            {item.verificationUrl && (
                              <a
                                href={item.verificationUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="btn-ghost mt-6 border-amber-400/40 text-amber-100 hover:bg-amber-400/15"
                              >
                                Verify Record
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>

                          <div className="lg:col-span-5">
                            {mediaSrc ? (
                              <button
                                type="button"
                                onClick={() =>
                                  onOpenGallery?.({
                                    title: item.title,
                                    images: galleryImages,
                                    variant: 'photo',
                                  })
                                }
                                className="group relative w-full overflow-hidden rounded-2xl border border-amber-300/35 shadow-[0_18px_50px_-14px_rgba(251,191,36,0.28)]"
                              >
                                <img
                                  src={mediaSrc}
                                  alt={item.title}
                                  loading="lazy"
                                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {galleryImages.length > 1 && (
                                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10px] text-white backdrop-blur">
                                    <Images className="h-3 w-3 text-amber-300" />
                                    {galleryImages.length} Photos
                                  </span>
                                )}
                              </button>
                            ) : null}
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={item._id || `${item.title}-${idx}`}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE_CINEMATIC }}
                  className={makeWide ? 'md:col-span-2' : ''}
                >
                  <TiltCard
                    maxTilt={makeWide ? 3 : 4.5}
                    className="glass-panel glass-panel-hover flex h-full flex-col p-5 md:p-6"
                  >
                    <div
                      className={
                        makeWide && mediaSrc
                          ? 'grid items-center gap-6 lg:grid-cols-12'
                          : 'flex h-full flex-col'
                      }
                    >
                      {mediaSrc ? (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenGallery?.({
                              title: item.title,
                              images: galleryImages,
                              variant: 'photo',
                            })
                          }
                          className={`group relative overflow-hidden rounded-2xl border border-white/10 ${
                            makeWide ? 'w-full lg:col-span-5' : ''
                          }`}
                        >
                          <img
                            src={mediaSrc}
                            alt={item.title}
                            loading="lazy"
                            className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {galleryImages.length > 1 && (
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10px] text-white backdrop-blur">
                              <Images className="h-3 w-3 text-champagne-300" />
                              {galleryImages.length} Photos
                            </span>
                          )}
                        </button>
                      ) : null}

                      <div
                        className={`${
                          makeWide && mediaSrc ? 'lg:col-span-7' : mediaSrc ? 'mt-5' : ''
                        } flex flex-1 flex-col`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="badge-glow-violet inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-200">
                            <Icon className="h-3.5 w-3.5" />
                            {label}
                          </span>
                          {item.date && (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                              <Calendar className="h-3 w-3" />
                              {item.date}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                          {item.title}
                        </h3>

                        {item.eventDetails && (
                          <p className="mt-1 text-xs font-medium text-champagne-300/85">
                            {item.eventDetails}
                          </p>
                        )}

                        {item.description && (
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                            {item.description}
                          </p>
                        )}

                        {item.verificationUrl && (
                          <div className="mt-4 border-t border-white/[0.07] pt-3">
                            <a
                              href={item.verificationUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-champagne-300 transition hover:text-champagne-200"
                            >
                              View Verification
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>

          {/* Concise Additional Highlights strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Highlights:
            </span>
            {ADDITIONAL_HIGHLIGHTS.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-1.5 text-xs text-zinc-300"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </>
      )}
    </SectionShell>
  );
}
