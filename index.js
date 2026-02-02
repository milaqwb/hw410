// let index = 0;

// const interval = setInterval(() => {
//   console.log(index);
//   index += 1;
//   if (index === 5) {
//     clearInterval(interval);
//     console.log("jajaja 5");
//   }
// });

// const box = document.getElementById("box");
//     let position = 0;
//     let size = 50;

//     const animation = setInterval(() => {
//       position += 5;
//       size += 1;

//       box.style.left = position + "px";
//       box.style.width = size + "px";
//       box.style.height = size + "px";

//       if (position >= 200) {
//         clearInterval(animation);
//       }
//     }, 1000);

// let score = 0;
// let timeLeft = 5;

// const scoreEl = document.getElementById("score");
// const timeEl = document.getElementById("time");
// const btn = document.getElementById("btn");

// btn.addEventListener("click", () => {
//   score++;
//   scoreEl.textContent = score;
// });

// const gameInterval = setInterval(() => {
//   timeEl.textContent = `Залишилось часу: ${timeLeft} с`;
//   timeLeft--;

//   if (timeLeft < 0) {
//     clearInterval(gameInterval);
//     btn.disabled = true;
//     timeEl.textContent = `Гра завершена! Ваш результат: ${score}`;
//   }
// }, 1000);

function startTimer() {
  const seconds = document.getElementById("seconds").value;

  setTimeout(() => {
    alert(`Минуло ${seconds} секунд!`);
  }, seconds * 1000);
}