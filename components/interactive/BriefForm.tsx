'use client';
/**
 * The "Send the brief" form.
 * It has no server yet: set NEXT_PUBLIC_BRIEF_ENDPOINT (for example a Formspree or Basin URL)
 * and submissions are POSTed there as form data. Until then it explains that sending isn't live.
 */
import { useState, type FormEvent } from 'react';
import { C } from '@/components/ui/kit';
import { CONTACT } from '@/content/site';

const FIELDS: [string, string, string][] = [
  ['name', 'FULL NAME', 'text'],
  ['email', 'EMAIL ADDRESS', 'email'],
  ['company', 'COMPANY OR BRAND', 'text'],
  ['type', 'TYPE OF EVENT', 'text'],
  ['city', 'CITY', 'text'],
  ['date', 'DATE OR MONTH', 'text'],
  ['guests', 'NUMBER OF GUESTS', 'text'],
  ['budget', 'BUDGET RANGE', 'text'],
];

export function BriefForm({ col }: { col: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'offline' | 'error'>('idle');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = process.env.NEXT_PUBLIC_BRIEF_ENDPOINT;
    if (!url) {
      setState('offline');
      return;
    }
    setState('sending');
    try {
      const r = await fetch(url, {
        method: 'POST',
        body: new FormData(e.currentTarget),
        headers: { Accept: 'application/json' },
      });
      setState(r.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  };
  const msg = {
    idle: '',
    sending: 'Sending…',
    sent: 'Thank you. The brief is with us, and we’ll be in touch.',
    offline: `Sending isn’t switched on yet. Please call ${CONTACT.phone} for now.`,
    error: `That didn’t go through. Please try again, or call ${CONTACT.phone}.`,
  }[state];
  return (
    <form
      className="abs brief"
      onSubmit={submit}
      style={{ left: 0, top: 0, width: '100%', height: '100%', color: col, ['--o' as string]: 2 }}
    >
      {FIELDS.map(([k, label, type], i) => (
        <label
          key={k}
          className="field"
          style={{ left: `${680 + (i % 2) * 500}rem`, top: `${180 + Math.floor(i / 2) * 130}rem`, width: '460rem' }}
        >
          <span>{label}</span>
          <input
            name={k}
            type={type}
            required={k === 'name' || k === 'email'}
            autoComplete={k === 'name' ? 'name' : k === 'email' ? 'email' : 'off'}
          />
        </label>
      ))}
      <label className="field" style={{ left: '680rem', top: '720rem', width: '960rem' }}>
        <span>TELL US ABOUT THE GOAL, THE GUESTS AND THE ROOM</span>
        <textarea name="message" />
      </label>
      <button
        type="submit"
        className="btn sendBtn"
        style={{ position: 'absolute', left: '680rem', top: '1000rem', background: C.orange, color: C.night }}
        disabled={state === 'sending'}
      >
        Send the brief →
      </button>
      <p
        className="formMsg"
        role="status"
        style={{ position: 'absolute', left: '680rem', top: '1090rem', fontSize: '18rem', width: '900rem' }}
      >
        {msg}
      </p>
    </form>
  );
}
