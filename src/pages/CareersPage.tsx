import {
  MapPin,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Phone,
  MessageCircle,
  CalendarClock,
} from 'lucide-react';
import { ACTIVE_VACANCIES, RECRUITMENT_CONTACT } from '../data/careers';
import { makeWhatsAppUrl } from '../data/contact';

export function CareersPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-cream border-b border-border py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-primary tracking-tight">
            Careers at Aakash Associates
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl mx-auto">
            Explore our current job opportunities and join our team.
          </p>
        </div>
      </section>

      {/* Vacancies Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {ACTIVE_VACANCIES.length === 0 ? (
            <div className="bg-white border border-border rounded-2xl p-10 sm:p-14 text-center shadow-card">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary flex items-center justify-center mx-auto mb-4">
                <Briefcase size={24} />
              </div>
              <h2 className="font-display font-bold text-2xl text-primary">
                No current openings
              </h2>
              <p className="mt-2 text-muted text-sm sm:text-base">
                Please check back later for future opportunities at Aakash Associates.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {ACTIVE_VACANCIES.map((job) => {
                const whatsappUrl = makeWhatsAppUrl(
                  job.whatsappNumber,
                  job.whatsappMessage
                );

                return (
                  <article
                    key={job.id}
                    className="bg-white border border-border rounded-2xl shadow-card overflow-hidden"
                  >
                    {/* Card Header */}
                    <div className="bg-primary text-white px-6 py-6 sm:px-8 sm:py-7">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent text-white">
                          <span className="w-2 h-2 rounded-full bg-white" />
                          {job.status}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                        {job.title}
                      </h2>
                      <div className="mt-3 flex items-center gap-2 text-sm sm:text-base text-white/90">
                        <MapPin size={18} className="text-accent-light flex-shrink-0" />
                        <span>{job.location}</span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 sm:p-8 space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Responsibilities */}
                        <div>
                          <div className="flex items-center gap-2.5 mb-4">
                            <span className="w-9 h-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center border border-accent/20 flex-shrink-0">
                              <ClipboardList size={18} />
                            </span>
                            <h3 className="font-display font-bold text-lg text-primary">
                              Job Responsibilities
                            </h3>
                          </div>
                          <ul className="space-y-3">
                            {job.responsibilities.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal leading-relaxed"
                              >
                                <CheckCircle2
                                  size={18}
                                  className="text-accent mt-0.5 flex-shrink-0"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Requirements */}
                        <div>
                          <div className="flex items-center gap-2.5 mb-4">
                            <span className="w-9 h-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center border border-primary/15 flex-shrink-0">
                              <Briefcase size={18} />
                            </span>
                            <h3 className="font-display font-bold text-lg text-primary">
                              Requirements
                            </h3>
                          </div>
                          <ul className="space-y-3">
                            {job.requirements.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal leading-relaxed"
                              >
                                <CheckCircle2
                                  size={18}
                                  className="text-primary mt-0.5 flex-shrink-0"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Interview Details */}
                      <div className="bg-cream border border-border rounded-xl p-5 flex items-start gap-3">
                        <CalendarClock
                          size={20}
                          className="text-accent-dark mt-0.5 flex-shrink-0"
                        />
                        <div>
                          <h3 className="font-display font-bold text-base text-primary">
                            Interview Details
                          </h3>
                          <p className="mt-1 text-sm sm:text-base text-charcoal leading-relaxed">
                            {job.interviewDetails}
                          </p>
                        </div>
                      </div>

                      {/* Application Actions */}
                      <div className="border-t border-border pt-6">
                        <p className="text-sm font-medium text-muted mb-4">
                          Interested candidates can call or apply directly via WhatsApp:
                          <span className="block sm:inline sm:ml-2 mt-1 sm:mt-0 font-bold text-primary text-base">
                            {job.phoneDisplay}
                          </span>
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <a
                            href={`tel:${job.phone}`}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary-light transition-colors duration-150 w-full sm:w-auto"
                          >
                            <Phone size={18} />
                            <span>Call Now</span>
                          </a>
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-base hover:bg-[#1dba58] transition-colors duration-150 w-full sm:w-auto"
                          >
                            <MessageCircle size={18} />
                            <span>Apply via WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Recruitment Contact Summary */}
              <div className="text-center text-sm text-muted">
                Recruitment Contact:{' '}
                <a
                  href={`tel:${RECRUITMENT_CONTACT.phone}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {RECRUITMENT_CONTACT.display}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
