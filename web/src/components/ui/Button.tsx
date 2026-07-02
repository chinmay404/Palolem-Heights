import Link from "next/link";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  /** solid: palm fill · ghost: hairline · *-night: for dark interludes */
  variant?: "solid" | "ghost" | "ghost-night" | "solid-night";
  disabled?: boolean;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

// Rectangular, 1px, uppercase tracked — the luxury-hotel register.
export function Button({
  href,
  onClick,
  type = "button",
  variant = "ghost",
  disabled,
  external,
  className = "",
  children,
}: ButtonProps) {
  const cls = `btn btn-${variant} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          className={cls}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}
