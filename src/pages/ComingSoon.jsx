import { useEffect } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Button from "../components/Button";

// Placeholder page used for HR / Admin / IT / Finance, Resources, Company and 404.
export default function ComingSoon({
  lead,
  title,
  chip = "Coming soon",
  accent = "is coming soon.",
  body = "We’re building this page with the same care as the rest of Bubbl. In the meantime, explore Bubbl for Educational Institutions or talk to us about a pilot.",
}) {
  useEffect(() => {
    document.title = `${title} | Bubbl`;
  }, [title]);

  return (
    <main id="top">
      <Nav />
      <section className="scene scene-dark soon">
        <div className="soon-glow" aria-hidden="true" />
        <div className="container soon-inner">
          <p className="soon-chip">
            <i aria-hidden="true" />
            {chip}
          </p>
          <h1>
            {lead} <span className="lime">{accent}</span>
          </h1>
          <p className="soon-lead">{body}</p>
          <div className="soon-actions">
            <Button splitHover href="/contact">
              Book a trial
            </Button>
            <Button secondary splitHover href="/">
              Back to home
            </Button>
          </div>
          <p className="soon-related">
            Meanwhile:{" "}
            <Link to="/industries/education">
              Bubbl for Educational Institutions →
            </Link>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
