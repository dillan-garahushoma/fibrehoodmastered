import React from "react"
import { createRoot } from "react-dom/client"
import { AnimatedList } from "./components/animated-list"
import { DottedMap, type Marker } from "./components/dotted-map"
import { HeroVideoDialog } from "./components/hero-video-dialog"
import { ProgressiveBlur } from "./components/progressive-blur"
import { RippleButton } from "./components/ripple-button"
import "./style.css"

const demoMarkers: Marker[] = [
  { lat: 41.9, lng: 12.5, size: 0.75 },
  { lat: 48.8, lng: 2.3, size: 0.8 },
  { lat: 52.5, lng: 13.4, size: 0.72 },
  { lat: 35.7, lng: 139.7, size: 0.8 },
]

function App() {
  const [ripples, setRipples] = React.useState(0)

  return (
    <div className="lab-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="FibreHood research lab home">
          <span className="mark" aria-hidden="true"><i /></span>
          FibreHood <span className="wordmark-light">/ Research</span>
        </a>
        <span className="topbar-note">LOCAL EXPERIMENTS · NOT PRODUCTION UI</span>
      </header>

      <main id="top">
        <section className="intro">
          <p className="eyebrow">Creative engineering / component lab</p>
          <h1>Patterns in a real browser.</h1>
          <p className="intro-copy">Five MIT-licensed source components are running in an isolated Vite workspace. These specimens use demo data and are here to expose integration behavior, motion, and accessibility gaps.</p>
          <nav className="jump-links" aria-label="Experiments">
            <a href="#map">Map</a><a href="#video">Video dialog</a><a href="#list">Animated list</a><a href="#ripple">Ripple button</a><a href="#blur">Progressive blur</a>
          </nav>
        </section>

        <section className="experiment" id="map" aria-labelledby="map-title">
          <div className="experiment-copy">
            <p className="experiment-index">01 / SVG DATA</p>
            <h2 id="map-title">Dotted Map</h2>
            <p>Generated map samples with explicit demo markers. This is not FibreHood coverage data and must not be presented as service availability.</p>
            <p className="dependency">React · svg-dotted-map · cn helper</p>
          </div>
          <div className="map-stage">
            <DottedMap
              className="map-svg"
              role="img"
              aria-label="Illustrative dotted world map with four demo markers; not a coverage map"
              width={620}
              height={320}
              mapSamples={2600}
              markers={demoMarkers}
              dotColor="#a5b2c5"
              markerColor="#dcae00"
              dotRadius={0.25}
            />
            <span className="demo-stamp">DEMO MARKERS · NO COVERAGE CLAIM</span>
          </div>
        </section>

        <section className="experiment" id="video" aria-labelledby="video-title">
          <div className="experiment-copy">
            <p className="experiment-index">02 / MEDIA OVERLAY</p>
            <h2 id="video-title">Hero Video Dialog</h2>
            <p>Opens a local blank iframe to inspect the source dialog mechanics without loading a third-party player. Video playback and focus trapping are not validated.</p>
            <p className="dependency">React · Motion · lucide-react · cn helper</p>
          </div>
          <div className="video-stage">
            <HeroVideoDialog
              className="video-trigger"
              animationStyle="from-center"
              videoSrc="about:blank"
              thumbnailSrc="/video-poster.svg"
              thumbnailAlt="Abstract navy and yellow demo poster"
            />
            <span className="video-hint">Open dialog · press Escape to close</span>
          </div>
        </section>

        <section className="experiment" id="list" aria-labelledby="list-title">
          <div className="experiment-copy">
            <p className="experiment-index">03 / SEQUENTIAL ENTRANCE</p>
            <h2 id="list-title">Animated List</h2>
            <p>Items appear in sequence, newest at the top. The source has no reduced-motion switch and no live-region behavior; these are illustrative labels only.</p>
            <p className="dependency">React · Motion · cn helper</p>
          </div>
          <div className="list-stage">
            <AnimatedList className="demo-list" delay={550}>
              <div className="list-row"><span className="status-dot" />Plans comparison ready <small>Sample update</small></div>
              <div className="list-row"><span className="status-dot status-dot-gold" />Coverage check available <small>Sample update</small></div>
              <div className="list-row"><span className="status-dot status-dot-muted" />Signup support online <small>Sample update</small></div>
            </AnimatedList>
          </div>
        </section>

        <section className="experiment" id="ripple" aria-labelledby="ripple-title">
          <div className="experiment-copy">
            <p className="experiment-index">04 / POINTER FEEDBACK</p>
            <h2 id="ripple-title">Ripple Button</h2>
            <p>A native button creates a click-position ripple. The source omits a default button type and reduced-motion branch; this specimen is outside a form.</p>
            <p className="dependency">React · cn helper · custom rippling keyframe</p>
          </div>
          <div className="ripple-stage">
            <RippleButton
              type="button"
              className="fibrehood-button"
              rippleColor="#ffffff"
              onClick={() => setRipples((count) => count + 1)}
            >
              Check plans <span aria-hidden="true">↗</span>
            </RippleButton>
            <output className="click-count" aria-live="polite">{ripples} {ripples === 1 ? "activation" : "activations"}</output>
          </div>
        </section>

        <section className="experiment" id="blur" aria-labelledby="blur-title">
          <div className="experiment-copy">
            <p className="experiment-index">05 / EDGE MASK</p>
            <h2 id="blur-title">Progressive Blur</h2>
            <p>CSS backdrop filters soften the bottom edge of a scroll container. This is decorative only and should never obscure a price, result, or action.</p>
            <p className="dependency">React · CSS backdrop-filter · mask-image</p>
          </div>
          <div className="blur-stage">
            <div className="blur-scroll">
              <p className="blur-lead">Stay connected to what matters.</p>
              <p>Plans for a home full of devices, work that depends on a steady link, and the community beyond the router.</p>
              <p>Fibre availability depends on your address. Check your location to see the current service options.</p>
              <ProgressiveBlur height="76px" position="bottom" />
            </div>
            <label className="blur-hint">Scroll inside the text panel</label>
          </div>
        </section>

        <footer className="lab-footer">
          <span>Source files remain in <code>component-library/magicui/</code>.</span>
          <span>Local render is isolated; no production dependencies changed.</span>
        </footer>
      </main>
    </div>
  )
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>)
