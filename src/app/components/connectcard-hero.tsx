'use client'

import { useState } from 'react'
import { ConnectCardScene } from './connectcard-scene'

type ProfileId = 'professional' | 'business' | 'campus'

const profiles: { id: ProfileId; label: string; role: string; features: string[] }[] = [
  { id: 'professional', label: 'Professionnel', role: 'Consultant·e indépendant·e', features: ['Coordonnées', 'Réseaux', 'Portfolio'] },
  { id: 'business', label: 'Entreprise', role: 'Équipe & marque', features: ['Contact', 'Équipe', 'Site web'] },
  { id: 'campus', label: 'Scolaire', role: 'Étudiant·e / campus', features: ['Profil étudiant', 'Réseaux', 'Projets'] },
]

function CubeMark({ className = '' }: { className?: string }) {
  return (
    <span className={`cube-mark ${className}`} aria-hidden="true">
      <i className="cube-face cube-face-top" />
      <i className="cube-face cube-face-front" />
      <i className="cube-face cube-face-side" />
    </span>
  )
}

export function ConnectCardHero() {
  const [activeId, setActiveId] = useState<ProfileId>('professional')
  const activeProfile = profiles.find((profile) => profile.id === activeId) ?? profiles[0]

  return (
    <main className="connect-page" id="top">
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="ConnectCard, accueil">
          <CubeMark className="brand-cube" />
          <span>Connect<span>Card</span></span>
        </a>
        <nav className="header-nav" aria-label="Navigation principale">
          <a href="#card-demo">La carte</a>
          <a href="#profiles">Les usages</a>
        </nav>
        <a className="header-cta" href="#profiles">Choisir ma carte <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="eyebrow-line" /> LA RENCONTRE, EN UN GESTE</p>
          <h1 id="hero-title">Une carte.<br /><span>Mille connexions.</span></h1>
          <p className="hero-description">La carte NFC qui fait le lien entre vous et le monde. Partagez votre profil professionnel, votre activité ou votre identité scolaire d&apos;un simple geste.</p>
          <div className="hero-actions">
            <a className="primary-cta" href="#profiles">Trouver ma carte <span aria-hidden="true">↗</span></a>
            <a className="text-cta" href="#card-demo"><span className="play-mark" aria-hidden="true">▶</span> Voir la carte en action</a>
          </div>
          <div className="hero-assurances" aria-label="Avantages ConnectCard">
            <span><i aria-hidden="true">01</i> Un seul geste</span>
            <span><i aria-hidden="true">02</i> Un profil évolutif</span>
          </div>
        </div>

        <div className="hero-visual" id="card-demo" aria-label="Aperçu 3D d’une carte ConnectCard">
          <ConnectCardScene />
          <div className="visual-index" aria-hidden="true"><span>CONNECTCARD</span><i /> <span>NFC / 01</span></div>
          <div className="orbit-label orbit-label-top" aria-hidden="true"><span className="orbit-label-dot" /> CONTACT EN 1 TAP</div>
          <div className="orbit-label orbit-label-bottom" aria-hidden="true">IDENTITÉ NUMÉRIQUE <span>↗</span></div>
          <article className={`demo-card profile-${activeId}`} aria-label={`Carte de démonstration, profil ${activeProfile.label}, rôle ${activeProfile.role}`}>
            <div className="demo-card-top">
              <div className="card-brand"><CubeMark className="card-cube" /><span>Connect<span>Card</span></span></div>
              <span className="nfc-stamp">NFC <i aria-hidden="true">⌁</i></span>
            </div>
            <div className="demo-card-person">
              <span className="demo-label">PROFIL DÉMO · {activeProfile.label.toUpperCase()}</span>
              <h2>Nom Prénom</h2>
              <p>{activeProfile.role}</p>
            </div>
            <div className="demo-card-bottom">
              <div className="card-ribbons" aria-hidden="true"><i /><i /><i /></div>
              <div className="card-signature"><span>ONE TAP</span><strong>TO CONNECT</strong><CubeMark className="signature-cube" /></div>
            </div>
          </article>
          <div className="card-caption"><span>CARTE CONNECTCARD</span><span>APPROCHEZ. PARTAGEZ. CONNECTEZ.</span></div>
        </div>
      </section>

      <section className="profile-selector" id="profiles" aria-labelledby="profile-heading">
        <div className="selector-intro">
          <span className="selector-kicker">UN PROFIL POUR CHAQUE RENCONTRE</span>
          <h2 id="profile-heading">La même carte. Votre façon de connecter.</h2>
        </div>
        <div className="profile-controls" role="group" aria-label="Choisir un profil de démonstration">
          {profiles.map((profile) => (
            <button key={profile.id} className={`profile-choice ${activeId === profile.id ? 'is-selected' : ''}`} type="button" aria-pressed={activeId === profile.id} onClick={() => setActiveId(profile.id)}>
              <span className="choice-cube"><CubeMark /></span>
              <span className="choice-copy"><strong>{profile.label}</strong><span>{profile.features.join(' · ')}</span></span>
              <span className="choice-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>

      <footer className="hero-footer"><span>CONNECTCARD <i>—</i> VOTRE IDENTITÉ, EN UN GESTE</span><span>CONÇU POUR LE MONDE RÉEL</span></footer>
    </main>
  )
}
