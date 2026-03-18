window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.style.padding = "10px 10%";
    nav.style.background = "#1a1a1a";
  } else {
    nav.style.padding = "20px 10%";
    nav.style.background = "rgba(26, 26, 26, 0.95)";
  }
});

// Add a simple fade-in effect for product cards
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll(".product-card").forEach((card) => {
  card.style.opacity = 0;
  card.style.transform = "translateY(20px)";
  card.style.transition = "0.6s ease-out";
  observer.observe(card);
});
