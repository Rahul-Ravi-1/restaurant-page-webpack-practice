import burgerImage from "./assets/burger.png";
import friesImage from "./assets/fries.png";
import milkshakeImage from "./assets/milkshake.png";

export default function loadMenu(content) {
  const section = document.createElement("section");
  section.className = "tab-panel";

  const heading = document.createElement("h2");
  heading.textContent = "Menu";

  const items = document.createElement("div");
  items.className = "menu-row";

  const menuItems = [
    {
      title: "8-Bit Burger",
      image: burgerImage,
    },
    {
      title: "Pixel Fries",
      image: friesImage,
    },
    {
      title: "Boss Fight Milkshake",
      image: milkshakeImage,
    },
  ];

  menuItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "menu-card";

    const img = document.createElement("img");
    img.className = "menu-image";
    img.src = item.image;
    img.alt = item.title;

    const label = document.createElement("p");
    label.className = "menu-title";
    label.textContent = item.title;

    card.append(img, label);
    items.appendChild(card);
  });

  section.append(heading, items);
  content.appendChild(section);
}
