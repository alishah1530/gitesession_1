// =====================================
// PRODUCTS (add new products here)
// category must be: gold, silver or black
// This one file is used by every page.
// =====================================
const products = [
    {
        id: 1,
        name: "Classic Gold Watch",
        description: "Elegant design with a timeless luxury appearance.",
        price: 50000,
        image: "abc7.jpeg",
        category: "gold"
    },
    {
        id: 2,
        name: "Premium Black Watch",
        description: "A sophisticated timepiece for every occasion.",
        price: 64000,
        image: "wt2.jpeg",
        category: "black"
    },
    {
        id: 3,
        name: "Royal Edition",
        description: "Experience premium craftsmanship and elegance.",
        price: 25000,
        image: "wt1.jpeg",
        category: "silver"
    },
    {
        id: 4,
        name: "Golden Collection",
        description: "A beautiful combination of style and luxury.",
        price: 40000,
        image: "abc4.jpeg",
        category: "gold"
    },
    {
        id: 5,
        name: "Luxury Silver Watch",
        description: "Modern style with a premium finish.",
        price: 45000,
        image: "abc5.jpeg",
        category: "silver"
    },
    {
        id: 6,
        name: "ROYAL GOlD CLASSIC",
        description: "A timeless golden watch featuring an elegant champagne dial and premium gold-tone bracelet. Perfect for those who love a classy and sophisticated look..",
        price: 80000,
        image: "watchapp.jpeg",
        category: "gold"
    },
    {
        id: 7,
        name: "OCEAN BLUE SULVER",
        description: "A stylish silver-tone wristwatch with a deep blue dial. Its clean design makes it perfect for everyday wear and formal occasions..",
        price: 15000,
        image: "watch23.jpeg",
        category: "silver"
    },
    {
        id: 8,
        name: "Emerald Silver Elite",
        description: "Featuring a rich emerald-green dial and a polished silver bracelet, this watch delivers a bold and elegant appearance..",
        price: 75000,
        image: "adc.jpeg",
        category: "silver"
    },
    {
        id: 9,
        name: "Midnight Black Chrono",
        description: "A bold black chronograph-style watch with a detailed dial and modern finish. Designed for a confident and powerful look..",
        price: 12000,
        image: "allas.jpeg",
        category: "black"
    },
    {
        id: 10,
        name: "Golden Heritage Chrono",
        description: "Make every moment special with timeless luxury.",
        price: 55000,
        image: "aroo.jpeg",
        category: "golden"
    },
    {
        id: 11,
        name: "Dark luxury and elegance.",
        description: "A bold expression of luxury and sophistication. Titan Black Chrono features a sleek all-black stainless steel design, a detailed chronograph-style dial, and a stylish tachymeter bezel. .",
        price: 78000,
        image: "zeee.jpeg",
        category: "black"
    }

];

// =====================================
// BUILD ONE PRODUCT CARD
// contactHref = where the price button goes
// =====================================
function createCard(product, contactHref) {
    return `
    <div class="card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text">${product.description}</p>
            <a href="${contactHref}" class="product-btn">
                ${product.price.toLocaleString("en-US")}
            </a>
        </div>
    </div>
    `;
}