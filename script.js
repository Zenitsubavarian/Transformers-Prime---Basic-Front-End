let hover = document.querySelector("#hover");
let h1 = document.querySelector("#trams h1");
let image = document.querySelector("#page1 img");
let shadow = document.querySelector("#shadow");

hover.addEventListener("mouseenter", function() {
  h1.style.transition = "transform 1s cubic-bezier(0.4, 0, 0.2, 1), letter-spacing 1s ease 0.2s, background 1s ease";
  image.style.transition = "opacity 1.2s ease 0.1s";
  shadow.style.transition = "opacity 1s ease";
  shadow.style.opacity = "1";
  h1.style.transform = "translate(-50%, calc(50vh - 15vw))";
  h1.style.letterSpacing = "2.5vw";
  image.style.opacity = "1";
});

hover.addEventListener("mouseleave", function() {
  h1.style.transition = "transform 1s cubic-bezier(0.4, 0, 0.2, 1), letter-spacing 1s ease, background 1s ease";
  image.style.transition = "opacity 1s ease";
  shadow.style.transition = "opacity 1s ease";
  h1.style.transform = "translate(-50%, -50%)";
  h1.style.letterSpacing = "0vw";
  image.style.opacity = "0.1";
  shadow.style.opacity = "0";
});

const scroll = new LocomotiveScroll({
  el: document.querySelector('#main'),
  smooth: true
});

const lockToggle = document.getElementById('lockToggle');
let isLocked = false;

lockToggle.addEventListener('click', () => {
  isLocked = !isLocked;
  if (isLocked) {
    scroll.stop();
    lockToggle.textContent = '🔓 Click again to unlock the page';
    lockToggle.style.background = 'rgba(255, 0, 0, 0.3)';
  } else {
    scroll.start();
    lockToggle.textContent = '🔒 Click here to lock the page and experience the models';
    lockToggle.style.background = 'rgba(255, 255, 255, 0.1)';
  }
});
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const audio = new Audio('transformers prime full theme(MP3_320K).mp3');
const video = document.getElementById('randomVideo');
const subtitle = document.getElementById('subtitle');
video.muted = true;


const VIDEO_START = 9 * 60 + 24; 

const subtitles = [
  { time: 0, text: "Who stands before me?" },
  { time: 4, text: "What?" },
  { time: 5.5, text: "It's me, Optimus. Smokescreen." },
  { time: 9.4, text: "Who... beckons?" },
  { time: 17, text: "Come, Optimus." },
  { time: 23, text: "Is it truly you, Alpha Trion?" },
  { time: 32, text: "I am in front of you Prime Because it's time for your life" },
  { time: 40, text: "Why do you hesitate?" },
  { time: 43, text: "I do not fear joining with the Allspark, but for the fate of the Matrix of Leadership." },
  { time: 50, text: "You know as well as I, a worthy candidate is near." },
  { time: 54, text: "One who will learn to be a Prime, as you once did." },
  { time: 56, text: "" },
];




playBtn.addEventListener('click', () => {
  audio.play();
  video.currentTime = VIDEO_START;
  video.play();
  subtitle.style.opacity = "1";
});

pauseBtn.addEventListener('click', () => {
  audio.pause();
  video.pause();
  subtitle.style.opacity = "0";
});

video.addEventListener('timeupdate', () => {
  const currentTime = video.currentTime - VIDEO_START; 
  const currentSubtitle = subtitles.slice().reverse().find(s => currentTime >= s.time);
  if (currentSubtitle) {
    subtitle.textContent = currentSubtitle.text;
  } else {
    subtitle.textContent = "";
  }
});

audio.addEventListener('ended', () => {
  video.pause();
});
