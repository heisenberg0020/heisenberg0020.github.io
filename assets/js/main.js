(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  document.querySelectorAll("[data-content]").forEach((element) => {
    element.textContent = content[element.dataset.content] || "";
  });
  document.title = content.name;
  document.querySelector('meta[name="description"]').content = content.tagline;
  const heading = document.getElementById("author-name");
  if (content.displayName?.given && content.displayName?.family) {
    const family = document.createElement("i");
    family.textContent = content.displayName.family;
    heading.replaceChildren(content.displayName.given + " ", family);
  } else {
    heading.textContent = content.name;
  }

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
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = " ↗";
      a.appendChild(arrow);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    contacts.appendChild(a);
  });
})();
