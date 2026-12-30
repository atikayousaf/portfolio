import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import { profile } from '@/data/profile';
import { answer, greeting, suggestions } from './answers';
import Bee from './Bee';
import styles from './ChatBot.module.css';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([{ id: 0, from: 'bot', ...greeting }]);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  // Keep the start of the newest answer in view.
  useEffect(() => {
    const log = logRef.current;
    const last = log?.lastElementChild;
    if (last) log.scrollTop = last.offsetTop - 16;
  }, [messages, open]);

  const ask = (question) => {
    const text = question.trim();
    if (!text) return;
    setMessages((all) => [
      ...all,
      { id: all.length, from: 'user', text },
      { id: all.length + 1, from: 'bot', ...answer(text) },
    ]);
    setDraft('');
  };

  const onSubmit = (event) => {
    event.preventDefault();
    ask(draft);
  };

  // On a phone the panel covers the page, so following a site link closes it.
  const onNavigate = () => {
    if (window.matchMedia('(max-width: 600px)').matches) setOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            id="chat-panel"
            className={styles.panel}
            role="dialog"
            aria-label={`Chat with ${profile.firstName}’s assistant`}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            onAnimationComplete={(target) => target.opacity === 1 && inputRef.current?.focus()}
            onKeyDown={(event) => event.key === 'Escape' && close()}
          >
            <header className={styles.header}>
              <Bee className={styles.mascot} />
              <p>
                <strong>Ask about {profile.firstName}</strong>
                <span>Automated assistant</span>
              </p>
              <button type="button" onClick={close} aria-label="Close chat">
                <Icon name="close" size={20} />
              </button>
            </header>

            <ul className={styles.log} ref={logRef} aria-live="polite">
              {messages.map((message) => (
                <li key={message.id} className={styles[message.from]}>
                  <p>{message.text}</p>
                  {message.links && (
                    <span className={styles.links}>
                      {message.links.map((link) =>
                        link.to ? (
                          <Link key={link.label} to={link.to} onClick={onNavigate}>
                            {link.label}
                          </Link>
                        ) : (
                          <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ),
                      )}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <div className={styles.suggestions}>
              {suggestions.map((suggestion) => (
                <button key={suggestion} type="button" onClick={() => ask(suggestion)}>
                  {suggestion}
                </button>
              ))}
            </div>

            <form className={styles.form} onSubmit={onSubmit}>
              <input
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type your question…"
                aria-label="Your question"
                maxLength={200}
                autoComplete="off"
              />
              <button type="submit" aria-label="Send" disabled={!draft.trim()}>
                <Icon name="send" size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {!open && (
        <span className={styles.hint} aria-hidden="true">
          Ask me!
        </span>
      )}

      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <Icon name="close" size={24} /> : <Bee className={styles.launcher} />}
      </button>
    </>
  );
}
