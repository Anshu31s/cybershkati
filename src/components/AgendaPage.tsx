"use client";

import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  HardDrive,
  MonitorPlay,
  Radio,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Target,
  Terminal,
  UsersRound,
  Zap,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { PROGRAM_DATA } from '../data/programData';
import { AGENDA_SESSIONS, formatSessionDate, getDayType } from '../data/agendaSessions';
import { SPEAKERS } from '../data/speakers';

const agendaWeeks = [
  {
    week: 'Week 01',
    badge: 'Days 1 — 7',
    title: 'Foundations, Recon & Digital Forensics',
    summary: 'Hardware & disk acquisition, FTK Imager, file carving & evidence preservation.',
    icon: HardDrive,
    accent: 'cyan',
    topics: [
      'Lab setup: write blockers, hashing & forensic workstation hygiene',
      'Disk image acquisition with FTK Imager & dd + hash verification (MD5 / SHA-256)',
      'File carving, deleted artifact recovery & signature analysis',
      'Windows Registry, Event Logs & browser artifact forensics',
      'Chain of custody, documentation & forensic reporting standards',
    ],
    tools: ['FTK Imager', 'Autopsy', 'Volatility 3 Preview', 'Wireshark'],
    outcome: 'Create forensically sound images and produce a court-ready chain-of-custody report.',
    tracks: ['Track 1 · Digital Forensics'],
  },
  {
    week: 'Week 02',
    badge: 'Days 8 — 14',
    title: 'Offensive Security, Ethical Hacking & OSINT',
    summary: 'Network packet sniffing, Metasploit exploitation, Burp Suite & dark web intelligence.',
    icon: ShieldAlert,
    accent: 'amber',
    topics: [
      'Reconnaissance, Nmap / Masscan scanning & service enumeration',
      'OWASP Top 10 hands-on exploitation in lab web apps',
      'Metasploit payloads, Burp Suite interception & privilege escalation',
      'OSINT: Google dorking, Shodan / Censys & SOCMINT workflows',
      'Dark web & Tor reconnaissance with Maltego / SpiderFoot',
    ],
    tools: ['Kali Linux', 'Burp Suite', 'Nmap', 'Maltego', 'Metasploit'],
    outcome: 'Execute a scoped pentest workflow and deliver an executive vulnerability report.',
    tracks: ['Track 2 · Ethical Hacking', 'Track 3 · OSINT'],
  },
  {
    week: 'Week 03',
    badge: 'Days 15 — 21',
    title: 'SOC Defense, Threat Hunting & Mobile Forensics',
    summary: 'Splunk SIEM, Wazuh telemetry, MITRE ATT&CK mapping & Android extractions.',
    icon: Radio,
    accent: 'violet',
    topics: [
      'SIEM architecture: log ingestion, parsing & Splunk / Wazuh dashboards',
      'Detection engineering with Sigma & Yara rules',
      'MITRE ATT&CK mapping, alert triage & SOC playbooks',
      'EDR telemetry, Suricata IDS & C2 beacon detection',
      'Android / iOS logical & physical extraction + messenger artifact parsing',
    ],
    tools: ['Splunk', 'Wazuh', 'Elastic Security', 'MOBILedit', 'Suricata'],
    outcome: 'Triage live alerts, map adversary techniques and contain a simulated breach.',
    tracks: ['Track 4 · Network & Mobile Forensics', 'Track 5 · SOC Monitoring'],
  },
  {
    week: 'Week 04',
    badge: 'Days 22 — 28',
    title: 'DPDP Act 2023, Cyber Law & Capstone Project',
    summary: 'Data privacy compliance audit, Section 65B certification & final internship evaluation.',
    icon: Scale,
    accent: 'emerald',
    topics: [
      'DPDP Act 2023 principles, fiduciary / principal roles & consent architecture',
      'DPIA, cross-border transfer controls & penalty mitigation strategies',
      'IT Act 2000 (43, 66, 66C/D, 67) & BSA / Evidence Act §65B certification',
      'Cyber fraud MOs (UPI, SIM swap, phishing), FIR drafting & evidence handover',
      'Capstone: end-to-end investigation, audit memo & expert witness presentation',
    ],
    tools: ['DPIA Templates', 'Sec 65B Kit', 'OneTrust Concepts', 'Legal Case Datasets'],
    outcome: 'Deliver a DPDP compliance audit and defend findings in a capstone viva.',
    tracks: ['Track 6 · DPDP Act', 'Track 7 · Cyber Law'],
  },
];

