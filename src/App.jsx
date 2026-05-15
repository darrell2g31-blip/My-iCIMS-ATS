import { useState, useMemo } from "react";

const COLORS = {
  primary: "#1a3a5c",
  accent: "#0072ce",
  accentLight: "#e6f2ff",
  success: "#1a7a4a",
  successLight: "#e8f7ee",
  warning: "#b45309",
  warningLight: "#fef3cd",
  danger: "#b91c1c",
  dangerLight: "#fee2e2",
  muted: "#6b7280",
  border: "#e5e7eb",
  surface: "#f9fafb",
  white: "#ffffff",
  navy: "#0f2544",
  teal: "#0d7a6b",
  tealLight: "#e0f5f2",
};

const PIPELINE_STAGES = [
  { id: "new", label: "New Application", color: "#6366f1", icon: "📥" },
  { id: "screening", label: "Phone Screen", color: "#0891b2", icon: "📞" },
  { id: "interview1", label: "1st Interview", color: "#0d9488", icon: "🎤" },
  { id: "interview2", label: "2nd Interview", color: "#059669", icon: "👥" },
  { id: "assessment", label: "Assessment", color: "#d97706", icon: "📋" },
  { id: "offer", label: "Offer", color: "#7c3aed", icon: "💼" },
  { id: "hired", label: "Hired", color: "#16a34a", icon: "✅" },
  { id: "rejected", label: "Rejected", color: "#dc2626", icon: "❌" },
];

const INITIAL_JOBS = [
  { id: 1, title: "Senior Software Engineer", dept: "Engineering", location: "Seattle, WA", type: "Full-time", status: "Open", openDate: "2026-03-01", headcount: 2, filled: 0, hiringManager: "Sarah Chen" },
  { id: 2, title: "Product Manager", dept: "Product", location: "Remote", type: "Full-time", status: "Open", openDate: "2026-03-15", headcount: 1, filled: 0, hiringManager: "James Park" },
  { id: 3, title: "UX Designer", dept: "Design", location: "New York, NY", type: "Full-time", status: "Open", openDate: "2026-04-01", headcount: 1, filled: 1, hiringManager: "Maria Lopez" },
  { id: 4, title: "Data Analyst", dept: "Analytics", location: "Chicago, IL", type: "Full-time", status: "Closed", openDate: "2026-01-10", headcount: 2, filled: 2, hiringManager: "Robert Kim" },
  { id: 5, title: "DevOps Engineer", dept: "Engineering", location: "Austin, TX", type: "Full-time", status: "Open", openDate: "2026-04-10", headcount: 1, filled: 0, hiringManager: "Sarah Chen" },
];

const INITIAL_CANDIDATES = [
  { id: 1, name: "Alex Rivera", email: "alex.r@email.com", phone: "206-555-0101", jobId: 1, stage: "interview1", source: "LinkedIn", appliedDate: "2026-04-02", rating: 4, tags: ["Strong Tech", "Leadership"], resumeScore: 87, notes: "Excellent systems design skills, strong FAANG background.", assignedTo: "Sarah Chen", location: "Seattle, WA", experience: "8 years", lastActivity: "2026-05-01" },
  { id: 2, name: "Jordan Kim", email: "jordan.k@email.com", phone: "312-555-0202", jobId: 1, stage: "screening", source: "Indeed", appliedDate: "2026-04-05", rating: 3, tags: ["Backend"], resumeScore: 72, notes: "Good fundamentals, needs review on system design.", assignedTo: "Sarah Chen", location: "Chicago, IL", experience: "5 years", lastActivity: "2026-04-28" },
  { id: 3, name: "Morgan Lee", email: "morgan.l@email.com", phone: "415-555-0303", jobId: 2, stage: "interview2", source: "Referral", appliedDate: "2026-03-20", rating: 5, tags: ["Top Talent", "PM Expert"], resumeScore: 94, notes: "Exceptional candidate, strong product sense.", assignedTo: "James Park", location: "San Francisco, CA", experience: "7 years", lastActivity: "2026-05-05" },
  { id: 4, name: "Taylor Smith", email: "taylor.s@email.com", phone: "503-555-0404", jobId: 1, stage: "offer", source: "Company Site", appliedDate: "2026-03-18", rating: 5, tags: ["Top Talent", "Strong Tech"], resumeScore: 91, notes: "Ready for offer — salary expectations aligned.", assignedTo: "Sarah Chen", location: "Portland, OR", experience: "10 years", lastActivity: "2026-05-10" },
  { id: 5, name: "Casey Johnson", email: "casey.j@email.com", phone: "213-555-0505", jobId: 3, stage: "hired", source: "LinkedIn", appliedDate: "2026-03-25", rating: 5, tags: ["Creative", "Top Talent"], resumeScore: 89, notes: "Hired! Start date June 1.", assignedTo: "Maria Lopez", location: "Los Angeles, CA", experience: "6 years", lastActivity: "2026-05-08" },
  { id: 6, name: "Riley Davis", email: "riley.d@email.com", phone: "646-555-0606", jobId: 2, stage: "new", source: "Glassdoor", appliedDate: "2026-05-01", rating: 0, tags: [], resumeScore: 68, notes: "", assignedTo: "James Park", location: "New York, NY", experience: "4 years", lastActivity: "2026-05-01" },
  { id: 7, name: "Avery Martinez", email: "avery.m@email.com", phone: "512-555-0707", jobId: 5, stage: "interview1", source: "Referral", appliedDate: "2026-04-15", rating: 4, tags: ["DevOps", "Cloud"], resumeScore: 83, notes: "Strong AWS/GCP experience.", assignedTo: "Sarah Chen", location: "Austin, TX", experience: "6 years", lastActivity: "2026-05-03" },
  { id: 8, name: "Quinn Thompson", email: "quinn.t@email.com", phone: "702-555-0808", jobId: 1, stage: "rejected", source: "Indeed", appliedDate: "2026-04-10", rating: 2, tags: [], resumeScore: 51, notes: "Not a fit at this time.", assignedTo: "Sarah Chen", location: "Las Vegas, NV", experience: "2 years", lastActivity: "2026-04-20" },
];

