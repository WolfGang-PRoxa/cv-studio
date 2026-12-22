import { Icon } from '../../ui/Icon';
import type { UiIconName } from '../../ui/icons';

/** En-tête d'une carte des paramètres. */
export function CardHead({ icon, title, subtitle }: { icon: UiIconName; title: string; subtitle?: string }) {
  return (
    <div className="card-head">
      <Icon name={icon} size={20} />
      <div>
        <h2>{title}</h2>
        {subtitle !== undefined ? <p className="muted">{subtitle}</p> : null}
      </div>
    </div>
  );
}
