import { useEffect, useRef } from "react";
import SiteLayout from "../components/SiteLayout.jsx";
import YellowButton from "../components/YellowButton.jsx";
import WorkWithUs from "../components/WorkWithUs.jsx";
import logo from "../assets/logo-our-blooms.png";
import hero from "../assets/home-hero-pink-carnation.webp";
import sticker from "../assets/home-sticker-badge-outline.svg";
import divider from "../assets/divider-line.svg";
import peonies from "../assets/carousel-pink-peonies-in-vase.webp";
import whiteTulip from "../assets/carousel-white-tulip.webp";
import pinkRoses from "../assets/carousel-pink-roses.webp";
import whiteTulips from "../assets/gallery-ember-leaf-white-tulips.webp";
import orchid from "../assets/carousel-orchid.webp";
import installations from "../assets/home-whatwedo-1-floral-installations.webp";
import nativePlants from "../assets/services-native-plant-arrangements.webp";
import customBlooms from "../assets/pink-tulips-gift-bag.webp";
import hyacinth from "../assets/home-purple-hyacinth-banner.webp";
import "./Home.css";

const photos = [
  { src: peonies, alt: "Pink peonies in a vase" },
  { src: whiteTulip, alt: "White tulip" },
  { src: pinkRoses, alt: "Pink roses" },
  { src: whiteTulips, alt: "White tulips" },
  { src: orchid, alt: "Orchid" },
];

const services = [
  {
    number: "1",
    title: "Floral Installations",
    text: "Living art for homes, businesses, and events.",
    image: installations,
    alt: "Person with a bouquet of flowers",
    radius: 30,
  },
  {
    number: "2",
    title: "Native Plant Arrangements",
    text: "Whether it’s a private retreat or a public space, we craft floral experiences that bloom beyond expectations.",
    image: nativePlants,
    alt: "Person making a bouquet of flowers",
    radius: 15,
  },
  {
    number: "3",
    title: "Custom Floral Concepts",
    text: "Your vision, our blooms. We build arrangements that are both personal and exquisitely simple. Whether it’s a private retreat or a public space, we craft floral experiences that bloom beyond expectations.",
    image: customBlooms,
    alt: "Pink tulips",
    radius: 30,
    overlay: true,
  },
];

export default function Home() {
  const scroller = useRef(null);

  // useRef points at the real photo row in the page.
  // After the first paint, scroll it so the end photos peek in from both sides.
  useEffect(() => {
    const row = scroller.current;
    if (!row) return;
    row.scrollLeft = (row.scrollWidth - row.clientWidth) / 2;
  }, []);

  return (
    <SiteLayout>
      <header className="shell home-header">
        <img className="wordmark" src={logo} alt="Our Blooms" />
        <div className="hero">
          <img className="hero-photo" src={hero} alt="Pink carnation" />
          <div className="sticker">
            <img className="sticker-shape" src={sticker} alt="" />
            <div className="sticker-text">
              <p>New</p>
              <p className="sticker-offer">10% Off Your First Order</p>
              <p className="sticker-special">Special</p>
            </div>
          </div>
        </div>
      </header>

      <section className="who">
        <div className="who-copy">
          <p className="eyebrow">Who we are</p>
          <p className="statement">
            We’re Our Blooms® and we’re here to help you find your floral story.
          </p>
        </div>
        <YellowButton to="/about">About us</YellowButton>
      </section>

      <div className="carousel" ref={scroller}>
        <div className="carousel-track">
          {photos.map((photo) => (
            <img key={photo.alt} src={photo.src} alt={photo.alt} />
          ))}
        </div>
      </div>

      <section className="shell what-intro">
        <h2>What we do</h2>
        <p>We bring a touch of that simple magic into your world.</p>
        <img className="divider" src={divider} alt="" />
      </section>

      <ol className="shell home-services">
        {services.map((service) => (
          <li className="home-service" key={service.number}>
            <p className="home-service-number">{service.number}</p>
            <div
              className={
                service.radius === 15
                  ? "home-service-frame home-service-frame--rounder"
                  : "home-service-frame"
              }
            >
              <img src={service.image} alt={service.alt} />
              {service.overlay ? <span className="photo-shade" /> : null}
            </div>
            <div className="home-service-copy">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
            <img className="divider" src={divider} alt="" />
          </li>
        ))}
      </ol>

      <div className="shell">
        <img className="banner" src={hyacinth} alt="Purple hyacinth" />
      </div>

      <WorkWithUs />
    </SiteLayout>
  );
}
