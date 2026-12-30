import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Contact.module.css';

/**
 * A dropdown styled to match the form. The browser's own option list cannot be
 * styled, so this follows the ARIA "select-only combobox" keyboard pattern.
 */
export default function SelectField({ label, name, value, options, onChange }) {
  const id = useId();
  const listId = `${id}-list`;
  const labelId = `${id}-label`;
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const show = () => {
    setActive(Math.max(options.indexOf(value), 0));
    setOpen(true);
  };

  const choose = (option) => {
    onChange({ target: { name, value: option } });
    setOpen(false);
  };

  const onKeyDown = (event) => {
    const { key } = event;

    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }

    const last = options.length - 1;
    const moves = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };

    if (key in moves) {
      event.preventDefault();
      setActive(moves[key]);
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      choose(options[active]);
    } else if (key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    } else if (key === 'Tab') {
      choose(options[active]);
    }
  };

  return (
    <div className={styles.field}>
      <label id={labelId} htmlFor={id}>
        {label}
      </label>

      <div className={styles.select}>
        <button
          ref={buttonRef}
          id={id}
          type="button"
          role="combobox"
          className={styles.trigger}
          aria-labelledby={labelId}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open ? `${id}-${active}` : undefined}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKeyDown}
          onBlur={() => setOpen(false)}
        >
          {value}
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul
              id={listId}
              role="listbox"
              aria-labelledby={labelId}
              className={styles.menu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              // Keep focus on the button so that a click is not lost to `onBlur`.
              onPointerDown={(event) => event.preventDefault()}
            >
              {options.map((option, index) => (
                <li
                  key={option}
                  id={`${id}-${index}`}
                  role="option"
                  aria-selected={option === value}
                  data-active={index === active}
                  onPointerMove={() => setActive(index)}
                  onClick={() => {
                    choose(option);
                    buttonRef.current.focus();
                  }}
                >
                  {option}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
