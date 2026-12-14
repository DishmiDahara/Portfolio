import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bug,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Copy,
  Download,
  FileSearch,
  FileText,
  PlayCircle,
  Search,
  Server,
  Target,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  apiTestingDemonstration,
  automationDemonstration,
  bvaExample,
  epExample,
  qaCaseStudy,
  sampleBugReport,
  sampleTestCases,
  stlcPhases,
} from '../data/qaData';
import { EASE, SectionHeading } from './fx';

type TabId = 'test-cases' | 'bug-report' | 'case-study' | 'stlc' | 'automation';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'test-cases', label: 'Test Cases', icon: <ClipboardList size={15} /> },
  { id: 'bug-report', label: 'Defect Report', icon: <Bug size={15} /> },
  { id: 'case-study', label: 'Case Study', icon: <FileText size={15} /> },
  { id: 'stlc', label: 'STLC & BVA', icon: <Target size={15} /> },
  { id: 'automation', label: 'API & Selenium', icon: <Terminal size={15} /> },
];

const PHASE_ICONS: Record<string, React.ReactNode> = {
  FileSearch: <FileSearch size={18} />,
  Target: <Target size={18} />,
  ClipboardList: <ClipboardList size={18} />,
  Server: <Server size={18} />,
  PlayCircle: <PlayCircle size={18} />,
  CheckCheck: <CheckCheck size={18} />,
};

