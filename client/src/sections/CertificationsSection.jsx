import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Maximize2, ShieldCheck } from 'lucide-react';
import { SectionShell } from '../components/SectionShell';
import { TiltCard } from '../components/TiltCard';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { EASE_CINEMATIC } from '../animations/motionVariants';

export function CertificationsSection({ certifications = [], loading, onSelectCertification }) {
  const sapCerts = certifications.filter((c) => c.issuer?.toUpperCase() === 'SAP');
  const otherCerts = certifications.filter((c) => c.issuer?.toUpperCase() !== 'SAP');

  return (
    <SectionShell
      id="certifications"
      indexLabel="04"
      eyebrow="Verified Credentials"
      title="SAP & Technical Certifications"
      description="Three official SAP certifications backed by verified Credly credentials plus NVIDIA's Certificate of Competency. Click any certificate to enlarge it."
    >
      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass-panel h-[460px] animate-pulse rounded-3xl p-5" />
          ))}
        </div>
      ) : certifications.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-zinc-400">
          Certifications are currently unavailable. Please check back shortly.
        </div>
      ) : (
        <div className="space-y-8">
          {/* Primary 3-Column SAP Certifications Showcase */}
          {sapCerts.length > 0 && (
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-champagne-300/35 bg-violet-500/10 px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-champagne-100">
                  <ShieldCheck className="h-3.5 w-3.5 text-champagne-200" />
                  SAP Certifications · Credly Verified
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-violet-500/30 to-transparent" />
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {sapCerts.map((cert, idx) => {
                  const verifyUrl = cert.credlyUrl || cert.verificationUrl || '';
                  const floatClass =
                    idx % 3 === 0
                      ? 'float-card-a cert-light-sweep'
                      : idx % 3 === 1
                        ? 'float-card-b cert-light-sweep cert-light-sweep-delay-1'
                        : 'float-card-c cert-light-sweep cert-light-sweep-delay-2';
                  return (
                    <motion.div
                      key={cert._id || cert.title}
                      initial={{ opacity: 0, y: 32, rotateX: 7, transformPerspective: 1100 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1100 }}
                      viewport={{ once: true, amount: 0.16 }}
                      transition={{ duration: 0.72, delay: idx * 0.1, ease: EASE_CINEMATIC }}
                      className="h-full"
                    >
                      <TiltCard
                        maxTilt={5.5}
                        role="button"
                        tabIndex={0}
                        onClick={() => onSelectCertification?.(cert)}
                        className={`glass-panel sheen-surface ${floatClass} group flex h-full cursor-pointer flex-col border border-champagne-300/25 bg-gradient-to-b from-violet-500/[0.06] via-[#100c1a]/88 to-[#08060e]/95 p-4 transition-all duration-500 hover:border-champagne-200/65 hover:shadow-[0_28px_72px_-16px_rgba(139,92,246,0.45),0_0_36px_-14px_rgba(232,200,122,0.42)] md:p-5`}
                      >
                        {/* Official Certificate Image Frame */}
                        <div className="relative overflow-hidden rounded-xl border border-champagne-200/20 bg-white p-1.5 shadow-inner">
                          {cert.certificateImage ? (
                            <>
                              <img
                                src={cert.certificateImage}
                                alt={`${cert.title} official certificate`}
                                loading="lazy"
                                className="aspect-[1.35/1] w-full rounded-lg object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                              </span>
                            </>
                          ) : (
                            <PlaceholderFrame
                              label="Certificate Image"
                              sublabel="Image unavailable"
                              aspect="aspect-[1.35/1]"
                              rounded="rounded-lg"
                              compact
                            />
                          )}
                        </div>

                        {/* Metadata */}
                        <div className="mt-5 flex flex-1 flex-col">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-300/35 bg-violet-500/15 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.15em] text-champagne-100">
                              <Award className="h-3 w-3 text-champagne-200" />
                              SAP Certified
                            </span>
                            {cert.domain && (
                              <span className="font-mono text-[10px] text-champagne-300/90">
                                {cert.domain}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-champagne-100">
                            {cert.title}
                          </h3>

                          {(cert.issueDate || cert.expiryDate) && (
                            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] text-zinc-400">
                              {cert.issueDate && (
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="h-3 w-3 text-champagne-300/80" />
                                  Issued: {cert.issueDate}
                                </span>
                              )}
                              {cert.expiryDate && (
                                <span className="text-zinc-500">· Exp: {cert.expiryDate}</span>
                              )}
                            </div>
                          )}

                          {cert.skills?.length > 0 && (
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {cert.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full border border-champagne-300/15 bg-violet-500/[0.06] px-2.5 py-0.5 text-[10.5px] text-zinc-300"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}

                          <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectCertification?.(cert);
                              }}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition hover:text-white"
                            >
                              <Maximize2 className="h-3.5 w-3.5 text-champagne-200" />
                              Enlarge
                            </button>

                            {verifyUrl && (
                              <a
                                href={verifyUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 rounded-full border border-champagne-300/40 bg-champagne-400/15 px-3.5 py-1.5 text-xs font-medium text-champagne-100 transition hover:border-champagne-200/70 hover:bg-champagne-400/25 hover:text-white"
                              >
                                Verify Certificate
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Additional Technical Certifications (e.g., NVIDIA) */}
          {otherCerts.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  Additional Technical Certifications
                </span>
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {otherCerts.map((cert, idx) => {
                  const verifyUrl = cert.credlyUrl || cert.verificationUrl || '';
                  return (
                    <motion.div
                      key={cert._id || cert.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, delay: idx * 0.07, ease: EASE_CINEMATIC }}
                      className={otherCerts.length === 1 ? 'md:col-span-2' : ''}
                    >
                      <TiltCard
                        maxTilt={3.5}
                        role="button"
                        tabIndex={0}
                        onClick={() => onSelectCertification?.(cert)}
                        className="glass-panel sheen-surface float-card-b cert-light-sweep cert-light-sweep-delay-3 group cursor-pointer border border-champagne-300/25 bg-gradient-to-br from-champagne-400/[0.05] via-[#100c19]/88 to-[#09070f]/95 p-5 transition-all duration-500 hover:border-champagne-200/55 hover:shadow-[0_24px_64px_-18px_rgba(212,175,55,0.38)] md:p-6"
                      >
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                          <div className="w-full shrink-0 sm:w-64">
                            {cert.certificateImage ? (
                              <div className="relative overflow-hidden rounded-xl border border-champagne-200/25 bg-white p-1.5 shadow-inner">
                                <img
                                  src={cert.certificateImage}
                                  alt={`${cert.title} official certificate`}
                                  loading="lazy"
                                  className="aspect-[1.35/1] w-full rounded-lg object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                                />
                                <span
                                  aria-hidden="true"
                                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-slate-900/75 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100"
                                >
                                  <Maximize2 className="h-3.5 w-3.5" />
                                </span>
                              </div>
                            ) : (
                              <PlaceholderFrame
                                label="Certificate Image"
                                sublabel="Image unavailable"
                                aspect="aspect-[16/10]"
                                rounded="rounded-xl"
                                compact
                              />
                            )}
                          </div>

                          <div className="flex flex-1 flex-col">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne-300/35 bg-champagne-400/12 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-champagne-100">
                                <Award className="h-3 w-3 text-champagne-200" />
                                {cert.issuer || 'Certification'}
                              </span>
                              {cert.domain && (
                                <span className="font-mono text-[10px] text-champagne-200/85">
                                  {cert.domain}
                                </span>
                              )}
                            </div>

                            <h3 className="mt-3 font-display text-xl font-semibold text-white transition-colors group-hover:text-champagne-100 md:text-2xl">
                              {cert.title}
                            </h3>

                            {(cert.issueDate || cert.credentialId) && (
                              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-zinc-400">
                                {cert.issueDate && (
                                  <span className="inline-flex items-center gap-1.5">
                                    <Calendar className="h-3 w-3 text-champagne-300/85" />
                                    Issued: {cert.issueDate}
                                  </span>
                                )}
                                {cert.credentialId && (
                                  <span className="break-all text-zinc-300">
                                    ID: <span className="text-champagne-100">{cert.credentialId}</span>
                                  </span>
                                )}
                              </div>
                            )}

                            {cert.details && (
                              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                                {cert.details}
                              </p>
                            )}

                            {cert.skills?.length > 0 && (
                              <div className="mt-3.5 flex flex-wrap gap-1.5">
                                {cert.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-full border border-champagne-300/15 bg-champagne-400/[0.06] px-2.5 py-0.5 text-[10.5px] text-zinc-300"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-4 text-xs">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSelectCertification?.(cert);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full border border-champagne-300/35 bg-champagne-400/15 px-4 py-1.5 font-medium text-champagne-100 transition hover:border-champagne-200/70 hover:bg-champagne-400/25 hover:text-white"
                              >
                                <Maximize2 className="h-3.5 w-3.5" />
                                View Certificate
                              </button>
                              {verifyUrl && (
                                <a
                                  href={verifyUrl}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-champagne-300 transition hover:text-champagne-200"
                                >
                                  Verify Certificate
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </SectionShell>
  );
}
