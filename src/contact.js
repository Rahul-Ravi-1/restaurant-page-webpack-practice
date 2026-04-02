export default function loadContact(content) {
  const section = document.createElement("section");
  section.className = "tab-panel";

  const heading = document.createElement("h2");
  heading.textContent = "Contact";

  const details = document.createElement("p");
  details.textContent =
    "Find us at 123 Arcade Ave. Call us at (555) 010-4040 for reservations.";

  section.append(heading, details);
  content.appendChild(section);
}
