import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, MapPin, MessagesSquare, Route, Send } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CoverageInterestForm } from "./CoverageInterestForm";
import "./community.css";

const SHARE_COPY = "Fibrehood is bringing fibre to our area. The more of us register, the sooner they build: fibrehood.co.zw/coverage";
const JOURNEY = [
  { Icon: MapPin, title: "Register your area", detail: "Tell us where you’d like to get connected." },
  { Icon: MessagesSquare, title: "Invite your neighbours", detail: "Share the registration link with your community." },
  { Icon: Route, title: "Help shape the next build", detail: "Local interest helps Fibrehood decide where to build next." },
];

export default function CommunityInterestSection({ initialAddress }) {
  const [shareOpened, setShareOpened] = useState(false);
  const reduce = useReducedMotion();
  return (
    <section className="community" aria-labelledby="community-title">
      <header className="community-mast">
        <picture>
          <source media="(max-width: 640px)" srcSet="/images/coverage/community/neighbourhood-mobile.webp" />
          <img className="community-photo" alt="" loading="lazy" width="1760" height="678"
            src="/images/coverage/community/neighbourhood.webp" />
        </picture>
        <div className="container-lattice community-intro">
          <p className="community-kicker">Connected communities</p>
          <h2 id="community-title">Bring fibre to<br/><em>your street.</em></h2>
          <p>Every neighbourhood starts with a voice. Tell us where yours needs fibre.</p>
          <a href="#coverage-register" className="community-jump">Register your area <ArrowDown size={18} aria-hidden="true"/></a>
        </div>
      </header>
      <div className="container-lattice community-body">
        <div id="coverage-register" className="community-register">
          <CoverageInterestForm initialAddress={initialAddress} />
        </div>
        <aside className="community-story" aria-labelledby="community-journey">
          <h3 id="community-journey">From one home<br/>to a neighbourhood.</h3>
          <ol>{JOURNEY.map(({ Icon, title, detail }, i) => (
            <li key={title}>
              <motion.span className="community-stop" aria-hidden="true"
                initial={false} whileInView={reduce ? undefined : { scale: [1, 1.13, 1] }}
                viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.4 }}>
                <Icon size={18} />
              </motion.span>
              <div><strong>{title}</strong><p>{detail}</p></div>
            </li>
          ))}</ol>
          <div className="community-invite">
            <p className="community-kicker"><Send size={15} aria-hidden="true"/> Community invitation</p>
            <blockquote>{SHARE_COPY}</blockquote>
            <a href={`https://wa.me/?text=${encodeURIComponent(SHARE_COPY)}`} target="_blank" rel="noreferrer" onClick={() => setShareOpened(true)}>
              Share on WhatsApp <ArrowUpRight size={18} aria-hidden="true"/>
            </a>
            {shareOpened && <p role="status">Your WhatsApp message is ready to share.</p>}
          </div>
          <p className="community-partner">Manage a complex or estate? <Link to="/partners">Partner with us</Link></p>
        </aside>
      </div>
    </section>
  );
}
