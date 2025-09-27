import "flatpickr/dist/flatpickr.min.css";
import flatpickr from "flatpickr";
import Notiflix, { Notify } from "notiflix";

const refs = {
  btnStart: document.querySelector("button[data-start]"),
  input: document.querySelector("#datetime-picker"),
  days: document.querySelector("[data-days]"),
  hours: document.querySelector("[data-hours]"),
  minutes: document.querySelector("[data-minutes]"),
  seconds: document.querySelector("[data-seconds]"),
};

class Timer {
  constructor() {
    this.targetTime = null;
    this.intervalId = null;
  }

  setDateTime() {
    flatpickr(refs.input, {
      enableTime: true,
      time_24hr: true,
      defaultDate: new Date(),
      minuteIncrement: 1,
      onClose: (selectedDates) => {
        this.targetTime = selectedDates[0];
        refs.btnStart.disabled = false;
      },
    });
  }

  start() {
    refs.btnStart.disabled = true;
    const intervalId = setInterval(() => {
      const data = new Date();
      const deltaTime = this.targetTime - data;
      if (deltaTime === 0 || data > this.targetTime) {
        this.updateTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(intervalId);
        Notify.failure("Please choose a date in future");
        return;
      }
      this.updateTime(this.convertMs(deltaTime));
    }, 1000);
  }

  updateTime({ days, hours, minutes, seconds }) {
    refs.days.textContent = this.addLeadingZero(days);
    refs.hours.textContent = this.addLeadingZero(hours);
    refs.minutes.textContent = this.addLeadingZero(minutes);
    refs.seconds.textContent = this.addLeadingZero(seconds);
  }

  convertMs(ms) {
    // Number of milliseconds per unit of time
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    // Remaining days
    const days = Math.floor(ms / day);
    // Remaining hours
    const hours = Math.floor((ms % day) / hour);
    // Remaining minutes
    const minutes = Math.floor(((ms % day) % hour) / minute);
    // Remaining seconds
    const seconds = Math.floor((((ms % day) % hour) % minute) / second);

    return { days, hours, minutes, seconds };
  }

  addLeadingZero(value) {
    return String(value).padStart(2, "0");
  }
}

const timer = new Timer();

timer.setDateTime();

refs.btnStart.addEventListener("click", () => timer.start());
