import React, { useMemo, useState, useRef } from "react";

/**
 * AIFeaturesPage – pixel-perfect-ish clone of the screenshots:
 * - Hero with gradient brain icon + subtitle + two tabs
 * - Two-column section: Upload dropzone (left) and Library (right)
 * - Premium upsell block
 * - Results panel with accordion (Short/Long/Key Takeaways)
 *
 * Notes:
 * - This is a pure UI scaffold; wire up real actions where marked.
 * - No external UI libs needed; everything is styled inline.
 */

export default function AIFeaturesPage() {
  return (
    <div style={sx.page}>
      <Hero />
      <MainPanels />
      <SummaryResults />
      <FooterSpacer />
    </div>
  );
}

/* ───────────────────────────────── NAV ───────────────────────────────── */





/* ──────────────────────────────── HERO ──────────────────────────────── */

function Hero() {
  return (
    <section style={sx.heroWrap}>
      <div style={sx.hero}>
        <GradientCircle>
          <BrainIcon />
        </GradientCircle>

        <h1 style={sx.heroTitle}>AI‑Powered Reading Experience</h1>
        <p style={sx.heroSubtitle}>
          Transform your reading with artificial intelligence. Get instant
          summaries, mood‑based recommendations, and personalized insights.
        </p>

        <div style={{ marginTop: 8 }}>
          <Badge>Premium Feature</Badge>
        </div>

        <Tabs
          tabs={[
            { key: "summaries", label: "Summarize Books" },
            { key: "moods", label: "Mood Recommendations" },
          ]}
          defaultKey="summaries"
        />
      </div>
    </section>
  );
}

/* ────────────────────────────── MAIN PANELS ─────────────────────────── */

function MainPanels() {
  return (
    <section style={sx.mainPanels}>
      <div style={sx.columns}>
        <UploadCard />
        <LibraryCard />
      </div>
    </section>
  );
}

function UploadCard() {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const inputRef = useRef(null);

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer?.files?.[0];
    if (f) setFileName(f.name);
  };

  const onFilePick = (e) => {
    const f = e.target.files?.[0];
    if (f) setFileName(f.name);
  };

  return (
    <Card title="AI Book Summarization" icon={<BookSparkIcon />}>
      <p style={sx.muted}>
        Upload any PDF or select from your purchased books to get instant
        AI‑generated summaries.
      </p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        style={{
          ...sx.dropzone,
          ...(isDragging ? sx.dropzoneActive : null),
        }}
      >
        <div style={{ fontSize: 56, lineHeight: 1 }} aria-hidden>
          ⤴
        </div>
        <div style={{ fontWeight: 600, marginTop: 6 }}>Upload New PDF</div>
        <div style={sx.mutedSmall}>
          Drag and drop or click to select a PDF file
        </div>

        <div style={{ marginTop: 16 }}>
          <button
            onClick={() => inputRef.current?.click()}
            style={sx.primaryBtn}
          >
            Choose File
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            onChange={onFilePick}
            style={{ display: "none" }}
          />
        </div>

        {fileName ? (
          <div style={{ marginTop: 12, fontSize: 13 }}>
            Selected: <b>{fileName}</b>
          </div>
        ) : null}
      </div>
    </Card>
  );
}

function LibraryCard() {
  const [analyzing, setAnalyzing] = useState(false);

  return (
    <div style={sx.libraryCol}>
      <div style={sx.libraryCard}>
        <div style={sx.libraryHeader}>Or select from your library:</div>

        {/* Book row */}
        <div style={sx.bookRow}>
          <Avatar initials="SC" />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700 }}>The AI Revolution</div>
            <div style={sx.mutedSmall}>Dr. Sarah Chen</div>
          </div>

          <button
            onClick={() => {
              setAnalyzing(true);
              // Hook this to your summarize action; we just simulate UI.
              setTimeout(() => setAnalyzing(false), 900);
            }}
            style={sx.secondaryBtn}
          >
            {analyzing ? "Analyzing..." : "Analyze Now"}
          </button>
        </div>

        {/* Premium row */}
        <div style={sx.premiumRow}>
          <div style={sx.lockBox} aria-hidden>
            🔒
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600 }}>Upgrade to Premium</div>
            <div style={sx.mutedSmall}>Access all your books</div>
          </div>
          <button style={sx.upgradeBtn}>Upgrade</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── SUMMARY / RESULTS ───────────────────────── */

