import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-aqua-600 text-white hover:bg-aqua-700 focus-visible:outline-aqua-700 shadow-soft",
  secondary:
    "bg-navy-800 text-white hover:bg-navy-900 focus-visible:outline-navy-900",
  outline:
    "border-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white focus-visible:outline-navy-800",
  ghost: "text-navy-800 hover:bg-navy-50 focus-visible:outline-navy-800",
};

const sizeClasses: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", className = "" } = props;
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, target, rel, children, onClick } = props;
    return (
      <Link href={href} target={target} rel={rel} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const buttonOnlyProps = props as ButtonAsButton;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _variant, size: _size, className: _className, ...rest } = buttonOnlyProps;
  return (
    <button {...rest} className={classes}>
      {rest.children}
    </button>
  );
}
