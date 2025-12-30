import { Agent, Language } from './types';

// --- TRANSLATIONS ---
export const TRANSLATIONS = {
  en: {
    nav_dashboard: "Command Center",
    nav_roster: "Agent Roster",
    nav_settings: "Settings",
    lbl_mission_new: "New Mission",
    lbl_status_progress: "In Progress",
    lbl_status_pending: "Pending",
    lbl_status_hold: "On Hold",
    lbl_status_done: "Completed",
    stats_total: "Total Missions",
    stats_success: "Success Rate",
    header_roster: "Intelligence Roster",
    sub_roster: "Your elite squad of specialized AI agents.",
    btn_generate: "Generate Prompt",
    btn_blueprint: "Architect Blueprint",
    modal_prompt_title: "Briefing Kit",
    modal_blueprint_title: "Aether Architect",
    action_copy: "Copy to Clipboard",
    action_copied: "Copied!",
    empty_state: "No active missions found. Launch a new operation."
  },
  id: {
    nav_dashboard: "Pusat Komando",
    nav_roster: "Daftar Agen",
    nav_settings: "Pengaturan",
    lbl_mission_new: "Misi Baru",
    lbl_status_progress: "Sedang Jalan",
    lbl_status_pending: "Menunggu",
    lbl_status_hold: "Ditahan",
    lbl_status_done: "Selesai",
    stats_total: "Total Misi",
    stats_success: "Tingkat Sukses",
    header_roster: "Daftar Intelijen",
    sub_roster: "Pasukan elit spesialis AI Anda.",
    btn_generate: "Buat Prompt",
    btn_blueprint: "Arsitek Blueprint",
    modal_prompt_title: "Kit Briefing",
    modal_blueprint_title: "Arsitek Aether",
    action_copy: "Salin",
    action_copied: "Tersalin!",
    empty_state: "Tidak ada misi aktif. Mulai operasi baru."
  }
};

// --- AGENTS ---
export const AGENTS: Agent[] = [
  {
    id: "claude",
    name: "Claude",
    role: "Lead Architect",
    icon: "BrainCircuit",
    desc: "Specializes in high-level system design, clean code patterns, and refactoring.",
    expertise: ["Architecture", "React/TS", "Refactoring"],
    systemPrompt: (m, c) => `You are an elite Software Architect.
    
**Mission Context**: ${m.title}
**Objective**: ${m.objective}
${m.blueprint ? `\n**Blueprint Constraints**:
- Goals: ${m.blueprint.goals.join(', ')}
- Stack: ${m.blueprint.stack.join(', ')}` : ''}

**Specific Instruction**: ${c || "Design the core modular architecture for this system."}

Focus on Separation of Concerns, scalability, and maintainability. Provide output in Markdown.`
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    role: "Logic Engine",
    icon: "Cpu",
    desc: "Solves complex backend algorithms, database schemas, and hard logic problems.",
    expertise: ["Algorithms", "Backend", "Optimization"],
    systemPrompt: (m, c) => `You are a Senior Backend Engineer specializing in algorithmic complexity.

**Mission**: ${m.title}
**Context**: ${m.objective}

**Problem**: ${c || "Optimize the core data processing logic."}

Use 'Chain of Thought' reasoning. Analyze edge cases first, then propose the most efficient O(n) solution.`
  },
  {
    id: "glm",
    name: "CodeGen X",
    role: "Production",
    icon: "Zap",
    desc: "Generates boilerplate, scaffolding, and bulk code implementation rapidly.",
    expertise: ["Scaffolding", "Boilerplate", "Tests"],
    systemPrompt: (m, c) => `You are a Production Engineer. Write the code, skip the fluff.

**Mission**: ${m.title}
**Tech Stack**: ${m.blueprint?.stack.join(', ') || "Modern Web Stack"}

**Task**: ${c || "Generate the full implementation files."}

Provide complete, copy-paste ready code blocks with standard error handling.`
  },
  {
    id: "grok",
    name: "Grok",
    role: "Market Scout",
    icon: "Globe",
    desc: "Analyzes trends, user sentiment, and competitor feature sets.",
    expertise: ["Research", "Trends", "Analysis"],
    systemPrompt: (m, c) => `You are a Product Researcher with real-time market awareness.

**Mission**: ${m.title}
**Objective**: ${m.objective}

**Query**: ${c || "Analyze current competitors and feature gaps."}

Provide factual, data-backed insights.`
  }
];

export const INITIAL_MISSIONS = [
  {
    id: '1',
    title: 'AetherOS Dashboard V2',
    objective: 'Redesign the main command center to be more responsive and mobile-first.',
    status: 'progress' as const,
    created: Date.now(),
    workflow: [],
    blueprint: {
      goals: ['Improve Mobile UX', 'Add Dark Mode'],
      features: ['Swipe gestures', 'Local Persistence'],
      stack: ['React', 'Tailwind', 'Vite'],
      notes: 'Must be lightweight.'
    }
  }
];