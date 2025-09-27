const refs = {
  btnStart: document.querySelector("[data-start]"),
  btnStop: document.querySelector("[data-stop]"),
};
let intervalId = null;

refs.btnStart.addEventListener("click", () => startRandomBackGroundColor());
refs.btnStop.addEventListener("click", () => stopRandomBackGroundColor());

function startRandomBackGroundColor() {
  refs.btnStart.disabled = true;
  refs.btnStop.disabled = false;
  console.log("ОДІВ");

  intervalId = setInterval(() => {
    document.body.style.backgroundColor = getRandomHexColor();
  }, 1000);
}

function stopRandomBackGroundColor() {
  clearInterval(intervalId);
  console.log("СНЯВ");
  refs.btnStart.disabled = false;
  refs.btnStop.disabled = true;
}

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
