'use client';

import { useState } from 'react';
import { Icon } from './icons';

// „Мои упражнения“: засега заявка по имейл. След теста – лични програми с профил.
const EMAIL = 'support.leya@gmail.com';
const SUBJECT = 'FACEtetica – Мои упражнения';
const BODY = [
  'Здравей!',
  '',
  'Коя зона искам да раздвижа (чело, очи, бузи, устни, челюст, шия…):',
  '',
  'Какво искам да постигна или какво ме притеснява:',
  '',
  'Колко време на ден имам (напр. 3, 5 или 10 минути):',
  '',
  'Упражнение, което съм видял/а и искам да го има (линк или описание):',
  '',
].join('\n');

export default function MyExercises({ onBack }) {
  const [copied, setCopied] = useState(false);
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  return (
    <section className="screen my-ex">
      <div className="topbar">
        <button className="icon-btn" aria-label="Назад" onClick={onBack}>{Icon.back}</button>
      </div>
      <div className="stack-6">
        <h1 className="display-28">Мои упражнения</h1>
        <p className="lead">Искаш упражнение или кратка програма точно за теб? Разкажи ни какво искаш да раздвижиш и ще го подготвим.</p>
      </div>

      <div className="settings-group">
        <div className="settings-title">Какво да ни напишеш</div>
        <ul className="my-ex-list">
          <li>Коя зона искаш да раздвижиш</li>
          <li>Какво искаш да постигнеш</li>
          <li>Колко минути на ден имаш</li>
          <li>Упражнение, което си видял/а някъде и искаш да го има</li>
        </ul>
      </div>

      <a className="cta pink-cta my-ex-cta" href={href}>Напиши ни</a>
      <button className="settings-link" onClick={copy}>
        <span className="stack-4"><span className="strong">{EMAIL}</span><span className="muted small">{copied ? 'Копирано' : 'Ако имейлът не се отвори, копирай адреса'}</span></span>
        <span className="muted">{copied ? Icon.check : Icon.chevron}</span>
      </button>
      <p className="muted small">Отговаряме лично. Новите упражнения се появяват в приложението, без да го обновяваш.</p>
    </section>
  );
}