export default function QAShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>('test-cases');
  const [testSearch, setTestSearch] = useState('');
  const [selectedModule, setSelectedModule] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>('TC-MS-004');
  const [copiedCode, setCopiedCode] = useState(false);

  const modules = ['All', 'Authentication', 'Mood Tracker', 'Counselling Booking', 'API Endpoint', 'Responsive UI'];

  const filtered = sampleTestCases.filter((tc) => {
    const matchMod = selectedModule === 'All' || tc.module.toLowerCase().includes(selectedModule.toLowerCase());
    const q = testSearch.toLowerCase();
    const matchSearch =
      tc.id.toLowerCase().includes(q) || tc.scenario.toLowerCase().includes(q) || tc.type.toLowerCase().includes(q);
    return matchMod && matchSearch;
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <>
      <SectionHeading
        kicker="QA Methodology · Illustrative Samples"
        title="Quality Engineering Lab"
        aside={
          <p className="max-w-xs text-sm text-mist">
            Academic &amp; illustrative QA workflow samples demonstrating STLC, BVA/EP, defect logging, Postman checks, and Selenium WebDriver syntax.
          </p>
        }
      />

      {/* Tab rail */}
      <div className="rail gutter mb-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="QA Engineering artifacts">
        {TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(t.id)}
              className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-wider transition sm:text-sm ${
                active ? 'text-ink' : 'text-mist hover:text-bone'
              }`}
            >
              {active && <motion.span layoutId="qa-tab-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.45, ease: EASE }} />}
              <span className="relative">{t.icon}</span>
              <span className="relative whitespace-nowrap">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="gutter">
        <AnimatePresence mode="wait">
          {activeTab === 'test-cases' && (
            <motion.div
              key="test-cases"
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: EASE }}
              className="space-y-4"
            >
              {/* Search & filter bar */}
              <div className="flex flex-col gap-4 rounded-2xl bg-ink-2 p-4 ring-1 ring-white/10 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1 lg:max-w-sm">
                  <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-smoke" />
                  <input
                    type="text"
                    value={testSearch}
                    onChange={(e) => setTestSearch(e.target.value)}
                    placeholder="Search ID, scenario, or technique..."
                    aria-label="Search test cases"
                    className="w-full rounded-lg border border-white/10 bg-ink py-2 pl-10 pr-4 text-sm text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {modules.map((mod) => (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => setSelectedModule(mod)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                        selectedModule === mod ? 'bg-crimson text-white' : 'bg-white/[0.05] text-mist hover:bg-white/10 hover:text-bone'
                      }`}
                    >
                      {mod}
                    </button>
                  ))}
                  <a
                    href="/Dishmi_QA_Test_Cases.pdf"
                    download="Dishmi_QA_Test_Cases.pdf"
                    data-cursor="link"
                    className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-bone px-3.5 py-1 text-xs font-bold text-ink transition hover:bg-white"
                  >
                    <Download size={13} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>

              {/* Test cases table */}
              <div className="overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.02] text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">
                        <th className="px-4 py-3.5">Test ID</th>
                        <th className="px-4 py-3.5">Module</th>
                        <th className="px-4 py-3.5">Scenario</th>
                        <th className="px-4 py-3.5">Technique</th>
                        <th className="px-4 py-3.5">Status</th>
                        <th className="px-4 py-3.5">Severity</th>
                        <th className="px-4 py-3.5 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {filtered.map((tc) => {
                        const open = expandedId === tc.id;
                        return (
                          <React.Fragment key={tc.id}>
                            <tr
                              onClick={() => setExpandedId(open ? null : tc.id)}
                              className={`cursor-pointer transition hover:bg-white/[0.03] ${open ? 'bg-white/[0.04]' : ''}`}
                            >
                              <td className="px-4 py-3.5 font-mono text-xs text-crimson-2">{tc.id}</td>
                              <td className="px-4 py-3.5 text-xs font-medium text-mist">{tc.module}</td>
                              <td className="px-4 py-3.5 font-medium text-bone">{tc.scenario}</td>
                              <td className="px-4 py-3.5">
                                <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-mist">{tc.type}</span>
                              </td>
                              <td className="px-4 py-3.5">
                                {tc.status === 'Pass' ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#46e3a8]/15 px-2.5 py-0.5 text-xs font-semibold text-[#46e3a8]">
                                    <CheckCircle2 size={12} /> Pass
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-crimson/20 px-2.5 py-0.5 text-xs font-semibold text-crimson-2">
                                    <XCircle size={12} /> Fail
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3.5 text-xs font-semibold text-mist">{tc.severity}</td>
                              <td className="px-4 py-3.5 text-right text-mist">
                                {open ? <ChevronUp size={16} className="inline" /> : <ChevronDown size={16} className="inline" />}
                              </td>
                            </tr>
                            {open && (
                              <tr className="bg-ink/70">
                                <td colSpan={7} className="p-4 sm:p-6">
                                  <div className="grid gap-6 md:grid-cols-3">
                                    <div className="space-y-3">
                                      <div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Preconditions</p>
                                        <p className="mt-1 text-xs leading-relaxed text-mist">{tc.preconditions}</p>
                                      </div>
                                      <div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Test Data</p>
                                        <code className="mt-1 block rounded-lg bg-white/[0.04] p-2.5 text-xs text-bone">{tc.testData}</code>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Execution Steps</p>
                                      <ol className="mt-1 space-y-1.5 text-xs leading-relaxed text-bone/85">
                                        {tc.testSteps.map((s) => (
                                          <li key={s}>{s}</li>
                                        ))}
                                      </ol>
                                    </div>
                                    <div className="space-y-3">
                                      <div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Expected Result</p>
                                        <p className="mt-1 text-xs leading-relaxed text-[#46e3a8]/90">{tc.expectedResult}</p>
                                      </div>
                                      <div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">Actual Result</p>
                                        <p className={`mt-1 text-xs leading-relaxed ${tc.status === 'Fail' ? 'text-crimson-2' : 'text-bone/85'}`}>
                                          {tc.actualResult}
                                        </p>
                                      </div>
                                      {tc.defectId && (
                                        <button
                                          type="button"
                                          onClick={() => setActiveTab('bug-report')}
                                          className="inline-flex items-center gap-1.5 rounded-full bg-crimson/20 px-3 py-1 text-xs font-semibold text-crimson-2 ring-1 ring-crimson-2/40 transition hover:bg-crimson/30"
                                        >
                                          <Bug size={13} /> Inspect {tc.defectId} ↗
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-smoke">
                  <span>Showing {filtered.length} of {sampleTestCases.length} demonstration test cases</span>
                  <span className="font-semibold text-mist">Pass Rate: 83.3% · 1 Critical Defect Caught</span>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'bug-report' && (
            <motion.div
              key="bug-report"
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: EASE }}
              className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson/20 px-3 py-1 text-xs font-bold text-crimson-2">
                      <Bug size={13} /> {sampleBugReport.defectId}
                    </span>
                    <span className="text-xs text-mist">{sampleBugReport.project}</span>
                  </div>
                  <h3 className="font-display text-3xl tracking-wide text-bone sm:text-4xl">{sampleBugReport.title}</h3>
                </div>
                <span className="rounded-full border border-[#ffb547]/40 bg-[#ffb547]/10 px-3 py-1 text-xs font-semibold text-[#ffb547]">
                  {sampleBugReport.status}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { l: 'Module', v: sampleBugReport.module },
                  { l: 'Severity / Priority', v: `${sampleBugReport.severity} / ${sampleBugReport.priority}` },
                  { l: 'Environment', v: sampleBugReport.environment },
                  { l: 'Endpoint', v: sampleBugReport.testedUrl },
                ].map((m) => (
                  <div key={m.l} className="rounded-xl bg-ink p-3.5 ring-1 ring-white/[0.07]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">{m.l}</p>
                    <p className="mt-1 text-xs font-medium text-bone">{m.v}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Summary</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-bone/85">{sampleBugReport.summary}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Steps to Reproduce</h4>
                    <ol className="mt-2 space-y-2">
                      {sampleBugReport.stepsToReproduce.map((step, i) => (
                        <li key={step} className="flex gap-3 text-sm text-mist">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-bone">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-[#46e3a8]/25 bg-[#46e3a8]/[0.05] p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#46e3a8]">
                      <CheckCircle2 size={14} /> Expected Behavior
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-bone/85">{sampleBugReport.expectedResult}</pre>
                  </div>
                  <div className="rounded-xl border border-crimson-2/30 bg-crimson/[0.06] p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-crimson-2">
                      <XCircle size={14} /> Actual Behavior
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-bone/85">{sampleBugReport.actualResult}</pre>
                  </div>
                  <div className="rounded-xl bg-ink p-4 ring-1 ring-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-mist">QA Suggested Fix</p>
                    <pre className="mt-2 whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#4cc9ff]">{sampleBugReport.suggestedFix}</pre>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'case-study' && (
            <motion.div
              key="case-study"
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: EASE }}
              className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10 sm:p-8"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">STLC 6-Stage Case Study</p>
              <h3 className="mt-1 font-display text-3xl tracking-wide text-bone sm:text-4xl">{qaCaseStudy.title}</h3>
              <p className="mt-1 text-xs text-mist">
                {qaCaseStudy.systemTested} · {qaCaseStudy.scope}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {qaCaseStudy.phases.map((p) => (
                  <div key={p.step} className="flex flex-col rounded-xl bg-ink p-5 ring-1 ring-white/10">
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-crimson/20 font-display text-lg text-crimson-2">
                        {p.step}
                      </span>
                      <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-mist">{p.badge}</span>
                    </div>
                    <h4 className="mt-4 text-sm font-semibold text-bone">{p.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-mist">{p.details}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'stlc' && (
            <motion.div
              key="stlc"
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: EASE }}
              className="space-y-8"
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stlcPhases.map((p, idx) => (
                  <div key={p.phase} className="flex flex-col rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-crimson/15 text-crimson-2">
                        {PHASE_ICONS[p.icon]}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">Phase 0{idx + 1}</span>
                    </div>
                    <h4 className="mt-4 text-base font-semibold text-bone">{p.phase}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-mist">{p.description}</p>
                    <p className="mt-auto pt-4 text-[11px] text-bone/75">
                      <span className="font-semibold text-crimson-2">Deliverables: </span>
                      {p.deliverables}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">Boundary Value Analysis (BVA)</span>
                  <h4 className="mt-1 font-display text-2xl text-bone">{bvaExample.field}</h4>
                  <p className="mt-1 text-xs text-mist">{bvaExample.boundaries}</p>
                  <div className="mt-4 space-y-2">
                    {bvaExample.testValues.map((tv) => (
                      <div key={tv.value} className="flex items-center justify-between gap-2 rounded-lg bg-ink px-3 py-2 text-xs ring-1 ring-white/[0.06]">
                        <code className="rounded bg-white/10 px-2 py-0.5 font-mono text-bone">{tv.value}</code>
                        <span className="text-mist">{tv.type}</span>
                        <span className={tv.expected === 'Accepted' ? 'font-semibold text-[#46e3a8]' : 'font-semibold text-crimson-2'}>
                          {tv.expected}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#4cc9ff]">Equivalence Partitioning (EP)</span>
                  <h4 className="mt-1 font-display text-2xl text-bone">{epExample.field}</h4>
                  <div className="mt-4 space-y-3">
                    {epExample.partitions.map((part) => (
                      <div key={part.class} className="rounded-lg bg-ink p-3.5 ring-1 ring-white/[0.06]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-bone">{part.class}</span>
                          <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[10px] text-mist">{part.type}</span>
                        </div>
                        <p className="mt-1.5 text-xs text-mist">
                          Sample <code className="text-[#4cc9ff]">{part.exampleVal}</code> → {part.expected}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'automation' && (
            <motion.div
              key="automation"
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: EASE }}
              className="grid gap-6 lg:grid-cols-2"
            >
              <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#ffb547]">Postman Runner</span>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-mist">REST Verification</span>
                </div>
                <h3 className="mt-1 font-display text-3xl text-bone">{apiTestingDemonstration.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-mist">{apiTestingDemonstration.description}</p>
                <div className="mt-5 space-y-4">
                  {apiTestingDemonstration.endpoints.map((ep) => (
                    <div key={ep.endpoint} className="rounded-xl bg-ink p-4 ring-1 ring-white/[0.07]">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded bg-crimson/20 px-2 py-0.5 font-mono font-bold text-crimson-2">{ep.method}</span>
                        <code className="font-mono text-bone">{ep.endpoint}</code>
                        <span className="ml-auto text-[11px] text-[#46e3a8]">{ep.expectedStatus}</span>
                      </div>
                      <p className="mt-2 text-xs text-mist">{ep.purpose}</p>
                      <pre className="mt-3 overflow-x-auto rounded-lg bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-bone/85">
                        <code>{ep.scriptSnippet}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#46e3a8]">Java + Selenium</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(automationDemonstration.codeSnippet)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-bone transition hover:border-bone"
                  >
                    <Copy size={12} /> {copiedCode ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <h3 className="mt-1 font-display text-3xl text-bone">{automationDemonstration.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-mist">{automationDemonstration.description}</p>
                <pre className="mt-5 overflow-x-auto rounded-xl bg-black/60 p-4 font-mono text-[11px] leading-relaxed text-[#46e3a8]/90 ring-1 ring-white/[0.06]">
                  <code>{automationDemonstration.codeSnippet}</code>
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
