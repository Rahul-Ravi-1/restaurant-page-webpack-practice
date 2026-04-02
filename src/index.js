import "./style.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const content = document.getElementById("content");
const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const contactBtn = document.getElementById("contact-btn");

function clearContent() {
  content.replaceChildren();
}

function switchTab(tabLoader) {
  clearContent();
  tabLoader(content);
}

homeBtn.addEventListener("click", () => switchTab(loadHome));
menuBtn.addEventListener("click", () => switchTab(loadMenu));
contactBtn.addEventListener("click", () => switchTab(loadContact));

loadHome(content);