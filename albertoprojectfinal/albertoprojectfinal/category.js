// Used by all-watches.html, gold-watches.html, silver-watches.html, black-watches.html
// The page's <body data-category="..."> decides which products to show.
const pageCategory = document.body.dataset.category;
const pageContainer = document.getElementById("productContainer");

const pageProducts = pageCategory === "all"
    ? products
    : products.filter(function (product) {
        return product.category === pageCategory;
    });

if (pageProducts.length === 0) {
    pageContainer.innerHTML = "<p class='no-products'>No watches in this category yet.</p>";
} else {
    pageContainer.innerHTML = pageProducts.map(function (product) {
        return createCard(product, "index.html#contact");
    }).join("")}
