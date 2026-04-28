document.addEventListener("DOMContentLoaded", () => {
  // Apply primary color as CSS variable
  document.documentElement.style.setProperty(
    "--primary-color",
    CONFIG.primaryColor
  );

  // Render logo
  const logoEl = document.getElementById("logo");
  if (CONFIG.logoUrl) {
    logoEl.innerHTML = `<img class="logo-img" src="${CONFIG.logoUrl}" alt="${CONFIG.brandName}">`;
  } else {
    // Text logo with accent on the first lowercase letter
    const name = CONFIG.brandName;
    const accentIndex = name.search(/[a-z]/);
    if (accentIndex !== -1) {
      const before = name.slice(0, accentIndex);
      const accent = name[accentIndex];
      const after = name.slice(accentIndex + 1);
      logoEl.innerHTML = `<span class="logo-text">${before}<span class="accent">${accent}</span>${after}</span>`;
    } else {
      logoEl.innerHTML = `<span class="logo-text">${name}</span>`;
    }
  }

  // Render texts
  document.getElementById("heading").textContent = CONFIG.headingText;
  document.getElementById("subtext").textContent = CONFIG.subText;
  document.getElementById("reward-label").textContent =
    CONFIG.rewardCheckboxText;
  document.getElementById("experience-heading").textContent =
    CONFIG.experienceHeading;
  document.getElementById("experience-subtext").textContent =
    CONFIG.experienceSubText;
  document.getElementById("feedback-heading").textContent =
    CONFIG.feedbackHeading;
  document.getElementById("feedback-subtext").textContent =
    CONFIG.feedbackSubText;
  document.getElementById("feedback-textarea").placeholder =
    CONFIG.feedbackPlaceholder;
  document.getElementById("thank-you-text").textContent =
    CONFIG.feedbackThankYou;

  // Render sentiment cards
  const grid = document.getElementById("sentiment-grid");
  CONFIG.sentiments.forEach((s) => {
    const card = document.createElement("div");
    card.className = "sentiment-card";
    card.dataset.id = s.id;
    card.innerHTML = `
      <span class="emoji">${s.emoji}</span>
      <span class="label">${s.label}</span>
    `;
    card.addEventListener("click", () => handleSentimentClick(s.id));
    grid.appendChild(card);
  });
});

function handleSentimentClick(sentimentId) {
  // Highlight selected card
  document.querySelectorAll(".sentiment-card").forEach((c) => {
    c.classList.toggle("selected", c.dataset.id === sentimentId);
  });

  if (sentimentId === "loved") {
    // Show redirect overlay, then go to Trustpilot
    const overlay = document.getElementById("redirect-overlay");
    overlay.classList.add("visible");

    setTimeout(() => {
      window.open(CONFIG.trustpilotUrl, "_blank");
    }, 1500);
  } else {
    // Show feedback form for disappointed / okay
    document.getElementById("feedback-section").classList.add("visible");
    document.getElementById("thank-you").classList.remove("visible");
    document.getElementById("feedback-textarea").focus();
  }
}

// Handle feedback submit
document.getElementById("feedback-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const textarea = document.getElementById("feedback-textarea");
  const feedback = textarea.value.trim();
  if (!feedback) return;

  // Here you could send the feedback to a server/API
  console.log("Feedback submitted:", {
    sentiment: document.querySelector(".sentiment-card.selected")?.dataset.id,
    feedback: feedback,
    rewardConsent: document.getElementById("reward-checkbox").checked,
  });

  // Show thank you
  document.getElementById("feedback-section").classList.remove("visible");
  document.getElementById("thank-you").classList.add("visible");
});

// Close redirect overlay on click
document.getElementById("redirect-overlay").addEventListener("click", () => {
  document.getElementById("redirect-overlay").classList.remove("visible");
});
