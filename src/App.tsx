/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useEffect, useState} from 'react';
import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Check,
  ChevronDown,
  Copy,
  Eye,
  ExternalLink,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Star,
  Table2,
  X,
  Zap,
} from 'lucide-react';
import heroImage from './assets/images/hero_stats_research_1796128060932.jpg';
import labImage from './assets/images/about_methodology_lab_1796128062116.jpg';
import {
  CONTACT_INFO,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  HERO_COMMITMENTS,
  PRICING_PACKAGES,
  REVIEW_SUMMARY,
  SERVICES,
  SOFTWARE_SUITES,
  SoftwareKey,
  WORKFLOW_STEPS,
} from './data/siteContent';
import {StatisticalVisual} from './components/StatisticalVisuals';

const BRAND_LOGO = './assets/aistudio/S_f9ce4aa3.png';
const SOFTWARE_KEYS: SoftwareKey[] = ['spss', 'amos', 'eviews', 'stata'];

const VISITOR_STORAGE_KEY = 'statsmethodology_visitor_count';
const BASE_VISITOR_COUNT = 92000;
let hasIncrementedVisitor = false;

function incrementAndGetVisitorCount(): number {
  if (typeof window === 'undefined') return BASE_VISITOR_COUNT + 1;
  try {
    const raw = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    const parsed = raw ? parseInt(raw, 10) : NaN;
    const current =
      Number.isFinite(parsed) && parsed >= BASE_VISITOR_COUNT ? parsed : BASE_VISITOR_COUNT;

    if (!hasIncrementedVisitor) {
      const next = current + 1;
      window.localStorage.setItem(VISITOR_STORAGE_KEY, String(next));
      hasIncrementedVisitor = true;
      return next;
    }
    return current;
  } catch {
    return BASE_VISITOR_COUNT + 1;
  }
}

function renderStars(score: number) {
  const fullCount = Math.floor(score);
  const hasHalf = score - fullCount >= 0.4;
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`คะแนน ${score} จาก 5`}>
      {[1, 2, 3, 4, 5].map((idx) => {
        const isFilled = idx <= fullCount || (idx === fullCount + 1 && hasHalf);
        return (
          <Star
            key={idx}
            className={`h-4 w-4 ${
              isFilled ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'
            }`}
          />
        );
      })}
    </div>
  );
}

