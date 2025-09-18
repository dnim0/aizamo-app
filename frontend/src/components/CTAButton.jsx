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
  // Map variant to CSS class - Updated to use new secondary-light class
  const getVariantClass = (variant) => {
    switch (variant) {
      case "light":
        return "btn-secondary-light"; // Light secondary CTA with dark border
      case "dark":
      default:
        return "btn-primary"; // Dark primary CTA with light border
    }
  };

  const variantClass = getVariantClass(variant);

  const sizeClass =
    size === "sm"
      ? "text-sm px-4 py-2"
      : size === "lg"
      ? "text-lg px-8 py-4"
      : "text-base px-5 py-3"; // md default

  const baseClasses = `btn ${variantClass} ${sizeClass} ${fullWidth ? "w-full" : ""} ${className}`;

  const Content = () => (
    <span className="inline-flex items-center justify-center whitespace-nowrap">
      {label}
    </span>
  );

  if (to) {
    const LinkComp = useNavLink ? NavLink : Link;
    return (
      <LinkComp to={to} className={baseClasses} style={style} {...rest}>
        <Content />
      </LinkComp>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses} style={style} {...rest}>
      <Content />
    </button>
  );
};

export default CTAButton;