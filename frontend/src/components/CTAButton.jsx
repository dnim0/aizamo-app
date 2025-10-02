// src/components/CTAButton.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";

/**
 * CTAButton - Matches Hero section with animated gradient border effects
 * - variant: "dark"  -> Dark gradient button with animated border
 *            "light" -> Light button with animated border
 * - size: "sm" | "md" | "lg" | "xl"
 */
const CTAButton = ({
  label = "Get Started",
  to,
  onClick,
  variant = "dark",
  size = "md",
  useNavLink = false,
  fullWidth = false,
  className = "",
  style,
  ...rest
}) => {
  const sizeClass =
    size === "sm"
      ? "text-sm px-4 py-2"
      : size === "lg"
      ? "text-lg px-8 py-4"
      : size === "xl"
      ? "text-xl px-10 py-5"
      : "text-base px-5 py-3";

  // Use the CSS classes from App.css for proper animations
  const buttonClasses = variant === "dark"
    ? `btn btn-primary ${sizeClass} ${fullWidth ? "w-full text-center" : ""} ${className}`
    : `btn btn-secondary-light ${sizeClass} ${fullWidth ? "w-full text-center" : ""} ${className}`;

  // Override with Hero-specific inline styles while keeping CSS animations
  const finalStyles = variant === "dark"
    ? {
        background: 'linear-gradient(135deg, var(--darkest-brown), var(--dark-brown))',
        color: 'white',
        border: '2px solid var(--cream)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        ...style,
      }
    : {
        background: 'rgba(255,255,255,0.6)',
        color: 'var(--medium-brown)',
        border: '2px solid rgba(148, 124, 112, 0.3)',
        ...style,
      };

  // Handle click for navigation with tracking
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
    // Let React Router handle the navigation naturally
  };

  if (to) {
    const LinkComp = useNavLink ? NavLink : Link;
    return (
      <LinkComp 
        to={to} 
        className={buttonClasses}
        style={finalStyles}
        onClick={handleClick}
      >
        {label}
      </LinkComp>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={buttonClasses}
      style={finalStyles}
      {...rest}
    >
      {label}
    </button>
  );
};

export default CTAButton;