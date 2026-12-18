import { useState, type ReactNode } from "react";
import "./index.css";

type IconName = "grid" | "layers" | "play" | "flask" | "box" | "settings" | "search" | "plus" | "chevron" | "clock" | "dots" | "arrow" | "cpu" | "spark" | "book" | "check" | "sliders";
type ScreenId = "overview" | "first-run" | "configure" | "training" | "results" | "compare" | "environments" | "runs" | "experiments" | "checkpoints" | "settings" | "recovery";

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

function Sidebar({ current, onNavigate }: { current: ScreenId; onNavigate: (screen: ScreenId) => void }) {
  return <aside className="sidebar">
    <div className="sidebar-brand"><BrandMark /><div><strong>ORBIT</strong><span>RL STUDIO</span></div><button className="icon-button workspace-more" aria-label="Workspace options"><Icon name="dots" /></button></div>
    <button className="workspace-switcher"><span className="workspace-avatar">M</span><span className="workspace-label"><strong>main-lab</strong><small>Personal workspace</small></span><span className="switch-chevron">⌄</span></button>
    <div className="side-section-label">WORKSPACE</div>
    <nav className="primary-nav" aria-label="Workspace navigation">
      <a className={`nav-item ${current === "overview" || current === "first-run" ? "active" : ""}`} onClick={() => onNavigate("overview")}><Icon name="grid" /><span>Overview</span>{(current === "overview" || current === "first-run") && <span className="nav-active-dot" />}</a>
      <a className={`nav-item ${current === "environments" ? "active" : ""}`} onClick={() => onNavigate("environments")}><Icon name="layers" /><span>Environments</span><span className="nav-count">08</span></a>
      <a className={`nav-item ${current === "runs" || current === "results" || current === "compare" || current === "training" ? "active" : ""}`} onClick={() => onNavigate("runs")}><Icon name="play" /><span>Runs</span></a>
      <a className={`nav-item ${current === "experiments" || current === "configure" ? "active" : ""}`} onClick={() => onNavigate("experiments")}><Icon name="flask" /><span>Experiments</span></a>
      <a className={`nav-item ${current === "checkpoints" ? "active" : ""}`} onClick={() => onNavigate("checkpoints")}><Icon name="box" /><span>Checkpoints</span></a>
    </nav>
    <div className="side-divider" />
    <div className="side-section-label">PINNED</div>
    <div className="pinned-project"><span className="project-dot mint" /> <span>ppo-baselines</span><span className="pin-count">4</span></div>
    <div className="pinned-project"><span className="project-dot blue" /> <span>robotics-sandbox</span></div>
    <button className="add-project"><Icon name="plus" size={14} /> New project</button>
    <div className="sidebar-bottom">
      <div className="machine-card"><div className="machine-icon"><Icon name="cpu" size={15} /></div><div className="machine-copy"><strong>Local machine</strong><span><i /> CUDA · RTX 4090</span></div><span className="machine-ready" /></div>
      <a className={`nav-item settings-item ${current === "settings" || current === "recovery" ? "active" : ""}`} onClick={() => onNavigate("settings")}><Icon name="settings" /><span>Settings</span></a>
      <div className="user-profile"><div className="user-avatar">AJ</div><div className="user-copy"><strong>Alex Johnson</strong><span>Researcher</span></div><Icon name="dots" size={17} /></div>
    </div>
  </aside>;
}

function TitleBar({ screen }: { screen: ScreenId }) {
  const title = screen === "overview" || screen === "first-run" ? "Overview"
    : screen === "configure" ? "New experiment"
    : screen === "training" ? "Live run"
    : screen === "results" ? "Run results"
    : screen === "compare" ? "Compare runs"
    : screen === "recovery" ? "Runtime recovery"
    : screen[0].toUpperCase() + screen.slice(1);
  return <div className="titlebar">
    <div className="titlebar-left"><BrandMark /><span className="title-app-name">Orbit</span><span className="titlebar-separator" /><span className="menu-label">File</span><span className="menu-label">Edit</span><span className="menu-label">View</span><span className="menu-label">Window</span></div>
    <div className="titlebar-center"><span className="crumb-muted">main-lab</span><Icon name="chevron" size={13} /><span>{title}</span></div>
    <div className="window-actions"><button aria-label="Minimize" /><button aria-label="Maximize" /><button className="close-window" aria-label="Close" /></div>
  </div>;
}

function WorkflowToolbar({ screen, onNavigate }: { screen: ScreenId; onNavigate: (screen: ScreenId) => void }) {
  const labels: Record<ScreenId, string> = {
    overview: "Overview", "first-run": "Overview", configure: "New experiment", training: "Live run",
    results: "Run results", compare: "Compare runs", environments: "Environments", runs: "Runs",
    experiments: "Experiments", checkpoints: "Checkpoints", settings: "Settings", recovery: "Runtime recovery",
  };
  return <div className="top-toolbar">
    <div className="toolbar-context"><span className="context-dot" /> Workspace <span className="toolbar-path">/ main-lab / {labels[screen]}</span></div>
    <div className="toolbar-actions"><button className="search-command" onClick={() => onNavigate("runs")}><Icon name="search" size={15} /><span>Search anything...</span><kbd>⌘ K</kbd></button><button className="help-button" onClick={() => onNavigate("settings")} aria-label="Help"><Icon name="book" size={16} /></button><span className="toolbar-divider" /><button className="avatar-button">AJ</button></div>
  </div>;
}

