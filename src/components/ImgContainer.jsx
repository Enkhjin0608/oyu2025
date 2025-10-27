// src/components/ImgContainer.jsx
import React from "react";
import { Box } from "@mui/material";

export default function ImgContainer({
  id,
  src,
  alt,
  isActive,
  onActivate,
}) {
  // Deterministic small randomization per tile so layout looks "disoriented"
  // but stays stable across renders. Values are small (degrees / px).
  const seed = String(id || "").split("").reduce((s, c) => {
    return (s * 31 + c.charCodeAt(0)) % 100000;
  }, 0);

  const angle = (seed % 1601) / 100 - 8; // -8deg .. +8deg
  const tx = ((seed >> 3) % 121) / 10 - 6; // -6px .. +6px
  const ty = ((seed >> 10) % 121) / 10 - 6; // -6px .. +6px

  const inactiveTransform = `translate(${tx}px, ${ty}px) rotate(${angle}deg) scale(1)`;
  const inactiveHoverTransform = `translate(${tx}px, ${ty}px) rotate(${angle}deg) scale(1.03)`;
  const activeTransform = `translate(-50%, -50%) scale(3)`;
  return (
    <Box
      component="img"
      src={src}
      alt={alt || id}
      onClick={(e) => {
        e.stopPropagation();
        onActivate(id);
      }}
      sx={{
        display: "block",
        width: { xs: 74, sm: 86, md: 96 }, // base tile size, SVG scales crisply
        height: "auto",
        borderRadius: 2,
        boxShadow: "none",
        transition: "transform 240ms ease",
        transform: isActive ? activeTransform : inactiveTransform,
        transformOrigin: "center center",
        zIndex: isActive ? 1100 : "auto", // keep above ShadowLayer when active
        position: isActive ? "fixed" : "static",
        left: isActive ? "50%" : undefined,
        top: isActive ? "50%" : undefined,
        cursor: isActive ? "zoom-out" : "pointer",
        // Slight randomized hover for non-active tiles (keeps same offset/rotation)
        "&:hover": !isActive ? { transform: inactiveHoverTransform } : undefined,
      }}
    />
  );
}
