import type { ReactNode } from "react";
import "./index.css";

type IconName = "grid" | "layers" | "play" | "flask" | "box" | "settings" | "search" | "plus" | "chevron" | "clock" | "dots" | "arrow" | "cpu" | "spark" | "book" | "check" | "sliders";

function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const shapes = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.4" /><rect x="14" y="3" width="7" height="7" rx="1.4" /><rect x="3" y="14" width="7" height="7" rx="1.4" /><rect x="14" y="14" width="7" height="7" rx="1.4" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    play: <><path d="m8 5 11 7-11 7V5Z" /></>,
    flask: <><path d="M9 3h6m-5 0v6.5l-5.4 8.8A2.5 2.5 0 0 0 6.7 22h10.6a2.5 2.5 0 0 0 2.1-3.7L14 9.5V3" /><path d="M8 16h8" /></>,
    box: <><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z" /><path d="m3.5 8 8.5 5 8.5-5M12 13v8" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    chevron: <><path d="m9 18 6-6-6-6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
    dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 9h6v6H9zM9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4" /></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" /><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h7" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    sliders: <><path d="M4 7h9m4 0h3M4 17h3m4 0h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>;
}

function BrandMark() {
  return <div className="brand-mark" aria-hidden="true"><span /><span /><span /><i /></div>;
}

function MiniChart({ tone = "mint" }: { tone?: "mint" | "blue" | "amber" }) {
  return <svg className={`mini-chart ${tone}`} viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
    <path className="chart-fill" d="M0 30 C10 28 12 22 21 24 S34 29 42 19 S54 21 62 16 S70 20 78 10 S89 14 100 4 V36 H0Z" />
    <path className="chart-line" d="M0 30 C10 28 12 22 21 24 S34 29 42 19 S54 21 62 16 S70 20 78 10 S89 14 100 4" />
  </svg>;
}

function EnvironmentGlyph({ kind }: { kind: "pole" | "lander" | "walker" }) {
  if (kind === "pole") return <svg viewBox="0 0 120 70" className="env-glyph" aria-hidden="true"><path d="M9 57h102" /><path d="M51 54v-22" /><path d="M51 32 68 9" className="glyph-accent" /><path d="M35 57h33l-5 6H40Z" /><circle cx="51" cy="31" r="3" className="glyph-dot" /></svg>;
  if (kind === "lander") return <svg viewBox="0 0 120 70" className="env-glyph" aria-hidden="true"><path d="M8 57h104M16 15h2m17 12h2m57-15h2m13 24h2" /><path d="m48 40 5-16h14l5 16-12 9-12-9Z" className="glyph-accent" /><path d="m50 40-9 10m29-10 9 10m-20 0v10" /><path d="M54 54l-2 5m15-5 2 5" className="glyph-warm" /></svg>;
  return <svg viewBox="0 0 120 70" className="env-glyph" aria-hidden="true"><path d="M7 58h106" /><path d="m48 23 17 2 9 11-8 10-19-2-8-10 9-11Z" className="glyph-accent" /><path d="m48 43-9 11m21-9 4 11m10-20 10 9m-4 0 8 10" /><circle cx="53" cy="31" r="2" className="glyph-dot" /><circle cx="67" cy="32" r="2" className="glyph-dot" /></svg>;
}

function Sidebar() {
  return <aside className="sidebar">
    <div className="sidebar-brand"><BrandMark /><div><strong>ORBIT</strong><span>RL STUDIO</span></div><button className="icon-button workspace-more" aria-label="Workspace options"><Icon name="dots" /></button></div>
    <button className="workspace-switcher"><span className="workspace-avatar">M</span><span className="workspace-label"><strong>main-lab</strong><small>Personal workspace</small></span><span className="switch-chevron">⌄</span></button>
    <div className="side-section-label">WORKSPACE</div>
    <nav className="primary-nav" aria-label="Workspace navigation">
      <a className="nav-item active"><Icon name="grid" /><span>Overview</span><span className="nav-active-dot" /></a>
      <a className="nav-item"><Icon name="layers" /><span>Environments</span><span className="nav-count">08</span></a>
      <a className="nav-item"><Icon name="play" /><span>Runs</span></a>
      <a className="nav-item"><Icon name="flask" /><span>Experiments</span></a>
      <a className="nav-item"><Icon name="box" /><span>Checkpoints</span></a>
    </nav>
    <div className="side-divider" />
    <div className="side-section-label">PINNED</div>
    <div className="pinned-project"><span className="project-dot mint" /> <span>ppo-baselines</span><span className="pin-count">4</span></div>
    <div className="pinned-project"><span className="project-dot blue" /> <span>robotics-sandbox</span></div>
    <button className="add-project"><Icon name="plus" size={14} /> New project</button>
    <div className="sidebar-bottom">
      <div className="machine-card"><div className="machine-icon"><Icon name="cpu" size={15} /></div><div className="machine-copy"><strong>Local machine</strong><span><i /> CUDA · RTX 4090</span></div><span className="machine-ready" /></div>
      <a className="nav-item settings-item"><Icon name="settings" /><span>Settings</span></a>
      <div className="user-profile"><div className="user-avatar">AJ</div><div className="user-copy"><strong>Alex Johnson</strong><span>Researcher</span></div><Icon name="dots" size={17} /></div>
    </div>
  </aside>;
}

