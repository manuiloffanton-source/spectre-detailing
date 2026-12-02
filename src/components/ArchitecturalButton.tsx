import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ArchitecturalButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'obsidian' | 'ghost-light';
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  showArrow?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function ArchitecturalButton({
  children,
  variant = 'primary',
  onClick,
  href,
  type = 'button',
  showArrow = true,
  className = '',
  ariaLabel,
}: ArchitecturalButtonProps) {
  const classes = `arch-btn arch-btn--${variant} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="arch-btn__arrow" aria-hidden="true">
          &rarr;
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.985 }}
        onClick={onClick}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
    >
      {content}
    </motion.button>
  );
}
