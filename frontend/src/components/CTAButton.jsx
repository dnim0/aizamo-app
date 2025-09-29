// src/components/CTAButton.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";

/**
 * CTAButton - Two main variants with clear visual contrast
 * - variant: "dark"  -> .btn .btn-primary (dark button with light border)
 *            "light" -> .btn .btn-secondary-light (light button with dark border)
 * - size: "sm" | "md" | "lg"
 * - to: route path for Link/NavLink (e.g., "/get-started")
 * - useNavLink: true to use NavLink instead of Link
 * - fullWidth: make the button take full width (e.g., mobile menu)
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
  // Map variant to CSS class with inline hover fix for light variant
  const getVariantClass = (variant) => {
    switch (variant) {
      case "light":
        return "btn-secondary-light"; 
      case "dark":
      default:
        return "btn-primary"; 
    }
  };

  const variantClass = getVariantClass(variant);

  const sizeClass =
    size === "sm"
      ? "text-sm px-4 py-2"
      : size === "lg"
      ? "text-lg px-8 py-4"
      : size === "xl"
      ? "text-xl px-10 py-5"
      : "text-base px-5 py-3"; // md default

  // Fix for light variant hover - override with better hover colors
  const lightVariantStyle = variant === "light" ? {
    backgroundColor: 'transparent',
    color: 'var(--medium-brown)',
    borderColor: 'var(--medium-brown)',
    ...style
  } : style;

  const baseClasses = `btn ${variantClass} ${sizeClass} ${fullWidth ? "w-full" : ""} ${className}`;

  const Content = () => (
    <span className="inline-flex items-center justify-center whitespace-nowrap">
      {label}
    </span>
  );

  // Add hover fix for light variant via inline styles
  const handleMouseEnter = (e) => {
    if (variant === "light") {
      e.target.style.backgroundColor = 'var(--light-brown)';
      e.target.style.color = 'var(--darkest-brown)';
      e.target.style.borderColor = 'var(--medium-brown)';
    }
  };

  const handleMouseLeave = (e) => {
    if (variant === "light") {
      e.target.style.backgroundColor = 'transparent';
      e.target.style.color = 'var(--medium-brown)';
      e.target.style.borderColor = 'var(--medium-brown)';
    }
  };

  if (to) {
    const LinkComp = useNavLink ? NavLink : Link;
    return (
      <LinkComp 
        to={to} 
        className={baseClasses} 
        style={lightVariantStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...rest}
      >
        <Content />
      </LinkComp>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={baseClasses} 
      style={lightVariantStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <Content />
    </button>
  );
};

export default CTAButton;