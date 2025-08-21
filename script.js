document.addEventListener("DOMContentLoaded", () => {
  // Initialize theme
  const savedTheme = localStorage.getItem("theme") || "dark"
  document.documentElement.setAttribute("data-theme", savedTheme)

  // Add extra floating hearts periodically
  setInterval(createFloatingHeart, 3000)

  // Add sparkle effects on hover
  addSparkleEffects()

  // Initialize birthday animations
  initBirthdayAnimations()
})

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)

  // Add transition effect
  document.body.style.transition = "all 0.5s ease"
  setTimeout(() => {
    document.body.style.transition = ""
  }, 500)
}

function createFloatingHeart() {
  const heartsContainer = document.querySelector(".background-hearts")
  const heart = document.createElement("span")

  const heartEmojis = ["💕", "💖", "💝", "🎀", "✨", "🌟", "💫"]
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]

  heart.style.left = Math.random() * 100 + "%"
  heart.style.fontSize = Math.random() * 1.5 + 1.5 + "rem"
  heart.style.animationDuration = Math.random() * 10 + 10 + "s"
  heart.style.animationDelay = "0s"

  heartsContainer.appendChild(heart)

  // Remove heart after animation
  setTimeout(() => {
    if (heart.parentNode) {
      heart.parentNode.removeChild(heart)
    }
  }, 15000)
}

function addSparkleEffects() {
  const birthdayCard = document.querySelector(".birthday-card")
  const ponies = document.querySelectorAll(".pony-gif, .message-pony")

  birthdayCard.addEventListener("mouseenter", function () {
    createSparkles(this)
  })

  ponies.forEach((pony) => {
    pony.addEventListener("mouseenter", function () {
      createSparkles(this)
    })
  })
}

function createSparkles(element) {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const sparkle = document.createElement("div")
      sparkle.innerHTML = "✨"
      sparkle.style.position = "absolute"
      sparkle.style.pointerEvents = "none"
      sparkle.style.fontSize = "1rem"
      sparkle.style.zIndex = "1000"

      const rect = element.getBoundingClientRect()
      sparkle.style.left = rect.left + Math.random() * rect.width + "px"
      sparkle.style.top = rect.top + Math.random() * rect.height + "px"

      sparkle.style.animation = "sparkleFloat 2s ease-out forwards"

      document.body.appendChild(sparkle)

      setTimeout(() => {
        if (sparkle.parentNode) {
          sparkle.parentNode.removeChild(sparkle)
        }
      }, 2000)
    }, i * 200)
  }
}

function initBirthdayAnimations() {
  // Add CSS for sparkle animation
  const style = document.createElement("style")
  style.textContent = `
        @keyframes sparkleFloat {
            0% {
                transform: translateY(0) scale(0);
                opacity: 1;
            }
            50% {
                transform: translateY(-30px) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(-60px) scale(0);
                opacity: 0;
            }
        }
    `
  document.head.appendChild(style)

  // Animate birthday wishes on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll("li")
        items.forEach((item, index) => {
          setTimeout(() => {
            item.style.animation = "fadeInLeft 0.6s ease-out forwards"
            item.style.opacity = "0"
            setTimeout(() => {
              item.style.opacity = "1"
            }, 50)
          }, index * 200)
        })
      }
    })
  })

  const wishesSection = document.querySelector(".birthday-wishes")
  if (wishesSection) {
    observer.observe(wishesSection)
  }

  // Add fadeInLeft animation
  const fadeStyle = document.createElement("style")
  fadeStyle.textContent = `
        @keyframes fadeInLeft {
            from {
                transform: translateX(-30px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `
  document.head.appendChild(fadeStyle)
}