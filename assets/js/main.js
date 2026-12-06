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
  heading.textContent = `Hi, I’m ${content.displayName?.given || content.name}.`;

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

  const renderRecentNotes = async () => {
    const list = document.getElementById("recent-notes");
    try {
      const notes = await window.SITE_NOTES.load();
      notes.sort((a, b) => b.date.localeCompare(a.date));
      const items = notes.slice(0, 3).map((note) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.className = "entry-title";
        link.href = `blog.html?post=${encodeURIComponent(note.slug)}`;
        link.textContent = note.title;
        const date = document.createElement("time");
        date.dateTime = note.date;
        date.textContent = note.date;
        item.append(link, date);
        return item;
      });
      if (!items.length) {
        const empty = document.createElement("li");
        empty.textContent = "No public notes yet.";
        items.push(empty);
      }
      list.replaceChildren(...items);
    } catch {
      list.firstElementChild.textContent = "Couldn’t load the latest notes.";
    }
  };
  renderRecentNotes();
})();