const ACTIVITY_LOG = [
  { id: 1, candidateId: 4, type: "status", text: "Stage moved to Offer", user: "Sarah Chen", date: "2026-05-10", icon: "💼" },
  { id: 2, candidateId: 3, type: "interview", text: "2nd Interview scheduled for May 15", user: "James Park", date: "2026-05-05", icon: "📅" },
  { id: 3, candidateId: 5, type: "hired", text: "Offer accepted — start June 1", user: "Maria Lopez", date: "2026-05-08", icon: "🎉" },
  { id: 4, candidateId: 1, type: "note", text: "Great performance in technical round", user: "Sarah Chen", date: "2026-05-01", icon: "📝" },
  { id: 5, candidateId: 7, type: "interview", text: "1st Interview completed — positive feedback", user: "Sarah Chen", date: "2026-05-03", icon: "✅" },
];

export default function ATSPlatform() {
  const [view, setView] = useState("dashboard");
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [pipelineJob, setPipelineJob] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStage, setFilterStage] = useState("all");
  const [filterJob, setFilterJob] = useState("all");
  const [showAddCandidate, setShowAddCandidate] = useState(false);
  const [showAddJob, setShowAddJob] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportSent, setReportSent] = useState(false);
  const [newCandidate, setNewCandidate] = useState({ name: "", email: "", phone: "", jobId: 1, stage: "new", source: "LinkedIn", experience: "", location: "" });
  const [newJob, setNewJob] = useState({ title: "", dept: "", location: "", type: "Full-time", headcount: 1, hiringManager: "" });
  const [reportForm, setReportForm] = useState({ type: "pipeline", email: "", format: "PDF", dateRange: "30" });
  const [activityLog, setActivityLog] = useState(ACTIVITY_LOG);

  const filteredCandidates = useMemo(() => {
    return candidates.filter(c => {
      const matchSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStage = filterStage === "all" || c.stage === filterStage;
      const matchJob = filterJob === "all" || c.jobId === parseInt(filterJob);
      return matchSearch && matchStage && matchJob;
    });
  }, [candidates, searchQuery, filterStage, filterJob]);

  const pipelineCandidates = useMemo(() => candidates.filter(c => c.jobId === pipelineJob), [candidates, pipelineJob]);

  const metrics = useMemo(() => {
    const total = candidates.length;
    const hired = candidates.filter(c => c.stage === "hired").length;
    const active = candidates.filter(c => !["hired", "rejected"].includes(c.stage)).length;
    const openJobs = jobs.filter(j => j.status === "Open").length;
    const avgScore = Math.round(candidates.reduce((s, c) => s + c.resumeScore, 0) / total);
    const bySource = candidates.reduce((acc, c) => { acc[c.source] = (acc[c.source] || 0) + 1; return acc; }, {});
    const byStage = PIPELINE_STAGES.map(s => ({ ...s, count: candidates.filter(c => c.stage === s.id).length }));
    const timeToFill = 24;
    const offerAcceptRate = 85;
    return { total, hired, active, openJobs, avgScore, bySource, byStage, timeToFill, offerAcceptRate };
  }, [candidates, jobs]);

  const moveStage = (candidateId, newStage) => {
    setCandidates(prev => prev.map(c => c.id === candidateId ? { ...c, stage: newStage, lastActivity: new Date().toISOString().split("T")[0] } : c));
    const cand = candidates.find(c => c.id === candidateId);
    const stage = PIPELINE_STAGES.find(s => s.id === newStage);
    setActivityLog(prev => [{ id: Date.now(), candidateId, type: "status", text: `Stage moved to ${stage?.label}`, user: "You", date: new Date().toISOString().split("T")[0], icon: stage?.icon || "📌" }, ...prev]);
  };

  const addCandidate = () => {
    const id = Date.now();
    setCandidates(prev => [...prev, { ...newCandidate, id, jobId: parseInt(newCandidate.jobId), rating: 0, tags: [], resumeScore: Math.floor(Math.random() * 30) + 60, notes: "", assignedTo: "You", appliedDate: new Date().toISOString().split("T")[0], lastActivity: new Date().toISOString().split("T")[0] }]);
    setShowAddCandidate(false);
    setNewCandidate({ name: "", email: "", phone: "", jobId: 1, stage: "new", source: "LinkedIn", experience: "", location: "" });
  };

  const addJob = () => {
    const id = Date.now();
    setJobs(prev => [...prev, { ...newJob, id, status: "Open", openDate: new Date().toISOString().split("T")[0], filled: 0, headcount: parseInt(newJob.headcount) }]);
    setShowAddJob(false);
    setNewJob({ title: "", dept: "", location: "", type: "Full-time", headcount: 1, hiringManager: "" });
  };

  const sendReport = () => {
    setReportSent(true);
    setTimeout(() => { setReportSent(false); setShowReportModal(false); }, 2500);
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "pipeline", label: "Pipeline", icon: "🔄" },
    { id: "candidates", label: "Candidates", icon: "👤" },
    { id: "jobs", label: "Job Reqs", icon: "📋" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "reports", label: "Reports", icon: "📄" },
  ];

  const getJob = (id) => jobs.find(j => j.id === id);
  const getStageMeta = (id) => PIPELINE_STAGES.find(s => s.id === id);

  const ratingStars = (r, set) => (
    <div style={{ display: "flex", gap: 2 }}>
      {[1,2,3,4,5].map(n => (
        <span key={n} onClick={() => set && set(n)} style={{ cursor: set ? "pointer" : "default", color: n <= r ? "#f59e0b" : "#d1d5db", fontSize: 16 }}>★</span>
      ))}
    </div>
  );

  const Badge = ({ label, color = COLORS.accent, bg }) => (
    <span style={{ background: bg || color + "18", color, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, letterSpacing: 0.3 }}>{label}</span>
  );

  const Card = ({ children, style = {} }) => (
    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "1.25rem", ...style }}>{children}</div>
  );

  const MetricCard = ({ label, value, sub, color = COLORS.accent }) => (
    <div style={{ background: COLORS.surface, borderRadius: 10, padding: "1rem 1.25rem", border: `1px solid ${COLORS.border}` }}>
      <div style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>{sub}</div>}
    </div>
  );

  const StageChip = ({ stage }) => {
    const s = getStageMeta(stage);
    return <span style={{ background: s?.color + "18", color: s?.color, fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20 }}>{s?.icon} {s?.label}</span>;
  };

  // ─── Candidate Detail Panel ───────────────────────────────────────────────
  if (selectedCandidate) {
    const c = candidates.find(x => x.id === selectedCandidate);
    const job = getJob(c.jobId);
    const logs = activityLog.filter(a => a.candidateId === c.id);
    return (
      <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: COLORS.surface, minHeight: "100vh", color: "#111" }}>
        <div style={{ background: COLORS.navy, color: "#fff", padding: "12px 24px", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setSelectedCandidate(null)} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "#fff", borderRadius: 6, padding: "6px 14px", cursor: "pointer", fontSize: 13 }}>← Back</button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>{c.name}</span>
          <StageChip stage={c.stage} />
          <span style={{ marginLeft: "auto", fontSize: 13, opacity: 0.7 }}>Last activity: {c.lastActivity}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20, padding: 24, maxWidth: 1100, margin: "0 auto" }}>
          {/* Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Card>
              <div style={{ textAlign: "center", padding: "12px 0 8px" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: COLORS.accentLight, color: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, margin: "0 auto 10px" }}>{c.name.split(" ").map(n => n[0]).join("")}</div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{c.name}</div>
                <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 2 }}>{c.experience} experience</div>
                <div style={{ marginTop: 8 }}>{ratingStars(c.rating, (r) => setCandidates(prev => prev.map(x => x.id === c.id ? { ...x, rating: r } : x)))}</div>
              </div>
              <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "12px 0" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
                <div><span style={{ color: COLORS.muted }}>📧 </span>{c.email}</div>
                <div><span style={{ color: COLORS.muted }}>📱 </span>{c.phone}</div>
                <div><span style={{ color: COLORS.muted }}>📍 </span>{c.location}</div>
                <div><span style={{ color: COLORS.muted }}>🏢 </span>{job?.title}</div>
                <div><span style={{ color: COLORS.muted }}>🔗 </span>Source: {c.source}</div>
                <div><span style={{ color: COLORS.muted }}>📅 </span>Applied: {c.appliedDate}</div>
              </div>
              <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "12px 0" }} />
              <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 6 }}>Resume Score</div>
              <div style={{ background: COLORS.surface, borderRadius: 6, height: 8, overflow: "hidden" }}>
                <div style={{ background: c.resumeScore >= 80 ? COLORS.success : c.resumeScore >= 60 ? "#f59e0b" : COLORS.danger, width: `${c.resumeScore}%`, height: "100%", borderRadius: 6 }} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: c.resumeScore >= 80 ? COLORS.success : "#f59e0b", marginTop: 4 }}>{c.resumeScore}%</div>
            </Card>
            <Card>
              <div style={{ fontWeight: 600, marginBottom: 12 }}>Move Stage</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {PIPELINE_STAGES.filter(s => s.id !== c.stage).map(s => (
                  <button key={s.id} onClick={() => { moveStage(c.id, s.id); setSelectedCandidate(null); }}
                    style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", cursor: "pointer", textAlign: "left", fontSize: 13, display: "flex", alignItems: "center", gap: 8, color: "#111" }}>
                    <span>{s.icon}</span><span>{s.label}</span>
                  </button>
                ))}
              </div>
            </Card>
          </div>
          {/* Right */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Card>
              <div style={{ fontWeight: 600, marginBottom: 12 }}>Candidate Notes</div>
              <textarea value={c.notes} onChange={e => setCandidates(prev => prev.map(x => x.id === c.id ? { ...x, notes: e.target.value } : x))}
                style={{ width: "100%", minHeight: 80, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: 10, fontSize: 13, resize: "vertical", fontFamily: "inherit" }} placeholder="Add notes..." />
            </Card>
            <Card>
              <div style={{ fontWeight: 600, marginBottom: 12 }}>Interview Process</div>
              <div style={{ display: "flex", gap: 0, position: "relative" }}>
                {PIPELINE_STAGES.slice(0, 7).map((s, i) => {
                  const stageIndex = PIPELINE_STAGES.findIndex(x => x.id === c.stage);
                  const done = i < stageIndex;
                  const current = i === stageIndex;
                  return (
                    <div key={s.id} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                      {i < 6 && <div style={{ position: "absolute", top: 14, left: "50%", width: "100%", height: 2, background: done ? s.color : COLORS.border }} />}
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: done || current ? s.color : COLORS.border, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", fontSize: 12, position: "relative", zIndex: 1, border: current ? `3px solid ${s.color}40` : "none" }}>
                        {done ? "✓" : i + 1}
                      </div>
                      <div style={{ fontSize: 10, marginTop: 4, color: current ? s.color : COLORS.muted, fontWeight: current ? 700 : 400 }}>{s.label.split(" ")[0]}</div>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card>
              <div style={{ fontWeight: 600, marginBottom: 12 }}>Activity Log</div>
              {logs.length === 0 && <div style={{ color: COLORS.muted, fontSize: 13 }}>No activity yet.</div>}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {logs.map(log => (
                  <div key={log.id} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 18 }}>{log.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{log.text}</div>
                      <div style={{ fontSize: 11, color: COLORS.muted }}>{log.user} · {log.date}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <input id="note-input" style={{ flex: 1, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "6px 10px", fontSize: 13, fontFamily: "inherit" }} placeholder="Add activity note..." />
                <button onClick={() => {
                  const val = document.getElementById("note-input").value;
                  if (val) { setActivityLog(prev => [{ id: Date.now(), candidateId: c.id, type: "note", text: val, user: "You", date: new Date().toISOString().split("T")[0], icon: "📝" }, ...prev]); document.getElementById("note-input").value = ""; }
                }} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 6, padding: "6px 14px", cursor: "pointer", fontSize: 13 }}>Log</button>
              </div>
            </Card>
            <Card>
              <div style={{ fontWeight: 600, marginBottom: 12 }}>Tags</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                {c.tags.map(t => <Badge key={t} label={t} />)}
                {c.tags.length === 0 && <span style={{ fontSize: 13, color: COLORS.muted }}>No tags</span>}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input id="tag-input" style={{ flex: 1, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "5px 10px", fontSize: 13, fontFamily: "inherit" }} placeholder="Add tag..." />
                <button onClick={() => {
                  const val = document.getElementById("tag-input").value.trim();
                  if (val) { setCandidates(prev => prev.map(x => x.id === c.id ? { ...x, tags: [...x.tags, val] } : x)); document.getElementById("tag-input").value = ""; }
                }} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "5px 12px", cursor: "pointer", fontSize: 13 }}>Add</button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // ─── Main App ─────────────────────────────────────────────────────────────
  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", display: "flex", height: "100vh", background: COLORS.surface, color: "#111", minWidth: 900 }}>
      {/* Sidebar */}
      <div style={{ width: 200, background: COLORS.navy, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 17, letterSpacing: -0.5 }}>TalentFlow</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 2 }}>ATS Platform</div>
        </div>
        <nav style={{ padding: "12px 8px", flex: 1 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setView(item.id)}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 7, border: "none", cursor: "pointer", marginBottom: 2, fontSize: 13, fontWeight: view === item.id ? 600 : 400,
                background: view === item.id ? "rgba(255,255,255,0.15)" : "transparent", color: view === item.id ? "#fff" : "rgba(255,255,255,0.65)" }}>
              <span>{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>YO</div>
            <div>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>You</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>HR Admin</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
        {/* Topbar */}
        <div style={{ background: COLORS.white, borderBottom: `1px solid ${COLORS.border}`, padding: "12px 24px", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <div style={{ flex: 1, fontWeight: 700, fontSize: 16, color: COLORS.navy }}>
            {navItems.find(n => n.id === view)?.icon} {navItems.find(n => n.id === view)?.label}
          </div>
          <button onClick={() => setShowAddCandidate(true)} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 7, padding: "7px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Add Candidate</button>
          <button onClick={() => setShowAddJob(true)} style={{ background: COLORS.white, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "7px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ New Req</button>
          <button onClick={() => setShowReportModal(true)} style={{ background: COLORS.white, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "7px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>📤 Send Report</button>
        </div>

        <div style={{ flex: 1, padding: 24, overflow: "auto" }}>

          {/* ─── DASHBOARD ─────────────────────────────────────────── */}
          {view === "dashboard" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                <MetricCard label="Total Candidates" value={metrics.total} sub="All time" color={COLORS.accent} />
                <MetricCard label="Active in Pipeline" value={metrics.active} sub="Currently processing" color={COLORS.teal} />
                <MetricCard label="Hired (All Time)" value={metrics.hired} sub="Successful placements" color={COLORS.success} />
                <MetricCard label="Open Requisitions" value={metrics.openJobs} sub="Across all departments" color="#7c3aed" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Pipeline Overview</div>
                  {metrics.byStage.map(s => (
                    <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ width: 120, fontSize: 12, color: COLORS.muted, flexShrink: 0 }}>{s.icon} {s.label}</span>
                      <div style={{ flex: 1, background: COLORS.surface, borderRadius: 4, height: 10, overflow: "hidden" }}>
                        <div style={{ background: s.color, width: `${(s.count / metrics.total) * 100}%`, height: "100%", borderRadius: 4 }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: s.color, width: 20, textAlign: "right" }}>{s.count}</span>
                    </div>
                  ))}
                </Card>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Source Breakdown</div>
                  {Object.entries(metrics.bySource).map(([src, cnt]) => {
                    const pct = Math.round((cnt / metrics.total) * 100);
                    return (
                      <div key={src} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <span style={{ width: 110, fontSize: 12, color: COLORS.muted, flexShrink: 0 }}>{src}</span>
                        <div style={{ flex: 1, background: COLORS.surface, borderRadius: 4, height: 10, overflow: "hidden" }}>
                          <div style={{ background: COLORS.accent, width: `${pct}%`, height: "100%", borderRadius: 4 }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, width: 36, textAlign: "right", color: COLORS.muted }}>{pct}%</span>
                      </div>
                    );
                  })}
                </Card>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Key Metrics</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div style={{ textAlign: "center", padding: "12px", background: COLORS.surface, borderRadius: 8 }}>
                      <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.accent }}>{metrics.timeToFill}d</div>
                      <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>Avg. Time to Fill</div>
                    </div>
                    <div style={{ textAlign: "center", padding: "12px", background: COLORS.surface, borderRadius: 8 }}>
                      <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.success }}>{metrics.offerAcceptRate}%</div>
                      <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>Offer Accept Rate</div>
                    </div>
                    <div style={{ textAlign: "center", padding: "12px", background: COLORS.surface, borderRadius: 8 }}>
                      <div style={{ fontSize: 28, fontWeight: 700, color: "#7c3aed" }}>{metrics.avgScore}%</div>
                      <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>Avg Resume Score</div>
                    </div>
                    <div style={{ textAlign: "center", padding: "12px", background: COLORS.surface, borderRadius: 8 }}>
                      <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.warning }}>{Math.round((metrics.hired / metrics.total) * 100)}%</div>
                      <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>Hire Rate</div>
                    </div>
                  </div>
                </Card>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Recent Activity</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {activityLog.slice(0, 5).map(log => {
                      const cand = candidates.find(c => c.id === log.candidateId);
                      return (
                        <div key={log.id} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                          <span style={{ fontSize: 16 }}>{log.icon}</span>
                          <div>
                            <div style={{ fontSize: 13 }}><strong>{cand?.name}</strong>: {log.text}</div>
                            <div style={{ fontSize: 11, color: COLORS.muted }}>{log.user} · {log.date}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* ─── PIPELINE ──────────────────────────────────────────── */}
          {view === "pipeline" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <label style={{ fontSize: 13, color: COLORS.muted, fontWeight: 600 }}>Viewing pipeline for:</label>
                <select value={pipelineJob} onChange={e => setPipelineJob(parseInt(e.target.value))}
                  style={{ border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "6px 12px", fontSize: 13, background: COLORS.white }}>
                  {jobs.filter(j => j.status === "Open").map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
                </select>
              </div>
              <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
                {PIPELINE_STAGES.map(stage => {
                  const stageCands = pipelineCandidates.filter(c => c.stage === stage.id);
                  return (
                    <div key={stage.id} style={{ minWidth: 190, flexShrink: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                        <span>{stage.icon}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: stage.color }}>{stage.label}</span>
                        <span style={{ marginLeft: "auto", background: stage.color + "20", color: stage.color, borderRadius: 12, fontSize: 11, fontWeight: 700, padding: "1px 8px" }}>{stageCands.length}</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {stageCands.map(c => (
                          <div key={c.id} onClick={() => setSelectedCandidate(c.id)}
                            style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 12px", cursor: "pointer", borderLeft: `3px solid ${stage.color}` }}>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                            <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{getJob(c.jobId)?.dept}</div>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
                              {ratingStars(c.rating)}
                              <span style={{ fontSize: 11, color: COLORS.muted }}>{c.resumeScore}%</span>
                            </div>
                            {c.tags.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>{c.tags.slice(0,2).map(t => <Badge key={t} label={t} />)}</div>}
                          </div>
                        ))}
                        {stageCands.length === 0 && (
                          <div style={{ background: COLORS.surface, border: `1px dashed ${COLORS.border}`, borderRadius: 8, padding: "16px 12px", textAlign: "center", fontSize: 12, color: COLORS.muted }}>Empty</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ─── CANDIDATES ────────────────────────────────────────── */}
          {view === "candidates" && (
            <div>
              <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="🔍 Search candidates..." style={{ border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "8px 14px", fontSize: 13, flex: 1, minWidth: 200 }} />
                <select value={filterStage} onChange={e => setFilterStage(e.target.value)} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "8px 12px", fontSize: 13, background: COLORS.white }}>
                  <option value="all">All Stages</option>
                  {PIPELINE_STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                <select value={filterJob} onChange={e => setFilterJob(e.target.value)} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "8px 12px", fontSize: 13, background: COLORS.white }}>
                  <option value="all">All Jobs</option>
                  {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
                </select>
              </div>
              <Card style={{ padding: 0 }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: COLORS.surface }}>
                      {["Candidate", "Position", "Stage", "Source", "Applied", "Score", "Rating", "Action"].map(h => (
                        <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 0.5, borderBottom: `1px solid ${COLORS.border}` }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCandidates.map(c => (
                      <tr key={c.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                        <td style={{ padding: "10px 14px" }}>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</div>
                          <div style={{ fontSize: 12, color: COLORS.muted }}>{c.email}</div>
                        </td>
                        <td style={{ padding: "10px 14px", fontSize: 13 }}>{getJob(c.jobId)?.title}</td>
                        <td style={{ padding: "10px 14px" }}><StageChip stage={c.stage} /></td>
                        <td style={{ padding: "10px 14px", fontSize: 13, color: COLORS.muted }}>{c.source}</td>
                        <td style={{ padding: "10px 14px", fontSize: 13, color: COLORS.muted }}>{c.appliedDate}</td>
                        <td style={{ padding: "10px 14px" }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: c.resumeScore >= 80 ? COLORS.success : c.resumeScore >= 60 ? "#f59e0b" : COLORS.danger }}>{c.resumeScore}%</span>
                        </td>
                        <td style={{ padding: "10px 14px" }}>{ratingStars(c.rating)}</td>
                        <td style={{ padding: "10px 14px" }}>
                          <button onClick={() => setSelectedCandidate(c.id)} style={{ background: COLORS.accentLight, color: COLORS.accent, border: "none", borderRadius: 5, padding: "5px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredCandidates.length === 0 && (
                  <div style={{ textAlign: "center", padding: 40, color: COLORS.muted, fontSize: 14 }}>No candidates match your filters.</div>
                )}
              </Card>
            </div>
          )}

          {/* ─── JOB REQS ──────────────────────────────────────────── */}
          {view === "jobs" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
                {jobs.map(job => {
                  const jobCands = candidates.filter(c => c.jobId === job.id);
                  const activeCount = jobCands.filter(c => !["hired", "rejected"].includes(c.stage)).length;
                  return (
                    <Card key={job.id} style={{ cursor: "pointer", borderLeft: `4px solid ${job.status === "Open" ? COLORS.accent : COLORS.muted}` }} >
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.navy }}>{job.title}</div>
                          <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>{job.dept} · {job.location}</div>
                        </div>
                        <Badge label={job.status} color={job.status === "Open" ? COLORS.success : COLORS.muted} />
                      </div>
                      <div style={{ display: "flex", gap: 16, fontSize: 12, color: COLORS.muted, marginBottom: 12 }}>
                        <span>📅 {job.openDate}</span>
                        <span>👤 {job.hiringManager}</span>
                        <span>📋 {job.type}</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                        <div style={{ textAlign: "center", padding: "8px", background: COLORS.surface, borderRadius: 6 }}>
                          <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.accent }}>{jobCands.length}</div>
                          <div style={{ fontSize: 10, color: COLORS.muted }}>Applicants</div>
                        </div>
                        <div style={{ textAlign: "center", padding: "8px", background: COLORS.surface, borderRadius: 6 }}>
                          <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.teal }}>{activeCount}</div>
                          <div style={{ fontSize: 10, color: COLORS.muted }}>Active</div>
                        </div>
                        <div style={{ textAlign: "center", padding: "8px", background: COLORS.surface, borderRadius: 6 }}>
                          <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.success }}>{job.filled}/{job.headcount}</div>
                          <div style={{ fontSize: 10, color: COLORS.muted }}>Filled</div>
                        </div>
                      </div>
                      <button onClick={() => { setPipelineJob(job.id); setView("pipeline"); }}
                        style={{ marginTop: 12, width: "100%", background: COLORS.accentLight, color: COLORS.accent, border: "none", borderRadius: 6, padding: "7px 0", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>View Pipeline →</button>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* ─── ANALYTICS ─────────────────────────────────────────── */}
          {view === "analytics" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                <MetricCard label="Time to Fill (Avg)" value="24d" sub="Industry avg: 36d" color={COLORS.success} />
                <MetricCard label="Offer Accept Rate" value="85%" sub="+5% vs last quarter" color={COLORS.accent} />
                <MetricCard label="Cost Per Hire" value="$3,240" sub="Down 12% YoY" color={COLORS.teal} />
                <MetricCard label="Diversity Score" value="74%" sub="Across all openings" color="#7c3aed" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Hiring Funnel Conversion</div>
                  {[
                    { label: "Applied", count: 48, pct: 100 },
                    { label: "Screened", count: 31, pct: 65 },
                    { label: "Interviewed", count: 18, pct: 38 },
                    { label: "Assessed", count: 10, pct: 21 },
                    { label: "Offered", count: 6, pct: 13 },
                    { label: "Hired", count: 5, pct: 10 },
                  ].map(r => (
                    <div key={r.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ width: 80, fontSize: 12, color: COLORS.muted }}>{r.label}</span>
                      <div style={{ flex: 1, background: COLORS.surface, borderRadius: 4, height: 18, overflow: "hidden", position: "relative" }}>
                        <div style={{ background: COLORS.accent, width: `${r.pct}%`, height: "100%", borderRadius: 4 }} />
                        <span style={{ position: "absolute", left: 8, top: 2, fontSize: 11, fontWeight: 600, color: r.pct > 30 ? "#fff" : COLORS.accent }}>{r.count}</span>
                      </div>
                      <span style={{ fontSize: 12, color: COLORS.muted, width: 36 }}>{r.pct}%</span>
                    </div>
                  ))}
                </Card>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Applications by Department</div>
                  {[
                    { dept: "Engineering", count: 24, color: COLORS.accent },
                    { dept: "Product", count: 10, color: "#7c3aed" },
                    { dept: "Design", count: 7, color: COLORS.teal },
                    { dept: "Analytics", count: 5, color: "#f59e0b" },
                    { dept: "Marketing", count: 2, color: COLORS.danger },
                  ].map(d => (
                    <div key={d.dept} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                      <span style={{ flex: 1, fontSize: 13 }}>{d.dept}</span>
                      <div style={{ width: 120, background: COLORS.surface, borderRadius: 4, height: 8, overflow: "hidden" }}>
                        <div style={{ background: d.color, width: `${(d.count / 24) * 100}%`, height: "100%", borderRadius: 4 }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: d.color, width: 20 }}>{d.count}</span>
                    </div>
                  ))}
                </Card>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Monthly Hiring Trend</div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
                    {[{ m: "Jan", h: 2 }, { m: "Feb", h: 3 }, { m: "Mar", h: 1 }, { m: "Apr", h: 4 }, { m: "May", h: 5 }].map(d => (
                      <div key={d.m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                        <div style={{ background: COLORS.accent, width: "70%", height: d.h * 20, borderRadius: "3px 3px 0 0", minHeight: 8 }} />
                        <div style={{ fontSize: 11, color: COLORS.muted }}>{d.m}</div>
                        <div style={{ fontSize: 11, fontWeight: 600 }}>{d.h}</div>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card>
                  <div style={{ fontWeight: 700, marginBottom: 14, color: COLORS.navy }}>Top Candidate Sources</div>
                  {Object.entries(metrics.bySource).sort((a, b) => b[1] - a[1]).map(([src, cnt], i) => (
                    <div key={src} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ width: 18, height: 18, borderRadius: "50%", background: [COLORS.accent, COLORS.teal, "#7c3aed", "#f59e0b"][i % 4], display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                      <span style={{ flex: 1, fontSize: 13 }}>{src}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.muted }}>{cnt} candidates</span>
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          )}

          {/* ─── REPORTS ───────────────────────────────────────────── */}
          {view === "reports" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
                {[
                  { name: "Pipeline Status Report", desc: "Full breakdown of all candidates by stage, job, and recruiter.", icon: "🔄", tag: "Weekly" },
                  { name: "Time-to-Fill Analysis", desc: "Days from requisition open to hire for each position.", icon: "⏱️", tag: "Monthly" },
                  { name: "Source Effectiveness", desc: "Which channels drive the most qualified candidates.", icon: "📡", tag: "Monthly" },
                  { name: "Diversity & Inclusion", desc: "EEO data and diversity metrics across all requisitions.", icon: "🌐", tag: "Quarterly" },
                  { name: "Offer & Acceptance Report", desc: "Offer rates, acceptance rates, and decline reasons.", icon: "📝", tag: "Monthly" },
                  { name: "Recruiter Performance", desc: "Activity metrics by recruiter — interviews, hires, time in stage.", icon: "👥", tag: "Monthly" },
                ].map(r => (
                  <Card key={r.name}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: 24 }}>{r.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.navy }}>{r.name}</div>
                        <Badge label={r.tag} color={COLORS.muted} />
                      </div>
                    </div>
                    <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 12 }}>{r.desc}</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => setShowReportModal(true)} style={{ flex: 1, background: COLORS.accent, color: "#fff", border: "none", borderRadius: 6, padding: "7px 0", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>📤 Send Report</button>
                      <button style={{ flex: 1, background: COLORS.surface, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 0", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>⬇ Download</button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── ADD CANDIDATE MODAL ───────────────────────────────────── */}
      {showAddCandidate && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: COLORS.white, borderRadius: 12, padding: 28, width: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.navy, marginBottom: 20 }}>Add New Candidate</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[["Full Name", "name"], ["Email", "email"], ["Phone", "phone"], ["Location", "location"], ["Experience", "experience"]].map(([label, key]) => (
                <div key={key}>
                  <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>{label}</label>
                  <input value={newCandidate[key]} onChange={e => setNewCandidate(p => ({ ...p, [key]: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" }} />
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Job Requisition</label>
                  <select value={newCandidate.jobId} onChange={e => setNewCandidate(p => ({ ...p, jobId: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, background: COLORS.white }}>
                    {jobs.filter(j => j.status === "Open").map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Source</label>
                  <select value={newCandidate.source} onChange={e => setNewCandidate(p => ({ ...p, source: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, background: COLORS.white }}>
                    {["LinkedIn", "Indeed", "Referral", "Company Site", "Glassdoor"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={addCandidate} disabled={!newCandidate.name || !newCandidate.email} style={{ flex: 1, background: newCandidate.name && newCandidate.email ? COLORS.accent : COLORS.border, color: "#fff", border: "none", borderRadius: 7, padding: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Add Candidate</button>
              <button onClick={() => setShowAddCandidate(false)} style={{ flex: 1, background: COLORS.surface, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ─── ADD JOB MODAL ─────────────────────────────────────────── */}
      {showAddJob && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: COLORS.white, borderRadius: 12, padding: 28, width: 440, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.navy, marginBottom: 20 }}>New Job Requisition</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[["Job Title", "title"], ["Department", "dept"], ["Location", "location"], ["Hiring Manager", "hiringManager"]].map(([label, key]) => (
                <div key={key}>
                  <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>{label}</label>
                  <input value={newJob[key]} onChange={e => setNewJob(p => ({ ...p, [key]: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" }} />
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Job Type</label>
                  <select value={newJob.type} onChange={e => setNewJob(p => ({ ...p, type: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, background: COLORS.white }}>
                    {["Full-time", "Part-time", "Contract", "Internship"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Headcount</label>
                  <input type="number" min="1" value={newJob.headcount} onChange={e => setNewJob(p => ({ ...p, headcount: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" }} />
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={addJob} disabled={!newJob.title} style={{ flex: 1, background: newJob.title ? COLORS.accent : COLORS.border, color: "#fff", border: "none", borderRadius: 7, padding: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Create Requisition</button>
              <button onClick={() => setShowAddJob(false)} style={{ flex: 1, background: COLORS.surface, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ─── SEND REPORT MODAL ─────────────────────────────────────── */}
      {showReportModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: COLORS.white, borderRadius: 12, padding: 28, width: 420, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            {reportSent ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.success }}>Report Sent!</div>
                <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 6 }}>Your report has been sent to {reportForm.email}</div>
              </div>
            ) : (
              <>
                <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.navy, marginBottom: 20 }}>📤 Send Report</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Report Type</label>
                    <select value={reportForm.type} onChange={e => setReportForm(p => ({ ...p, type: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, background: COLORS.white }}>
                      <option value="pipeline">Pipeline Status Report</option>
                      <option value="ttf">Time-to-Fill Analysis</option>
                      <option value="source">Source Effectiveness</option>
                      <option value="diversity">Diversity & Inclusion</option>
                      <option value="offer">Offer & Acceptance Report</option>
                      <option value="recruiter">Recruiter Performance</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Recipient Email</label>
                    <input value={reportForm.email} onChange={e => setReportForm(p => ({ ...p, email: e.target.value }))} placeholder="email@company.com" style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Format</label>
                      <select value={reportForm.format} onChange={e => setReportForm(p => ({ ...p, format: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, background: COLORS.white }}>
                        <option>PDF</option><option>Excel</option><option>CSV</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 4 }}>Date Range</label>
                      <select value={reportForm.dateRange} onChange={e => setReportForm(p => ({ ...p, dateRange: e.target.value }))} style={{ width: "100%", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 12px", fontSize: 13, background: COLORS.white }}>
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 90 days</option>
                        <option value="365">Last year</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                  <button onClick={sendReport} disabled={!reportForm.email} style={{ flex: 1, background: reportForm.email ? COLORS.accent : COLORS.border, color: "#fff", border: "none", borderRadius: 7, padding: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Send Report</button>
                  <button onClick={() => setShowReportModal(false)} style={{ flex: 1, background: COLORS.surface, color: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Cancel</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
