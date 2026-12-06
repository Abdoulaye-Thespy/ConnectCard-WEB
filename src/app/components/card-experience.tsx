"use client";

import dynamic from "next/dynamic";
import { Component, type CSSProperties, type ReactNode, useState, useSyncExternalStore } from "react";
import type { CardSceneProps } from "./card-scene";
import { fr } from "../connectcard-content";

const CardScene = dynamic(() => import("./card-scene"), {
  ssr: false,
  loading: () => <div className="scene-loading" aria-hidden="true" />,
});

let webGLAvailable: boolean | undefined;
const subscribeWebGL = () => () => {};
function getWebGLSnapshot() {
  if (typeof window === "undefined") return false;
  if (webGLAvailable === undefined) {
    let context: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      const canvas = document.createElement("canvas");
      context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      const debugInfo = context?.getExtension("WEBGL_debug_renderer_info");
      const renderer = context && debugInfo
        ? context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
        : context?.getParameter(context.RENDERER);
      // Software-only WebGL in sandboxed previews cannot reliably create the scene renderer.
      webGLAvailable = Boolean(context) && !/(llvmpipe|swiftshader|softpipe)/i.test(String(renderer));
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webGLAvailable = false;
    }
  }
  return webGLAvailable ?? false;
}

type SceneStep = 0 | 1 | 2 | 3;
type SceneFallbackProps = Pick<CardSceneProps, "color" | "name" | "role" | "company" | "step">;

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function SceneFallback({ color = fr.customize.options[0].value, name, role, company, step = 0 }: SceneFallbackProps) {
  const ink = color.toLowerCase() === "#103c31" ? "#fffdf8" : "#103c31";
  return (
    <div className={`scene-fallback scene-fallback-step-${step}`}>
      {step === 3 ? (
        <div className="fallback-card-grid" aria-hidden="true"><i /><i /><i /><i /></div>
      ) : (
        <>
          {step === 1 && <div className="fallback-phone"><div className="fallback-phone-screen"><span /><strong>{name}</strong><small>{role}</small></div></div>}
          <div className="fallback-card" style={{ "--card-color": color, "--card-ink": ink } as CSSProperties}>
            <span className="fallback-brand">{fr.nav.brand}</span>
            <div><strong>{name}</strong><small>{role}</small></div>
            <small>{company}</small>
          </div>
        </>
      )}
    </div>
  );
}

export function CardExperience() {
  const canRender3D = useSyncExternalStore(subscribeWebGL, getWebGLSnapshot, () => false);
  const [step, setStep] = useState<SceneStep>(0);
  const [colorIndex, setColorIndex] = useState(0);
  const color = fr.customize.options[colorIndex] ?? fr.customize.options[0];
  const scene = fr.scenes[step];
  const fallback = <SceneFallback color={color.value} name={fr.sample.name} role={fr.sample.role} company={fr.sample.company} step={step} />;

  return (
    <section className="experience-panel" aria-label={fr.accessibility.scene}>
      <div className="scene-stage" role="img" aria-label={`${scene.title}. ${scene.caption}`}>
        {fallback}
        {canRender3D && (
          <SceneBoundary fallback={fallback}>
            <div className="scene-canvas-layer">
              <CardScene
                color={color.value}
                name={fr.sample.name}
                role={fr.sample.role}
                company={fr.sample.company}
                saveLabel={fr.phone.saveLabel}
                step={step}
                interactive
                quality="high"
              />
            </div>
          </SceneBoundary>
        )}
        <span className="scene-caption" aria-hidden="true">{fr.nav.brand}</span>
      </div>
      <div className="experience-controls">
        <div className="scene-step-list" role="group" aria-label={fr.accessibility.sceneControls}>
          {fr.scenes.map((item, index) => (
            <button
              className={`scene-step ${step === index ? "is-active" : ""}`}
              key={item.title}
              type="button"
              aria-pressed={step === index}
              onClick={() => setStep(index as SceneStep)}
            >
              <span>{item.title}</span>
              <small>{item.caption}</small>
            </button>
          ))}
        </div>
        <div className="color-control">
          <label htmlFor="card-color">{fr.customize.colorLabel}</label>
          <div className="color-slider-row">
            <input
              id="card-color"
              type="range"
              min="0"
              max={fr.customize.options.length - 1}
              step="1"
              value={colorIndex}
              aria-valuetext={color.label}
              aria-label={fr.accessibility.colorControl}
              onChange={(event) => setColorIndex(Number(event.target.value))}
            />
            <span className="selected-color" style={{ "--card-color": color.value } as CSSProperties} aria-hidden="true" />
          </div>
          <p>{fr.customize.hint}</p>
        </div>
      </div>
    </section>
  );
}
