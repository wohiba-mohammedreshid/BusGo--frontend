
import './Hero.css'; // Import styles

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Track Your Bus. Not Your Time.</h1>
        <p>Real-time bus tracking that helps commuters arrive smarter and faster.</p>
        <div className="hero-buttons">
          <button className="btn-primary">Track Bus</button>
          <button className="btn-secondary">View Routes</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;