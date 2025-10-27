// src/components/ShadowLayer.jsx
import React from "react";
import { Box } from "@mui/material";

export default function ShadowLayer({ open, onClose }) {
  if (!open) return null;

  return (
    <Box
      onClick={onClose}
      sx={{
        position: "fixed",
        inset: 0,
        bgcolor: "rgba(0,0,0,0.25)", // 25% opacity shadow
        zIndex: 1000,               // sits below the active image
        cursor: "zoom-out",
      }}
      aria-label="Shadow backdrop"
    />
  );
}
