import SiteLayout from "../components/SiteLayout.jsx";
import YellowButton from "../components/YellowButton.jsx";
import portrait from "../assets/about-lily-smith-portrait.webp";
import peonies from "../assets/carousel-pink-peonies-in-vase.webp";
import peony from "../assets/about-magenta-peony.webp";
import tulip from "../assets/carousel-white-tulip.webp";
import tulips from "../assets/pink-tulips-gift-bag.webp";
import "./About.css";

export default function About() {
  return (
    <SiteLayout>
      <div className="shell">
        <h1 className="page-title">About</h1>

        <div className="split about-split">
          <h2 className="split-label">Our story</h2>

          <div className="story">
            <div className="author">
              <img src={portrait} alt="Lily Smith carrying a bucket of flowers" />
              <div>
                <p className="author-name">Lily Smith</p>
                <p className="author-role">Owner</p>
              </div>
            </div>

            <p className="statement">
              Our Blooms was founded in honor of Lily Smith’s loving aunts, Teresa and Beth.
            </p>

            <div className="trio">
              <img src={peonies} alt="Bouquet of peonies" />
              <img src={peony} alt="Magenta peony" />
              <img src={tulip} alt="White tulip" />
            </div>

            <div className="story-copy">
              <p>
                Lily’s journey with flowers began in the heart of Oregon, amidst the
                flourishing fields of her aunts’ flower farm. It was there, surrounded by
                the abundance of nature, that she discovered her passion for floral design.
                From learning the names of each bloom to understanding the delicate balance
                of a bouquet, she absorbed the artistry of flowers like the rich Oregon soil.
              </p>
              <p>
                Bloom & Co. is the expression of that lifelong passion, a place where her
                love for flowers translates into beautifully curated arrangements that bring
                joy and elegance to your spaces.
              </p>
            </div>

            <div className="breaker">
              <img src={tulips} alt="Pink tulips in a gift bag" />
            </div>

            <div className="story-copy">
              <p>
                From humble beginnings, Bloom&Co has grown into a beloved local destination,
                known for its artistic arrangements, personal service, and commitment to
                quality.
              </p>
              <p>Discover how we can add a touch of natural beauty to your next event.</p>
            </div>

            <YellowButton to="#contact">Book a consultation</YellowButton>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
