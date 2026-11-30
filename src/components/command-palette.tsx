"use client";

import { Fragment, useEffect, useId, useRef, useState, type ComponentType } from "react";
import { CornerDownLeft, Search } from "lucide-react";
import { Dialog } from "./dialog";

export type Command = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
  commands,
}: {
  open: boolean;
  onClose: () => void;
  commands: Command[];
}) {
  return (
    <Dialog open={open} onClose={onClose} title="Command menu" className="palette-dialog">
      {open && <PaletteBody commands={commands} onClose={onClose} />}
    </Dialog>
  );
}

function PaletteBody({ commands, onClose }: { commands: Command[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const q = query.trim().toLowerCase();
  const results = q
    ? commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q))
    : commands;
  const current = Math.min(active, Math.max(results.length - 1, 0));

  useEffect(() => {
    // The dialog opens after this child mounts; wait a frame so focus lands in the field.
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${current}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [current]);

  function run(command?: Command) {
    if (!command) return;
    onClose();
    command.run();
  }

  let lastGroup = "";
  return (
    <div className="palette">
      <div className="palette-search">
        <Search size={18} aria-hidden={true} />
        <input
          ref={inputRef}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results.length ? `${listId}-${current}` : undefined}
          aria-label="Search commands and chapters"
          placeholder="Jump to a view, chapter or action…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((current + 1) % Math.max(results.length, 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((current - 1 + results.length) % Math.max(results.length, 1));
            } else if (e.key === "Enter") {
              e.preventDefault();
              run(results[current]);
            }
          }}
        />
        <kbd>Esc</kbd>
      </div>
      <ul className="palette-list" role="listbox" id={listId} ref={listRef} aria-label="Commands">
        {results.map((command, i) => {
          const heading = command.group !== lastGroup ? command.group : "";
          lastGroup = command.group;
          const Icon = command.icon;
          return (
            <Fragment key={command.id}>
              {heading && (
                <li role="presentation" className="palette-group">
                  {heading}
                </li>
              )}
              <li
                id={`${listId}-${i}`}
                data-index={i}
                role="option"
                aria-selected={i === current}
                className={i === current ? "active" : ""}
                onMouseMove={() => i !== current && setActive(i)}
                onClick={() => run(command)}
              >
                <Icon size={16} aria-hidden={true} />
                <span>{command.label}</span>
                {command.hint && <kbd>{command.hint}</kbd>}
                {i === current && (
                  <CornerDownLeft className="palette-enter" size={14} aria-hidden={true} />
                )}
              </li>
            </Fragment>
          );
        })}
      </ul>
      {!results.length && <p className="palette-empty">Nothing matches “{query}”.</p>}
      <footer className="palette-footer">
        <span>
          <kbd>↑</kbd>
          <kbd>↓</kbd> move
        </span>
        <span>
          <kbd>Enter</kbd> open
        </span>
      </footer>
    </div>
  );
}
