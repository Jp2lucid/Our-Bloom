// Product cards on the Gallery page. Gallery.jsx loops over this array.
// Importing an image gives us a URL string we can put in <img src={...} />.

import dawnBloom from "../assets/gallery-dawn-bloom-sunflowers.webp";
import solsticeStems from "../assets/gallery-solstice-stems-bouquet.webp";
import whisperGreens from "../assets/gallery-whisper-greens-tulips.webp";
import clarityPetals from "../assets/carousel-pink-roses.webp";
import riverStone from "../assets/carousel-pink-peonies-in-vase.webp";
import emberLeaf from "../assets/gallery-ember-leaf-white-tulips.webp";
import skylineBloom from "../assets/about-magenta-peony.webp";
import stillWaters from "../assets/pink-tulips-gift-bag.webp";

export const arrangements = [
  {
    name: "Dawn Bloom",
    price: "$55/Bunch",
    image: dawnBloom,
    alt: "Sunflowers",
    large: true,
  },
  {
    name: "Solstice Stems",
    price: "$30/Bunch",
    image: solsticeStems,
    alt: "Bouquet of lilies and carnations",
  },
  {
    name: "Whisper Greens",
    price: "$120/Bunch",
    image: whisperGreens,
    alt: "Bouquet of tulips",
  },
  {
    name: "Clarity Petals",
    price: "$55/Bunch",
    image: clarityPetals,
    alt: "Pink roses",
  },
  {
    name: "River Stone",
    price: "$30/Bunch",
    image: riverStone,
    alt: "Bouquet of peonies",
    large: true,
  },
  {
    name: "Moonlit Meadow",
    price: "$120/Bunch",
    image: solsticeStems,
    alt: "Bouquet of lilies and carnations",
  },
  {
    name: "Ember Leaf",
    price: "$55/Bunch",
    image: emberLeaf,
    alt: "White tulips",
    large: true,
  },
  {
    name: "Skyline Bloom",
    price: "$75/Bunch",
    image: skylineBloom,
    alt: "Magenta peony",
  },
  {
    name: "Still Waters",
    price: "$250/Bunch",
    image: stillWaters,
    alt: "Pink tulips in a gift bag",
    overlay: true,
    large: true,
  },
];
