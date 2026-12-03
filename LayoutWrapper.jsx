import { useId, useState } from 'react';

export function LayoutWrapper({ title, children, tone = 'blue' }) {
  const titleId = useId();

  return (
    <section className={`layout layout--${tone}`} aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      <div className="layout-content">{children}</div>
    </section>
  );
}

export default function LayoutDemo() {
  const [registered, setRegistered] = useState(false);

  return (
    <div className="layout-grid">
      <LayoutWrapper title="Session details">
        <p>Build a component library with reusable layout primitives.</p>
        <dl className="details">
          <div><dt>Time</dt><dd>Thursday, 4:00 PM</dd></div>
          <div><dt>Duration</dt><dd>45 minutes</dd></div>
          <div><dt>Format</dt><dd>Live workshop</dd></div>
        </dl>
      </LayoutWrapper>
      <LayoutWrapper title="Workshop signup" tone="mint">
        {registered ? (
          <>
            <p role="status">Your workshop seat is reserved for this demo.</p>
            <button type="button" className="choice" onClick={() => setRegistered(false)}>Cancel reservation</button>
          </>
        ) : (
          <>
            <p>Reserve a seat for the live coding exercise.</p>
            <button type="button" className="primary" onClick={() => setRegistered(true)}>Reserve a seat</button>
          </>
        )}
      </LayoutWrapper>
    </div>
  );
}
