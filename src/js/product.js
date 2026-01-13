import { setLocalStorage, getLocalStorage } from "./utils.mjs";
import ProductData from "./ProductData.mjs";

const dataSource = new ProductData("tents");

function addProductToCart(product) {
  const cart = getLocalStorage("so-cart") || [];
  cart.push(product);
  setLocalStorage("so-cart", cart);
}
// add to cart button event handler
async function addToCartHandler(e) {
  try {
    const id = e.target && e.target.dataset && e.target.dataset.id;
    console.log("[product] Add to cart clicked, id:", id);
    const product = await dataSource.findProductById(id);
    if (!product) {
      console.error("[product] Product not found for id:", id);
      return;
    }
    console.log("[product] Product found:", product);
    addProductToCart(product);
    console.log("[product] Cart after add:", getLocalStorage("so-cart"));
  } catch (err) {
    console.error("[product] Error adding to cart:", err);
  }
}

// add listener to Add to Cart button
const addBtn = document.getElementById("addToCart");
if (addBtn) {
  addBtn.addEventListener("click", addToCartHandler);
} else {
  console.warn("[product] addToCart button not found on page");
}
