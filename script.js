const downloadBtn = document.getElementById("downloadBtn");
const downloadStatus = document.getElementById("downloadStatus");

downloadBtn.addEventListener("click", async (event) => {
  const fileUrl = downloadBtn.getAttribute("href");
  const fileName = downloadBtn.getAttribute("download") || "KEY OF SOLOMON VOL 1.pdf";
  
  if (window.location.protocol === "file:") {
    downloadStatus.innerHTML = `Opening <strong>${fileName}</strong>...`;
    return;
  }
  
  event.preventDefault();
  downloadStatus.innerHTML = "Starting download...";
  
  try {
    const response = await fetch(fileUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    
    const tempLink = document.createElement("a");
    tempLink.href = blobUrl;
    tempLink.download = fileName;
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
    
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    downloadStatus.innerHTML = `Download started: <strong>${fileName}</strong>`;
  } catch (err) {
    downloadStatus.innerHTML = `Opening <strong>${fileName}</strong>...`;
    window.location.href = fileUrl;
  }
});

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
    hue: Math.random() > 0.5 ? "245, 201, 107" : "92, 225, 230"
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${s.hue}, ${s.alpha})`;
    ctx.fill();
    s.y -= s.speed;
    if (s.y < -2) {
      s.y = canvas.height + 2;
      s.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawStars();