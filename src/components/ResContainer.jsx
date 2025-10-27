// src/components/ResContainer.jsx
import React from "react";
import { Container, Box } from "@mui/material";

export default function ResContainer({ children, bgSrc }) {
  return (
    <Container
      maxWidth="lg"
      sx={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#ffeef4", // soft pink page backdrop
        p: { xs: 1.5, sm: 2.5 },
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1200,
          position: "relative",
        }}
      >
        {/* Background SVG (keeps original size, repeats to fill) */}
        {bgSrc && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 0,
              backgroundImage: `url(${bgSrc})`,
              backgroundRepeat: "repeat",
              backgroundPosition: "center",
              // keep original SVG dimensions; it will repeat if it doesn't fill
              backgroundSize: "auto",
            }}
            aria-hidden="true"
          />
        )}

        {/* Content sits above the background */}
        <Box sx={{ position: "relative", zIndex: 1 }}>{children}</Box>
      </Box>
    </Container>
  );
}
