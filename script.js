const img = document.querySelector("#img");
const playPause = document.querySelector("#playpause");
const playPauseBtn = document.querySelector("#playpause-btn");
const audio = document.querySelector("#audio");
const title = document.querySelector("#title");
const prevBtn = document.querySelector("#prevbtn");
const nextBtn = document.querySelector("#nextbtn");
const progress = document.querySelector("#progress");
const progressBar = document.querySelector(".progress-bar");
const currTime = document.querySelector(".current-time");
const totalDuration = document.querySelector(".duration-time");
const volume = document.querySelector("#volume");
const layer = document.querySelector(".layer");
const volBar = document.querySelector(".bar");
const progressLine = document.querySelector(".progress-line");
const volumeRange = document.querySelector(".volumerange");
const repeatBtn = document.querySelector("#repeat");
const likeBtn = document.querySelector("#like");
const likeIcon = document.querySelector("#likeicon");
const songListBtn = document.querySelector("#list");
const songList = document.querySelector("#songs-list");
const listCloseBtn = document.querySelector("#listclose");


const songs = [
  {
    path: 'songs/Ed Sheeran - Shape of you [6oewgx0Lj-U].mp3',
    displayName: 'Shape of you',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Mareez - E - Ishq _ ZiD _ Mannara Chopra _ Karanvir _ Arijit _ Sharib – Toshi [Ph9WRhlPacY].mp3',
    displayName: 'Mareez -E -Ishq',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Lady Gaga, Bruno Mars - Die With A Smile (Official Music Video) [kPa7bsKwL-c].mp3',
    displayName: 'Die with a smile',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Saiyaara Title Song _ Ahaan Panday, Aneet Padda _ Tanishk Bagchi, Faheem A, Arslan N _ Irshad Kamil [BSJa1UytM8w].mp3',
    displayName: 'Saiyaara Title Song',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Uyi Amma - Azaad _ Aaman D, Rasha Thadani_ Madhubanti Bagchi,Amit Trivedi,Amitabh_ Bosco_ Abhishek K [FZLadzn5i6Q].mp3',
    displayName: 'Uyi Amma - Azaad',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/OM NAMO BHAGAVATE VASUDEVAYA.__ MAHAVATAR NARSIMHA__ MOVIE SONG__SAM.CS [pQZzw-G6JwU].mp3',
    displayName: 'OM NAMO BHAGAVATE VASUDEVAYA',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Pathu Thala - Nee Singam Dhan Video _ Silambarasan TR _ A. R Rahman _ Gautham Karthik [kw6SFbbinnY].mp3',
    displayName: ' Nee Singam Dhan',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Alan Walker - Faded [60ItHLz5WEA].mp3',
    displayName: 'Alan Walker - Faded ',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/_Teri Meri Prem Kahani Bodyguard_ Video Song - Salman Khan _ Romantic Melody _ Bollywood Music [xkT5KySmGHw].mp3',
    displayName: 'Teri Meri Prem Kahani Bodyguard',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Sia - Unstoppable (Official Video - Live from the Nostalgic For The Present Tour) [YaEG2aWJnZ8].mp3',
    displayName: 'Unstoppable',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
  {
    path: 'songs/Татьяна Куртукова - Матушка [8mtxEbvzkHs] (1).mp3',
    displayName: 'Татьяна Куртукова - Матушка',
    cover: '—Pngtree—musical note illustration_9101018.png',
  },
];

 
let songIndex = 2;
let isPlaying = false;


function playSong(){
  isPlaying = true;
  playPauseBtn.classList.replace("fa-play","fa-pause");
  audio.play();
}


function pauseSong(){
  isPlaying = false;
  playPauseBtn.classList.replace("fa-pause","fa-play");
  audio.pause();
}


function loadSong(song){
    img.src = song.cover;
    title.textContent = song.displayName;
    audio.src = song.path;
};


function prevSong(){
  songIndex--;
  if(songIndex < 0){
    songIndex = songs.length - 1;
  }
  loadSong(songs[songIndex]);
  playSong();
}


function nextSong(){
  songIndex++;
  if(songIndex > songs.length-1){
    songIndex = 0;
  }
  loadSong(songs[songIndex]);
  playSong();
}


console.log(audio.duration);

function updateProgress(e){
  if (isPlaying) {
    const { duration, currentTime } = e.target;
  
    const progressPercent = (currentTime / duration) * 100;
    progress.value = progressPercent;
    progressLine.style.width = `${progressPercent}%`;
    if(progressPercent==100){
      return nextSong();
    }
    
    const durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration % 60);
    if (durationSeconds < 10) {
      durationSeconds = `0${durationSeconds}`;
    }
  
    if (durationSeconds) {
      totalDuration.textContent = `${durationMinutes}:${durationSeconds}`;
    }
   
    let currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) {
      currentSeconds = `0${currentSeconds}`;
    }
    currTime.textContent = `${currentMinutes}:${currentSeconds}`;
  }
}

function progressSlide(e){
  const { value } = e.target;
  const progressTime = Math.ceil((audio.duration / 100) * value);
  audio.currentTime = progressTime;
  console.log(progressTime);
    if(!isPlaying) {
      progressLine.style.width = `${value}%`;    
   }
}

function volumeBar(){
  layer.classList.toggle('hide');
  setTimeout(()=>{
    if(layer.classList.contains("hide")){
      layer.classList.remove("hide");
    }
  }, 5000);
}

function setVolume(){
  audio.volume = volumeRange.value;
  const barWidth = (volumeRange.value/1)*100;
  volBar.style.width = `${barWidth}%`;
}

function repeat(){
  repeatBtn.classList.toggle('color');
  const repeatBtnState = repeatBtn.classList.contains("color");
  if(repeatBtnState){
    audio.loop = true;
    loadSong();
  }else{
    audio.loop = false;
    loadSong();
  }
  
}

function like() {
  if (likeBtn.classList.toggle('color')) {
    likeIcon.classList.replace('far', 'fas');
  } else {
    likeIcon.classList.replace('fas', 'far');
  }
}

function musicList(){
  songList.classList.toggle("showlist");
  listCloseBtn.addEventListener("click",()=>{
    songList.classList.remove("showlist");
  })
}

playPause.addEventListener("click", () => (isPlaying ? pauseSong() : playSong())); 
prevBtn.addEventListener("click",prevSong);
nextBtn.addEventListener("click",nextSong);
audio.addEventListener("timeupdate", updateProgress);
progress.addEventListener("input", progressSlide);
volume.addEventListener("click", volumeBar);
volumeRange.addEventListener("input",setVolume);
repeatBtn.addEventListener("click", repeat);
likeBtn.addEventListener("click", like);
songListBtn.addEventListener("click",musicList);

const listBtn = document.getElementById("list");
const songsList = document.getElementById("songs-list");
const closeList = document.getElementById("close-list");
const music = document.querySelector("audio"); // your audio element

