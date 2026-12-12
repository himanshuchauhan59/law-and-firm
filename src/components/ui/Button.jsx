import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className = '',
  disabled = false,
  type = 'button',
  icon: Icon
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-heading font-bold uppercase tracking-[0.08em] transition-[background-color,border-color,color,box-shadow] duration-200 rounded-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group';

  const sizeStyles = {
    sm: 'text-[10px] px-4 py-2 gap-1.5',
    md: 'text-[11px] px-6 py-3 gap-2',
    lg: 'text-xs px-7 py-3.5 gap-2.5'
  };

  const variantStyles = {
    primary: 'bg-[#0D1B1E] hover:bg-[#1E3338] text-[#F5F2ED] border border-[#0D1B1E] shadow-sm',
    gold: 'bg-[#C9A84C] hover:bg-[#DFC272] text-[#0D1B1E] border border-[#C9A84C] shadow-sm',
    secondary: 'bg-[#F5F2ED] hover:bg-[#EAE4D9] text-[#0D1B1E] border border-[#DCD6CB]',
    outline: 'bg-transparent text-[#0D1B1E] border border-[#0D1B1E]/25 hover:border-[#8C6B1F] hover:text-[#8C6B1F]',
    outlineLight: 'bg-transparent text-white border border-white/30 hover:border-[#C9A84C] hover:text-[#C9A84C]',
    white: 'bg-[#FDFCF9] text-[#0D1B1E] hover:bg-[#F5F2ED] shadow-sm',
    ghost: 'bg-transparent text-[#8C6B1F] hover:text-[#0D1B1E] hover:bg-[#F5F2ED]'
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  const content = (
    <>
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedStyles}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedStyles} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
    >
      {content}
    </button>
  );
}
