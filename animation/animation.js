function handleAnimationComplete() {
  console.log("Character animation completed!");
}

const el = document.querySelector(".blur-text");
const name = localStorage.getItem("animatedName") || "Guest";
const delay = Number(el.dataset.delay) || 50;

el.innerHTML = "";

const chars = [...name];

chars.forEach((char, index) => {
  const span = document.createElement("span");
  span.className = "blur-char";

  span.innerHTML = char === " " ? "&nbsp;" : char;
  span.style.animationDelay = `${index * delay}ms`;

  el.appendChild(span);
});

const totalDuration = (chars.length - 1) * delay + 500;
setTimeout(handleAnimationComplete, totalDuration);
