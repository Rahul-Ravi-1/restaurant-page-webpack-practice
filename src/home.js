import heroImage from "./assets/hero.png";

export default function loadHome(content) {
  const section = document.createElement("section");
  section.className = "tab-panel";

  const heading = document.createElement("h2");
  heading.textContent = "Welcome to Pixel Kitchen";

  const text = document.createElement("p");
  text.textContent =
    "Classic comfort food, late-night bites, and pixel-perfect flavor.";

  const image = document.createElement("img");
  image.className = "home-hero-image";
  image.src = heroImage;
  image.alt = "Pixel Kitchen hero art";

  section.append(heading, image, text);
  content.appendChild(section);
}
