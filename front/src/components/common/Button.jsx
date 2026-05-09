import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  size = '',
  onClick,
  type = 'button',
  className = '',
  href,
  ...props
}) => {
  const classes = [
    'btn',
    `btn-${variant}`,
    size ? `btn-${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /* Render as anchor when href is provided */
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