function TitleBar() {
  return <div className="titlebar">
    <div className="titlebar-left"><BrandMark /><span className="title-app-name">Orbit</span><span className="titlebar-separator" /><span className="menu-label">File</span><span className="menu-label">Edit</span><span className="menu-label">View</span><span className="menu-label">Window</span></div>
    <div className="titlebar-center"><span className="crumb-muted">main-lab</span><Icon name="chevron" size={13} /><span>Overview</span></div>
    <div className="window-actions"><button aria-label="Minimize" /><button aria-label="Maximize" /><button className="close-window" aria-label="Close" /></div>
  </div>;
}

function StatusCards() {
  return <div className="status-strip">
    <div className="status-cell"><div className="status-icon quiet"><Icon name="play" size={15} /></div><div><span className="status-label">ACTIVE RUNS</span><strong>0 <em>No sessions running</em></strong></div><span className="status-pill idle-pill"><i /> Idle</span></div>
    <div className="status-cell"><div className="status-icon mint-icon"><Icon name="cpu" size={15} /></div><div><span className="status-label">COMPUTE</span><strong>RTX 4090 <em>24 GB VRAM</em></strong></div><span className="status-pill ready-pill"><i /> Ready</span></div>
    <div className="status-cell"><div className="status-icon violet-icon"><Icon name="layers" size={15} /></div><div><span className="status-label">RUN QUEUE</span><strong>0 <em>Nothing queued</em></strong></div><span className="status-pill idle-pill">Clear</span></div>
  </div>;
}

function NewExperimentCard() {
  return <section className="launch-card">
    <div className="launch-glow" />
    <div className="launch-content">
      <div className="eyebrow"><span className="eyebrow-dot" /> QUICK START</div>
      <h2>Start an experiment</h2>
      <p>Pick an environment and policy. Tune the details when you’re ready.</p>
      <div className="launch-fields">
        <button className="select-field"><span className="field-icon pole-icon"><EnvironmentGlyph kind="pole" /></span><span><small>ENVIRONMENT</small><strong>CartPole-v1</strong></span><span className="select-caret">⌄</span></button>
        <div className="field-divider" />
        <button className="select-field policy-field"><span className="policy-symbol">π</span><span><small>POLICY</small><strong>PPO <i>Recommended</i></strong></span><span className="select-caret">⌄</span></button>
        <button className="configure-button">Configure run <Icon name="arrow" size={15} /></button>
      </div>
      <div className="launch-footnote"><Icon name="spark" size={13} /><span>Good first run · ~2 min on your machine</span><span className="shortcut">↵</span></div>
    </div>
    <div className="launch-art" aria-hidden="true">
      <div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-ring ring-three" />
      <div className="cart-scene"><span className="scene-track" /><span className="scene-cart"><i /><b /></span><span className="scene-pole" /></div>
      <div className="scene-coordinate coord-x">x  0.14</div><div className="scene-coordinate coord-y">θ  −0.02</div>
      <div className="scene-axis axis-x" /><div className="scene-axis axis-y" />
      <span className="scene-label">CARTPOLE · ENV 01</span>
    </div>
  </section>;
}

const recentRuns = [
  { name: "ppo-cartpole-baseline", env: "CartPole-v1", algo: "PPO", score: "+482.6", time: "12 min ago", tone: "mint", state: "Completed" },
  { name: "sac-halfcheetah-v3", env: "HalfCheetah-v3", algo: "SAC", score: "3,218", time: "Yesterday", tone: "blue", state: "Completed" },
  { name: "dqn-breakout-seed-04", env: "ALE/Breakout-v5", algo: "DQN", score: "186.0", time: "Dec 14", tone: "amber", state: "Stopped" },
];

function RunRow({ name, env, algo, score, time, tone, state }: { name: string; env: string; algo: string; score: string; time: string; tone: "mint" | "blue" | "amber"; state: "Completed" | "Stopped" }) {
  return <div className="run-row">
    <div className={`run-state ${tone}`}><Icon name={state === "Completed" ? "check" : "play"} size={13} /></div>
    <div className="run-main"><strong>{name}</strong><span>{env}<i />{algo}</span></div>
    <div className="run-chart"><MiniChart tone={tone} /></div>
    <div className="run-result"><strong>{score}</strong><span>mean return</span></div>
    <div className="run-time"><span>{time}</span><Icon name="dots" size={16} /></div>
  </div>;
}

