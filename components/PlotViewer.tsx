import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Download, Minus, Plus, X, Scan, ArrowUpRight } from "lucide-react";
import { plots, type Plot } from "@/lib/plot-map";
import { Modal } from "./Modal";

// Native scrolling keeps the high-resolution plan responsive even on mobile.
const left = (p: Plot) => (390 + p.x) / 1600;
const top = (p: Plot) => (256 + p.y) / 1932;

export default function PlotViewer({
  initial,
  onClose,
  onSelect,
}: {
  initial?: number;
  onClose: () => void;
  onSelect: (id: number) => void;
}) {
  const pane = useRef<HTMLDivElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(String(initial ?? ""));
  const [selected, setSelected] = useState(plots.find((p) => p.id === initial));
  const [notice, setNotice] = useState("");
  const [level, setLevel] = useState(initial ? 2 : 0);
  const [focus, setFocus] = useState(initial ? selected : undefined);
  const center = useRef([0.5, 0.5]);

  useLayoutEffect(() => {
    const el = pane.current,
      sheet = map.current;
    if (!el || !sheet) return;
    const [x, y] = focus ? [left(focus), top(focus)] : center.current;
    el.scrollTo(x * sheet.offsetWidth - el.clientWidth / 2, y * sheet.offsetHeight - el.clientHeight / 2);
  }, [level, focus]);

  function zoom(next: number) {
    const el = pane.current!,
      sheet = map.current!;
    center.current = [
      (el.scrollLeft + el.clientWidth / 2) / sheet.offsetWidth,
      (el.scrollTop + el.clientHeight / 2) / sheet.offsetHeight,
    ];
    setFocus(undefined);
    setLevel(next);
  }
  function choose(p?: Plot) {
    if (!p) {
      setSelected(undefined);
      setNotice("Choose a numbered plot. 99 and 100 are common areas.");
      return;
    }
    setNotice("");
    setSelected(p);
    setValue(String(p.id));
    setFocus({ ...p });
    setLevel(Math.max(2, level));
  }
  return (
    <Modal open onClose={onClose}>
      <div className="plan-dialog atlas">
        <div className="viewer-tools">
          <h3>Plot explorer</h3>
          <button aria-label="Zoom out" disabled={!level} onClick={() => zoom(level - 1)}>
            <Minus />
          </button>
          <button aria-label="Zoom in" disabled={level === 3} onClick={() => zoom(level + 1)}>
            <Plus />
          </button>
          <button aria-label="Fit map" onClick={() => zoom(0)}>
            <Scan />
          </button>
          <button aria-label="Close viewer" onClick={onClose}>
            <X />
          </button>
        </div>
        <form
          className="plot-search"
          onSubmit={(e) => {
            e.preventDefault();
            e.currentTarget.querySelector("input")?.blur();
            choose(plots.find((p) => p.id === Number(value)));
          }}
        >
          <input
            aria-label="Plot number"
            inputMode="numeric"
            placeholder="Enter plot number"
            maxLength={3}
            value={value}
            onChange={(e) => {
              setValue(e.target.value.replace(/\D/g, ""));
              setNotice("");
              setSelected(undefined);
            }}
          />
          <button>Find plot</button>
          <a href="/images/master-plan-2d.jpg" download aria-label="Download original layout">
            <Download />
          </a>
        </form>
        <div className="plan-scroll" ref={pane}>
          <div
            className="atlas-map"
            ref={map}
            style={{ width: level ? [0, 1100, 2050, 2950][level] : "min(100%, 82.8cqh)" }}
          >
            <Image
              src="/images/master-plan-2d.jpg"
              alt="Project plan. Enter a plot number above or tap its label."
              width={1206}
              height={1456}
              unoptimized
              draggable={false}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - r.left) * 1600) / r.width - 390,
                  y = ((e.clientY - r.top) * 1932) / r.height - 256;
                const distance = (p: Plot) => Math.hypot(p.x - x, p.y - y);
                const p = plots.reduce((best, item) => (distance(item) < distance(best) ? item : best));
                if (distance(p) < 21) choose(p);
                else {
                  setSelected(undefined);
                  setValue("");
                  setNotice("Tap a plot number or use Find plot.");
                }
              }}
            />
            {selected && (
              <span
                className="plot-pin"
                style={{ top: top(selected) * 100 + "%", left: left(selected) * 100 + "%" }}
              />
            )}
          </div>
        </div>
        <div className="plot-result" aria-live="polite">
          <span>
            {notice ||
              (selected
                ? "Plot " + selected.id + " · Availability to confirm"
                : "Tap a plot number. Confirm boundaries and availability with our team.")}
          </span>
          {selected && (
            <button onClick={() => onSelect(selected.id)}>
              Ask for price <ArrowUpRight size={17} />
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