const dailyRhythm = [
  { time: 'Evening · Live', title: 'Instructor-led session', detail: '90–120 min interactive lecture + live demo and Q&A' },
  { time: 'Post-session', title: 'Guided hands-on lab', detail: 'Cloud lab tasks with step-by-step walkthroughs and artifacts' },
  { time: 'Weekend', title: 'Case workshop & AMA', detail: 'Extended investigations, mentor AMA and capstone check-ins' },
];

const atGlance = [
  { value: '28 Days', label: 'Live cohort', sublabel: '4 progressive weeks', icon: Clock },
  { value: 'Online', label: 'Live & interactive', sublabel: 'Evening sessions + recordings', icon: MonitorPlay },
  { value: '7 Tracks', label: 'Integrated curriculum', sublabel: 'Forensics to Cyber Law', icon: ShieldCheck },
  { value: 'Capstone', label: 'Certificate + QR', sublabel: 'Evaluation & viva', icon: Award },
];

export default function AgendaPage({ onOpenRegister, onNavigate }) {
  const [activeTab, setActiveTab] = useState<'current' | 'old'>('current');
  return (
    <main className="flex-1 overflow-hidden bg-[#05070d] text-slate-100">
      {/* Hero */}
      <ScrollReveal>
        <section className="relative isolate overflow-hidden border-b border-slate-800/80 bg-[#06162a] pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 cyber-grid opacity-40" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-[32rem] w-[32rem] rounded-full bg-sky-600/10 blur-[100px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[100px]" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(14,165,233,.10),transparent_55%)]" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-4xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-sky-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.7)]" />
                Winter Internship 2026 · 28-Day Agenda
                <span className="hidden sm:inline text-slate-500">|</span>
                <span className="inline-flex items-center gap-1.5 text-sky-300"><Calendar className="h-3.5 w-3.5" />{PROGRAM_DATA.registrationCloses} deadline</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
                The <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">28-Day</span> Learning Agenda
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                A dedicated, week-by-week breakdown of the Winter Internship. Each week builds on the last — from forensic foundations to live SOC defense and India&apos;s new DPDP &amp; cyber law framework.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(6,182,212,.35)] transition hover:from-cyan-400 hover:to-indigo-500 active:scale-95"
                >
                  Register for cohort <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/internships/winter-2026')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-white/[0.03] px-6 py-3.5 text-sm font-bold text-slate-100 transition hover:border-sky-500/40 hover:bg-sky-500/10 active:scale-95"
                >
                  View full program
                </button>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {atGlance.map(({ value, label, sublabel, icon: Icon }) => (
                  <div key={value} className="rounded-xl border border-slate-800 bg-[#0b1220]/80 p-4 backdrop-blur">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      <Icon className="h-3.5 w-3.5 text-sky-400" /> {label}
                    </div>
                    <div className="mt-2 text-lg font-extrabold text-white">{value}</div>
                    <div className="text-xs font-medium text-slate-400">{sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Speaker Sessions — grid view for PC/laptop/tablet, stacked on mobile */}
      <ScrollReveal>
        <section aria-labelledby="speaker-agenda-heading" className="relative bg-[#03060d] py-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 cyber-grid opacity-20" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
                <Calendar className="h-3.5 w-3.5" /> Live speaker agenda
              </div>
              <h2 id="speaker-agenda-heading" className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {activeTab === 'current' ? (
                  <>
                    Learn from <span className="text-sky-400">{AGENDA_SESSIONS.length} Expert</span> Sessions
                  </>
                ) : (
                  <>
                    <span className="text-sky-400">{SPEAKERS.length} Previous</span> Speakers
                  </>
                )}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                {activeTab === 'current'
                  ? 'Winter 2026 live sessions from the XLS roster — Kargil veterans to DSPs, OSINT & DPDP specialists. All ONLINE with recordings.'
                  : 'Archive of previous cohorts and guest experts — defence veterans, CISOs and researchers who have mentored past programmes.'}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 font-semibold text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> Weekend &amp; Weekday batches
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> ONLINE — Live
                </span>
              </div>

              {/* Toggle Current vs Old */}
              <div className="mt-7 flex justify-center">
                <div className="inline-flex rounded-full border border-slate-800 bg-[#0b1220] p-1 shadow-inner">
                  <button
                    type="button"
                    onClick={() => setActiveTab('current')}
                    aria-pressed={activeTab === 'current'}
                    className={`rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${activeTab === 'current' ? 'bg-sky-500 text-white shadow-[0_4px_18px_rgba(14,165,233,.35)]' : 'text-slate-400 hover:text-white'}`}
                  >
                    Current · Winter 2026
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('old')}
                    aria-pressed={activeTab === 'old'}
                    className={`rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${activeTab === 'old' ? 'bg-indigo-600 text-white shadow-[0_4px_18px_rgba(99,102,241,.35)]' : 'text-slate-400 hover:text-white'}`}
                  >
                    Previous Speakers
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                {activeTab === 'current' ? `${AGENDA_SESSIONS.length} sessions from XLS` : `${SPEAKERS.length} speakers from previous cohorts`}
              </p>
            </div>

            {/* Toggle grids */}
            {activeTab === 'current' ? (
              <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                {AGENDA_SESSIONS.map((session) => {
                  const dayType = getDayType(session.date);
                  const formatted = formatSessionDate(session.date);
                  const initials = session.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase())
                    .join('');
                  const bio = session.role?.trim() || 'No bio available';
                  const topicLabel = session.topic?.trim() && session.topic.trim() !== '.' ? session.topic.trim() : 'No topic specified';
                  return (
                    <article
                      key={session.id}
                      className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0b1220] shadow-[0_8px_30px_rgba(0,0,0,.25)] transition hover:border-sky-500/30 hover:bg-[#0e1a33] border-l-4 border-l-indigo-600"
                    >
                      <div className="flex items-start gap-3 p-4 sm:p-5">
                        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-700 bg-[#121f3a] sm:h-12 sm:w-12">
                          {session.image ? (
                            <img
                            src={session.image}
                            alt={session.name}
                            className="h-full w-full object-cover object-[center_20%]"
                            loading="lazy"
                            onError={(e) => {
                              const t = e.currentTarget as HTMLImageElement;
                              t.style.display = 'none';
                              const p = t.parentElement;
                              if (p && !p.dataset.fallback) {
                                p.dataset.fallback = '1';
                                p.innerHTML = `<div class="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-600/30 to-indigo-600/30 text-xs font-black tracking-wide text-sky-200">${initials}</div>`;
                              }
                            }}
                          />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-600/30 to-indigo-600/30 text-xs font-black tracking-wide text-sky-200">
                              {initials}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-[14px] font-extrabold leading-tight text-white sm:text-[15px]" title={session.name}>
                            {session.name}
                          </h3>
                          <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-5 text-indigo-400 sm:text-[13px]" title={topicLabel}>
                            {topicLabel}
                          </p>
                        </div>
                      </div>
                      <div className="flex-1 px-4 pb-3 sm:px-5">
                        <p className="line-clamp-3 text-xs leading-5 text-slate-400 sm:text-[13px] sm:leading-5">{bio}</p>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800/80 bg-slate-900/50 px-4 py-3 text-xs sm:px-5">
                        <span className="inline-flex items-center gap-1.5 truncate font-semibold text-slate-300" title={formatted}>
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-indigo-400" /> {formatted}
                        </span>
                        <span
                          className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${dayType === 'WEEKEND' ? 'border-slate-700 bg-slate-900 text-slate-300' : 'border-slate-700 bg-slate-800/70 text-slate-300'}`}
                        >
                          {dayType}
                        </span>
                        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-300">
                          <span className="h-1 w-1 rounded-full bg-emerald-400" /> ONLINE
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                {SPEAKERS.map((speaker) => {
                  const initials = speaker.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase())
                    .join('');
                  return (
                    <article
                      key={speaker.name}
                      className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0b1220] shadow-[0_8px_30px_rgba(0,0,0,.25)] transition hover:border-indigo-500/30 hover:bg-[#0e1a33] border-l-4 border-l-slate-700"
                    >
                      <div className="flex items-start gap-3 p-4 sm:p-5">
                        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-700 bg-[#121f3a] sm:h-12 sm:w-12">
                          <img
                            src={speaker.image}
                            alt={speaker.name}
                            className="h-full w-full object-cover object-[center_30%]"
                            loading="lazy"
                            onError={(e) => {
                              const t = e.currentTarget;
                              t.style.display = 'none';
                              const p = t.parentElement;
                              if (p) p.innerHTML = `<div class="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-700/50 to-slate-800 text-xs font-black text-slate-300">${initials}</div>`;
                            }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-[14px] font-extrabold leading-tight text-white sm:text-[15px]" title={speaker.name}>
                            {speaker.name}
                          </h3>
                          <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-5 text-slate-400 sm:text-[13px]" title={speaker.bio}>
                            {speaker.bio}
                          </p>
                        </div>
                      </div>
                      <div className="flex-1 px-4 pb-3 sm:px-5">
                        <p className="line-clamp-3 text-xs leading-5 text-slate-500 sm:text-[13px] sm:leading-5">{speaker.bio}</p>
                      </div>
                      <div className="mt-3 flex items-center gap-2 border-t border-slate-800/80 bg-slate-900/50 px-4 py-3 text-xs sm:px-5">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                        <span className="truncate font-semibold text-slate-400">Previous Cohort · Expert Speaker</span>
                        <span className="ml-auto inline-flex shrink-0 items-center rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-300">
                          Archive
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <p className="mt-6 text-center text-xs leading-6 text-slate-500">
              {activeTab === 'current'
                ? 'Dates as per official Winter 2026 roster (Dec 10, 2026 — Jan 12, 2027). Lab days without a listed speaker are hands-on practice & capstone clinics.'
                : 'Previous speakers archive — experts from past cohorts (46 speakers).'}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Timeline */}
      <ScrollReveal>
        <section aria-labelledby="agenda-timeline-heading" className="relative bg-[#070b14] py-14 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 cyber-grid opacity-20" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-cyan-300">
                <Terminal className="h-3.5 w-3.5" /> Week-by-week roadmap
              </div>
              <h2 id="agenda-timeline-heading" className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Your 28 Days, <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">Structured</span>
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                Four intensive weeks. Daily live sessions, hands-on cloud labs, and weekend case workshops — ending with a capstone investigation and certificate viva.
              </p>
            </div>

            <div className="relative mt-12 space-y-6 sm:space-y-8">
              {/* Vertical line - desktop */}
              <div aria-hidden="true" className="pointer-events-none absolute left-4 top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-cyan-500/40 via-sky-500/20 to-transparent sm:left-1/2 sm:block" />

              {agendaWeeks.map((w, idx) => {
                const Icon = w.icon;
                const isEven = idx % 2 === 1;
                return (
                  <div key={w.week} className={`relative grid gap-6 sm:grid-cols-2 sm:gap-8 ${isEven ? 'sm:[&>*:first-child]:order-2' : ''}`}>
                    {/* Connector dot */}
                    <div aria-hidden="true" className="absolute left-4 top-8 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-cyan-400 bg-[#070b14] shadow-[0_0_12px_rgba(34,211,238,.6)] sm:left-1/2 sm:block" />

                    {/* Week header card */}
                    <div className={`relative overflow-hidden rounded-2xl border bg-[#0b1220] p-6 shadow-xl shadow-black/20 ${w.accent === 'amber' ? 'border-amber-500/30' : w.accent === 'violet' ? 'border-violet-500/30' : w.accent === 'emerald' ? 'border-emerald-500/30' : 'border-slate-800 hover:border-cyan-500/30'} transition-colors`}>
                      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/10 to-transparent blur-2xl" />
                      <div className="relative">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-2.5 py-1 text-[11px] font-bold font-mono text-black">
                            {w.week}
                          </span>
                          <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-mono text-cyan-300">{w.badge}</span>
                        </div>

                        <div className="mt-4 flex items-start gap-3">
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${w.accent === 'amber' ? 'border-amber-500/30 bg-amber-500/10 text-amber-300' : w.accent === 'violet' ? 'border-violet-500/30 bg-violet-500/10 text-violet-300' : w.accent === 'emerald' ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'}`}>
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="text-lg font-extrabold leading-snug text-white">{w.title}</h3>
                            <p className="mt-1.5 text-sm leading-6 text-slate-400">{w.summary}</p>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {w.tracks.map((t) => (
                            <span key={t} className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-300">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Detail card */}
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur hover:border-slate-700 transition-colors">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-400">What you&apos;ll practice</p>
                      <ul className="mt-3 space-y-2.5">
                        {w.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2.5 text-sm leading-6 text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {w.tools.map((tool) => (
                          <span key={tool} className="rounded bg-slate-950 px-2 py-1 text-[11px] font-mono text-slate-400 border border-slate-800">{tool}</span>
                        ))}
                      </div>

                      <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3">
                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-300"><Target className="h-3.5 w-3.5" /> Weekly outcome</div>
                        <p className="mt-1.5 text-sm leading-6 text-slate-300">{w.outcome}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Daily rhythm + practical info */}
      <ScrollReveal>
        <section className="border-y border-slate-800 bg-[#06162a] py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
                <Clock className="h-3.5 w-3.5" /> Daily rhythm
              </div>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Designed for students &amp; working learners</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Live evening sessions avoid college hours, with recordings available within 24 hours. Every session is paired with a practical lab you can run in the browser — no high-end hardware needed.
              </p>

              <div className="mt-6 space-y-3">
                {dailyRhythm.map(({ time, title, detail }) => (
                  <div key={title} className="flex gap-4 rounded-xl border border-slate-800 bg-[#0b1220] p-4">
                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 sm:flex">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400">{time}</div>
                      <div className="text-sm font-bold text-white">{title}</div>
                      <div className="text-sm leading-6 text-slate-400">{detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b1220] p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">At a glance · logistics</h3>
              <dl className="mt-6 space-y-4 text-sm">
                {PROGRAM_DATA.detailsTable.map((item) => (
                  <div key={item.category} className="flex justify-between gap-4 border-b border-slate-800/80 pb-4 last:border-0 last:pb-0">
                    <dt className="font-semibold text-slate-400">{item.category}</dt>
                    <dd className="max-w-[60%] text-right font-bold text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-100">
                <span className="font-bold text-amber-300">Note:</span> You gain exposure to <strong>all 7 tracks</strong> in the 28 days — no single-track selection needed. New DPDP &amp; Cyber Law modules are integrated in Week 04.
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button type="button" onClick={onOpenRegister} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500">
                  Register now <ArrowRight className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => onNavigate('/speakers')} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-white/[0.03] px-5 py-3 text-sm font-bold text-white transition hover:border-sky-400/40">
                  <UsersRound className="h-4 w-4" /> Meet mentors
                </button>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Cross-links */}
      <ScrollReveal>
        <section className="bg-[#070b14] py-12 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl border border-sky-500/20 bg-gradient-to-br from-[#0b2542] to-[#07172b] px-6 py-8 text-center sm:px-10 md:flex-row md:text-left">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-400">Ready to start?</p>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">Secure your Winter 2026 seat.</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">Registrations close {PROGRAM_DATA.registrationCloses}. Explore tracks, review the agenda, and register online in under 2 minutes.</p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <button type="button" onClick={onOpenRegister} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500">Register now <ArrowRight className="h-4 w-4" /></button>
              <button type="button" onClick={() => onNavigate('/internships/winter-2026')} className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-3 text-sm font-bold text-slate-100 transition hover:border-sky-400/50">Program details</button>
            </div>
          </div>

          <div className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-center gap-4 px-5 text-xs text-slate-500 sm:px-8">
            <span className="inline-flex items-center gap-1.5"><FileCheck2 className="h-4 w-4 text-emerald-400" /> QR-verifiable certificate</span>
            <span className="inline-flex items-center gap-1.5"><Search className="h-4 w-4 text-sky-400" /> Recordings within 24h</span>
            <span className="inline-flex items-center gap-1.5"><Scale className="h-4 w-4 text-amber-300" /> DPDP &amp; Cyber Law included</span>
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-cyan-400" /> Mentor-led labs</span>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
}
