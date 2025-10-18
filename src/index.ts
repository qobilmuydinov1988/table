import { Product } from "./product";

const form = document.getElementById("form");
console.log(form);
form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const input = document.getElementById("product-name") as HTMLInputElement;
  const value = input.value;
  const price = document.getElementById("product-price") as HTMLInputElement;
  const priceValue = +price.value;
  console.log(value, priceValue);
  const product = new Product(value, priceValue);
  console.log(product);
  input.value = "";
  price.value = "";

  const table = document.getElementById("table-body") as HTMLTableElement;
  console.log(table);
  const row = `<tr>
  <td>${product.id}</td>
  <td>${product.name}</td>
  <td>${product.price}</td>
  </tr>`;
  table.insertAdjacentHTML("beforeend", row);
});
