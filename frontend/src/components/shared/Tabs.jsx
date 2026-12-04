import { useState } from 'react';
export default function Tabs() {
  const [active, setActive] = useState(0);
  const tabs = [{ label: 'About', content: 'Bursary & Scholarship Hub is for Kenyan students.' }, { label: 'Team', content: 'EMINENCE LEAGUE - Precious (Lead), Purity, Clement + 4 members.' }, { label: 'Week 12', content: 'Full-Stack: React + Express + MongoDB, Deployed.' }];
  return <div><div style={{ display: 'flex', gap: '10px' }}>{tabs.map((t, i) => <button key={i} onClick={() => setActive(i)} style={{ fontWeight: active === i ? 'bold' : 'normal' }}>{t.label}</button>)}</div><p>{tabs[active].content}</p></div>;
}