function SummaryResults() {
  return (
    <section style={sx.resultsWrap}>
      <div style={sx.resultsCard}>
        <div style={sx.resultsHeader}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SparkIcon />
            <div style={{ fontWeight: 700 }}>AI Summary Results</div>
          </div>
          <div style={sx.mutedSmall}>
            Analysis for <b>"The AI Revolution"</b>
          </div>
        </div>

        <Accordion
          items={[
            {
              id: "short",
              title: (
                <HeaderTag tag="Quick Read" text="Short Summary" />
              ),
              content: (
                <ul style={sx.list}>
                  <li>
                    The book explains how modern AI moved from rule‑based
                    systems to data‑driven deep learning and why that matters.
                  </li>
                  <li>
                    It frames AI as a general‑purpose technology reshaping
                    industries, labor markets, and creativity.
                  </li>
                  <li>
                    Authors suggest pragmatic adoption: start with clear,
                    measurable use‑cases and strong data foundations.
                  </li>
                </ul>
              ),
            },
            {
              id: "long",
              title: <HeaderTag tag="Detailed" text="Long Summary" />,
              content: (
                <div style={sx.paras}>
                  <p>
                    Early chapters cover the evolution of machine intelligence,
                    from symbolic AI to neural networks, and the tipping points
                    created by large datasets, GPUs, and open‑source tooling.
                  </p>
                  <p>
                    The middle section explores adoption patterns across
                    healthcare, finance, education, and creative work.
                    Case‑studies emphasize data governance, model monitoring,
                    and human‑in‑the‑loop reviews as success factors.
                  </p>
                  <p>
                    The closing chapters focus on risks—bias, privacy, model
                    drift—and a governance checklist: designate owners, set
                    evaluation metrics, and align incentives with safety.
                  </p>
                </div>
              ),
            },
            {
              id: "keys",
              title: <HeaderTag tag="Action Items" text="Key Takeaways" />,
              content: (
                <ul style={sx.list}>
                  <li>Inventory decisions and documents for high‑ROI pilots.</li>
                  <li>Centralize consented data with lineage and access logs.</li>
                  <li>
                    Define red‑team tests and human review for sensitive flows.
                  </li>
                </ul>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}

/* ─────────────────────────────── UI PRIMITIVES ───────────────────────── */

function Card({ title, icon, children }) {
  return (
    <div style={sx.card}>
      <div style={sx.cardHeader}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {icon}
          <div style={{ fontWeight: 700 }}>{title}</div>
        </div>
      </div>
      {children}
    </div>
  );
}

function Tabs({ tabs, defaultKey }) {
  const [active, setActive] = useState(defaultKey ?? tabs[0]?.key);
  return (
    <div style={sx.tabs}>
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            style={{
              ...sx.tabBtn,
              ...(isActive ? sx.tabBtnActive : null),
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function Badge({ children }) {
  return <div style={sx.badge}>{children}</div>;
}

function GradientCircle({ children }) {
  return <div style={sx.gradientCircle}>{children}</div>;
}

function Avatar({ initials = "SC" }) {
  return (
    <div style={sx.avatar} aria-label={`Avatar ${initials}`}>
      {initials}
    </div>
  );
}

function HeaderTag({ tag, text }) {
  return (
    <div style={sx.headerTagRow}>
      <span style={sx.pillTag}>{tag}</span>
      <span>{text}</span>
    </div>
  );
}

/* ──────────────────────────────── ACCORDION ──────────────────────────── */

function Accordion({ items }) {
  const [openId, setOpenId] = useState(items?.[0]?.id);

  return (
    <div>
      {items.map((it) => {
        const open = openId === it.id;
        return (
          <div key={it.id} style={sx.accordionItem}>
            <button
              onClick={() => setOpenId(open ? null : it.id)}
              aria-expanded={open}
              style={sx.accordionHeader}
            >
              <div>{it.title}</div>
              <div style={{ transform: open ? "rotate(180deg)" : "none" }}>
                ▼
              </div>
            </button>
            {open ? <div style={sx.accordionBody}>{it.content}</div> : null}
          </div>
        );
      })}
    </div>
  );
}

/* ──────────────────────────────── ICONS ──────────────────────────────── */

function BrainIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path
        d="M8.5 5a3 3 0 0 0-3 3v2.2A3.8 3.8 0 0 0 8 14.8V19a2 2 0 0 0 2 2h1V4H9.5A1 1 0 0 0 8.5 5Z"
        fill="white"
        opacity="0.85"
      />
      <path
        d="M15.5 5a3 3 0 0 1 3 3v2.2a3.8 3.8 0 0 1-2.5 3.6V19a2 2 0 0 1-2 2H13V4h1.5c.55 0 1 .45 1 1Z"
        fill="white"
      />
    </svg>
  );
}

function BookSparkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v14h-9.5A2.5 2.5 0 0 0 8 20.5"
        stroke="#7c3aed"
        strokeWidth="1.6"
      />
      <path d="M8 20.5V6.5A2.5 2.5 0 0 0 5.5 4" stroke="#7c3aed" strokeWidth="1.6" />
      <path d="M14 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" fill="#7c3aed" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 2l2.1 5.4L20 9l-5.1 1.6L12 16l-2.9-5.4L4 9l5.9-1.6L12 2z" fill="#7c3aed" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M21 12.8A8.2 8.2 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z"
        stroke="#111827"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/* ───────────────────────────────── STYLES ────────────────────────────── */

const sx = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(1200px 600px at 50% -100px, #f4ecff 10%, #faf7ff 40%, #ffffff 70%)",
    color: "#111827",
  },

  /* nav */
  nav: {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "14px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navLeft: { display: "flex", alignItems: "center", gap: 18 },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    marginLeft: 8,
  },
  navLink: {
    textDecoration: "none",
    color: "#374151",
    padding: "6px 10px",
    borderRadius: 8,
    fontSize: 14,
  },
  navLinkActive: { background: "#f3f4f6" },
  navLinkChip: { border: "1px solid #e5e7eb" },
  navRight: { display: "flex", alignItems: "center", gap: 10 },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#fff",
    display: "grid",
    placeItems: "center",
    cursor: "pointer",
  },
  signIn: {
    background: "#dc2626",
    border: 0,
    color: "#fff",
    padding: "8px 14px",
    borderRadius: 10,
    fontWeight: 700,
    cursor: "pointer",
  },

  /* hero */
  heroWrap: { paddingTop: 24 },
  hero: {
    maxWidth: 880,
    margin: "0 auto",
    padding: "32px 20px 8px",
    textAlign: "center",
  },
  gradientCircle: {
    margin: "0 auto 10px",
    width: 74,
    height: 74,
    borderRadius: "9999px",
    display: "grid",
    placeItems: "center",
    background:
      "conic-gradient(from 180deg at 50% 50%, #9333ea, #a855f7, #f472b6, #60a5fa, #9333ea)",
    boxShadow: "0 8px 28px rgba(147,51,234,0.25)",
  },
  heroTitle: {
    fontSize: 36,
    lineHeight: 1.2,
    margin: "8px 0",
    fontWeight: 800,
    letterSpacing: 0.2,
  },
  heroSubtitle: {
    maxWidth: 820,
    margin: "0 auto",
    color: "#4b5563",
    fontSize: 16.5,
  },
  badge: {
    display: "inline-block",
    fontSize: 12,
    fontWeight: 600,
    padding: "6px 10px",
    color: "#6d28d9",
    background: "#f3e8ff",
    border: "1px solid #e9d5ff",
    borderRadius: 999,
  },
  tabs: {
    marginTop: 18,
    display: "inline-flex",
    gap: 6,
    background: "#f5f3ff",
    border: "1px solid #e9e5f9",
    padding: 4,
    borderRadius: 999,
  },
  tabBtn: {
    border: 0,
    background: "transparent",
    padding: "8px 14px",
    borderRadius: 999,
    cursor: "pointer",
    fontWeight: 600,
    color: "#6b21a8",
  },
  tabBtnActive: { background: "#fff", boxShadow: "0 1px 0 rgba(0,0,0,.06)" },

  /* main two columns */
  mainPanels: {
    maxWidth: 1160,
    margin: "22px auto 0",
    padding: "0 20px",
  },
  columns: {
    display: "grid",
    gridTemplateColumns: "1.4fr 1fr",
    gap: 16,
  },

  /* card */
  card: {
    background: "#fff",
    border: "1px solid #ede9fe",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 10px 24px rgba(99,102,241,0.07)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  /* upload dropzone */
  dropzone: {
    marginTop: 10,
    border: "2px dashed #e9d5ff",
    borderRadius: 16,
    padding: "40px 16px",
    textAlign: "center",
    background: "linear-gradient(180deg, #faf5ff, #ffffff)",
    transition: "150ms ease",
  },
  dropzoneActive: {
    borderColor: "#a78bfa",
    background: "linear-gradient(180deg, #f4f0ff, #ffffff)",
  },
  muted: { color: "#6b7280", marginBottom: 6 },
  mutedSmall: { color: "#6b7280", fontSize: 13 },
  primaryBtn: {
    background: "#7c3aed",
    color: "#fff",
    border: 0,
    padding: "10px 16px",
    borderRadius: 10,
    fontWeight: 700,
    cursor: "pointer",
  },

  /* library */
  libraryCol: { display: "flex", flexDirection: "column", gap: 12 },
  libraryCard: {
    border: "1px solid #ede9fe",
    borderRadius: 16,
    background: "#fff",
    padding: 16,
    boxShadow: "0 10px 24px rgba(99,102,241,0.07)",
  },
  libraryHeader: {
    fontWeight: 700,
    marginBottom: 12,
    color: "#111827",
  },
  bookRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    border: "1px solid #eee",
    borderRadius: 12,
    padding: 12,
    background: "#fff",
  },
  secondaryBtn: {
    background: "#111827",
    color: "#fff",
    border: 0,
    padding: "8px 12px",
    borderRadius: 10,
    fontWeight: 700,
    cursor: "pointer",
  },
  premiumRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    border: "1px dashed #e5e7eb",
    borderRadius: 12,
    padding: 12,
    background: "#fafafa",
    marginTop: 12,
  },
  lockBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    background: "#f3f4f6",
    display: "grid",
    placeItems: "center",
    fontSize: 20,
  },
  upgradeBtn: {
    background: "#6b21a8",
    color: "#fff",
    border: 0,
    padding: "8px 12px",
    borderRadius: 10,
    fontWeight: 700,
    cursor: "pointer",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background:
      "linear-gradient(135deg, #a78bfa 0%, #f0abfc 70%, #fde68a 100%)",
    display: "grid",
    placeItems: "center",
    color: "#111827",
    fontWeight: 800,
  },

  /* results */
  resultsWrap: {
    maxWidth: 1160,
    margin: "16px auto 40px",
    padding: "0 20px",
  },
  resultsCard: {
    border: "1px solid #ede9fe",
    borderRadius: 16,
    background: "#fff",
    boxShadow: "0 18px 36px rgba(99,102,241,0.08)",
  },
  resultsHeader: {
    padding: "16px 18px",
    borderBottom: "1px solid #f1effe",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  /* accordion */
  accordionItem: {
    borderTop: "1px solid #f5f5f7",
  },
  accordionHeader: {
    width: "100%",
    padding: "14px 18px",
    background: "transparent",
    border: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    cursor: "pointer",
    fontSize: 15.5,
  },
  accordionBody: { padding: "0 18px 16px" },
  headerTagRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontWeight: 700,
  },
  pillTag: {
    display: "inline-block",
    fontSize: 12,
    fontWeight: 700,
    padding: "4px 8px",
    borderRadius: 999,
    background: "#eef2ff",
    color: "#4338ca",
    border: "1px solid #e0e7ff",
  },
  list: {
    margin: "8px 0 0 16px",
    padding: 0,
    lineHeight: 1.6,
  },
  paras: { lineHeight: 1.7, color: "#111827" },

  /* footer spacer */
  footerSpacer: { height: 40 },
};

function FooterSpacer() {
  return <div style={sx.footerSpacer} />;
}
