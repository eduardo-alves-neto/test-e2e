import './Button.css';

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const variantClass = {
    primary: 'btn btn--primary',
    secondary: 'btn btn--secondary',
    onDark: 'btn btn--on-dark',
  }[variant];

  return (
    <Component className={`${variantClass} ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
