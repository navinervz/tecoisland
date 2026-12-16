'use client';
// UI روی صحنه: نوار ناوبری بالا + سه پنل داشبورد پایین + فوتر. مطابق کانسپت مرجع.
export default function DashboardOverlay() {
  return (
    <>
      <nav style={navBar}>
        {['Home', 'Services', 'Concierge', 'About', 'Contact'].map((t, i) => (
          <a key={t} style={{ ...navItem, ...(i === 0 ? navOn : {}) }}>{t}</a>
        ))}
      </nav>

      <div style={panels}>
        <div style={panel}>
          <div style={ph}>Latest News</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={thumb}>TECO<br />INTAKE</div>
            <div>
              <div style={{ font: '700 12px Inter', color: '#bcd8ff' }}>Teco INTAKE CONCIERGE فعال شد</div>
              <div style={{ font: '500 10px/1.5 Inter', color: '#8fa8d6', marginTop: 3 }}>
                پذیرش هوشمند بریف، ساخت client_ref و تحویل خودکار به تیم ایجنت‌ها — دوزبانه fa/en.
              </div>
            </div>
          </div>
        </div>

        <div style={panel}>
          <div style={ph}>Live Pipeline</div>
          {[
            ['Structure Planner', 'DONE ✓', '#41e0c0'],
            ['Copy · SEO', 'RUNNING', '#5fd0ff'],
            ['Frontend A/B', 'QUEUED', '#8fb4ff'],
            ['QA Sentinel', 'REVISION 1/2', '#ff6a86'],
          ].map(([a, s, c]) => (
            <div key={a} style={row}>
              <b>{a}</b><span style={{ color: c as string, font: '600 10px monospace' }}>{s}</span>
            </div>
          ))}
        </div>

        <div style={panel}>
          <div style={ph}>System Status</div>
          {[['Agents Online', 100], ['Realtime Feed', 92], ['Job Queue', 64]].map(([l, v]) => (
            <div key={l as string} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0', font: '600 10px Inter', color: '#bcd8ff' }}>
              {l}
              <span style={track}><span style={{ ...fill, width: `${v}%` }} /></span>
            </div>
          ))}
        </div>
      </div>

      <div style={foot}>Copyright © Teco Solutions 2026</div>
    </>
  );
}

const navBar: React.CSSProperties = { position: 'fixed', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 9, padding: '14px', zIndex: 10, background: 'linear-gradient(180deg,rgba(10,40,80,.5),transparent)' };
const navItem: React.CSSProperties = { font: '600 12px Inter', color: '#bcd6ff', padding: '10px 20px', cursor: 'pointer', background: 'rgba(20,60,110,.32)', border: '1px solid rgba(90,170,255,.26)', clipPath: 'polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)' };
const navOn: React.CSSProperties = { borderColor: '#5fd0ff', boxShadow: '0 0 14px rgba(95,208,255,.4)', color: '#eaf5ff' };
const panels: React.CSSProperties = { position: 'fixed', bottom: 34, left: 18, right: 18, display: 'grid', gridTemplateColumns: '1.15fr 1fr 1fr', gap: 12, zIndex: 10 };
const panel: React.CSSProperties = { background: 'rgba(12,44,88,.5)', border: '1px solid rgba(90,170,255,.28)', borderRadius: 10, padding: '10px 12px', backdropFilter: 'blur(8px)' };
const ph: React.CSSProperties = { font: '700 11px Inter', color: '#dcecff', paddingBottom: 8, marginBottom: 8, borderBottom: '1px solid rgba(90,170,255,.2)' };
const thumb: React.CSSProperties = { width: 64, height: 48, flex: '0 0 64px', borderRadius: 6, background: 'linear-gradient(135deg,#123a6e,#0a1f3e)', border: '1px solid rgba(95,208,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5fd0ff', font: '700 8px Inter', textAlign: 'center' };
const row: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', font: '600 10px Inter', color: '#bcd8ff', lineHeight: '1.9', borderBottom: '1px dashed rgba(90,170,255,.14)' };
const track: React.CSSProperties = { flex: 1, height: 8, borderRadius: 5, background: 'rgba(255,255,255,.08)', overflow: 'hidden' };
const fill: React.CSSProperties = { display: 'block', height: '100%', borderRadius: 5, background: 'linear-gradient(90deg,#2b7fe0,#5fd0ff)', boxShadow: '0 0 10px rgba(95,208,255,.6)' };
const foot: React.CSSProperties = { position: 'fixed', bottom: 10, left: 0, right: 0, textAlign: 'center', font: '500 10px Inter', color: '#6f8cba', zIndex: 10 };
