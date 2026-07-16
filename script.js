const audio = document.getElementById("audio");

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playIcon = playBtn.querySelector("i");
const songs = [
  {
    title: "Suratul Faatihah",
    artist: "Shaykh Minshary Al-Afasiy",
    src: "music/001-al-fatihah.mp3",
    cover: "images/cover1.jpg",
  },

  {
    title: "Suratul Zalzalah",
    artist: "Shaykh Minshary Al-Afasiy",
    src: "music/099-az-zalzalah.mp3",
    cover: "images/cover2.jpg",
  },

  {
    title: "Suratun Nas",
    artist: "Shaykh Minshary Al-Afasiy",
    src: "music/114-an-nas.mp3",
    cover: "images/cover3.jpg",
  },
];

let songIndex = 0;
let isPlaying = false;

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;
}

loadSong(songs[songIndex]);

function playSong() {
  audio.play();
  isPlaying = true;
  playIcon.classList.remove("fa-play");
  playIcon.classList.add("fa-pause");
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playIcon.classList.remove("fa-pause");
  playIcon.classList.add("fa-play");
}

playBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

function nextSong() {
  songIndex++;

  if (songIndex >= songs.length) {
    songIndex = 0;
  }

  loadSong(songs[songIndex]);

  playSong();
}

nextBtn.addEventListener("click", nextSong);

function prevSong() {
  songIndex--;

  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }

  loadSong(songs[songIndex]);

  playSong();
}

prevBtn.addEventListener("click", prevSong);

audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value / 100;
});

function formatTime(time) {
  const minutes = Math.floor(time / 60);

  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

audio.addEventListener("timeupdate", () => {
  currentTime.textContent = formatTime(audio.currentTime);

  if (audio.duration) {
    duration.textContent = formatTime(audio.duration);
  }
});

audio.addEventListener("ended", nextSong);
