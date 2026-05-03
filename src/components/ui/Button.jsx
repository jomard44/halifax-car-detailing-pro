import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",
  to,
  href,
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 cursor-pointer text-center";
  const sizes = "px-6 py-3 text-sm md:px-8 md:py-3.5 md:text-base";
  const variants = {
    primary:
      "bg-brand-accent text-white hover:bg-red-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    secondary:
      "bg-brand-primary text-white hover:bg-blue-900 shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    outline:
      "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white",
    ghost: "text-brand-primary hover:bg-brand-primary/10",
  };

  const cls = `${base} ${sizes} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
