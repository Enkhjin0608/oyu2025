// src/Page.jsx
import React, { useMemo, useState } from "react";
import { Box } from "@mui/material";
import ResContainer from "./components/ResContainer";
import ImgContainer from "./components/ImgContainer";
import ShadowLayer from "./components/ShadowLayer";

// ---- Helper: import all SVGs in /assets (works in CRA & Vite)
function useAllSvgs() {
  let modules = {};

  // Vite style (import.meta.glob) — try first
  try {
    const globbed = import.meta?.glob?.("./assets/*.svg", { eager: true });
    if (globbed) {
      Object.entries(globbed).forEach(([path, mod]) => {
        modules[path] = mod.default || mod;
      });
    }
  } catch {}

  // CRA/Webpack fallback (require.context)
  if (Object.keys(modules).length === 0) {
    try {
      const req = require.context("./assets", false, /\.svg$/);
      req.keys().forEach((k) => {
        modules[`./assets/${k.replace("./", "")}`] = req(k);
      });
    } catch {}
  }

  return modules;
}

export default function Page() {
  const [activeId, setActiveId] = useState(null);

  const svgs = useAllSvgs();

  // You’ll add the real filename of your message window SVG here.
  // Put your notepad/message SVG in /src/assets as "message.svg".
  const MESSAGE_FILE = "./assets/message.svg";
  // Optional page background SVG (put bg.svg in /src/assets)
  const BG_FILE = "./assets/bg.svg";

  const { photos, messageSrc } = useMemo(() => {
    const entries = Object.entries(svgs);
    const messageSrc = svgs[MESSAGE_FILE] || null;

    // All files except message.svg are treated as photo tiles.
    const photos = entries
      .filter(([p]) => p !== MESSAGE_FILE)
      .map(([path, url]) => ({
        id: path, // unique id from path
        src: url,
      }));

    // Sort to keep deterministic layout (optional)
    photos.sort((a, b) => (a.id > b.id ? 1 : -1));

    return { photos, messageSrc };
  }, [svgs]);

  const closeActive = () => setActiveId(null);

  return (
    <ResContainer bgSrc={svgs[BG_FILE] || null}>
      {/* Shadow layer goes UNDER the active image (ImgContainer sets zIndex 1001) */}
      <ShadowLayer open={Boolean(activeId)} onClose={closeActive} />

      {/* Centered message window SVG */}
      {messageSrc && (
        <Box
          component="img"
          src={messageSrc}
          alt="Birthday message"
          sx={{
            position: "fixed",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: 280, sm: 360, md: 420 },
            height: "auto",
            zIndex: 900, // always below active photo & shadow
            pointerEvents: "none", // non-interactive
          }}
        />
      )}

      {/* Mosaic of photos around the message */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(4, minmax(0,1fr))",
            sm: "repeat(6, minmax(0,1fr))",
            md: "repeat(10, minmax(0,1fr))",
          },
          gap: { xs: 1, sm: 1.25, md: 1.5 },
        }}
      >
        {photos.map((img) => (
          <Box key={img.id} sx={{ display: "flex", justifyContent: "center" }}>
            <ImgContainer
              id={img.id}
              src={img.src}
              isActive={activeId === img.id}
              onActivate={(id) =>
                activeId === id ? setActiveId(null) : setActiveId(id)
              }
            />
          </Box>
        ))}
      </Box>
    </ResContainer>
  );
}
