import { useState } from 'react';
export default function Tabs() {
  const [active, setActive] = useState(0);
  const tabs = [{ label: 'About', content: 'CommunityHub is for IYF Season 12.' }, { label: 'Team', content: 'Precious (Lead), Purity, Clement.' }, { label: 'Week 9', content: 'Router, Fetch, Hooks, Styling, Accessibility.' }];
  return <div><div style={{ display: 'flex', gap: '10px' }}>{tabs.map((t, i) => <button key={i} onClick={() => setActive(i)} style={{ fontWeight: active === i ? 'bold' : 'normal' }}>{t.label}</button>)}</div><p>{tabs[active].content}</p></div>;
}