function RecentRuns() {
  return <section className="recent-card">
    <div className="section-heading"><div><span className="section-kicker">YOUR WORK</span><h2>Recent runs</h2></div><button className="text-button">All runs <Icon name="arrow" size={14} /></button></div>
    <div className="runs-list">
      <RunRow name="ppo-cartpole-baseline" env="CartPole-v1" algo="PPO" score="+482.6" time="12 min ago" tone="mint" state="Completed" />
      <RunRow name="sac-halfcheetah-v3" env="HalfCheetah-v3" algo="SAC" score="3,218" time="Yesterday" tone="blue" state="Completed" />
      <RunRow name="dqn-breakout-seed-04" env="ALE/Breakout-v5" algo="DQN" score="186.0" time="Dec 14" tone="amber" state="Stopped" />
    </div>
    <div className="recent-footer"><span><span className="legend-dot" /> Showing your latest completed sessions</span><button>View experiment history <Icon name="chevron" size={13} /></button></div>
  </section>;
}

function EnvironmentCard({ name, kind, category, detail, tag, tone, index }: { name: string; kind: "pole" | "lander" | "walker"; category: string; detail: string; tag: string; tone: "green" | "violet" | "blue"; index: string }) {
  return <button className="environment-card">
    <div className={`env-art ${tone}`}><EnvironmentGlyph kind={kind} /><span className="env-art-index">ENV / {index}</span><span className="env-tag">{tag}</span></div>
    <div className="env-card-copy"><span>{category}</span><strong>{name}<Icon name="chevron" size={14} /></strong><small>{detail}</small></div>
  </button>;
}

function EnvironmentShelf() {
  return <section className="environment-section">
    <div className="section-heading env-heading"><div><span className="section-kicker">READY TO EXPLORE</span><h2>Start with an environment</h2></div><button className="text-button">Browse library <Icon name="arrow" size={14} /></button></div>
    <div className="environment-grid">
      <EnvironmentCard name="CartPole-v1" kind="pole" category="CLASSIC CONTROL" detail="4 obs · 2 actions" tag="Beginner" tone="green" index="01" />
      <EnvironmentCard name="LunarLander-v3" kind="lander" category="BOX2D" detail="8 obs · 4 actions" tag="Popular" tone="violet" index="02" />
      <EnvironmentCard name="HalfCheetah-v5" kind="walker" category="MUJOCO" detail="17 obs · 6 actions" tag="Continuous" tone="blue" index="03" />
    </div>
  </section>;
}

function App() {
  return <div className="desktop-window">
    <TitleBar />
    <div className="app-body"><Sidebar />
      <main className="main-pane">
        <div className="top-toolbar"><div className="toolbar-context"><span className="context-dot" /> Workspace overview <span className="toolbar-path">/ main-lab</span></div><div className="toolbar-actions"><button className="search-command"><Icon name="search" size={15} /><span>Search anything...</span><kbd>⌘ K</kbd></button><button className="help-button"><Icon name="book" size={16} /></button><span className="toolbar-divider" /><button className="avatar-button">AJ</button></div></div>
        <div className="home-content">
          <div className="welcome-row"><div><div className="welcome-overline">TUESDAY, DECEMBER 17 <span>·</span> RESEARCH WORKSPACE</div><h1>Good afternoon, Alex<span>.</span></h1><p>Your lab is ready. Start a run or pick up where you left off.</p></div><button className="new-exp-button"><Icon name="plus" size={16} /> New experiment <kbd>⌘ N</kbd></button></div>
          <StatusCards />
          <div className="main-grid"><div className="left-column"><NewExperimentCard /><EnvironmentShelf /></div><div className="right-column"><RecentRuns /><section className="tip-card"><div className="tip-icon"><Icon name="spark" size={16} /></div><div><span>RESEARCH TIP</span><p>Compare across <strong>3+ random seeds</strong> to spot variance in your results.</p><button>Read the evaluation guide <Icon name="arrow" size={13} /></button></div><button className="tip-close" aria-label="Dismiss tip">×</button></section></div></div>
          <footer className="home-footer"><span><span className="connection-dot" /> Local runtime connected</span><span>Orbit v0.8.2 <i /> Python 3.12.1 <i /> Gymnasium 1.0</span><button><Icon name="sliders" size={13} /> Customize workspace</button></footer>
        </div>
      </main>
    </div>
  </div>;
}

export default App;
