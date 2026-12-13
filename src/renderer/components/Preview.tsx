// Aperçu en direct d'un CV dans un cadre isolé (iframe sans accès à l'application).
// La page est rendue à la largeur d'un vrai écran puis réduite pour tenir dans le panneau.

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from 'react';

import type { Cv } from '../../shared/cv/types';
import { t } from '../../shared/i18n';
import { renderHtml } from '../lib/state';
import { Icon } from '../ui/Icon';
import { previewPrefs } from './preview-prefs';

const DEVICES = [
  { value: 'wide', label: t('preview.device.wide'), width: 1700 },
  { value: 'laptop', label: t('preview.device.laptop'), width: 1280 },
  { value: 'tablet', label: t('preview.device.tablet'), width: 820 },
  { value: 'mobile', label: t('preview.device.mobile'), width: 400 },
];

export interface PreviewHandle {
  /** Ouvre la fiche détaillée d'une carte dans l'aperçu. */
  openDetail: (key: string) => void;
  /** Rejoue les animations d'arrivée, depuis le haut de la page. */
  replay: () => void;
  setSelectMode: (enabled: boolean) => void;
}

export interface PreviewProps {
  /** CV affiché (null : rien à afficher). */
  cv: Cv | null;
  /** Éléments masqués. */
  hiddenIds?: string[];
  /** Élément mis en évidence. */
  focusId?: string | null;
  /** À changer (compteur) pour faire défiler l'aperçu jusqu'à `focusId` au prochain rendu. */
  scrollToFocus?: number;
  /** Rendu sans attendre (sinon après une courte pause, pendant la saisie). */
  immediate?: boolean;
  /** À changer quand `cv` a été modifié sur place (copie de travail). */
  version?: number;
  /** Affiche le bouton de sélection d'un élément dans l'aperçu. */
  selectable?: boolean;
  onSelect?: (id: string) => void;
  /** Contenu ajouté à droite de la barre d'outils. */
  extra?: ReactNode;
  /** Panneau masqué (le cadre et son état sont conservés). */
  hidden?: boolean;
  ref?: Ref<PreviewHandle>;
}

