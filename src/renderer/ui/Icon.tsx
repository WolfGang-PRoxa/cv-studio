import { uiIconSvg, type UiIconName } from './icons';

/** Icône de l'interface, de la couleur du texte. */
export function Icon({ name, size = 18 }: { name: UiIconName; size?: number }) {
  return <span className="ui-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: uiIconSvg(name, size) }} />;
}
