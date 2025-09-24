const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const slidesContainer = document.querySelector(".slides");

let currentIndex = 0;
let slideInterval;

// Show slide by index
function showSlide(index) {
  // Update current index
  currentIndex = index;

  // Move slides container
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  // Update dots
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

// Auto slide
function startAutoSlide() {
  slideInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 3000); // 3 sec
}

// Stop auto slide on dot click (then restart)
function resetAutoSlide() {
  clearInterval(slideInterval);
  startAutoSlide();
}

// Dots click event
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    let index = parseInt(dot.getAttribute("data-index"));
    showSlide(index);
    resetAutoSlide();
  });
});

// Init
showSlide(currentIndex);
startAutoSlide();

let cartCount = 0;
const cartBadge = document.querySelector(".cart-count");
const addToCartButtons = document.querySelectorAll(".item button");

// Save cart items in localStorage
function saveCart(item) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
}

addToCartButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const item = e.target.closest(".item");
    const product = {
      name: item.querySelector("h3").textContent,
      price: item.querySelector(".price").textContent,
      img: item.querySelector("img").src
    };

    // Save in localStorage
    saveCart(product);

    // Update cart badge
    cartCount++;
    cartBadge.textContent = cartCount;
  });
});
