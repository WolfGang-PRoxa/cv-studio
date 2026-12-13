// Cadre de réglage de la fenêtre au lancement : les écrans sont représentés à l'échelle,
// et un rectangle (la future fenêtre) se déplace et se redimensionne à la souris.

import {
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type Ref,
} from 'react';

import type { Bounds, DisplayInfo } from '../../shared/api';
import { t } from '../../shared/i18n';

const HANDLES = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];

export interface WindowFrameHandle {
  /** Applique (en partie) de nouvelles dimensions, ramenées dans les limites ; renvoie le résultat. */
  setBounds: (next: Partial<Bounds>) => Bounds;
  getBounds: () => Bounds;
}

interface WindowFrameProps {
  displays: DisplayInfo[];
  bounds: Bounds;
  min: { width: number; height: number };
  /** Appelé à chaque mouvement. */
  onChange?: (bounds: Bounds) => void;
  /** Appelé à la fin d'un geste. */
  onCommit?: (bounds: Bounds) => void;
  ref?: Ref<WindowFrameHandle>;
}

export function WindowFrame({ displays, bounds, min, onChange, onCommit, ref }: WindowFrameProps) {
  const [rect, setRect] = useState<Bounds>({ ...bounds });
  const rectRef = useRef(rect);
  const [scale, setScale] = useState(1);
  const [active, setActive] = useState(false);
  const element = useRef<HTMLDivElement>(null);

  // Étendue de l'ensemble des écrans (coordonnées du bureau virtuel).
  const desk = useMemo(() => {
    const box = displays.reduce(
      (acc, d) => ({
        left: Math.min(acc.left, d.bounds.x),
        top: Math.min(acc.top, d.bounds.y),
        right: Math.max(acc.right, d.bounds.x + d.bounds.width),
        bottom: Math.max(acc.bottom, d.bounds.y + d.bounds.height),
      }),
      { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity },
    );
    return { ...box, width: box.right - box.left, height: box.bottom - box.top };
  }, [displays]);

  const clampRect = (next: Bounds): Bounds => {
    const width = Math.min(Math.max(next.width, min.width), desk.width);
    const height = Math.min(Math.max(next.height, min.height), desk.height);
    const x = Math.min(Math.max(next.x, desk.left), desk.right - width);
    const y = Math.min(Math.max(next.y, desk.top), desk.bottom - height);
    return { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) };
  };

  const apply = (next: Bounds) => {
    rectRef.current = next;
    setRect(next);
    return next;
  };

  useImperativeHandle(ref, () => ({
    setBounds: (next) => apply(clampRect({ ...rectRef.current, ...next })),
    getBounds: () => ({ ...rectRef.current }),
  }));

  useEffect(() => {
    const host = element.current;
    if (!host) return;
    const layout = () => setScale(Math.min((host.clientWidth || 560) / desk.width, 300 / desk.height));
    const observer = new ResizeObserver(layout);
    observer.observe(host);
    layout();
    return () => observer.disconnect();
  }, [desk]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const box = event.currentTarget;
    const dir = (event.target as HTMLElement).dataset.dir || 'move';
    const start = { px: event.clientX, py: event.clientY, rect: { ...rectRef.current } };
    box.setPointerCapture(event.pointerId);
    setActive(true);

    const onMove = (moveEvent: globalThis.PointerEvent) => {
      const dx = (moveEvent.clientX - start.px) / scale;
      const dy = (moveEvent.clientY - start.py) / scale;
      const r = { ...start.rect };
      if (dir === 'move') {
        r.x += dx;
        r.y += dy;
      } else {
        if (dir.includes('e')) r.width = start.rect.width + dx;
        if (dir.includes('s')) r.height = start.rect.height + dy;
        if (dir.includes('w')) {
          const width = Math.max(min.width, start.rect.width - dx);
          r.x = start.rect.x + (start.rect.width - width);
          r.width = width;
        }
        if (dir.includes('n')) {
          const height = Math.max(min.height, start.rect.height - dy);
          r.y = start.rect.y + (start.rect.height - height);
          r.height = height;
        }
      }
      onChange?.(apply(clampRect(r)));
    };
    const onUp = () => {
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerup', onUp);
      box.removeEventListener('pointercancel', onUp);
      setActive(false);
      onCommit?.(rectRef.current);
    };
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerup', onUp);
    box.addEventListener('pointercancel', onUp);
  };

  // Déplacement au clavier (flèches ; Maj = pas de 50 px ; Alt = redimensionner).
  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const move = keys[event.key];
    if (!move) return;
    event.preventDefault();
    const step = event.shiftKey ? 50 : 10;
    const [dx, dy] = move;
    const r = { ...rectRef.current };
    if (event.altKey) {
      r.width += dx * step;
      r.height += dy * step;
    } else {
      r.x += dx * step;
      r.y += dy * step;
    }
    const next = apply(clampRect(r));
    onChange?.(next);
    onCommit?.(next);
  };

  return (
    <div ref={element} className="frame">
      <div className="frame-surface" style={{ width: `${desk.width * scale}px`, height: `${desk.height * scale}px` }}>
        {displays.map((display) => (
          <div
            key={display.id}
            className={`frame-screen${display.primary ? ' is-primary' : ''}`}
            style={{
              left: `${(display.bounds.x - desk.left) * scale}px`,
              top: `${(display.bounds.y - desk.top) * scale}px`,
              width: `${display.bounds.width * scale}px`,
              height: `${display.bounds.height * scale}px`,
            }}
          >
            <span className="frame-screen-label">
              {`${t(display.primary ? 'windowFrame.primaryScreen' : 'windowFrame.screen', { index: display.index })} · ${display.bounds.width}×${display.bounds.height}`}
            </span>
          </div>
        ))}
        <div
          className={`frame-window${active ? ' is-active' : ''}`}
          tabIndex={0}
          aria-label={t('windowFrame.label')}
          style={{
            left: `${(rect.x - desk.left) * scale}px`,
            top: `${(rect.y - desk.top) * scale}px`,
            width: `${rect.width * scale}px`,
            height: `${rect.height * scale}px`,
          }}
          onPointerDown={onPointerDown}
          onKeyDown={onKeyDown}
        >
          <div className="frame-window-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="frame-window-label">{`${Math.round(rect.width)} × ${Math.round(rect.height)}`}</div>
          {HANDLES.map((dir) => (
            <span key={dir} className={`frame-handle frame-handle--${dir}`} data-dir={dir} />
          ))}
        </div>
      </div>
    </div>
  );
}
