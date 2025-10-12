const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const playIcon = document.getElementById("play-icon");
const pauseIcon = document.getElementById("pause-icon");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const title = document.getElementById("track-title");
const playlistDiv = document.getElementById("playlist");
const pickFolderBtn = document.getElementById("pickFolder");
const cover = document.getElementById("cover");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");






let tracks = [];
let trackIndex = 0;
let isShuffle = false;
let isRepeat = false;






pickFolderBtn.addEventListener("click", async () => {
  try {
    const dirHandle = await window.showDirectoryPicker();
    tracks = [];
    playlistDiv.innerHTML = "<h3>Playlist</h3>";

    let index = 0;
    for await (const [name, handle] of dirHandle.entries()) {
      if (handle.kind === "file" && name.match(/\.(mp3|wav|ogg)$/i)) {
        const file = await handle.getFile();
        const url = URL.createObjectURL(file);
        const track = { title: file.name, src: url };
        tracks.push(track);

        const trackDiv = document.createElement("div");
        trackDiv.className = "track";
        trackDiv.textContent = file.name;

        trackDiv.addEventListener("click", ((idx) => {
          return () => {
            trackIndex = idx;
            loadTrack(trackIndex);
            playTrack();
          };
        })(index));

        playlistDiv.appendChild(trackDiv);
        index++;
      }
    }

    if (tracks.length > 0) loadTrack(0);
  } catch (e) {
    console.error(e);
  }
});







function loadTrack(index) {
  audio.src = tracks[index].src;
  title.textContent = tracks[index].title;


  if (index % 4 === 0) {
    cover.src = "./gif/gramophone1.gif";
    cover.style.borderRadius = "12px";
  } else if (index % 4 === 1) {
    cover.src = "./gif/gramophone2.gif";
    cover.style.borderRadius = "12px";
  } else if (index % 4 === 2) {
    cover.src = "./gif/gramophone3.gif";
    cover.style.borderRadius = "12px";
  } else{
    cover.src = "./gif/gramophone4.gif";
  }


  audio.load();
}








function playTrack() {
  audio.play();
  playIcon.style.display = "none";
  pauseIcon.style.display = "block";
}



function pauseTrack() {
  audio.pause();
  playIcon.style.display = "block";
  pauseIcon.style.display = "none";
}



playBtn.addEventListener("click", () => {
  if (audio.paused) playTrack();
  else pauseTrack();
});



prevBtn.addEventListener("click", () => {
  trackIndex = (trackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(trackIndex);
  playTrack();
});



nextBtn.addEventListener("click", nextTrack);
function nextTrack() {
  if (isShuffle) trackIndex = Math.floor(Math.random() * tracks.length);
  else trackIndex = (trackIndex + 1) % tracks.length;
  loadTrack(trackIndex);
  playTrack();
}



shuffleBtn.addEventListener("click", (e) => {
  isShuffle = !isShuffle;
  e.currentTarget.classList.toggle("active", isShuffle);
});




repeatBtn.addEventListener("click", (e) => {
  isRepeat = !isRepeat;
  e.currentTarget.classList.toggle("active", isRepeat);
});




audio.addEventListener("ended", () => {
  if (isRepeat) playTrack();
  else nextTrack();
});




audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  }
});




progress.addEventListener("input", (e) => {
  if (audio.duration)
    audio.currentTime = (e.target.value / 100) * audio.duration;
});





volume.addEventListener("input", () => {
  audio.volume = volume.value;
});




function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}




function updateVolumeSlider() {
  const percent = volume.value * 100;
  volume.style.background = `linear-gradient(to right, var(--audio2) 0%, var(--audio) ${percent}%, var(--audio) ${percent}%, var(--audio2) 101%)`;
}




volume.addEventListener("input", () => {
  audio.volume = volume.value;
  updateVolumeSlider();
});



updateVolumeSlider();



function updateProgressBar() {
  if (!audio.duration) return;
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.style.background = `linear-gradient(to right, var(--audio2) 0%, var(--audio) ${percent}%, var(--audio) ${percent}%, var(--audio2) 101%)`;
}




audio.addEventListener("timeupdate", () => {
  updateProgressBar();
  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});




progress.addEventListener("input", () => {
  if (audio.duration)
    audio.currentTime = (progress.value / 100) * audio.duration;
  updateProgressBar();
});