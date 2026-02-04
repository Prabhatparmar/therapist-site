import therapistImg from "../assets/maya-reynolds.jpg.jpeg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h2>
            Anxiety & trauma therapist in Santa Monica helping you feel more grounded
          </h2>
          <p>
            Feeling overwhelmed, anxious, or emotionally exhausted can be draining.
            I offer warm, evidence-based therapy to help you feel calmer, safer, and
            more connected to yourself.
          </p>
          <button className="btn">Schedule a free consult</button>
        </div>
        <div className="hero-image">
          <img src={therapistImg} alt="Dr. Maya Reynolds, PsyD" />
        </div>

      </div>
    </section>
  );
};

export default Hero;
