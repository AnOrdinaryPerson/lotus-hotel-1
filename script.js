// --- Generic Hotel Price Calculator for all hotel pages ---

function updateTotal() {
  const singleSlider = document.getElementById("singleSlider");
  const doubleSlider = document.getElementById("doubleSlider");
  const singleValue = document.getElementById("singleValue");
  const doubleValue = document.getElementById("doubleValue");
  const totalAmount = document.getElementById("totalAmount");
  const qrcodeImg = document.getElementById("qrcodeImg");

  // Price mapping by page (unique rates per hotel)
  const prices = {
    hotel1: { single: 250000, double: 400000, triple: 450000 },
    hotel2: { single: 200000, single_2: 250000 },
    hotel3: { single: 250000, double: 400000 },
    hotel4: { single: 400000, double: 600000 },
  };

  // Identify which hotel page is active
  const path = window.location.pathname;
  let currentHotel = "hotel1";
  if (path.includes("hotel2")) currentHotel = "hotel2";
  else if (path.includes("hotel3")) currentHotel = "hotel3";
  else if (path.includes("hotel4")) currentHotel = "hotel4";

  // Extract correct prices
  const { single, double } = prices[currentHotel];

  // Get current room counts
  const singleRooms = parseInt(singleSlider.value);
  const doubleRooms = parseInt(doubleSlider.value);

  // Update displayed values
  singleValue.textContent = singleRooms;
  doubleValue.textContent = doubleRooms;

  // Calculate total
  const total = singleRooms * single + doubleRooms * double;
  totalAmount.textContent = total.toLocaleString();

  // Optional: update QR code dynamically
  // (placeholder image here — replace with your real QR logic)
  if (total > 0) {
    qrcodeImg.src = "images/acb_qr_placeholder.png";
  } else {
    qrcodeImg.src = "";
  }
}

// Initialize default total when page loads
document.addEventListener("DOMContentLoaded", updateTotal);

// --- Image Slider Script ---
let currentIndex = 0;
const slides = document.querySelectorAll(".slides img");
const dots = document.querySelectorAll(".dot");
const totalSlides = slides.length;
let autoSlideInterval;

// Show specific slide + update dots
function showSlide(index) {
  slides.forEach(img => img.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));
  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

// Go to next / previous slide
function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  showSlide(currentIndex);
}

// Reset auto slide timer when user interacts
function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(nextSlide, 4000);
}

// Button and dot listeners
document.querySelector(".next").addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

document.querySelector(".prev").addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    currentIndex = parseInt(dot.getAttribute("data-index"));
    showSlide(currentIndex);
    resetAutoSlide();
  });
});

// Auto slide setup
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 4000);
}

// Start everything
showSlide(currentIndex);
startAutoSlide();

