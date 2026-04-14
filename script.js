let totalTime = 8 * 60;
let started = false;

const timer = document.getElementById("timer");
const startArea = document.getElementById("startArea");
const hint = document.getElementById("hint");

const startSound = document.getElementById("startSound");
const endSound = document.getElementById("endSound");

const avatars = [
  document.getElementById("av1"),
  document.getElementById("av2"),
  document.getElementById("av3"),
  document.getElementById("av4"),
  document.getElementById("av5"),
  document.getElementById("av6")
];

let interval = null;

// 🔥 JPEG IMAGE MAPPING
const avatarStates = [
  {
    happy: "avatar1_happy.jpeg",
    normal: "avatar1_normal.jpeg",
    sad: "avatar1_sad.jpeg",
    cry: "avatar1_cry.jpeg"
  },
  {
    happy: "avatar2_happy.jpeg",
    normal: "avatar2_normal.jpeg",
    sad: "avatar2_sad.jpeg",
    cry: "avatar2_cry.jpeg"
  },
  {
    happy: "avatar3_happy.jpg",
    normal: "avatar3_normal.jpg",
    sad: "avatar3_sad.jpg",
    cry: "avatar3_cry.jpg"
  },
  {
    happy: "avatar4_happy.jpg",
    normal: "avatar4_normal.jpg",
    sad: "avatar4_sad.jpg",
    cry: "avatar4_cry.jpg"
  },
  {
    happy: "avatar5_happy.jpg",
    normal: "avatar5_normal.jpg",
    sad: "avatar5_sad.jpg",
    cry: "avatar5_cry.jpg"
  },
  {
    happy: "avatar6_happy.jpg",
    normal: "avatar6_normal.jpg",
    sad: "avatar6_sad.jpg",
    cry: "avatar6_cry.jpg"
  }
];

// Initial state
avatars.forEach((a, i) => {
  a.src = avatarStates[i].happy;
});

// Start on click
startArea.addEventListener("click", () => {
  if (!started) {
    started = true;
    hint.style.display = "none";
    startSound.play();
    interval = setInterval(updateTimer, 1000);
  }
});

function updateTimer() {
  let min = Math.floor(totalTime / 60);
  let sec = totalTime % 60;

  timer.innerText =
    String(min).padStart(2, '0') + ":" +
    String(sec).padStart(2, '0');

  updateEmotion(min);

  if (totalTime > 0) {
    totalTime--;
  } else {
    clearInterval(interval);
    endState();
  }
}

// Emotion logic
function updateEmotion(min) {
  let state;

  if (min >= 6) state = "happy";
  else if (min >= 4) state = "normal";
  else if (min >= 2) state = "sad";
  else state = "cry";

  avatars.forEach((a, i) => {
    a.src = avatarStates[i][state];

    a.classList.remove("sad", "cry");

    if (state === "sad") a.classList.add("sad");
    if (state === "cry") a.classList.add("cry");
  });
}

// End
function endState() {
  avatars.forEach((a, i) => {
    a.src = avatarStates[i].cry;
    a.classList.add("cry");
  });

  endSound.play();
}