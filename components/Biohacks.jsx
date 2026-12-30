'use client';

import { useEffect, useState } from 'react';
import { Icon } from './icons';
import { isLocked, tipsByRecency } from './biohacks';

const lock = <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>;

export function BiohackCard({ onOpen }) {
  const [tip, setTip] = useState(null);
  useEffect(() => setTip(tipsByRecency(new Date())[0]), []);
  if (!tip) return null;
  return (
    <button className="bio-card" onClick={onOpen}>
      <span className="bio-eyebrow">Биохак съвет · {tip.topic}</span>
      <span className="bio-card-title">{tip.title}</span>
      <span className="bio-card-text">{tip.text}</span>
      <span className="bio-more">Всички съвети {Icon.chevron}</span>
    </button>
  );
}

export default function Biohacks({ onBack }) {
  const [tips, setTips] = useState([]);
  const [open, setOpen] = useState(null);
  useEffect(() => setTips(tipsByRecency(new Date())), []);
  const today = tips[0];

  return (
    <section className="screen bio">
      <div className="topbar">
        <button className="icon-btn" aria-label="Назад" onClick={onBack}>{Icon.back}</button>
      </div>
      <div className="stack-6">
        <h1 className="display-28">Биохак съвет</h1>
        <p className="lead">Всеки ден по една малка стъпка за кожата и тялото.</p>
      </div>

      {today && (
        <article className="bio-today">
          <div className="bio-eyebrow">Днес · {today.topic}</div>
          <h2 className="display-22">{today.title}</h2>
          <p>{today.text}</p>
        </article>
      )}

      <div className="settings-title">Предишни съвети</div>
      <div className="bio-list">
        {tips.slice(1).map((t, k) => {
          const locked = isLocked(k + 1);
          const isOpen = open === t.n && !locked;
          return (
            <div key={t.n} className={`bio-item ${locked ? 'locked' : ''}`}>
              <button className="bio-item-head" aria-expanded={isOpen} onClick={() => !locked && setOpen(isOpen ? null : t.n)}>
                <span className="stack-4">
                  <span className="muted tiny cap">{t.topic}</span>
                  <span className="strong">{t.title}</span>
                </span>
                <span className="muted" style={{ transform: isOpen ? 'rotate(90deg)' : 'none' }}>{locked ? lock : Icon.chevron}</span>
              </button>
              {isOpen && <p className="bio-item-text">{t.text}</p>}
            </div>
          );
        })}
      </div>
      {tips.some((_, k) => isLocked(k)) && <p className="muted small">Още съвети има в Premium.</p>}
      <p className="muted small">Общи съвети за начин на живот, не са медицински съвет. Ако имаш здравословен проблем или приемаш лекарства, питай лекар.</p>
    </section>
  );
}
