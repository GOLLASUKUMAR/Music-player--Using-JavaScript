console.log("Welcome to Spotify");


// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/31.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let likedSongs = JSON.parse(localStorage.getItem('likedSongs')) || [];

let songs = [

    {songName: "Venmathi Venmathi", filePath: "songs/31.mp3", coverPath: "covers/1.jpg"},
    {songName: "Pathala Pathala", filePath:"songs/32.mp3", coverPath: "covers/2.jpg"},
    {songName: "Kanmodhu", filePath: "songs/33.mp3", coverPath: "covers/3.jpg"},
    {songName: "Different Heaven & EH!DE - My Heart [NCS Release]", filePath: "songs/34.mp3", coverPath: "covers/4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filePath: "songs/35.mp3", coverPath: "covers/5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "songs/36.mp3", coverPath: "covers/6.jpg"},
    {songName: "Sakhiyaan - Salam-e-Ishq", filePath: "songs/37.mp3", coverPath: "covers/7.jpg"},
    {songName: "Bhula Dena - Salam-e-Ishq", filePath: "songs/38.mp3", coverPath: "covers/8.jpg"},
    {songName: "Tumhari Kasam - Salam-e-Ishq", filePath: "songs/39.mp3", coverPath: "covers/9.jpg"},
    {songName: "Na Jaana - Salam-e-Ishq", filePath: "songs/40.mp3", coverPath: "covers/10.jpg"},
]

// Update song items
songItems.forEach((element, i) => { 
    element.getElementsByClassName("songItemHeart")[0].id = i + 30; //Setting the id attribute
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
});

// Handle play/pause click for masterPlay button
masterPlay.addEventListener('click', () => {
    if (audioElement.paused) {
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});


// Update progress bar
audioElement.addEventListener('timeupdate', () => { 
    if (audioElement.duration) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100); 
        myProgressBar.value = progress;
    }
});

// Seek functionality
myProgressBar.addEventListener('input', () => {
    if (audioElement.duration) {
        audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
    }
});

// Function to set all play buttons to play state
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
}

// Handle play/pause click for individual song item buttons
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => { 
        const clickedSongIndex = parseInt(e.target.id) - 30;
        
        // Validate clickedSongIndex
        if (clickedSongIndex >= 0 && clickedSongIndex < songs.length) {
            if (audioElement.src.includes(songs[clickedSongIndex].filePath)) {
                if (!audioElement.paused) {
                    // Pause the song if it is currently playing
                    audioElement.pause();
                    e.target.classList.remove('fa-pause-circle');
                    e.target.classList.add('fa-play-circle');
                    masterPlay.classList.remove('fa-pause-circle');
                    masterPlay.classList.add('fa-play-circle');
                    gif.style.opacity = 0;
                } else {
                    // Resume playing the song if it was paused
                    audioElement.play();
                    e.target.classList.remove('fa-play-circle');
                    e.target.classList.add('fa-pause-circle');
                    masterPlay.classList.remove('fa-play-circle');
                    masterPlay.classList.add('fa-pause-circle');
                    gif.style.opacity = 1;
                }
            } else {
                // Play a new song if it's not currently playing
                makeAllPlays();
                songIndex = clickedSongIndex;
                e.target.classList.remove('fa-play-circle');
                e.target.classList.add('fa-pause-circle');
                audioElement.src = songs[songIndex].filePath;
                masterSongName.innerText = songs[songIndex].songName;
                audioElement.currentTime = 0;
                audioElement.play();
                gif.style.opacity = 1;
                masterPlay.classList.remove('fa-play-circle');
                masterPlay.classList.add('fa-pause-circle');
            }
        }
    });
});


//handles heart button clicked
Array.from(document.getElementsByClassName('songItemHeart')).forEach((element) => {
    element.addEventListener('click', (e) => {
        const clickedSongIndex = parseInt(e.target.id) - 30;
        
        if (clickedSongIndex >= 30 && clickedSongIndex < songs.length) {
            const heartIcon = e.target;
            const filePath = songs[clickedSongIndex].filePath;

            // Toggle heart icon state
            if (heartIcon.classList.contains('far')) {
                heartIcon.classList.remove('far');
                heartIcon.classList.add('fas');
                
                // Add song to liked songs in localStorage
                likedSongs.push(filePath);
                localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
            } else {
                heartIcon.classList.remove('fas');
                heartIcon.classList.add('far');
                
                // Remove song from liked songs in localStorage
                likedSongs = likedSongs.filter(path => path !== filePath);
                localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
            }
        } else {
            console.error('Clicked song index is out of bounds:', clickedSongIndex);
        }
    });
});

// Handle next button click
document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex >= songs.length - 1) ? 0 : songIndex + 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
    makeAllPlays();
    document.getElementById(songIndex + 30).classList.remove('fa-play-circle');
    document.getElementById(songIndex + 30).classList.add('fa-pause-circle');
});

// Handle previous button click
document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex <= 0) ? songs.length - 1 : songIndex - 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
    makeAllPlays();
    document.getElementById(songIndex + 30).classList.remove('fa-play-circle');
    document.getElementById(songIndex + 30).classList.add('fa-pause-circle');
});
