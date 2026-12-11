import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CoverageInterestForm } from "./CoverageInterestForm";
import "./community.css";

const SHARE_COPY = "Fibrehood is bringing fibre to our area. The more of us register, the sooner they build: fibrehood.co.zw/coverage";
const JOURNEY = [
  { title: "Register your area", detail: "Tell us where you need fibre." },
  { title: "Share with your community", detail: "Spread the word and get more neighbours involved." },
  { title: "We build when there’s enough interest", detail: "Local interest helps Fibrehood decide where to build next." },
];

export default function CommunityInterestSection({ initialAddress }) {
  const reduce = useReducedMotion();
  const entrance = reduce ? {} : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.45 } };
  return (
    <section id="coverage-register" className="community" aria-labelledby="community-title">
      <div className="container-lattice community-body">
        <motion.header className="community-intro" {...entrance}>
          <p className="community-kicker">Coverage</p>
          <h2 id="community-title">Bring FibreHood to your <em>community.</em></h2>
        </motion.header>
        <motion.div className="community-register" {...entrance}>
          <CoverageInterestForm initialAddress={initialAddress} />
        </motion.div>
        <motion.div className="community-story" {...entrance}>
          <ol aria-label="How community registration works">
            {JOURNEY.map(({ title, detail }, i) => (
              <li key={title}>
                <span className="community-stop" aria-hidden="true">{i + 1}</span>
                <div><strong>{title}</strong><p>{detail}</p></div>
              </li>
            ))}
          </ol>
          <div className="community-invite">
            <MessageCircle size={36} aria-hidden="true" />
            <blockquote>{SHARE_COPY}</blockquote>
          </div>
          <a className="community-share" href={`https://wa.me/?text=${encodeURIComponent(SHARE_COPY)}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} aria-hidden="true" /> Forward to your WhatsApp group <ArrowRight size={20} aria-hidden="true" />
          </a>
          <p className="community-partner"><Link to="/partners">Manage a complex or estate? Partner with us <ArrowRight size={18} aria-hidden="true" /></Link></p>
        </motion.div>
      </div>
    </section>
  );
}