function StatusCards() {
  return <div className="status-strip">
    <div className="status-cell"><div className="status-icon quiet"><Icon name="play" size={15} /></div><div><span className="status-label">ACTIVE RUNS</span><strong>0 <em>No sessions running</em></strong></div><span className="status-pill idle-pill"><i /> Idle</span></div>
    <div className="status-cell"><div className="status-icon mint-icon"><Icon name="cpu" size={15} /></div><div><span className="status-label">COMPUTE</span><strong>RTX 4090 <em>24 GB VRAM</em></strong></div><span className="status-pill ready-pill"><i /> Ready</span></div>
    <div className="status-cell"><div className="status-icon violet-icon"><Icon name="layers" size={15} /></div><div><span className="status-label">RUN QUEUE</span><strong>0 <em>Nothing queued</em></strong></div><span className="status-pill idle-pill">Clear</span></div>
  </div>;
}

function NewExperimentCard({ onConfigure, onBrowseEnvironments }: { onConfigure: () => void; onBrowseEnvironments: () => void }) {
  return <section className="launch-card">
    <div className="launch-glow" />
    <div className="launch-content">
      <div className="eyebrow"><span className="eyebrow-dot" /> QUICK START</div>
      <h2>Start an experiment</h2>
      <p>Pick an environment and policy. Tune the details when you’re ready.</p>
      <div className="launch-fields">
        <button className="select-field" onClick={onBrowseEnvironments}><span className="field-icon pole-icon"><EnvironmentGlyph kind="pole" /></span><span><small>ENVIRONMENT</small><strong>CartPole-v1</strong></span><span className="select-caret">⌄</span></button>
        <div className="field-divider" />
        <button className="select-field policy-field" onClick={onConfigure}><span className="policy-symbol">π</span><span><small>POLICY</small><strong>PPO <i>Recommended</i></strong></span><span className="select-caret">⌄</span></button>
        <button className="configure-button" onClick={onConfigure}>Configure run <Icon name="arrow" size={15} /></button>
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

function RunRow({ name, env, algo, score, time, tone, state, onOpen }: { name: string; env: string; algo: string; score: string; time: string; tone: "mint" | "blue" | "amber"; state: "Completed" | "Stopped"; onOpen: () => void }) {
  return <div className="run-row clickable-row" onClick={onOpen} role="button" tabIndex={0} onKeyDown={(event) => event.key === "Enter" && onOpen()}>
    <div className={`run-state ${tone}`}><Icon name={state === "Completed" ? "check" : "play"} size={13} /></div>
    <div className="run-main"><strong>{name}</strong><span>{env}<i />{algo}</span></div>
    <div className="run-chart"><MiniChart tone={tone} /></div>
    <div className="run-result"><strong>{score}</strong><span>mean return</span></div>
    <div className="run-time"><span>{time}</span><Icon name="dots" size={16} /></div>
  </div>;
}

function RecentRuns({ onNavigate }: { onNavigate: (screen: ScreenId) => void }) {
  return <section className="recent-card">
    <div className="section-heading"><div><span className="section-kicker">YOUR WORK</span><h2>Recent runs</h2></div><button className="text-button" onClick={() => onNavigate("runs")}>All runs <Icon name="arrow" size={14} /></button></div>
    <div className="runs-list">
      <RunRow name="ppo-cartpole-baseline" env="CartPole-v1" algo="PPO" score="+482.6" time="12 min ago" tone="mint" state="Completed" onOpen={() => onNavigate("results")} />
      <RunRow name="sac-halfcheetah-v3" env="HalfCheetah-v3" algo="SAC" score="3,218" time="Yesterday" tone="blue" state="Completed" onOpen={() => onNavigate("results")} />
      <RunRow name="dqn-breakout-seed-04" env="ALE/Breakout-v5" algo="DQN" score="186.0" time="Dec 14" tone="amber" state="Stopped" onOpen={() => onNavigate("results")} />
    </div>
    <div className="recent-footer"><span><span className="legend-dot" /> Showing your latest completed sessions</span><button onClick={() => onNavigate("experiments")}>View experiment history <Icon name="chevron" size={13} /></button></div>
  </section>;
}

function EnvironmentCard({ name, kind, category, detail, tag, tone, index, onChoose }: { name: string; kind: "pole" | "lander" | "walker"; category: string; detail: string; tag: string; tone: "green" | "violet" | "blue"; index: string; onChoose?: () => void }) {
  return <button className="environment-card" onClick={onChoose}>
    <div className={`env-art ${tone}`}><EnvironmentGlyph kind={kind} /><span className="env-art-index">ENV / {index}</span><span className="env-tag">{tag}</span></div>
    <div className="env-card-copy"><span>{category}</span><strong>{name}<Icon name="chevron" size={14} /></strong><small>{detail}</small></div>
  </button>;
}

function EnvironmentShelf({ onChoose }: { onChoose: () => void }) {
  return <section className="environment-section">
    <div className="section-heading env-heading"><div><span className="section-kicker">READY TO EXPLORE</span><h2>Start with an environment</h2></div><button className="text-button" onClick={onChoose}>Browse library <Icon name="arrow" size={14} /></button></div>
    <div className="environment-grid">
      <EnvironmentCard name="CartPole-v1" kind="pole" category="CLASSIC CONTROL" detail="4 obs · 2 actions" tag="Beginner" tone="green" index="01" onChoose={onChoose} />
      <EnvironmentCard name="LunarLander-v3" kind="lander" category="BOX2D" detail="8 obs · 4 actions" tag="Popular" tone="violet" index="02" onChoose={onChoose} />
      <EnvironmentCard name="HalfCheetah-v5" kind="walker" category="MUJOCO" detail="17 obs · 6 actions" tag="Continuous" tone="blue" index="03" onChoose={onChoose} />
    </div>
  </section>;
}

function PageHeading({ kicker, title, description, action }: { kicker: string; title: string; description: string; action?: ReactNode }) {
  return <div className="flow-heading"><div><div className="welcome-overline">{kicker}</div><h1>{title}</h1><p>{description}</p></div>{action && <div className="flow-heading-action">{action}</div>}</div>;
}

function ActionButton({ children, onClick, variant = "primary" }: { children: ReactNode; onClick: () => void; variant?: "primary" | "secondary" | "quiet" | "danger" }) {
  return <button className={`flow-button ${variant}`} onClick={onClick}>{children}</button>;
}

const environments = [
  { name: "CartPole-v1", kind: "pole" as const, category: "CLASSIC CONTROL", detail: "4 observations · 2 actions", tag: "Beginner", tone: "green" as const, index: "01" },
  { name: "LunarLander-v3", kind: "lander" as const, category: "BOX2D", detail: "8 observations · 4 actions", tag: "Popular", tone: "violet" as const, index: "02" },
  { name: "HalfCheetah-v5", kind: "walker" as const, category: "MUJOCO", detail: "17 observations · 6 actions", tag: "Continuous", tone: "blue" as const, index: "03" },
];

function FirstRunScreen({ onStart }: { onStart: () => void }) {
  return <div className="flow-page home-content"><PageHeading kicker="YOUR RESEARCH WORKSPACE" title="A clean slate, Alex." description="Your first run will create the foundation for experiments, checkpoints, and comparisons." />
    <section className="empty-state-card"><div className="empty-orbit"><span /><span /><span /></div><div className="eyebrow"><span className="eyebrow-dot" /> READY WHEN YOU ARE</div><h2>Start with one small experiment</h2><p>Choose an environment and policy. Orbit will keep every run, metric, and checkpoint together as your research grows.</p><ActionButton onClick={onStart}><Icon name="plus" size={15} /> Configure your first run</ActionButton><div className="empty-state-foot"><span>01&nbsp; Pick an environment</span><span>02&nbsp; Tune a policy</span><span>03&nbsp; Learn from the curve</span></div></section>
    <div className="starter-row"><div><span className="section-kicker">GOOD FIRST ENVIRONMENT</span><strong>CartPole-v1</strong><small>Classic control · usually under 2 minutes</small></div><div className="starter-stat"><strong>4</strong><span>observations</span></div><div className="starter-stat"><strong>2</strong><span>actions</span></div><button className="text-button" onClick={onStart}>Use this setup <Icon name="arrow" size={14} /></button></div>
  </div>;
}

function ConfigureScreen({ environment, setEnvironment, onLaunch }: { environment: string; setEnvironment: (name: string) => void; onLaunch: () => void }) {
  const [algorithm, setAlgorithm] = useState("PPO");
  return <div className="flow-page home-content"><PageHeading kicker="NEW EXPERIMENT / 01" title="Configure your run" description="Choose an environment, then set the policy and training budget." action={<ActionButton variant="secondary" onClick={() => {}}>Save draft</ActionButton>} />
    <div className="configure-layout"><div className="configure-main">
      <section className="flow-section"><div className="flow-section-head"><div><span className="section-kicker">01 / ENVIRONMENT</span><h2>Where should the agent learn?</h2></div><button className="text-button">Browse all 8 <Icon name="arrow" size={14} /></button></div><div className="env-picker-grid">{environments.map((env) => <button key={env.name} className={`env-choice ${environment === env.name ? "selected" : ""}`} onClick={() => setEnvironment(env.name)}><div className={`env-art ${env.tone}`}><EnvironmentGlyph kind={env.kind} /><span className="env-tag">{env.tag}</span></div><div className="env-choice-copy"><span>{env.category}</span><strong>{env.name}</strong><small>{env.detail}</small></div>{environment === env.name && <span className="selected-check"><Icon name="check" size={12} /></span>}</button>)}</div></section>
      <section className="flow-section"><div className="flow-section-head"><div><span className="section-kicker">02 / POLICY</span><h2>Choose a learning algorithm</h2></div><span className="inline-help">Recommended for this environment</span></div><div className="algorithm-grid"><button className={`algorithm-card ${algorithm === "PPO" ? "selected" : ""}`} onClick={() => setAlgorithm("PPO")}><span className="algorithm-symbol">π</span><strong>PPO</strong><small>Stable, reliable baseline</small><span className="recommended-tag">RECOMMENDED</span></button><button className={`algorithm-card ${algorithm === "SAC" ? "selected" : ""}`} onClick={() => setAlgorithm("SAC")}><span className="algorithm-symbol blue-symbol">Σ</span><strong>SAC</strong><small>Sample-efficient, continuous control</small></button><button className={`algorithm-card ${algorithm === "DQN" ? "selected" : ""}`} onClick={() => setAlgorithm("DQN")}><span className="algorithm-symbol amber-symbol">Q</span><strong>DQN</strong><small>Discrete action value learning</small></button></div></section>
      <section className="flow-section"><div className="flow-section-head"><div><span className="section-kicker">03 / TRAINING PLAN</span><h2>Set the run budget</h2></div><button className="text-button">Advanced parameters <Icon name="chevron" size={13} /></button></div><div className="field-grid"><label className="form-field"><span>Total timesteps</span><select defaultValue="100000"><option value="50000">50,000 steps</option><option value="100000">100,000 steps</option><option value="250000">250,000 steps</option><option value="500000">500,000 steps</option></select><small>Estimated duration: about 2 minutes</small></label><label className="form-field"><span>Random seed</span><input type="number" defaultValue="42" /><small>Use the same seed to reproduce this run</small></label><label className="form-field"><span>Parallel environments</span><select defaultValue="4"><option>1</option><option>2</option><option>4</option><option>8</option></select></label><label className="form-field"><span>Evaluation frequency</span><select defaultValue="Every 10k steps"><option>Every 5k steps</option><option>Every 10k steps</option><option>Every 25k steps</option></select></label></div></section>
    </div><aside className="run-summary"><span className="section-kicker">RUN SUMMARY</span><h2>Ready to train</h2><div className="summary-env"><div className="summary-env-icon"><EnvironmentGlyph kind={environments.find((e) => e.name === environment)?.kind || "pole"} /></div><div><strong>{environment}</strong><span>{algorithm} policy</span></div></div><div className="summary-line"><span>Training budget</span><strong>100k steps</strong></div><div className="summary-line"><span>Random seed</span><strong>42</strong></div><div className="summary-line"><span>Compute device</span><strong>RTX 4090 · GPU</strong></div><div className="summary-estimate"><Icon name="clock" size={14} /><span>Estimated run time</span><strong>~2 min</strong></div><ActionButton onClick={onLaunch}><Icon name="play" size={14} /> Start training run</ActionButton><p className="summary-note"><Icon name="check" size={12} /> Checkpoints save automatically every 10k steps</p></aside></div>
  </div>;
}

function MetricChart({ wide = false }: { wide?: boolean }) {
  return <div className={`metric-chart ${wide ? "wide" : ""}`}><div className="chart-grid"><span>500</span><span>400</span><span>300</span><span>200</span><span>100</span></div><svg viewBox="0 0 700 180" preserveAspectRatio="none" aria-label="Mean reward trending upward"><defs><linearGradient id="rewardFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#83d3aa" stopOpacity=".22" /><stop offset="1" stopColor="#83d3aa" stopOpacity="0" /></linearGradient></defs><path d="M0 165 C35 151 42 157 67 145 S106 138 124 146 S153 127 177 132 S213 105 235 120 S267 98 293 107 S323 81 350 96 S390 70 410 83 S444 58 471 73 S505 44 529 60 S558 39 584 48 S620 26 645 37 S676 18 700 11 V180 H0Z" fill="url(#rewardFill)" /><path d="M0 165 C35 151 42 157 67 145 S106 138 124 146 S153 127 177 132 S213 105 235 120 S267 98 293 107 S323 81 350 96 S390 70 410 83 S444 58 471 73 S505 44 529 60 S558 39 584 48 S620 26 645 37 S676 18 700 11" fill="none" stroke="#8bdbb3" strokeWidth="2" vectorEffect="non-scaling-stroke" /><path d="M0 147 C45 132 56 147 91 125 S133 126 167 114 S213 89 247 103 S283 87 317 91 S362 66 397 68 S433 54 468 59 S509 36 543 42 S586 24 617 28 S665 14 700 18" fill="none" stroke="#7280a2" strokeWidth="1" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" /></svg><div className="chart-x-labels"><span>0</span><span>20k</span><span>40k</span><span>60k</span><span>80k</span><span>100k steps</span></div></div>;
}

function TrainingScreen({ environment, onFinish, onRecover }: { environment: string; onFinish: () => void; onRecover: () => void }) {
  const [paused, setPaused] = useState(false);
  const [confirmStop, setConfirmStop] = useState(false);
  return <div className="flow-page home-content"><PageHeading kicker="RUN / PPO-CARTPOLE-042" title="Training is underway" description={`${environment} · PPO · Seed 42 · Started 10:42 AM`} action={<><span className={`live-status ${paused ? "paused" : ""}`}><i /> {paused ? "PAUSED" : "RUNNING"}</span><ActionButton variant="secondary" onClick={() => setPaused(!paused)}>{paused ? "Resume run" : "Pause run"}</ActionButton><ActionButton variant="danger" onClick={() => setConfirmStop(true)}>Stop run</ActionButton></>} />
    <div className="training-stats"><div><span>PROGRESS</span><strong>68%</strong><small>68,420 / 100,000 steps</small></div><div><span>MEAN REWARD</span><strong className="mint-text">+482.6</strong><small>↑ 18% over last evaluation</small></div><div><span>EPISODES</span><strong>1,248</strong><small>avg. length 486</small></div><div><span>ELAPSED</span><strong>01:24</strong><small>~38 sec remaining</small></div><button className="runtime-link" onClick={onRecover}><span className="connection-dot" /> Runtime diagnostics <Icon name="chevron" size={13} /></button></div>
    <div className="training-grid"><section className="flow-panel training-chart-panel"><div className="panel-heading"><div><span className="section-kicker">LEARNING CURVE</span><h2>Mean episode reward</h2></div><span className="chart-legend"><i /> Current run <i className="baseline-dot" /> Baseline</span></div><MetricChart wide /><div className="chart-footnote"><span>Evaluated every 10k steps</span><span>Last update 8 seconds ago <i className="pulse-dot" /></span></div></section><section className="flow-panel live-log"><div className="panel-heading"><div><span className="section-kicker">LOCAL WORKER</span><h2>Run activity</h2></div><span className="status-pill ready-pill"><i /> Healthy</span></div><div className="worker-card"><div className="machine-icon"><Icon name="cpu" size={16} /></div><div><strong>Local machine</strong><span>CUDA · RTX 4090</span></div><span className="gpu-load">72%</span></div><div className="log-list"><div><i className="log-dot" /><span>Evaluation complete</span><time>10:43:18</time><strong>+482.6</strong></div><div><i className="log-dot" /><span>Checkpoint saved</span><time>10:43:02</time><strong>step-60k</strong></div><div><i className="log-dot" /><span>Evaluation complete</span><time>10:42:44</time><strong>+441.2</strong></div><div><i className="log-dot" /><span>Training resumed</span><time>10:42:16</time><strong>step-50k</strong></div></div></section></div>
    <section className="flow-panel progress-panel"><div><span className="section-kicker">TRAINING PROGRESS</span><strong>68,420 <small>/ 100,000 steps</small></strong></div><div className="progress-track"><span style={{ width: "68%" }} /></div><span className="progress-percent">68%</span></section>
    {confirmStop && <div className="modal-backdrop"><div className="stop-modal"><span className="modal-icon"><Icon name="play" size={16} /></span><span className="section-kicker">END CURRENT RUN</span><h2>Stop training now?</h2><p>Orbit will save the latest checkpoint at step 68,420. You can review the partial results and resume from that checkpoint later.</p><div className="modal-actions"><ActionButton variant="secondary" onClick={() => setConfirmStop(false)}>Keep training</ActionButton><ActionButton variant="danger" onClick={onFinish}>Stop & view results</ActionButton></div></div></div>}
  </div>;
}

function ResultsScreen({ environment, onNavigate, onNewRun }: { environment: string; onNavigate: (screen: ScreenId) => void; onNewRun: () => void }) {
  return <div className="flow-page home-content"><PageHeading kicker="RUN RESULTS / PPO-CARTPOLE-042" title="A strong first result." description={`${environment} · PPO · Seed 42 · Completed today at 10:44 AM`} action={<span className="complete-status"><Icon name="check" size={12} /> COMPLETED</span>} />
    <div className="result-summary"><div className="result-score"><span className="section-kicker">BEST MEAN REWARD</span><strong>+482.6</strong><small>at 82,000 timesteps</small></div><div className="result-stat"><span>FINAL REWARD</span><strong>+471.2</strong><small>last 10 episodes</small></div><div className="result-stat"><span>TOTAL EPISODES</span><strong>1,826</strong><small>across 100k steps</small></div><div className="result-stat"><span>TRAINING TIME</span><strong>02:06</strong><small>RTX 4090 · CUDA</small></div></div>
    <div className="results-layout"><section className="flow-panel results-chart-panel"><div className="panel-heading"><div><span className="section-kicker">PERFORMANCE</span><h2>Reward learned over time</h2></div><button className="text-button">Mean reward <span className="select-caret">⌄</span></button></div><MetricChart wide /><div className="chart-footnote"><span>Episode reward · smoothed over 10 episodes</span><span><i className="legend-dot" /> PPO-CartPole-042</span></div></section><aside className="flow-panel findings-panel"><span className="section-kicker">WHAT WE LEARNED</span><h2>Policy converged</h2><p>The agent reached a stable reward plateau after 72k steps and maintained balance through nearly every final evaluation episode.</p><div className="finding-row"><span className="finding-check"><Icon name="check" size={12} /></span><span>Target reward achieved</span><strong>400 / 500</strong></div><div className="finding-row"><span className="finding-check"><Icon name="check" size={12} /></span><span>Stable across final evals</span><strong>9 / 10</strong></div><div className="checkpoint-callout"><Icon name="box" size={15} /><div><strong>Best checkpoint saved</strong><span>step-82k · 14.2 MB</span></div><button onClick={() => onNavigate("checkpoints")}>Open <Icon name="chevron" size={12} /></button></div></aside></div>
    <div className="result-actions"><div><span className="section-kicker">NEXT STEP</span><strong>See how this run compares</strong><small>Compare seeds or save the policy for your next experiment.</small></div><div><ActionButton variant="secondary" onClick={() => onNavigate("checkpoints")}><Icon name="box" size={14} /> View checkpoint</ActionButton><ActionButton variant="secondary" onClick={() => onNavigate("compare")}><Icon name="layers" size={14} /> Compare runs</ActionButton><ActionButton onClick={onNewRun}><Icon name="plus" size={14} /> New experiment</ActionButton></div></div>
  </div>;
}

function CompareScreen({ onNavigate }: { onNavigate: (screen: ScreenId) => void }) {
  return <div className="flow-page home-content"><PageHeading kicker="ANALYSIS / RUN COMPARISON" title="Compare your runs" description="Look across seeds to see whether a policy is learning consistently." action={<ActionButton variant="secondary" onClick={() => onNavigate("runs")}>Add runs <Icon name="plus" size={13} /></ActionButton>} />
    <div className="compare-toolbar"><div className="compare-chips"><span className="compare-chip mint-chip"><i /> ppo-cartpole-seed-42 <button aria-label="Remove run">×</button></span><span className="compare-chip blue-chip"><i /> ppo-cartpole-seed-17 <button aria-label="Remove run">×</button></span><span className="compare-chip violet-chip"><i /> ppo-cartpole-seed-88 <button aria-label="Remove run">×</button></span></div><button className="text-button">CartPole-v1 <span className="select-caret">⌄</span></button></div>
    <section className="flow-panel compare-chart-panel"><div className="panel-heading"><div><span className="section-kicker">MEAN EPISODE REWARD</span><h2>Three seeds, one clear trend</h2></div><div className="chart-legend"><i /> Seed 42 <i className="blue-dot" /> Seed 17 <i className="violet-dot" /> Seed 88</div></div><MetricChart wide /><div className="chart-footnote"><span>100k training steps · 10 episode smoothing</span><span>Evaluation protocol: 10 episodes</span></div></section>
    <section className="flow-panel compare-table-panel"><div className="panel-heading"><div><span className="section-kicker">RUN SUMMARY</span><h2>Performance by seed</h2></div><button className="text-button">Export CSV <Icon name="arrow" size={13} /></button></div><div className="compare-table"><div className="compare-row compare-header"><span>RUN</span><span>BEST REWARD</span><span>FINAL REWARD</span><span>STEPS TO 400</span><span>STATUS</span></div>{[["Seed 42", "+482.6", "+471.2", "72k", "mint-table-dot"], ["Seed 17", "+461.8", "+449.4", "81k", "blue-table-dot"], ["Seed 88", "+476.1", "+458.9", "76k", "violet-table-dot"]].map((r) => <div className="compare-row" key={r[0]}><strong><i className={r[4]} />{r[0]}</strong><span>{r[1]}</span><span>{r[2]}</span><span>{r[3]}</span><b className="table-complete">Completed</b></div>)}</div></section>
    <div className="compare-insight"><Icon name="spark" size={15} /><span><strong>Consistent performance</strong> — all three seeds crossed the 400 reward threshold, with a 4.6% spread in final scores.</span><button onClick={() => onNavigate("experiments")}>View experiment group <Icon name="arrow" size={13} /></button></div>
  </div>;
}

function LibraryScreen({ screen, setEnvironment, onNavigate }: { screen: ScreenId; setEnvironment: (name: string) => void; onNavigate: (screen: ScreenId) => void }) {
  if (screen === "environments") return <div className="flow-page home-content"><PageHeading kicker="ENVIRONMENT LIBRARY / 08 AVAILABLE" title="Choose a world to explore" description="Each environment defines the observations and actions your policy can learn from." action={<button className="search-command"><Icon name="search" size={14} /><span>Filter environments...</span></button>} /><div className="library-filter-row"><button className="filter-chip selected">All environments <span>08</span></button><button className="filter-chip">Classic control</button><button className="filter-chip">Box2D</button><button className="filter-chip">MuJoCo</button><button className="filter-chip">Atari</button></div><div className="catalog-grid">{environments.map((env) => <EnvironmentCard key={env.name} {...env} onChoose={() => { setEnvironment(env.name); onNavigate("configure"); }} />)}<div className="coming-card"><span className="coming-icon"><Icon name="spark" size={18} /></span><strong>Explore more environments</strong><small>5 more worlds in the full library</small><button className="text-button">View all 8 <Icon name="arrow" size={13} /></button></div></div></div>;
  if (screen === "runs") return <div className="flow-page home-content"><PageHeading kicker="YOUR WORK / RUN HISTORY" title="All runs" description="Every training session, with its policy, reward, and status." action={<ActionButton onClick={() => onNavigate("configure")}><Icon name="plus" size={14} /> New run</ActionButton>} /><div className="library-filter-row"><button className="filter-chip selected">All runs <span>24</span></button><button className="filter-chip">Completed</button><button className="filter-chip">Stopped</button><button className="filter-chip">Running</button><button className="filter-chip">Last 30 days <span>⌄</span></button></div><section className="flow-panel library-table"><div className="library-table-row library-table-head"><span>RUN</span><span>ENVIRONMENT</span><span>POLICY</span><span>BEST REWARD</span><span>UPDATED</span><span>STATUS</span></div>{[["ppo-cartpole-baseline", "CartPole-v1", "PPO", "+482.6", "12 min ago", "Completed"], ["sac-halfcheetah-v3", "HalfCheetah-v3", "SAC", "3,218", "Yesterday", "Completed"], ["dqn-breakout-seed-04", "ALE/Breakout-v5", "DQN", "186.0", "Dec 14", "Stopped"], ["ppo-cartpole-seed-17", "CartPole-v1", "PPO", "+461.8", "Dec 12", "Completed"], ["ppo-lunarlander-try-03", "LunarLander-v3", "PPO", "+214.2", "Dec 10", "Completed"]].map((row) => <button className="library-table-row" key={row[0]} onClick={() => onNavigate("results")}><strong>{row[0]}</strong><span>{row[1]}</span><span className="mono-text">{row[2]}</span><span className="score-text">{row[3]}</span><span>{row[4]}</span><b className={`run-badge ${row[5] === "Stopped" ? "stopped" : ""}`}>{row[5]}</b></button>)}</section><div className="table-bottom-note">Showing 5 of 24 runs <button className="text-button">Load more <Icon name="chevron" size={13} /></button></div></div>;
  if (screen === "experiments") return <div className="flow-page home-content"><PageHeading kicker="RESEARCH / EXPERIMENTS" title="Experiment groups" description="Organize related runs to compare policies, environments, and seeds." action={<ActionButton onClick={() => onNavigate("configure")}><Icon name="plus" size={14} /> New experiment</ActionButton>} /><div className="experiment-cards"><button className="experiment-group-card" onClick={() => onNavigate("compare")}><div className="experiment-card-top"><span className="project-dot mint" /><span className="section-kicker">POLICY STUDY</span><span className="group-more">•••</span></div><strong>ppo-cartpole-baselines</strong><p>Testing seed stability on CartPole-v1 with PPO.</p><div className="group-metrics"><span><b>3</b> runs</span><span><b>+473.5</b> avg. reward</span><span>Updated 12 min ago</span></div><div className="group-progress"><span style={{ width: "100%" }} /></div></button><button className="experiment-group-card" onClick={() => onNavigate("runs")}><div className="experiment-card-top"><span className="project-dot blue" /><span className="section-kicker">ALGORITHM EXPLORATION</span><span className="group-more">•••</span></div><strong>mujoco-sac-sweep</strong><p>Sample efficiency across continuous control environments.</p><div className="group-metrics"><span><b>8</b> runs</span><span><b>3,218</b> top reward</span><span>Updated yesterday</span></div><div className="group-progress blue-progress"><span style={{ width: "72%" }} /></div></button><button className="new-group-card" onClick={() => onNavigate("configure")}><span className="new-group-plus"><Icon name="plus" size={18} /></span><strong>Create an experiment group</strong><small>Group runs around one research question.</small></button></div></div>;
  if (screen === "checkpoints") return <div className="flow-page home-content"><PageHeading kicker="MODEL ARTIFACTS / 12 CHECKPOINTS" title="Checkpoints" description="Saved policy snapshots, ready to inspect, compare, or resume." action={<button className="search-command"><Icon name="search" size={14} /><span>Search checkpoints...</span></button>} /><div className="library-filter-row"><button className="filter-chip selected">All checkpoints <span>12</span></button><button className="filter-chip">Best reward</button><button className="filter-chip">Recent</button><button className="filter-chip">Environment <span>⌄</span></button></div><div className="checkpoint-list">{[["cartpole-ppo-step-82k", "CartPole-v1", "step 82,000", "+482.6", "Today, 10:43 AM", "BEST"], ["cartpole-ppo-step-100k", "CartPole-v1", "step 100,000", "+471.2", "Today, 10:44 AM", "FINAL"], ["halfcheetah-sac-step-250k", "HalfCheetah-v3", "step 250,000", "3,218", "Yesterday, 4:12 PM", "BEST"], ["breakout-dqn-step-90k", "ALE/Breakout-v5", "step 90,000", "186.0", "Dec 14, 2:31 PM", "SAVED"]].map((cp, i) => <div className="checkpoint-row" key={cp[0]}><div className={`checkpoint-glyph cp-${i % 3}`}><Icon name="box" size={18} /></div><div className="checkpoint-name"><strong>{cp[0]}</strong><span>{cp[1]} <i /> {cp[2]}</span></div><div className="checkpoint-score"><span>MEAN REWARD</span><strong>{cp[3]}</strong></div><div className="checkpoint-date">{cp[4]}</div><span className={`checkpoint-tag ${i === 0 ? "best" : ""}`}>{cp[5]}</span><button className="checkpoint-open" onClick={() => onNavigate("results")}>Inspect <Icon name="arrow" size={13} /></button></div>)}</div><div className="storage-note"><Icon name="cpu" size={14} /><span>Storage used</span><strong>184 MB</strong><div className="storage-track"><i /></div><small>of 10 GB</small><button onClick={() => onNavigate("settings")}>Manage retention</button></div></div>;
  return <div className="flow-page home-content"><PageHeading kicker="WORKSPACE / PREFERENCES" title="Settings" description="Tune how Orbit manages your workspace and local training runtime." /><div className="settings-layout"><section className="flow-panel settings-panel"><span className="section-kicker">WORKSPACE PREFERENCES</span><h2>Research defaults</h2><div className="setting-row"><div><strong>Default evaluation seeds</strong><span>New experiments start with multiple seeds.</span></div><select defaultValue="3 seeds"><option>1 seed</option><option>3 seeds</option><option>5 seeds</option></select></div><div className="setting-row"><div><strong>Automatic checkpoints</strong><span>Save policy snapshots during training.</span></div><button className="toggle on"><i /></button></div><div className="setting-row"><div><strong>Run completion notifications</strong><span>Show a desktop notification when a run finishes.</span></div><button className="toggle on"><i /></button></div><div className="setting-row"><div><strong>Keep intermediate checkpoints</strong><span>Retain periodic snapshots after a run completes.</span></div><button className="toggle"><i /></button></div></section><section className="flow-panel settings-panel runtime-settings"><span className="section-kicker">LOCAL RUNTIME</span><h2>Compute connection</h2><div className="worker-card"><div className="machine-icon"><Icon name="cpu" size={16} /></div><div><strong>Local machine</strong><span>CUDA 12.4 · RTX 4090 · 24 GB</span></div><span className="status-pill ready-pill"><i /> Ready</span></div><div className="setting-row"><div><strong>Python environment</strong><span>./.venv · Python 3.12.1</span></div><button className="text-button">Change <Icon name="arrow" size={13} /></button></div><button className="runtime-warning-link" onClick={() => onNavigate("recovery")}><Icon name="spark" size={14} /> Preview runtime recovery state <Icon name="arrow" size={13} /></button></section></div></div>;
}

function RecoveryScreen({ onRetry, onSettings }: { onRetry: () => void; onSettings: () => void }) {
  return <div className="flow-page home-content"><PageHeading kicker="LOCAL RUNTIME / CONNECTION INTERRUPTED" title="Your run is safe." description="Orbit lost its connection to the local worker. The last checkpoint is ready to resume." action={<span className="error-status"><i /> WORKER OFFLINE</span>} /><div className="recovery-layout"><section className="recovery-card"><div className="recovery-icon"><Icon name="cpu" size={20} /></div><span className="section-kicker">CONNECTION CHECK</span><h2>Reconnect to your local machine</h2><p>The worker stopped responding during training. Orbit saved a recovery checkpoint at step 60,000 before the connection dropped.</p><div className="recovery-checks"><div><span className="recovery-check pass"><Icon name="check" size={12} /></span><span>Last checkpoint verified</span><strong>step-60k · 14.2 MB</strong></div><div><span className="recovery-check pending"><i /></span><span>Local worker responding</span><strong>Waiting for connection</strong></div><div><span className="recovery-check pass"><Icon name="check" size={12} /></span><span>Run configuration preserved</span><strong>PPO · CartPole-v1</strong></div></div><div className="recovery-actions"><ActionButton onClick={onRetry}><Icon name="arrow" size={14} /> Retry connection</ActionButton><ActionButton variant="secondary" onClick={onSettings}>Runtime settings</ActionButton></div><button className="text-button recovery-help">View troubleshooting guide <Icon name="arrow" size={13} /></button></section><aside className="flow-panel recovery-aside"><span className="section-kicker">SAVED AUTOMATICALLY</span><h2>ppo-cartpole-baseline</h2><div className="recovery-mini-chart"><MetricChart /></div><div className="summary-line"><span>Last healthy step</span><strong>60,000</strong></div><div className="summary-line"><span>Latest reward</span><strong>+441.2</strong></div><div className="summary-line"><span>Interrupted</span><strong>10:43:02 AM</strong></div></aside></div></div>;
}

function App({ initialScreen = "overview" }: { initialScreen?: ScreenId }) {
  const [screen, setScreen] = useState<ScreenId>(initialScreen);
  const [environment, setEnvironment] = useState("CartPole-v1");
  const go = (next: ScreenId) => setScreen(next);
  const launch = () => setScreen("training");
  let view: ReactNode;

  if (screen === "overview") {
    view = <div className="home-content">
      <div className="welcome-row"><div><div className="welcome-overline">TUESDAY, DECEMBER 17 <span>·</span> RESEARCH WORKSPACE</div><h1>Good afternoon, Alex<span>.</span></h1><p>Your lab is ready. Start a run or pick up where you left off.</p></div><button className="new-exp-button" onClick={() => go("configure")}><Icon name="plus" size={16} /> New experiment <kbd>⌘ N</kbd></button></div>
      <StatusCards />
      <div className="main-grid"><div className="left-column"><NewExperimentCard onConfigure={() => go("configure")} onBrowseEnvironments={() => go("environments")} /><EnvironmentShelf onChoose={() => go("environments")} /></div><div className="right-column"><RecentRuns onNavigate={go} /><section className="tip-card"><div className="tip-icon"><Icon name="spark" size={16} /></div><div><span>RESEARCH TIP</span><p>Compare across <strong>3+ random seeds</strong> to spot variance in your results.</p><button onClick={() => go("experiments")}>Read the evaluation guide <Icon name="arrow" size={13} /></button></div><button className="tip-close" aria-label="Dismiss tip">×</button></section></div></div>
      <footer className="home-footer"><span><span className="connection-dot" /> Local runtime connected</span><span>Orbit v0.8.2 <i /> Python 3.12.1 <i /> Gymnasium 1.0</span><button onClick={() => go("settings")}><Icon name="sliders" size={13} /> Customize workspace</button></footer>
    </div>;
  } else if (screen === "first-run") {
    view = <FirstRunScreen onStart={() => go("configure")} />;
  } else if (screen === "configure") {
    view = <ConfigureScreen environment={environment} setEnvironment={setEnvironment} onLaunch={launch} />;
  } else if (screen === "training") {
    view = <TrainingScreen environment={environment} onFinish={() => go("results")} onRecover={() => go("recovery")} />;
  } else if (screen === "results") {
    view = <ResultsScreen environment={environment} onNavigate={go} onNewRun={() => go("configure")} />;
  } else if (screen === "compare") {
    view = <CompareScreen onNavigate={go} />;
  } else if (screen === "recovery") {
    view = <RecoveryScreen onRetry={() => go("training")} onSettings={() => go("settings")} />;
  } else {
    view = <LibraryScreen screen={screen} setEnvironment={setEnvironment} onNavigate={go} />;
  }

  return <div className="desktop-window">
    <TitleBar screen={screen} />
    <div className="app-body"><Sidebar current={screen} onNavigate={go} />
      <main className="main-pane"><WorkflowToolbar screen={screen} onNavigate={go} />{view}</main>
    </div>
  </div>;
}
export default App;
