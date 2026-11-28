(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  document.querySelectorAll("[data-content]").forEach((element) => {
    element.textContent = content[element.dataset.content] || "";
  });
  document.title = content.name;
  document.querySelector('meta[name="description"]').content = content.tagline;
  document.getElementById("current-year").textContent = new Date().getFullYear();

  const photo = document.getElementById("profile-photo");
  const placeholder = document.getElementById("profile-placeholder");
  if (content.profilePhoto) {
    photo.addEventListener("load", () => {
      placeholder.hidden = true;
      photo.hidden = false;
    });
    photo.addEventListener("error", () => {
      photo.hidden = true;
      placeholder.hidden = false;
    });
    photo.alt = `${content.name}’s avatar`;
    photo.src = content.profilePhoto;
  }

  const about = document.getElementById("about-content");
  (content.about || []).forEach((paragraph) => {
    const p = document.createElement("p");
    p.innerHTML = paragraph;
    about.appendChild(p);
  });

  const contacts = document.getElementById("profile-links");
  (content.links || []).forEach((item) => {
    const a = document.createElement("a");
    a.href = item.url;
    a.textContent = item.label;
    if (!item.url.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    contacts.appendChild(a);
  });
})();
