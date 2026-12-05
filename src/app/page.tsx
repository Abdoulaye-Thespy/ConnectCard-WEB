'use client'

import { useState } from 'react'
import { Scene } from './components/scene'

type ShapeKind = 'torus' | 'orbit' | 'crystal'

const shapes: { id: ShapeKind; name: string; number: string; note: string }[] = [
  { id: 'torus', name: 'Knot study', number: '01', note: 'Continuous surface · 2 × 3' },
  { id: 'orbit', name: 'Orbit study', number: '02', note: 'Nested paths · 3 elements' },
  { id: 'crystal', name: 'Crystal study', number: '03', note: 'Faceted geometry · level 1' },
]

export default function Home() {
  const [active, setActive] = useState<ShapeKind>('torus')
  const selected = shapes.find((shape) => shape.id === active)!

  return (
    <main className="lab-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Forma Lab, accueil"><span className="mark">F.</span><span>FORMA<span className="wordmark-light"> / LAB</span></span></a>
        <div className="topbar-meta"><span className="status-dot" /> INTERACTIVE STUDY <span className="meta-divider">/</span> WEBGL 01</div>
        <a className="github-link" href="https://github.com/Abdoulaye-Thespy/ConnectCard-WEB" target="_blank" rel="noreferrer">SOURCE <span aria-hidden="true">↗</span></a>
      </header>

      <section className="intro" id="top">
        <div className="intro-copy">
          <p className="eyebrow">A SMALL PLAYGROUND FOR BIG IDEAS</p>
          <h1>Shape it.<br /><span>See it move.</span></h1>
          <p className="intro-text">A live Three.js canvas, built with React Three Fiber. Choose a study, then drag to explore the form from every angle.</p>
        </div>
        <div className="intro-index"><span>OBJECT<br />SERIES</span><strong>001<span>—</span>003</strong></div>
      </section>

      <section className="workbench" aria-label="Interactive 3D workbench">
        <div className="canvas-wrap">
          <div className="canvas-heading"><span>LIVE CANVAS</span><span>DRAG TO ROTATE <i>·</i> SCROLL TO ZOOM</span></div>
          <div className="canvas-stage"><Scene shape={active} /><div className="axis-label axis-x">X <span>—</span></div><div className="axis-label axis-y">Y <span>—</span></div><div className="axis-label axis-z">Z <span>—</span></div><div className="canvas-caption"><span>FIG. {selected.number}</span><span>{selected.note}</span></div></div>
        </div>
        <aside className="control-panel">
          <div className="panel-heading"><span>THE STUDIES</span><span className="panel-count">03</span></div>
          <div className="study-list" role="tablist" aria-label="Choose a 3D study">
            {shapes.map((shape) => (
              <button key={shape.id} className={`study-option ${active === shape.id ? 'is-active' : ''}`} role="tab" aria-selected={active === shape.id} onClick={() => setActive(shape.id)}>
                <span className="study-number">{shape.number}</span><span className="study-name">{shape.name}</span><span className="study-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div className="detail-block"><span className="detail-label">CURRENT OBJECT</span><h2>{selected.name}</h2><p>{selected.note}. Slowly rotating, fully interactive, rendered in real time.</p></div>
          <div className="tech-stack"><span className="detail-label">BUILT WITH</span><div className="tech-tags"><span>THREE.JS</span><span>R3F</span><span>NEXT.JS</span></div></div>
          <div className="panel-footer"><span className="live-pulse" /> REAL-TIME RENDERING</div>
        </aside>
      </section>
      <footer className="page-footer"><span>FORMA / LAB <i>—</i> A STUDY IN FORM</span><span>MADE TO BE TOUCHED</span></footer>
    </main>
  )
}
