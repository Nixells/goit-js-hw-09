import Notiflix, { Notify } from "notiflix";
const refs = {
  inputDelay: document.querySelector('input[name="delay"]'),
  inputStep: document.querySelector('input[name="step"]'),
  inputAmount: document.querySelector('input[name="amount"]'),
  form: document.querySelector(".form"),
};
function createPromise(position, delay) {
  const shouldResolve = Math.random() > 0.3;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve({ position, delay });
      } else {
        reject({ position, delay });
      }
    }, delay);
  });
}
refs.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const step = Number(refs.inputStep.value);
  const amount = Number(refs.inputAmount.value);
  for (let i = 1; i <= amount; i += 1) {
    const delays = Number(refs.inputDelay.value);
    const delay = delays + step * (i - 1);
    createPromise(step, delay)
      .then(({ position, delay }) => {
        Notify.success(`✅ Fulfilled promise ${position} in ${delay}ms`);
      })
      .catch(({ position, delay }) => {
        Notify.failure(`❌ Rejected promise ${position} in ${delay}ms`);
      });
  }
});
