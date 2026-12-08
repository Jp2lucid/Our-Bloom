import YellowButton from "./YellowButton.jsx";
import "./WorkWithUs.css";

// `compact` is a prop. Gallery passes compact so the headline wraps narrower.
export default function WorkWithUs({ compact }) {
  const className = compact ? "work work--compact" : "work";

  return (
    <section className={className}>
      <div className="work-copy">
        <p className="eyebrow">Work with us</p>
        <h2 className="statement">
          Discover how we can add a touch of natural beauty to your next event.
        </h2>
      </div>
      <YellowButton to="/about">About us</YellowButton>
    </section>
  );
}
