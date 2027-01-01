// ========================================
// SAGE MASTER OOGWE
// CLEARQO GIFT PAYMENT SYSTEM
// ========================================

const giftBtn = document.getElementById("giftBtn");
const giftAmount = document.getElementById("giftAmount");
const giftStatus = document.getElementById("giftStatus");

giftBtn.addEventListener("click", async () => {

  const amount = Number(giftAmount.value);

  // Validate gift amount
  if (!Number.isFinite(amount) || amount < 1) {
    giftStatus.textContent =
      "Minimum gift amount is $1.00 USD.";

    return;
  }

  if (!Number.isFinite(amount) || amount > 100000) {
    giftStatus.textContent =
      "Please enter a valid gift amount.";

    return;
  }

  giftBtn.disabled = true;
  giftBtn.textContent = "PROCESSING...";

  giftStatus.textContent =
    "Preparing your gift payment...";

  try {

    const response = await fetch(
      "/api/create-payment",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          amount: amount.toFixed(2),
          currency: "USD",
          description: "Gift to Sage Master Oogwe"
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || data.error ||
        "Payment request failed."
      );
    }

    if (!data.payment_url) {
      throw new Error(
        "Payment link was not returned."
      );
    }

    giftStatus.textContent =
      "Redirecting to secure payment...";

    window.location.href = data.payment_url;

  } catch (error) {

    console.error("Clearqo payment error:", error);

    giftStatus.textContent =
      error.message || "Payment failed. Please try again.";

    giftBtn.disabled = false;

    giftBtn.textContent = "♥ GIFT THE AUTHOR";

  }

});


// ========================================
// ANIMATED STARRY BACKGROUND
// ========================================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  stars = Array.from({ length: 120 }, () => ({

    x: Math.random() * canvas.width,

    y: Math.random() * canvas.height,

    r: Math.random() * 1.6 + 0.3,

    speed: Math.random() * 0.25 + 0.05,

    alpha: Math.random() * 0.8 + 0.2,

    hue: Math.random() > 0.5
      ? "245, 201, 107"
      : "92, 225, 230"

  }));

}

function drawStars() {

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  for (const star of stars) {

    ctx.beginPath();

    ctx.arc(
      star.x,
      star.y,
      star.r,
      0,
      Math.PI * 2
    );

    ctx.fillStyle =
      `rgba(${star.hue}, ${star.alpha})`;

    ctx.fill();

    star.y -= star.speed;

    if (star.y < -2) {

      star.y = canvas.height + 2;

      star.x = Math.random() * canvas.width;

    }

  }

  requestAnimationFrame(drawStars);

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

drawStars();
