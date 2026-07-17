// learnX — Main App JS
// Theme, animations, utilities

// ═══ Theme System ═══
(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    updateThemeIcon(true);
  }
})();

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
  const icon = document.getElementById('themeIcon');
  if (icon) icon.textContent = isDark ? '☀️' : '🌙';
}

// ═══ Spotlight Effect ═══
function spot(e, el) {
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--spot-x', ((e.clientX - rect.left) / rect.width * 100) + '%');
  el.style.setProperty('--spot-y', ((e.clientY - rect.top) / rect.height * 100) + '%');
}

// ═══ Scroll Reveal ═══
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});

// ═══ Telegram Modal ═══
function openTG(e) {
  if (e) e.preventDefault();
  window.open('https://t.me/+ESpx_sb8saw2NTE1', '_blank');
}

// ═══ API Helper ═══
const API = {
  base: '/api',

  async get(endpoint, params = {}) {
    const query = new URLSearchParams(params).toString();
    const url = query ? `${this.base}/${endpoint}?${query}` : `${this.base}/${endpoint}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
  },

  async getToken() {
    return this.get('token');
  },

  async getBatches(source = 'pw') {
    return this.get('batches', { source });
  },

  async getStreamUrl(batch_id, subject_id, topic_id, video_id) {
    return this.get('stream', { batch_id, subject_id, topic_id, video_id });
  },

  async proxy(type, path) {
    return this.get('proxy', { type, path });
  }
};

// ═══ Utility ═══
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function fmtDur(s) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  return `${m}:${String(sec).padStart(2,'0')}`;
}

function fmtDate(ts) {
  return ts ? new Date(ts * 1000).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s || '';
  return d.innerHTML;
}

// ═══ Loading State ═══
function showLoading(el, text = 'Loading...') {
  el.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem;gap:1rem;">
      <div class="shimmer" style="width:48px;height:48px;border-radius:12px;"></div>
      <div style="font-size:0.8rem;color:var(--muted-fg);font-weight:500;">${text}</div>
    </div>
  `;
}

function showError(el, msg = 'Something went wrong') {
  el.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem;gap:1rem;text-align:center;">
      <div style="font-size:2rem;">😵</div>
      <div style="font-size:0.9rem;font-weight:600;color:var(--fg);">${msg}</div>
      <button onclick="location.reload()" class="btn btn-ghost" style="font-size:0.8rem;">Try Again</button>
    </div>
  `;
}
