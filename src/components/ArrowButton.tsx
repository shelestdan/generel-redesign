import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from './icons';

type ArrowButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  tone?: 'red' | 'white' | 'ghost';
};

export function ArrowButton({
  children,
  tone = 'red',
  className = '',
  ...props
}: ArrowButtonProps) {
  return (
    <button className={`arrow-button arrow-button--${tone} ${className}`} {...props}>
      <span className="arrow-button__label">{children}</span>
      <span className="arrow-button__icon" aria-hidden="true">
        <ArrowRight size={15} strokeWidth={2.4} />
      </span>
    </button>
  );
}
