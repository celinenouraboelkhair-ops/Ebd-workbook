
/**
 * Adds one product card to the end of the list.
 *
 * @param {string} name
 * @param {number} price
 * @returns {void}
 */
export function addProduct(name, price) {
  const card = document.createElement("li");
  card.classList.add("card");

  const heading = document.createElement("h3");
  heading.textContent = name;

  const priceElement = document.createElement("p");
  priceElement.classList.add("price");
  priceElement.textContent = `${price} EGP`;

  card.append(heading, priceElement);

  document.querySelector("#list").append(card);
}

/**
 * Removes the card with that name, if there is one.
 *
 * @param {string} name
 * @returns {void}
 */
export function removeProduct(name) {
  const card = Array.from(document.querySelectorAll("#list .card")).find(
    (card) => card.querySelector("h3").textContent === name
  );

  if (card) {
    card.remove();
  }
}

/**
 * Marks the card with that name as sold out.
 *
 * @param {string} name
 * @returns {void}
 */
export function markSoldOut(name) {
  const card = Array.from(document.querySelectorAll("#list .card")).find(
    (card) => card.querySelector("h3").textContent === name
  );

  if (card) {
    card.classList.add("sold-out");
  }
}

/**
 * Removes every card from the list.
 *
 * @returns {void}
 */
export function clearProducts() {
  document.querySelectorAll("#list .card").forEach((card) => {
    card.remove();
  });
}

/**
 * Connects the Add and Reset buttons to their functions.
 *
 * @returns {void}
 */
export function wireButtons() {
  document.querySelector("#add").addEventListener("click", () => {
    addProduct("Notebook", 45);
  });

  document.querySelector("#reset").addEventListener("click", () => {
    clearProducts();
  });
}
