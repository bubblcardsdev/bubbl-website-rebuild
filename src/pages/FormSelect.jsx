import { useEffect, useId, useRef, useState } from "react";

// Styled dropdown used by the "Book a trial" form (replaces the browser's native <select>,
// whose open list can't be styled). Keyboard: Arrow keys, Home/End, Enter/Space, Esc, type-to-jump.
// It calls onChange({ target: { value } }) so it is a drop-in for a native select.
export default function FormSelect({
  id,
  value,
  onChange,
  options = [],
  invalid = false,
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [openUp, setOpenUp] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const typed = useRef({ text: "", timer: 0 });
  const listId = useId();

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.v === value),
  );
  const current = options[selectedIndex];
  const isPlaceholder = !value;

  const openMenu = () => {
    const box = wrapRef.current?.getBoundingClientRect();
    if (box) {
      const need = Math.min(options.length * 44 + 14, 340);
      const below = window.innerHeight - box.bottom;
      setOpenUp(below < need && box.top > below);
    }
    setActive(selectedIndex);
    setOpen(true);
  };
  const closeMenu = () => setOpen(false);

  const choose = (index) => {
    const option = options[index];
    if (option) onChange({ target: { value: option.v } });
    setOpen(false);
    buttonRef.current?.focus();
  };

  // close on outside click
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  // keep the highlighted option visible
  useEffect(() => {
    if (!open) return;
    menuRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  useEffect(() => () => window.clearTimeout(typed.current.timer), []);

  const onKeyDown = (e) => {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openMenu();
        else setActive((i) => Math.min(last, i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openMenu();
        else setActive((i) => Math.max(0, i - 1));
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(last);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openMenu();
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          closeMenu();
        }
        break;
      case "Tab":
        closeMenu();
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          window.clearTimeout(typed.current.timer);
          typed.current.text += e.key.toLowerCase();
          typed.current.timer = window.setTimeout(
            () => (typed.current.text = ""),
            600,
          );
          const hit = options.findIndex(
            (o) =>
              o.v !== "" && o.l.toLowerCase().startsWith(typed.current.text),
          );
          if (hit >= 0) {
            if (!open) openMenu();
            setActive(hit);
          }
        }
    }
  };

  return (
    <div className="sl-select" data-open={open} data-up={openUp} ref={wrapRef}>
      <button
        type="button"
        id={id}
        ref={buttonRef}
        className="sl-select-btn"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid}
        data-placeholder={isPlaceholder}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={onKeyDown}
      >
        <span>{current?.l}</span>
        <svg
          className="sl-select-chevron"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="m3.5 6 4.5 4.5L12.5 6" />
        </svg>
      </button>
      {open && (
        <ul
          className="sl-select-menu"
          id={listId}
          role="listbox"
          ref={menuRef}
          aria-labelledby={id}
        >
          {options.map((option, index) => (
            <li
              key={option.v + index}
              role="option"
              aria-selected={option.v === value}
              className={[
                "sl-select-option",
                index === active ? "is-active" : "",
                option.v === value && option.v !== "" ? "is-selected" : "",
                option.v === "" ? "is-placeholder" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onMouseEnter={() => setActive(index)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(index)}
            >
              <span>{option.l}</span>
              {option.v === value && option.v !== "" && (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
