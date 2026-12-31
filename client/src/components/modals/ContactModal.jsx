import { useRef, useState } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react';
import Modal from './Modal';
import { sendContactMessage } from '../../services/api';
import { profile } from '../../data/profile';
import styles from './ContactModal.module.css';

// Keep these limits in step with server/src/middleware/validateContact.js
const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', min: 2, max: 80, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', min: 5, max: 254, autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', min: 3, max: 120 },
  { name: 'message', label: 'Message', multiline: true, min: 10, max: 2000 },
];
const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };
const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

function validate(values) {
  const errors = {};
  for (const { name, label, min } of FIELDS) {
    const value = values[name].trim();
    if (!value) errors[name] = `${label} is required.`;
    else if (value.length < min) errors[name] = `Use at least ${min} characters.`;
  }
  const email = values.email.trim();
  if (email && !EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.';
  return errors;
}

// This component stays mounted while closed, so a half-written message is kept.
export default function ContactModal({ open, onClose }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const busy = useRef(false); // blocks double clicks before React re-renders
  const formRef = useRef(null);

  if (!open) return null;

  const close = () => {
    if (status.state !== 'sending') setStatus({ state: 'idle', message: '' });
    onClose();
  };

  const change = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const focusFirstError = (found) => {
    const first = FIELDS.find((field) => found[field.name]);
    if (first) formRef.current?.elements[first.name]?.focus();
  };

  const submit = async (event) => {
    event.preventDefault();
    if (busy.current) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(found);

    busy.current = true;
    setStatus({ state: 'sending', message: '' });
    try {
      const result = await sendContactMessage(values);
      setValues(EMPTY);
      setStatus({ state: 'success', message: result.message });
    } catch (error) {
      if (error.fields) setErrors(error.fields);
      setStatus({ state: 'error', message: error.message });
    } finally {
      busy.current = false;
    }
  };

  const sending = status.state === 'sending';

  return (
    <Modal title="Start a Conversation" description="Tell me what's on your mind. All fields are required." onClose={close}>
      {status.state === 'success' ? (
        <div className={styles.success} role="status">
          <CircleCheck size={44} aria-hidden="true" />
          <p>{status.message}</p>
          <button type="button" className="btn btn-primary" onClick={close} autoFocus>Done</button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={submit} noValidate className={styles.form}>
          {FIELDS.map((field, index) => {
            const Control = field.multiline ? 'textarea' : 'input';
            const errorId = `contact-${field.name}-error`;
            return (
              <div key={field.name} className={styles.field}>
                <label htmlFor={`contact-${field.name}`}>{field.label}</label>
                <Control
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={field.type}
                  rows={field.multiline ? 5 : undefined}
                  maxLength={field.max}
                  autoComplete={field.autoComplete}
                  required
                  data-autofocus={index === 0 ? true : undefined}
                  value={values[field.name]}
                  onChange={change}
                  readOnly={sending}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? errorId : undefined}
                />
                {errors[field.name] && <p id={errorId} className={styles.error}>{errors[field.name]}</p>}
              </div>
            );
          })}

          {/* Honeypot: hidden from people, tempting to bots. */}
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" name="website" value={values.website} onChange={change} tabIndex={-1} autoComplete="off" />
          </div>

          {status.state === 'error' && (
            <p className={styles.alert} role="alert">
              <CircleAlert size={18} aria-hidden="true" />
              <span>{status.message} You can also write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.</span>
            </p>
          )}

          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? <LoaderCircle size={18} className={styles.spin} aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
            {sending ? 'Sending…' : 'Send message'}
          </button>
        </form>
      )}
    </Modal>
  );
}
