const openBtn = document.getElementById("openBtn");
const card = document.getElementById("card");

openBtn.addEventListener("click", () => {
  openBtn.style.display = "none";
  card.classList.remove("hidden");

  setInterval(createSpark, 200);
});

// sparkle effect
function createSpark() {
  const spark = document.createElement("div");
  spark.innerText = "✨";
  spark.style.position = "absolute";
  spark.style.left = Math.random() * window.innerWidth + "px";
  spark.style.top = Math.random() * window.innerHeight + "px";
  spark.style.fontSize = "25px";

  document.body.appendChild(spark);

  setTimeout(() => {
    spark.remove();
  }, 800);
}