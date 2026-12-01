import { useEffect, useState, FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PortfolioModal } from './components/PortfolioModal';
import { ScrollNavRail } from './components/ScrollNavRail';
import {
  ASSETS,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP_ITEMS,
  NAV_ITEMS,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  PROFILE,
  SKILLS,
  TONE_STYLES,
} from './data/portfolioData';

type ExperienceFilter = 'all' | 'marketing' | 'community';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [experienceFilter, setExperienceFilter] = useState<ExperienceFilter>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [composedMailto, setComposedMailto] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 420);

      const sectionIds = NAV_ITEMS.map((item) => item.id);
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = id;
          }
        }
      }

      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = async (text: string, fieldKey: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(fieldKey);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === fieldKey ? null : prev));
    }, 2200);
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderMessage.trim()) {
      setFormStatus('error');
      return;
    }

    const subject = senderSubject.trim() || `Hello from ${senderName.trim()}`;
    const body = `Hi Aleena,\n\n${senderMessage.trim()}\n\nBest,\n${senderName.trim()}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setComposedMailto(mailtoHref);
    setFormStatus('sent');

    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();
  };

  const filteredExperiences = EXPERIENCES.filter((exp) =>
    experienceFilter === 'all' ? true : exp.category === experienceFilter
  );

  const selectedSkill = SKILLS.find((s) => s.id === selectedSkillId) || SKILLS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#171917]">
      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />

      <ScrollNavRail showBackToTop={showBackToTop} />

      <main className="flex-1">
        {/* PAGE 1: HOME */}
        <section id="home" className="pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[#171917]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Bold Editorial Intro */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-sm font-semibold text-[#233E2B]">
                  Virginia Tech · Class of 2029 · Digital Marketing Strategies
                </p>

                <h1 className="font-display text-5xl sm:text-6xl lg:text-[5rem] font-semibold tracking-tight text-[#171917] leading-[1.02] text-balance">
                  Hey, I&rsquo;m{' '}
                  <span className="italic font-normal text-[#466E51]">Aleena</span>{' '}
                  Virani.
                </h1>

                <p className="text-base sm:text-lg text-[#353A36] leading-relaxed max-w-xl">
                  {PROFILE.intro}
                </p>

                {/* Crisp Editorial Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('portfolio')}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#FAF7F2] bg-[#171917] hover:bg-[#466E51] border border-[#171917] shadow-[4px_4px_0px_#D3E5D8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>See My Portfolio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={PROFILE.resumePdfUrl}
                    download={PROFILE.resumeDownloadName}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-[#171917] bg-[#F6D6DD] hover:bg-[#EFC3CD] border border-[#171917] shadow-[4px_4px_0px_#D2E4F1] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>Resume PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-semibold text-[#171917] underline underline-offset-4 decoration-2 decoration-[#588BB0] hover:text-[#1F4561] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Get in touch</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Direct Contact Line */}
                <div className="pt-5 border-t border-[#DFD9CE] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  <a
                    href={PROFILE.emailHref}
                    className="inline-flex items-center gap-1.5 text-[#171917] hover:text-[#466E51] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#466E51]" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-1.5 text-[#171917] hover:text-[#BD687A] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#BD687A]" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#171917] hover:text-[#4E80A3] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#4E80A3]" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Fashion-Editorial Layered Portrait */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[390px]">
                  <div
                    aria-hidden="true"
                    className="absolute -top-4 -left-4 w-full h-full bg-[#D3E5D8] border border-[#171917]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-4 -right-4 w-28 h-28 bg-[#F6D6DD] border border-[#171917]"
                  />
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-10 -right-5 w-10 h-28 bg-[#D2E4F1] border border-[#171917]"
                  />

                  <div className="relative bg-white border border-[#171917] p-3">
                    <div className="aspect-[4/4.35] overflow-hidden bg-[#EFECE5]">
                      <img
                        src={ASSETS.headshot}
                        alt="Aleena Virani headshot"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#171917]">Blacksburg, VA · Edison, NJ</span>
                      <span className="text-[#595E5A]">Marketing &amp; Events</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bold Tri-Tone Divider Strip */}
        <div className="grid grid-cols-3 h-3 border-b border-[#171917]" aria-hidden="true">
          <div className="bg-[#D3E5D8]" />
          <div className="bg-[#F6D6DD] border-x border-[#171917]" />
          <div className="bg-[#D2E4F1]" />
        </div>

        {/* PAGE 2: ABOUT */}
        <section id="about" className="py-16 sm:py-24 bg-[#EEF5F0] border-b border-[#171917]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left: Story + Education */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#233E2B]">
                    01 · About Me
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171917] mt-2 leading-[1.08] text-balance">
                    Strategy, design &amp; <span className="italic font-normal">community.</span>
                  </h2>
                  <p className="mt-4 text-base text-[#2E3430] leading-relaxed">
                    {PROFILE.aboutStory}
                  </p>
                </div>

                {/* Virginia Tech Education Card */}
                <div className="bg-white border border-[#171917] shadow-[6px_6px_0px_#D2E4F1] p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DFD9CE]">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#D2E4F1] border border-[#171917] flex items-center justify-center text-[#171917] shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#171917]">
                          {EDUCATION.university}
                        </h3>
                        <p className="text-xs text-[#595E5A]">{EDUCATION.college}</p>
                      </div>
                    </div>
                    <div className="text-right text-xs tabular-nums shrink-0">
                      <p className="font-semibold text-[#171917]">GPA {EDUCATION.gpa}</p>
                      <p className="text-[#595E5A]">{EDUCATION.graduation}</p>
                    </div>
                  </div>

                  <div className="text-sm space-y-1">
                    <p className="font-semibold text-[#171917]">{EDUCATION.degree}</p>
                    <p className="text-[#233E2B] font-medium">
                      Concentration: {EDUCATION.concentration}
                    </p>
                    <p className="text-[#595E5A]">{EDUCATION.honors}</p>
                    <p className="text-[#595E5A]">{EDUCATION.cohort}</p>
                  </div>

                  <div className="pt-3 border-t border-[#DFD9CE]">
                    <p className="text-xs font-semibold text-[#171917] mb-1">Coursework</p>
                    <p className="text-xs sm:text-sm text-[#595E5A] leading-relaxed">
                      {EDUCATION.coursework.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Campus Involvement & Skills */}
              <div className="lg:col-span-6 space-y-8">
                <div className="bg-white border border-[#171917] shadow-[6px_6px_0px_#F6D6DD] p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#171917] mb-4">
                    Campus Involvement
                  </h3>
                  <div className="divide-y divide-[#DFD9CE]">
                    {LEADERSHIP_ITEMS.map((item) => {
                      const tone = TONE_STYLES[item.tone];
                      return (
                        <div key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="font-semibold text-sm text-[#171917]">
                              {item.organization}{' '}
                              <span className={`font-medium ${tone.ink}`}>· {item.role}</span>
                            </p>
                            <span className="text-xs text-[#595E5A] tabular-nums">{item.period}</span>
                          </div>
                          <p className="mt-1 text-sm text-[#595E5A] leading-relaxed">
                            {item.highlight}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Skills */}
                <div className="bg-white border border-[#171917] p-6 space-y-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-[#171917]">
                      Tools I Use
                    </h3>
                    <span className="text-xs text-[#595E5A]">Select one</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {SKILLS.map((skill) => {
                      const isSelected = skill.id === selectedSkill.id;
                      const tone = TONE_STYLES[skill.tone];
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => setSelectedSkillId(skill.id)}
                          aria-pressed={isSelected}
                          className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                            isSelected
                              ? `${tone.softBg} border-[#171917] text-[#171917]`
                              : 'bg-[#FAF7F2] border-[#DFD9CE] text-[#353A36] hover:border-[#171917]'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>

                  <div className={`p-4 border border-[#171917] ${TONE_STYLES[selectedSkill.tone].tintBg}`}>
                    <p className="text-sm text-[#171917]">{selectedSkill.detail}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 3: WORK EXPERIENCE */}
        <section id="experience" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-[#171917]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#662634]">
                  02 · Work Experience
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171917] mt-2 leading-[1.08] text-balance">
                  Where I&rsquo;ve <span className="italic font-normal">worked.</span>
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter experience"
                className="flex items-center gap-5 border-b border-[#DFD9CE] pb-1 self-start md:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setExperienceFilter('all')}
                  className={`py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-[5px] ${
                    experienceFilter === 'all'
                      ? 'border-[#171917] text-[#171917]'
                      : 'border-transparent text-[#595E5A] hover:text-[#171917]'
                  }`}
                >
                  All ({EXPERIENCES.length})
                </button>
                <button
                  type="button"
                  onClick={() => setExperienceFilter('marketing')}
                  className={`py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-[5px] ${
                    experienceFilter === 'marketing'
                      ? 'border-[#BD687A] text-[#662634]'
                      : 'border-transparent text-[#595E5A] hover:text-[#171917]'
                  }`}
                >
                  Marketing
                </button>
                <button
                  type="button"
                  onClick={() => setExperienceFilter('community')}
                  className={`py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer border-b-2 -mb-[5px] ${
                    experienceFilter === 'community'
                      ? 'border-[#4E80A3] text-[#1F4561]'
                      : 'border-transparent text-[#595E5A] hover:text-[#171917]'
                  }`}
                >
                  Community
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {filteredExperiences.map((exp) => {
                const tone = TONE_STYLES[exp.tone];
                return (
                  <article
                    key={exp.id}
                    className="bg-white border border-[#171917] p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start"
                    style={{ boxShadow: `6px 6px 0px ${tone.swatch}33` }}
                  >
                    {exp.logoUrl && (
                      <div className="w-28 h-20 border border-[#DFD9CE] bg-white p-2.5 flex items-center justify-center shrink-0">
                        <img
                          src={exp.logoUrl}
                          alt={exp.logoAlt || exp.organization}
                          referrerPolicy="no-referrer"
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#DFD9CE]">
                        <div>
                          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#171917]">
                            {exp.role}
                          </h3>
                          <p className={`text-sm font-semibold ${tone.ink}`}>{exp.organization}</p>
                        </div>
                        <p className="text-xs sm:text-sm text-[#595E5A] flex items-center gap-2 tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            {exp.location}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.period}</span>
                        </p>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm sm:text-base text-[#2E3430] leading-relaxed">
                        {exp.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 shrink-0"
                              style={{ backgroundColor: tone.swatch }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PAGE 4: PORTFOLIO (3 CARDS — BRAND VISUALS & ANALYTICS REMOVED) */}
        <section id="portfolio" className="py-16 sm:py-24 bg-[#EDF5FA] border-b border-[#171917]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#1F4561]">
                  03 · Portfolio
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171917] mt-2 leading-[1.08] text-balance">
                  Projects &amp; <span className="italic font-normal">events.</span>
                </h2>
              </div>
              <p className="text-sm text-[#353A36] max-w-sm">
                A brief look at the campaigns, live shows, and community initiatives I&rsquo;ve
                worked on. Click any card for more.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Card 1: Huddle Up Moms Festival Photo */}
              {(() => {
                const item = PORTFOLIO_ITEMS[0];
                const tone = TONE_STYLES[item.tone];
                return (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="lg:col-span-6 group text-left bg-white border border-[#171917] shadow-[6px_6px_0px_#F6D6DD] overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171917]"
                  >
                    <div className="h-64 sm:h-72 w-full bg-[#EFECE5] overflow-hidden border-b border-[#171917]">
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt || item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className={`text-xs font-semibold ${tone.ink}`}>{item.subtitle}</p>
                        <h3 className="font-display text-2xl font-semibold text-[#171917] mt-1">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#595E5A] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#DFD9CE] flex items-center justify-between text-xs font-semibold text-[#171917]">
                        <span>{item.tools.join(' · ')}</span>
                        <span className="inline-flex items-center gap-1 text-[#662634]">
                          Read more <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })()}

              {/* Card 2: Make-A-Wish / Mr. Wish Photo */}
              {(() => {
                const item = PORTFOLIO_ITEMS[1];
                const tone = TONE_STYLES[item.tone];
                return (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="lg:col-span-6 group text-left bg-white border border-[#171917] shadow-[6px_6px_0px_#D2E4F1] overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171917]"
                  >
                    <div className="h-64 sm:h-72 w-full bg-[#171917] overflow-hidden border-b border-[#171917]">
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt || item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className={`text-xs font-semibold ${tone.ink}`}>{item.subtitle}</p>
                        <h3 className="font-display text-2xl font-semibold text-[#171917] mt-1">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#595E5A] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#DFD9CE] flex items-center justify-between text-xs font-semibold text-[#171917]">
                        <span>{item.tools.join(' · ')}</span>
                        <span className="inline-flex items-center gap-1 text-[#1F4561]">
                          Read more <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })()}

              {/* Card 3: Aga Khan Foundation (Full-width horizontal showcase) */}
              {(() => {
                const item = PORTFOLIO_ITEMS[2];
                const tone = TONE_STYLES[item.tone];
                return (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="lg:col-span-12 group text-left bg-white border border-[#171917] shadow-[6px_6px_0px_#D3E5D8] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171917]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6 flex-1">
                      <div className="w-36 h-28 bg-[#EEF5F0] border border-[#171917] p-4 flex items-center justify-center shrink-0">
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt || item.title}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className={`text-xs font-semibold ${tone.ink}`}>{item.subtitle}</p>
                        <h3 className="font-display text-2xl font-semibold text-[#171917]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#595E5A] leading-relaxed max-w-2xl">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#DFD9CE] md:pl-6 shrink-0">
                      <span className="text-xs font-semibold text-[#595E5A]">
                        {item.tools.join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#233E2B]">
                        Read more <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })()}
            </div>
          </div>
        </section>

        {/* PAGE 5: CONTACT */}
        <section id="contact" className="py-16 sm:py-24 bg-[#FDF0F3]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#662634]">
                04 · Contact
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#171917] mt-2 leading-[1.08] text-balance">
                Let&rsquo;s <span className="italic font-normal">connect.</span>
              </h2>
              <p className="mt-3 text-base text-[#353A36]">
                Always open to chatting about marketing internships, collaborations, and events.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Direct Contact List */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white border border-[#171917] p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#233E2B]">Email</p>
                    <a
                      href={PROFILE.emailHref}
                      className="mt-0.5 block text-base font-medium text-[#171917] hover:underline underline-offset-4 truncate"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="min-h-[40px] px-3 py-2 border border-[#171917] bg-[#EEF5F0] hover:bg-[#D3E5D8] text-xs font-semibold text-[#171917] inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="bg-white border border-[#171917] p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#662634]">Phone</p>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-0.5 block text-base font-medium text-[#171917] hover:underline underline-offset-4 tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="min-h-[40px] px-3 py-2 border border-[#171917] bg-[#FDF0F3] hover:bg-[#F6D6DD] text-xs font-semibold text-[#171917] inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="bg-white border border-[#171917] p-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1F4561]">LinkedIn</p>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-base font-medium text-[#171917] hover:underline underline-offset-4 truncate"
                    >
                      {PROFILE.linkedinHandle}
                    </a>
                  </div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-3 py-2 border border-[#171917] bg-[#EDF5FA] hover:bg-[#D2E4F1] text-xs font-semibold text-[#171917] inline-flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="bg-[#D3E5D8] border border-[#171917] p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#233E2B]">Resume</p>
                    <p className="mt-0.5 text-sm font-medium text-[#171917]">
                      Download PDF copy
                    </p>
                  </div>
                  <a
                    href={PROFILE.resumePdfUrl}
                    download={PROFILE.resumeDownloadName}
                    className="min-h-[40px] px-4 py-2 bg-[#171917] hover:bg-[#466E51] text-xs font-semibold text-[#FAF7F2] inline-flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>

              {/* Quick Email Message Composer */}
              <div className="lg:col-span-7 bg-white border border-[#171917] shadow-[6px_6px_0px_#D2E4F1] p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-[#171917]">
                  Send a quick note
                </h3>
                <p className="mt-1 text-sm text-[#595E5A]">
                  Drafts an email straight to {PROFILE.email}.
                </p>

                <form onSubmit={handleComposeSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#171917] mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (formStatus !== 'idle') setFormStatus('idle');
                        }}
                        placeholder="Jordan Taylor"
                        className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#171917] bg-[#FAF7F2] text-sm text-[#171917] placeholder:text-[#888E8A] focus:outline-none focus:ring-2 focus:ring-[#466E51] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#171917] mb-1.5">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={senderSubject}
                        onChange={(e) => setSenderSubject(e.target.value)}
                        placeholder="Marketing internship"
                        className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#171917] bg-[#FAF7F2] text-sm text-[#171917] placeholder:text-[#888E8A] focus:outline-none focus:ring-2 focus:ring-[#466E51] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#171917] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={senderMessage}
                      onChange={(e) => {
                        setSenderMessage(e.target.value);
                        if (formStatus !== 'idle') setFormStatus('idle');
                      }}
                      placeholder="Hi Aleena, I'd love to connect about..."
                      className="w-full px-3.5 py-2.5 border border-[#171917] bg-[#FAF7F2] text-sm text-[#171917] placeholder:text-[#888E8A] focus:outline-none focus:ring-2 focus:ring-[#466E51] focus:bg-white resize-y"
                    />
                  </div>

                  {formStatus === 'error' && (
                    <p role="alert" className="text-xs font-medium text-[#662634] bg-[#F6D6DD] border border-[#171917] px-3.5 py-2.5">
                      Please include your name and a brief message.
                    </p>
                  )}

                  {formStatus === 'sent' && (
                    <div
                      role="status"
                      className="text-xs text-[#233E2B] bg-[#EEF5F0] border border-[#171917] p-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <span>Draft ready! Open your mail app or copy the text below.</span>
                      <div className="flex items-center gap-2">
                        <a
                          href={composedMailto}
                          className="px-3 py-1.5 bg-white border border-[#171917] font-semibold text-[#171917]"
                        >
                          Open Mail App
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `To: ${PROFILE.email}\nSubject: ${senderSubject || `Hello from ${senderName}`}\n\n${senderMessage}`,
                              'draft'
                            )
                          }
                          className="px-3 py-1.5 bg-[#171917] text-white font-semibold cursor-pointer"
                        >
                          {copiedField === 'draft' ? 'Copied Draft' : 'Copy Message'}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 bg-[#171917] hover:bg-[#466E51] text-sm font-medium text-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Draft Email</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSenderName('');
                        setSenderSubject('');
                        setSenderMessage('');
                        setFormStatus('idle');
                      }}
                      className="text-xs font-medium text-[#595E5A] hover:text-[#171917] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMALIST FOOTER */}
      <footer className="bg-[#FAF7F2] border-t border-[#171917] py-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#595E5A]">
          <p className="font-semibold text-[#171917]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="hover:text-[#171917] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeDownloadName}
              className="hover:text-[#171917] transition-colors"
            >
              Resume PDF
            </a>
          </nav>
        </div>
      </footer>

      <PortfolioModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
