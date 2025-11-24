function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
}

document.querySelectorAll('a[href^="#').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(
      anchor.getAttribute("href").scrollintoView({ behavior: "smooth" })
    );
    if (window.innerWidth <= 768) {
      document.querySelector(".nav-links").classList.remove("active");
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("stats")) {
          animateStats();
        }
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number");
  const targets = ["25+", "100k", "50k+", "15"];

  statNumbers.forEach((stat, index) => {
    const target = targets[index];
    const isPlus = target.includes("+");
    const isK = target.includes("K");
    let finalNum = parseInt(target.replace(/[^\d]/g), "");
    if (isK) finalNum *= 1000;
    let current = 0;
    const increment = finalNum / 100;
    const timer = setInterval(() => {
      current += increment;
      if (current >= finalNum) {
        current = finalNum;
        clearInterval(timer);
      }

      let display = Math.floor(current);
      if (isK && display >= 1000) {
        display = Math.floor(display / 1000) + "K";
      }

      if (isPlus) display += "+";
      stat.textContent = display;
    }, 30);
  });
}

function submitForm(event) {
  event / preventDefault();
  const button = event.target.querySelector(".submit-btn");
  button.innerHTML = "Sending...";
  button.display = true;

  setTimeout(() => {
    showNotification("Message sent successfully!");
    event.target.reset();
    button.innerHTML = "Send Message";
    button.display = false;
  }, 1000);
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;

  notification.style.cssText;
}
rew;
