import type { ButtonHTMLAttributes } from 'react';

import { Icon } from './Icon';
import type { UiIconName } from './icons';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'ghost-danger';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  icon?: UiIconName;
  variant?: ButtonVariant;
  size?: 'small';
  type?: 'button' | 'submit';
}

/** Bouton avec icône et libellé facultatif (sans libellé, `title` sert de nom accessible). */
export function Button({
  icon,
  variant = 'secondary',
  size,
  type = 'button',
  title,
  className,
  children,
  ...rest
}: ButtonProps) {
  const label = children !== undefined && children !== null && children !== '';
  const classes = ['btn', `btn--${variant}`, size ? `btn--${size}` : '', label ? '' : 'btn--icon', className ?? '']
    .filter(Boolean)
    .join(' ');
  return (
    <button type={type} className={classes} title={title} aria-label={label ? undefined : title} {...rest}>
      {icon ? <Icon name={icon} size={size === 'small' ? 15 : 17} /> : null}
      {label ? <span>{children}</span> : null}
    </button>
  );
}
