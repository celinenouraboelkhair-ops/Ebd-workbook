import { items } from "./items.js";

export function renderItems(list) {
  const container = document.querySelector("#list");
  container.innerHTML = "";

  list.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("product");
    li.textContent = item.name;
    container.append(li);
  });
}

export function matching() {
  return items.filter((item) => item.category === "bags");
}

export function start() {
  renderItems(items);

  document.querySelector("#select").addEventListener("click", () => {
    renderItems(matching());
  });
}

