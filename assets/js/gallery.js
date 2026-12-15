(() => {
  "use strict";

  const input = document.getElementById("suche");
  const grid = document.getElementById("grid");
  const empty = document.getElementById("leer");
  const count = document.getElementById("count");

  if (!input || !grid) return;

  const cards = Array.from(grid.querySelectorAll(".tpl"));

  // Build the search text once: name, description and tags.
  const index = cards.map((card) =>
    ((card.dataset.search || "") + " " + card.textContent).toLowerCase()
  );

  function update() {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card, i) => {
      const match = !query || index[i].includes(query);
      card.hidden = !match;
      if (match) visible++;
    });

    count.textContent = visible === 1 ? "1 Vorlage" : `${visible} Vorlagen`;
    empty.hidden = visible !== 0;
  }

  input.addEventListener("input", update);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      input.value = "";
      update();
    }
  });
})();
