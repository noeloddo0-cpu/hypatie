import React from "react";
import ReactDOM from "react-dom/client";
import { initPrefersReducedMotion } from "motion-dom";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "katex/dist/katex.min.css";
import "./styles.css";
import App from "./App";

// Initialise le suivi de « mouvement réduit » de Motion hors de tout composant :
// sinon Motion l'installe au premier montage d'un élément animé (sous un
// MotionConfig « user » d'Animate UI) et le listener global retient le contexte
// de ce montage, donc l'élément et tout son sous-arbre DOM après démontage.
// `motion-dom` est épinglé à la version exacte de framer-motion (15.0.3) pour
// qu'une seule copie du module soit chargée et partage ce drapeau.
initPrefersReducedMotion();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