export function Preview({
  cv,
  hiddenIds,
  focusId = null,
  scrollToFocus = 0,
  immediate = false,
  version = 0,
  selectable = false,
  onSelect,
  extra,
  hidden,
  ref,
}: PreviewProps) {
  const [device, setDevice] = useState(previewPrefs.device);
  const [theme, setTheme] = useState(previewPrefs.theme);
  const [selectMode, setSelectModeState] = useState(false);

  const iframe = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  // État lu au moment du rendu du cadre et à la réception des messages.
  const live = useRef({
    device,
    theme,
    selectMode,
    lastScroll: 0,
    pendingFocusScroll: false,
    renderCount: 0,
    renderTimer: undefined as number | undefined,
    current: null as { cv: Cv; hidden: string[]; focusId: string | null } | null,
    onSelect,
  });
  live.current.onSelect = onSelect;

  const post = useCallback((message: Record<string, unknown>) => {
    iframe.current?.contentWindow?.postMessage(message, '*');
  }, []);

  const layout = useCallback(() => {
    const frame = iframe.current;
    const view = viewport.current;
    const box = stage.current;
    if (!frame || !view || !box) return;
    const width = DEVICES.find((d) => d.value === live.current.device)?.width || 1700;
    const available = Math.max(view.clientWidth - 2, 50);
    const scale = Math.min(1, available / width);
    const height = Math.max(view.clientHeight / scale, 300);
    frame.style.width = `${width}px`;
    frame.style.height = `${height}px`;
    frame.style.transform = `scale(${scale})`;
    box.style.width = `${width * scale}px`;
    box.style.height = `${view.clientHeight}px`;
  }, []);

  const renderNow = useCallback(({ instant = true } = {}) => {
    const state = live.current;
    if (!state.current || !iframe.current) return;
    const html = renderHtml(state.current.cv, {
      hidden: state.current.hidden,
      preview: {
        instant,
        theme: state.theme,
        initialScroll: state.pendingFocusScroll ? 0 : state.lastScroll,
        focusId: state.current.focusId,
        scrollToFocus: state.pendingFocusScroll,
        selectMode: state.selectMode,
      },
    });
    state.pendingFocusScroll = false;
    // Le marqueur unique force le rechargement, même si le contenu n'a pas changé.
    state.renderCount += 1;
    iframe.current.srcdoc = `${html}<!-- rendu ${state.renderCount} -->`;
  }, []);

  const setSelectMode = useCallback(
    (enabled: boolean) => {
      live.current.selectMode = enabled;
      setSelectModeState(enabled);
      post({ type: 'select-mode', enabled });
    },
    [post],
  );

  const replay = useCallback(() => {
    live.current.lastScroll = 0;
    renderNow({ instant: false });
  }, [renderNow]);

  useImperativeHandle(ref, () => ({ openDetail: (key) => post({ type: 'open-detail', key }), replay, setSelectMode }), [
    post,
    replay,
    setSelectMode,
  ]);

  // Taille du cadre selon le panneau ; messages de la page du CV.
  useEffect(() => {
    const observer = new ResizeObserver(() => layout());
    if (viewport.current) observer.observe(viewport.current);
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframe.current?.contentWindow || event.data?.source !== 'cv-preview') return;
      const data = event.data;
      const state = live.current;
      if (data.type === 'scroll') state.lastScroll = data.y;
      if (data.type === 'select') state.onSelect?.(data.id);
      if (data.type === 'theme' && (data.theme === 'dark' || data.theme === 'light')) {
        // Bouton jour / nuit de la page du CV : la barre d'outils et les prochains rendus suivent.
        state.theme = previewPrefs.theme = data.theme;
        setTheme(data.theme);
      }
      if (data.type === 'ready' && state.selectMode) post({ type: 'select-mode', enabled: true });
    };
    window.addEventListener('message', onMessage);
    const timers = live.current;
    return () => {
      observer.disconnect();
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timers.renderTimer);
    };
  }, [layout, post]);

  // Nouveau contenu : rendu immédiat ou après une courte pause.
  const hiddenKey = (hiddenIds ?? []).join('\n');
  const lastFocusRequest = useRef(scrollToFocus);
  useEffect(() => {
    const state = live.current;
    if (!cv) {
      state.current = null;
      return;
    }
    state.current = { cv, hidden: hiddenKey ? hiddenKey.split('\n') : [], focusId };
    if (scrollToFocus !== lastFocusRequest.current) {
      lastFocusRequest.current = scrollToFocus;
      state.pendingFocusScroll = true;
    }
    window.clearTimeout(state.renderTimer);
    if (immediate) renderNow();
    else state.renderTimer = window.setTimeout(() => renderNow(), 180);
    requestAnimationFrame(layout);
  }, [cv, hiddenKey, focusId, scrollToFocus, immediate, version, renderNow, layout]);

  // Panneau de nouveau affiché : le cadre reprend sa taille.
  useEffect(() => {
    if (!hidden) requestAnimationFrame(layout);
  }, [hidden, layout]);

  return (
    <section className="preview" hidden={hidden}>
      <div className="preview-toolbar">
        <select
          className="input input--small"
          title={t('preview.deviceTitle')}
          value={device}
          onChange={(event) => {
            live.current.device = previewPrefs.device = event.target.value;
            setDevice(event.target.value);
            layout();
          }}
        >
          {DEVICES.map((d) => (
            <option key={d.value} value={d.value}>{`${d.label} · ${d.width}px`}</option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn--ghost btn--small"
          title={t('preview.themeTitle')}
          onClick={() => {
            const next = theme === 'dark' ? 'light' : 'dark';
            live.current.theme = previewPrefs.theme = next;
            setTheme(next);
            post({ type: 'theme', theme: next });
          }}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} />
          <span>{theme === 'dark' ? t('preview.day') : t('preview.night')}</span>
        </button>
        <button type="button" className="btn btn--ghost btn--small" title={t('preview.replayTitle')} onClick={replay}>
          <Icon name="play" size={14} />
          <span>{t('preview.replay')}</span>
        </button>
        {selectable ? (
          <button
            type="button"
            className={`btn btn--ghost btn--small${selectMode ? ' is-active' : ''}`}
            aria-pressed={selectMode}
            title={t('preview.selectTitle')}
            onClick={() => setSelectMode(!selectMode)}
          >
            <Icon name="pointer" size={14} />
            <span>{t('preview.select')}</span>
          </button>
        ) : null}
        <div className="spacer" />
        <div className="preview-extra">{extra}</div>
      </div>
      <div ref={viewport} className="preview-viewport">
        <div ref={stage} className="preview-stage">
          <iframe
            ref={iframe}
            className="preview-frame"
            title={t('preview.frameTitle')}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals"
          />
        </div>
      </div>
    </section>
  );
}
