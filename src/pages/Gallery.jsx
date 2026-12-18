import SiteLayout from "../components/SiteLayout.jsx";
import WorkWithUs from "../components/WorkWithUs.jsx";
import { useCart } from "../context/CartContext.jsx";
import { arrangements } from "../data/arrangements.js";
import installations from "../assets/gallery-services-floral-installations.webp";
import nativePlants from "../assets/services-native-plant-arrangements.webp";
import customBlooms from "../assets/pink-tulips-gift-bag.webp";
import "./Gallery.css";

const services = [
  {
    title: "Floral Installations",
    text: "We create clean, contemporary designs that elevate any environment, from intimate gatherings to grand events.",
    image: installations,
    alt: "Hands arranging a bouquet on a wood table",
    radius: 30,
  },
  {
    title: "Native Plant Arrangements",
    text: "Our selection of locally sourced flora brings natural resilience and effortless elegance to your home.",
    image: nativePlants,
    alt: "Person arranging flowers",
    radius: 15,
  },
  {
    title: "Custom Floral Concepts",
    text: "Your vision, our blooms. We build arrangements that are both personal and exquisitely simple.",
    image: customBlooms,
    alt: "Pink tulips in a gift bag",
    radius: 30,
    overlay: true,
  },
];

// A tiny trash can. Shown on the minus button when only one is in the cart.
function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3 4.5h10M6.2 4.5V3.2h3.6v1.3M4.4 4.5l.6 8.2h5.9l.6-8.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Add to cart, or a − count + control once this flower is already in the bag.
function GalleryCartControl({ item }) {
  const { items, add, increase, decrease, remove } = useCart();
  const inCart = items.find((entry) => entry.name === item.name);
  const quantity = inCart ? inCart.quantity : 0;

  if (quantity < 1) {
    return (
      <button className="add-to-cart" type="button" onClick={() => add(item)}>
        Add to cart
      </button>
    );
  }

  function lower() {
    // At 1, minus removes it and the Add to cart button comes back.
    if (quantity === 1) remove(item.name);
    else decrease(item.name);
  }

  return (
    <div className="qty-stepper">
      <button
        type="button"
        onClick={lower}
        aria-label={
          quantity === 1
            ? `Remove ${item.name} from cart`
            : `Decrease quantity of ${item.name}`
        }
      >
        {quantity === 1 ? <TrashIcon /> : "−"}
      </button>
      <span aria-live="polite">{quantity}</span>
      <button
        type="button"
        onClick={() => increase(item.name)}
        aria-label={`Increase quantity of ${item.name}`}
      >
        +
      </button>
    </div>
  );
}

export default function Gallery() {
  return (
    <SiteLayout>
      <div className="shell">
        <h1 className="page-title">Gallery</h1>

        <section className="split gallery-products">
          <h2 className="split-label">Seasonal arrangements</h2>
          <ul className="product-grid">
            {/* .map() walks the array and returns one <li> per product.
                `key` helps React tell the cards apart when the list changes. */}
            {arrangements.map((item) => (
              <li className="product-card" key={item.name}>
                <div className="product-meta">
                  <p className={item.large ? "product-name product-name--large" : "product-name"}>
                    {item.name}
                  </p>
                  <p className="product-price">{item.price}</p>
                </div>
                <div className="product-photo">
                  <img src={item.image} alt={item.alt} />
                  {item.overlay ? <span className="photo-shade" /> : null}
                </div>
                <GalleryCartControl item={item} />
              </li>
            ))}
          </ul>
        </section>

        <section className="split gallery-services">
          <h2 className="split-label split-label--dark">Services</h2>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-row" key={service.title}>
                <div className="service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
                <div
                  className={
                    service.radius === 15
                      ? "service-photo service-photo--small-radius"
                      : "service-photo"
                  }
                >
                  <img src={service.image} alt={service.alt} />
                  {service.overlay ? <span className="photo-shade" /> : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <WorkWithUs compact />
    </SiteLayout>
  );
}
