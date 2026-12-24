import { Link } from "react-router-dom";

// variant: primary (black) | secondary (white with border) | light (white, no border)
export default function Button({ to, variant = "primary", className = "", children, ...rest }) {
  const classes = `button button--${variant} ${className}`.trim();
  return to ? (
    <Link className={classes} to={to} {...rest}>
      {children}
    </Link>
  ) : (
    <button className={classes} type="button" {...rest}>
      {children}
    </button>
  );
}