export default function App() {
  const [activeSuite, setActiveSuite] = useState<SoftwareKey>('spss');
  const [previewMode, setPreviewMode] = useState<'chart' | 'table'>('chart');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number>(BASE_VISITOR_COUNT + 1);

  const [heroImgError, setHeroImgError] = useState(false);
  const [labImgError, setLabImgError] = useState(false);

  // Consultation form state
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [degree, setDegree] = useState('ปริญญาโท (วิทยานิพนธ์ / IS)');
  const [selectedPackage, setSelectedPackage] = useState('ปรึกษาฟรีเบื้องต้น');
  const [selectedSoftware, setSelectedSoftware] = useState<string[]>(['SPSS']);
  const [urgent24h, setUrgent24h] = useState(false);
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    setVisitorCount(incrementAndGetVisitorCount());
  }, []);

  const currentSuite = SOFTWARE_SUITES[activeSuite];

  const handleToggleSoftware = (sw: string) => {
    setSelectedSoftware((prev) =>
      prev.includes(sw) ? prev.filter((item) => item !== sw) : [...prev, sw],
    );
  };

  const handleSelectPackage = (pkgLabel: string) => {
    setSelectedPackage(pkgLabel);
    setSubmittedMessage(null);
    document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('กรุณาระบุชื่อผู้ติดต่อ');
      return;
    }
    if (!contact.trim() || contact.trim().length < 3) {
      setFormError('กรุณาระบุ LINE ID อีเมล หรือเบอร์โทรศัพท์ที่ติดต่อกลับได้');
      return;
    }

    const softwareText = selectedSoftware.length > 0 ? selectedSoftware.join(', ') : 'ยังไม่ระบุ';
    const summary = [
      `สวัสดีทีมงาน STATSMETHODOLOGY`,
      `ผู้ติดต่อ: ${name.trim()} (${contact.trim()})`,
      `ระดับการศึกษา: ${degree}`,
      `บริการ/แพ็กเกจ: ${selectedPackage}`,
      `ซอฟต์แวร์: ${softwareText}`,
      urgent24h ? `ความเร่งด่วน: ต้องการงานด่วนภายใน 24 ชม.` : `ความเร่งด่วน: ตามกำหนดเวลาปกติ`,
      details.trim() ? `รายละเอียดเพิ่มเติม: ${details.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(summary);
    setCopiedSummary(false);
  };

  const handleCopySummary = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
        {/* Top Navigation Bar — Strict 3-Zone Contract */}
        <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
            {/* Zone 1: Attached Green Logo + Bright Green STATSMETHODOLOGY Brand Wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 rounded-md"
            >
              <img
                src={BRAND_LOGO}
                alt="STATSMETHODOLOGY Logo"
                referrerPolicy="no-referrer"
                className="h-8 w-8 object-contain shrink-0"
              />
              <span
                className="font-display text-lg font-extrabold tracking-tight"
                style={{color: '#52BD1E'}}
              >
                {CONTACT_INFO.brand}
              </span>
            </a>

            {/* Zone 2: 5 concise single-line nav links */}
            <nav
              aria-label="เมนูหลัก"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            >
              <a
                href="#services"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-green-600 hover:underline underline-offset-4"
              >
                บริการ
              </a>
              <a
                href="#software"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-green-600 hover:underline underline-offset-4"
              >
                ซอฟต์แวร์สถิติ
              </a>
              <a
                href="#pricing"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-green-600 hover:underline underline-offset-4"
              >
                ราคา
              </a>
              <a
                href="#reviews"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-green-600 hover:underline underline-offset-4"
              >
                รีวิวลูกค้า
              </a>
              <a
                href="#contact"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-green-600 hover:underline underline-offset-4"
              >
                ติดต่อเรา
              </a>
            </nav>

            {/* Zone 3: 1 primary action */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center justify-center rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
              >
                ปรึกษาฟรี
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
              <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 hover:text-green-600"
                >
                  บริการ
                </a>
                <a
                  href="#software"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 hover:text-green-600"
                >
                  ซอฟต์แวร์สถิติ
                </a>
                <a
                  href="#pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 hover:text-green-600"
                >
                  ราคา
                </a>
                <a
                  href="#reviews"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 hover:text-green-600"
                >
                  รีวิวลูกค้า
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-green-600 px-4 py-2.5 text-center font-semibold text-white"
                >
                  ปรึกษาฟรี
                </a>
              </nav>
            </div>
          )}
        </header>

        <main>
          {/* Hero Section */}
          <section className="relative overflow-hidden border-b border-slate-200 bg-white">
            {/* Subtle Architectural Grid + Chromatic Radial Mesh */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(840px 440px at 90% 8%, rgba(82, 189, 30, 0.12), transparent 65%), radial-gradient(640px 380px at 8% 85%, rgba(37, 99, 235, 0.09), transparent 60%), radial-gradient(420px 280px at 52% 90%, rgba(234, 88, 12, 0.06), transparent 60%)',
              }}
            />

            <div className="relative mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
              <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Proposition */}
                <motion.div
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                  className="flex flex-col justify-center lg:col-span-6"
                >
                  <p className="mb-4 text-sm font-semibold text-green-700">
                    ที่ปรึกษางานวิจัยและวิเคราะห์ข้อมูลเชิงปริมาณ · ภาษาไทยและอังกฤษ
                  </p>

                  <h1
                    className="font-display font-extrabold tracking-tight text-slate-950"
                    style={{
                      fontSize: 'clamp(2.2rem, 3.8vw, 3.45rem)',
                      lineHeight: 1.16,
                      textWrap: 'balance',
                    }}
                  >
                    วิเคราะห์ข้อมูลสถิติและงานวิจัย ระดับปริญญาตรี–โท–เอก
                  </h1>

                  <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg">
                    รับปรึกษาวิทยานิพนธ์ การค้นคว้าอิสระ (IS) ทบทวนวรรณกรรม แก้ไขเนื้อหาตามคอมเมนต์กรรมการ และวิเคราะห์ข้อมูลด้วย{' '}
                    <span className="font-semibold text-slate-900">SPSS, AMOS, EVIEWS, STATA</span>{' '}
                    พร้อมส่งงานเร่งด่วนภายใน 24 ชั่วโมง
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-green-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                    >
                      ปรึกษาหัวข้อฟรี (ไม่มีค่าใช้จ่าย)
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    <a
                      href="#reviews"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-green-600 hover:bg-green-50/70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                    >
                      อ่านรีวิวลูกค้าจริง (4.8/5)
                    </a>
                  </div>

                  {/* Clean Visitor Counter & Software Summary Line (No Pills) */}
                  <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                      <Eye className="h-3.5 w-3.5 text-green-600" />
                      ผู้เข้าชมเว็บไซต์:{' '}
                      <span className="font-mono font-bold text-green-700 tabular-nums">
                        {visitorCount.toLocaleString('en-US')}
                      </span>{' '}
                      ครั้ง
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>SPSS</span>
                    <span aria-hidden="true">·</span>
                    <span>AMOS</span>
                    <span aria-hidden="true">·</span>
                    <span>EVIEWS</span>
                    <span aria-hidden="true">·</span>
                    <span>STATA</span>
                  </div>
                </motion.div>

                {/* Right Dominant Visual Anchor */}
                <motion.div
                  initial={{opacity: 0, y: 16}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
                  className="lg:col-span-6"
                >
                  <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
                    {!heroImgError ? (
                      <img
                        src={heroImage}
                        alt="สตูดิโอวิเคราะห์ข้อมูลสถิติและงานวิจัยด้วยแบบจำลองเชิงปริมาณและสมการโครงสร้าง"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-center bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-8 text-white">
                        <StatisticalVisual activeSuite={activeSuite} />
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white">
                      <div>
                        <p className="text-xs font-semibold text-lime-300">
                          Quantitative Consulting &amp; Academic Analytics
                        </p>
                        <p className="mt-1 text-base font-bold">
                          รันผลจริงพร้อมตารางมาตรฐานวิชาการและคำอธิบายครบทุกสมมติฐาน
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-emerald-300 tabular-nums">
                        LINE: {CONTACT_INFO.lineId}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Full-Width 4-Column Key Commitments Strip */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {HERO_COMMITMENTS.map((item, idx) => {
                  const topColors = ['#52BD1E', '#2563EB', '#EA580C', '#4F46E5'];
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200 bg-white/95 p-5 transition-shadow hover:shadow-sm"
                      style={{borderTopWidth: '3px', borderTopColor: topColors[idx]}}
                    >
                      <div
                        className="font-mono text-2xl font-bold tabular-nums"
                        style={{color: topColors[idx]}}
                      >
                        {item.value}
                      </div>
                      <div className="mt-1 text-sm font-bold text-slate-900">{item.label}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 2: Core Capabilities & Services (Asymmetric Bento Grid) */}
          <section id="services" className="mx-auto max-w-[1200px] px-6 py-20">
            <div className="mb-10 max-w-2xl">
              <h2
                className="font-display font-extrabold tracking-tight text-slate-950"
                style={{fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', textWrap: 'balance'}}
              >
                บริการของเรา (Services)
              </h2>
              <p className="mt-3 text-base text-slate-600">
                ดูแลครอบคลุมทุกขั้นตอนตั้งแต่วางกรอบแนวคิด จัดระเบียบชุดข้อมูล วิเคราะห์สถิติเชิงลึก ไปจนถึงปรับแก้ไขเนื้อหาตามข้อเสนอแนะของกรรมการ
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Editorial Visual & Fast-Track Feature Card */}
              <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5">
                <div className="relative h-64 w-full overflow-hidden bg-slate-100 sm:h-72">
                  {!labImgError ? (
                    <img
                      src={labImage}
                      alt="การให้คำปรึกษางานวิจัยและตรวจสอบผลลัพธ์ทางสถิติสำหรับวิทยานิพนธ์"
                      referrerPolicy="no-referrer"
                      onError={() => setLabImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-green-600 to-emerald-700 p-6 text-white">
                      <span className="font-display text-xl font-bold">STATSMETHODOLOGY Lab</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="text-xs font-semibold text-green-700">
                      พร้อมดูแลทั้งภาษาไทยและภาษาอังกฤษ
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                      ปรึกษาเบื้องต้นฟรี ประเมินโมเดลก่อนเริ่มงานจริง
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      ส่งหัวข้อวิจัย กรอบแนวคิด หรือไฟล์แบบสอบถามเบื้องต้นเพื่อให้ทีมงานช่วยแนะนำสถิติที่เหมาะสมได้ฟรี ไม่มีค่าใช้จ่าย
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">งานเร่งด่วน 24 ชม.</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>บริการอื่นเริ่มต้น 1,000 บาท</span>
                    </div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 whitespace-nowrap shrink-0"
                    >
                      ส่งหัวข้อปรึกษา
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 4 Numbered Service Blocks */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                {SERVICES.map((service) => (
                  <article
                    key={service.index}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
                    style={{borderTopWidth: '4px', borderTopColor: service.accentHex}}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <span className="font-mono" style={{color: service.accentHex}}>
                          {service.index}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.subtitle}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold text-slate-950">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {service.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{color: service.accentHex}}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 3: Interactive Statistical Software Explorer + APA Table Preview */}
          <section id="software" className="border-y border-slate-200 bg-white py-20">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <h2
                    className="font-display font-extrabold tracking-tight text-slate-950"
                    style={{fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', textWrap: 'balance'}}
                  >
                    วิเคราะห์ข้อมูลด้วยซอฟต์แวร์สถิติมาตรฐานสากล
                  </h2>
                  <p className="mt-3 text-base text-slate-600">
                    เลือกโปรแกรมด้านล่างเพื่อดูรายละเอียดวิธีการทางสถิติ ตัวอย่างกราฟ และรูปแบบตารางรายงานผลมาตรฐาน APA
                  </p>
                </div>

                {/* Functional Segmented Software Switcher */}
                <div
                  role="tablist"
                  aria-label="เลือกซอฟต์แวร์สถิติ"
                  className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5"
                >
                  {SOFTWARE_KEYS.map((key) => {
                    const suite = SOFTWARE_SUITES[key];
                    const isActive = activeSuite === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSuite(key)}
                        className={`rounded-lg px-4 py-2 font-display text-sm font-bold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${suite.accentRingClass} ${
                          isActive
                            ? 'bg-white text-slate-950 shadow-sm'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                        style={isActive ? {color: suite.accentHex} : undefined}
                      >
                        {suite.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Software Detail & Live Visual / APA Table Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSuite}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -6}}
                  transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                  className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
                >
                  {/* Method Cards */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                    {currentSuite.methods.map((method) => (
                      <div
                        key={method.name}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                      >
                        <p
                          className="text-xs font-semibold"
                          style={{color: currentSuite.accentHex}}
                        >
                          {method.subtitle}
                        </p>
                        <h3 className="mt-1 font-display text-base font-bold text-slate-950">
                          {method.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {method.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Visual & Sample Output Card */}
                  <div
                    className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6"
                    style={{borderTopWidth: '4px', borderTopColor: currentSuite.accentHex}}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-slate-950">
                          {currentSuite.fullName}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">{currentSuite.tagline}</p>
                      </div>

                      {/* Segmented Chart vs APA Table Preview Toggle */}
                      <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                        <button
                          type="button"
                          onClick={() => setPreviewMode('chart')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            previewMode === 'chart'
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          <BarChart3 className="h-3.5 w-3.5" />
                          กราฟโมเดล
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewMode('table')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            previewMode === 'table'
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          <Table2 className="h-3.5 w-3.5" />
                          ตัวอย่างตาราง APA
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      {previewMode === 'chart' ? (
                        <StatisticalVisual activeSuite={activeSuite} />
                      ) : (
                        <div className="bg-white p-5">
                          <p className="text-xs font-bold text-slate-900">
                            {currentSuite.sampleTable.caption}
                          </p>
                          <div className="mt-3 overflow-x-auto">
                            <table className="w-full border-collapse text-left text-xs">
                              <thead>
                                <tr className="border-y-2 border-slate-900 text-slate-800">
                                  {currentSuite.sampleTable.headers.map((header, idx) => (
                                    <th
                                      key={header}
                                      className={`py-2 font-semibold ${
                                        idx === 0 ? 'pr-3' : 'px-2 text-right font-mono'
                                      }`}
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {currentSuite.sampleTable.rows.map((row) => (
                                  <tr key={row.label} className="text-slate-700">
                                    <td className="py-2.5 pr-3 font-medium text-slate-900">
                                      {row.label}
                                    </td>
                                    <td className="px-2 py-2.5 text-right font-mono tabular-nums">
                                      {row.col1}
                                    </td>
                                    <td className="px-2 py-2.5 text-right font-mono tabular-nums">
                                      {row.col2}
                                    </td>
                                    <td className="px-2 py-2.5 text-right font-mono tabular-nums">
                                      {row.col3}
                                    </td>
                                    <td
                                      className="px-2 py-2.5 text-right font-mono font-semibold tabular-nums"
                                      style={{color: currentSuite.accentHex}}
                                    >
                                      {row.col4}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <p className="mt-3 border-t border-slate-900 pt-2.5 text-[11px] leading-relaxed text-slate-600">
                            {currentSuite.sampleTable.note}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <div>
                        <div
                          className="font-mono text-sm font-bold tabular-nums"
                          style={{color: currentSuite.accentHex}}
                        >
                          {currentSuite.summaryMetric}
                        </div>
                        <div className="text-xs text-slate-500">{currentSuite.summaryCaption}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!selectedSoftware.includes(currentSuite.label)) {
                            setSelectedSoftware((prev) => [...prev, currentSuite.label]);
                          }
                          document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
                        }}
                        className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${currentSuite.accentButtonClass} ${currentSuite.accentRingClass}`}
                      >
                        ปรึกษางาน {currentSuite.label}
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* Section 4: 4-Step Working Process */}
          <section className="mx-auto max-w-[1200px] px-6 pt-20 pb-8">
            <div className="mb-10 max-w-2xl">
              <h2
                className="font-display font-extrabold tracking-tight text-slate-950"
                style={{fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', textWrap: 'balance'}}
              >
                ขั้นตอนการทำงานที่โปร่งใสและตรวจสอบได้
              </h2>
              <p className="mt-3 text-base text-slate-600">
                ตั้งแต่ส่งกรอบแนวคิดประเมินฟรีจนถึงส่งมอบไฟล์ Output และเตรียมตัวก่อนขึ้นสอบ
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="font-mono text-2xl font-extrabold tabular-nums"
                        style={{color: item.accentHex}}
                      >
                        {item.step}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">{item.duration}</span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Transparent Pricing Packages */}
          <section id="pricing" className="mx-auto max-w-[1200px] px-6 py-16">
            <div className="mb-10 max-w-2xl">
              <h2
                className="font-display font-extrabold tracking-tight text-slate-950"
                style={{fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', textWrap: 'balance'}}
              >
                อัตราค่าบริการ (Pricing)
              </h2>
              <p className="mt-3 text-base text-slate-600">
                ราคาชัดเจนตามขอบเขตงานและระดับการศึกษา พร้อมบริการประเมินงานเบื้องต้นฟรีไม่มีค่าใช้จ่าย
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PRICING_PACKAGES.map((pkg) => {
                const isFeatured = Boolean(pkg.featured);
                const pkgLabel = `${pkg.name} (เริ่มต้น ${pkg.price})`;
                const isSelected = selectedPackage === pkgLabel;
                return (
                  <article
                    key={pkg.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-all hover:-translate-y-0.5 ${
                      isSelected
                        ? isFeatured
                          ? 'border-lime-400 bg-slate-900 text-white shadow-xl ring-2 ring-lime-400/50'
                          : 'border-green-500 bg-green-50/75 text-slate-900 shadow-lg ring-2 ring-green-500/30'
                        : isFeatured
                          ? 'border-slate-800 bg-slate-950 text-white shadow-lg'
                          : 'border-slate-200 bg-white text-slate-900 hover:shadow-md'
                    }`}
                    style={{
                      borderTopWidth: '4px',
                      borderTopColor: isSelected ? '#52BD1E' : pkg.accentHex,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-xs font-semibold ${
                            isSelected
                              ? isFeatured
                                ? 'text-lime-300'
                                : 'text-green-700'
                              : isFeatured
                                ? 'text-indigo-300'
                                : 'text-slate-500'
                          }`}
                        >
                          {pkg.audience}
                        </p>
                        {isSelected && (
                          <span
                            className={`text-xs font-bold ${
                              isFeatured ? 'text-lime-300' : 'text-green-700'
                            }`}
                          >
                            กำลังเลือก
                          </span>
                        )}
                      </div>
                      <h3
                        className={`mt-1.5 font-display text-lg font-bold ${
                          isFeatured ? 'text-white' : 'text-slate-950'
                        }`}
                      >
                        {pkg.name}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span
                          className={`text-xs ${
                            isFeatured ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          เริ่มต้นที่
                        </span>
                        <span className="font-mono text-3xl font-extrabold tabular-nums">
                          {pkg.price}
                        </span>
                      </div>

                      <ul className="mt-6 space-y-2.5 border-t border-slate-200/20 pt-5">
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2.5 text-sm leading-snug ${
                              isFeatured ? 'text-slate-200' : 'text-slate-700'
                            }`}
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{color: isFeatured ? '#34D399' : pkg.accentHex}}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectPackage(pkgLabel)}
                      className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 ${
                        isSelected
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : isFeatured
                            ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                            : 'border border-slate-300 bg-white text-slate-900 hover:border-green-600 hover:bg-green-50/70'
                      }`}
                    >
                      {isSelected && <Check className="h-4 w-4 shrink-0" />}
                      {isSelected ? 'เลือกแพ็กเกจนี้แล้ว' : 'เลือกแพ็กเกจนี้'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Section 6: Verified Customer Reviews (Adapted from Client Feedback Showcase) */}
          <section id="reviews" className="border-t border-slate-200 bg-white py-20">
            <div className="mx-auto max-w-[1200px] px-6">
              {/* Review Summary Banner */}
              <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-slate-50/80 p-7 lg:grid-cols-12 lg:p-9">
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold text-green-700">
                    {REVIEW_SUMMARY.subtitle}
                  </p>
                  <h2
                    className="mt-2 font-display font-extrabold tracking-tight text-slate-950"
                    style={{fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', textWrap: 'balance'}}
                  >
                    เสียงจากลูกค้าที่มั่นใจในบริการของเรา
                  </h2>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-4xl font-extrabold text-blue-600 tabular-nums">
                        {REVIEW_SUMMARY.overall.toFixed(1)}
                      </span>
                      <span className="text-sm font-semibold text-slate-500">
                        / {REVIEW_SUMMARY.maxScore}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      {renderStars(REVIEW_SUMMARY.overall)}
                      <span className="text-xs text-slate-500">
                        คะแนนเฉลี่ยจากผู้ใช้งานจริง
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3 Sub-rating Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                  {REVIEW_SUMMARY.categories.map((cat, idx) => {
                    const icons = [
                      <Zap key="zap" className="h-4 w-4 text-blue-600" />,
                      <ShieldCheck key="shield" className="h-4 w-4 text-green-600" />,
                      <Award key="award" className="h-4 w-4 text-orange-600" />,
                    ];
                    return (
                      <div
                        key={cat.label}
                        className="rounded-xl border border-slate-200 bg-white p-4"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          {icons[idx]}
                          <span>{cat.label}</span>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          {renderStars(cat.score)}
                          <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                            {cat.score.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Individual Customer Review Cards */}
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {CUSTOMER_REVIEWS.map((review) => (
                  <article
                    key={review.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-shadow hover:shadow-sm ${
                      review.highlight
                        ? 'border-blue-200 bg-blue-50/40 md:col-span-2 lg:col-span-2'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-bold text-slate-950">{review.author}</div>
                          <div className="mt-0.5 text-xs text-slate-500">
                            <span>{review.date}</span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span>ผู้ว่าจ้างจริง</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-slate-900 tabular-nums">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span>{review.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-700">
                        “{review.comment}”
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Review Footer Trust Bar */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-950 px-6 py-5 text-white">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm">
                  {REVIEW_SUMMARY.pillars.map((pillar) => (
                    <div key={pillar.title}>
                      <span className="font-bold text-lime-400">{pillar.title}</span>
                      <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
                      <span className="text-slate-300">{pillar.detail}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={CONTACT_INFO.fastworkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-white whitespace-nowrap shrink-0"
                >
                  ดูรีวิวเพิ่มเติมบน Fastwork
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </section>

          {/* Section 7: Frequently Asked Questions */}
          <section className="border-t border-slate-200 bg-slate-50 py-18">
            <div className="mx-auto max-w-[920px] px-6">
              <div className="mb-10 text-center">
                <h2
                  className="font-display font-extrabold tracking-tight text-slate-950"
                  style={{fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)', textWrap: 'balance'}}
                >
                  คำถามที่พบบ่อยก่อนเริ่มงาน
                </h2>
                <p className="mt-2.5 text-base text-slate-600">
                  รายละเอียดเกี่ยวกับการปรึกษาฟรี การส่งมอบไฟล์ และความลับของข้อมูลวิจัย
                </p>
              </div>

              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="px-6 py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-1 text-left font-display text-base font-bold text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 rounded-md"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-green-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 pr-8 text-sm leading-relaxed text-slate-600">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 8: Consultation Form & Direct Channels */}
          <section id="contact" className="bg-slate-950 py-20 text-white">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="mb-10 max-w-2xl">
                <h2
                  className="font-display font-extrabold tracking-tight text-white"
                  style={{fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', textWrap: 'balance'}}
                >
                  ติดต่อสอบถามและชมผลงานตัวอย่าง
                </h2>
                <p className="mt-3 text-base text-slate-300">
                  กรอกรายละเอียดเพื่อสร้างข้อความสรุปส่งประเมินงานฟรี หรือติดต่อทีมงานโดยตรงผ่าน LINE, โทรศัพท์, Email และ Fastwork
                </p>
              </div>

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Interactive Consultation Form */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 lg:col-span-7">
                  <form onSubmit={handleSubmitForm} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="consult-name" className="block text-sm font-medium text-slate-200">
                          ชื่อผู้ติดต่อ *
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="เช่น คุณธนา / นัท"
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/40"
                        />
                      </div>

                      <div>
                        <label htmlFor="consult-contact" className="block text-sm font-medium text-slate-200">
                          LINE ID / อีเมล / เบอร์โทร *
                        </label>
                        <input
                          id="consult-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="เช่น line_id หรือ email@domain.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="consult-degree" className="block text-sm font-medium text-slate-200">
                          ระดับงานวิจัย
                        </label>
                        <select
                          id="consult-degree"
                          value={degree}
                          onChange={(e) => setDegree(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/40"
                        >
                          <option>ปริญญาตรี (โครงงาน / รายงานวิจัย)</option>
                          <option>ปริญญาโท (วิทยานิพนธ์ / IS)</option>
                          <option>ปริญญาเอก (ดุษฎีนิพนธ์ / ตีพิมพ์วารสาร)</option>
                          <option>งานวิจัยองค์กร / เอกชน</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="consult-pkg" className="block text-sm font-medium text-slate-200">
                          แพ็กเกจที่สนใจ
                        </label>
                        <select
                          id="consult-pkg"
                          value={selectedPackage}
                          onChange={(e) => setSelectedPackage(e.target.value)}
                          className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm transition-colors focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/40 ${
                            selectedPackage !== 'ปรึกษาฟรีเบื้องต้น'
                              ? 'border-lime-400 bg-green-950/60 font-semibold text-lime-200 ring-2 ring-lime-400/25'
                              : 'border-slate-700 bg-slate-950 text-white'
                          }`}
                        >
                          <option>ปรึกษาฟรีเบื้องต้น</option>
                          {PRICING_PACKAGES.map((pkg) => {
                            const label = `${pkg.name} (เริ่มต้น ${pkg.price})`;
                            return <option key={pkg.id}>{label}</option>;
                          })}
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-medium text-slate-200">
                        ซอฟต์แวร์ที่ต้องการใช้งาน (เลือกได้มากกว่า 1)
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2.5">
                        {['SPSS', 'AMOS', 'EVIEWS', 'STATA', 'ปรับแก้ไขเนื้อหา'].map((sw) => {
                          const checked = selectedSoftware.includes(sw);
                          return (
                            <button
                              key={sw}
                              type="button"
                              onClick={() => handleToggleSoftware(sw)}
                              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 ${
                                checked
                                  ? 'border-green-500 bg-green-600 text-white'
                                  : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                              }`}
                            >
                              {sw}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="consult-details" className="block text-sm font-medium text-slate-200">
                        รายละเอียดงานวิจัย / กำหนดส่ง
                      </label>
                      <textarea
                        id="consult-details"
                        rows={3}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="อธิบายตัวแปรคร่าว ๆ หรือสิ่งที่ต้องการให้ช่วย เช่น ต้องการรัน SEM และเขียนบทที่ 4 ภาษาไทย"
                        className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/40"
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-300">
                      <input
                        type="checkbox"
                        checked={urgent24h}
                        onChange={(e) => setUrgent24h(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-600 bg-slate-950 text-green-600 focus:ring-green-500"
                      />
                      <span>งานเร่งด่วน (ต้องการรับงานภายใน 24 ชั่วโมง)</span>
                    </label>

                    {formError && (
                      <p role="alert" className="text-sm font-medium text-rose-400">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                    >
                      <Send className="h-4 w-4" />
                      สรุปข้อมูลเพื่อส่งปรึกษาทาง LINE / Email
                    </button>
                  </form>

                  {submittedMessage && (
                    <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm font-bold text-emerald-300">
                          พร้อมส่งแล้ว — คัดลอกข้อความด้านล่างไปวางใน LINE หรือ Email ได้ทันที
                        </p>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 whitespace-nowrap shrink-0"
                        >
                          {copiedSummary ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          {copiedSummary ? 'คัดลอกแล้ว' : 'คัดลอกข้อความ'}
                        </button>
                      </div>
                      <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-200">
                        {submittedMessage}
                      </pre>
                    </div>
                  )}
                </div>

                {/* Direct Channels */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                  <div className="space-y-3.5">
                    <a
                      href={CONTACT_INFO.lineHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-green-500"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
                          <MessageSquare className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs text-slate-400">LINE ID (ตอบไวที่สุด)</div>
                          <div className="font-mono text-base font-bold text-white">
                            {CONTACT_INFO.lineId}
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-400" />
                    </a>

                    <a
                      href={CONTACT_INFO.telHref}
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-blue-500"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                          <Phone className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs text-slate-400">โทรศัพท์ปรึกษาโดยตรง</div>
                          <div className="font-mono text-base font-bold text-white tabular-nums">
                            {CONTACT_INFO.telDisplay}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </a>

                    <a
                      href={CONTACT_INFO.emailHref}
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-orange-500"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs text-slate-400">Email</div>
                          <div className="font-mono text-sm font-bold text-white sm:text-base">
                            {CONTACT_INFO.email}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </a>

                    <a
                      href={CONTACT_INFO.fastworkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-indigo-500"
                    >
                      <div>
                        <div className="text-xs text-slate-400">Fastwork Official Profile</div>
                        <div className="mt-0.5 text-sm font-bold text-white sm:text-base">
                          {CONTACT_INFO.fastworkLabel}
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-400" />
                    </a>

                    <a
                      href={CONTACT_INFO.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-blue-500"
                    >
                      <div>
                        <div className="text-xs text-slate-400">Facebook Page (ชมผลงานตัวอย่าง)</div>
                        <div className="mt-0.5 text-sm font-bold text-white sm:text-base">
                          {CONTACT_INFO.facebookLabel}
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-slate-800 bg-slate-950 py-10 text-slate-400">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <img
                  src={BRAND_LOGO}
                  alt="STATSMETHODOLOGY Logo"
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 object-contain shrink-0"
                />
                <span
                  className="font-display text-base font-extrabold tracking-tight"
                  style={{color: '#7CE23D'}}
                >
                  {CONTACT_INFO.brand}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                บริการปรึกษางานวิจัย วิทยานิพนธ์ IS และวิเคราะห์ข้อมูลทางสถิติ SPSS · AMOS · EVIEWS · STATA
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs">
              <a href="#services" className="hover:text-white">บริการ</a>
              <a href="#software" className="hover:text-white">ซอฟต์แวร์สถิติ</a>
              <a href="#pricing" className="hover:text-white">ราคา</a>
              <a href="#reviews" className="hover:text-white">รีวิวลูกค้า</a>
              <a href="#contact" className="hover:text-white">ติดต่อเรา</a>
              <span className="font-mono text-lime-400 tabular-nums">
                ผู้เข้าชมเว็บไซต์ {visitorCount.toLocaleString('en-US')}
              </span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
