document.addEventListener('DOMContentLoaded', () => {
    let songIndex = -1; // No song is playing initially
    let audioElement = new Audio();
    let playButton = document.getElementById('playButton');
    let pauseButton = document.getElementById('pauseButton');
    let myProgressBar = document.getElementById('myProgressBar');
    let gif = document.getElementById('gif');
    let masterSongName = document.getElementById('masterSongName');
    let songItemsContainer = document.getElementById('likedSongsContainer');

    let allSongs = [
        { songName: "Warriyo - Mortals [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
        { songName: "George - Human", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
        { songName: "DEAF KEV - Invincible [NCS Release]", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
        { songName: "Different Heaven & EH!DE - My Heart [NCS Release]", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
        { songName: "Janji - Heroes Tonight feat. Johnning [NCS Release]", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
        {songName: "Venmathi Venmathi", filePath: "songs/31.mp3", coverPath: "covers/1.jpg"},
        {songName: "Pathala Pathala", filePath:"songs/32.mp3", coverPath: "covers/2.jpg"},
        {songName: "Kanmodhu", filePath: "songs/33.mp3", coverPath: "covers/3.jpg"},
        {songName: "taliban alla alla", filePath: "songs/21.mp3", coverPath: "covers/1.jpg"},
    {songName: "Munjanne Manjali", filePath:"songs/22.mp3", coverPath: "covers/2.jpg"},
    {songName: "3-peg", filePath: "songs/23.mp3", coverPath: "covers/3.jpg"},
    {songName: "innenu bekagidhe", filePath: "songs/24.mp3", coverPath: "covers/4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filePath: "songs/25.mp3", coverPath: "covers/5.jpg"},
    {songName: "Jeena Jeena", filePath: "songs/41.mp3", coverPath: "covers/1.jpg"},
    {songName: "Raabta", filePath:"songs/42.mp3", coverPath: "covers/2.jpg"},
    {songName: "Tum se hi", filePath: "songs/43.mp3", coverPath: "covers/3.jpg"},
    {songName: "Raajhnanaa", filePath: "songs/44.mp3", coverPath: "covers/4.jpg"},
    ];

    let likedSongs = JSON.parse(localStorage.getItem('likedSongs')) || [];

    function displayLikedSongs() {
        songItemsContainer.innerHTML = '';

        let likedSongsDetails = allSongs.filter(song => likedSongs.includes(song.filePath));

        likedSongsDetails.forEach((song, index) => {
            let songItem = document.createElement('div');
            songItem.className = 'songItem';
            songItem.innerHTML = `
                <img src="${song.coverPath}" alt="Song Cover">
                <span class="timestamp">${song.songName}</span>
                <i class="fas fa-play-circle playBtn" id="${index}"></i>
                <i class="fas fa-heart songItemHeart" id="${index}"></i>
            `;
            songItemsContainer.appendChild(songItem);
        });

        attachSongItemListeners();
    }

    function attachSongItemListeners() {
        Array.from(document.getElementsByClassName('playBtn')).forEach((element) => {
            element.addEventListener('click', (e) => {
                const clickedSongIndex = parseInt(e.target.id);
                playSong(clickedSongIndex);
            });
        });

        Array.from(document.getElementsByClassName('songItemHeart')).forEach((element) => {
            element.addEventListener('click', (e) => {
                const clickedSongIndex = e.target.id;
                const filePath = likedSongs[clickedSongIndex];

                if (e.target.classList.contains('fa-heart')) {
                    e.target.classList.remove('fa-heart');
                    e.target.classList.add('fa-heart-o');

                    likedSongs = likedSongs.filter(path => path !== filePath);
                    localStorage.setItem('likedSongs', JSON.stringify(likedSongs));

                    displayLikedSongs(); // Refresh the display
                } else {
                    e.target.classList.remove('fa-heart-o');
                    e.target.classList.add('fa-heart');

                    likedSongs.push(filePath);
                    localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
                }
            });
        });
    }

    function playSong(index) {
        if (index < 0 || index >= likedSongs.length) {
            console.error('Invalid song index:', index);
            return;
        }

        const filePath = likedSongs[index];
        const songDetails = allSongs.find(song => song.filePath === filePath);

        if (!songDetails) {
            console.error('Song details not found:', filePath);
            return;
        }

        if (audioElement.src === songDetails.filePath) {
            if (audioElement.paused) {
                audioElement.play();
                updatePlayPauseUI(true); // Update UI to show pause button
            } else {
                audioElement.pause();
                audioElement.currentTime = 0; // Reset the song to the beginning
                updatePlayPauseUI(false); // Update UI to show play button
            }
        } else {
            audioElement.src = songDetails.filePath;
            masterSongName.innerText = songDetails.songName;
            audioElement.play();
            updatePlayPauseUI(true); // Update UI to show pause button
        }

        songIndex = index; // Update the current song index
        updatePlayButtons();
    }

    function updatePlayPauseUI(isPlaying) {
        if (isPlaying) {
            playButton.style.display = 'none';
            pauseButton.style.display = 'inline';
            gif.style.opacity = 1;
        } else {
            playButton.style.display = 'inline';
            pauseButton.style.display = 'none';
            gif.style.opacity = 0;
        }
    }

    function updatePlayButtons() {
        Array.from(document.getElementsByClassName('playBtn')).forEach((item, index) => {
            if (index === songIndex) {
                item.classList.remove('fa-play-circle');
                item.classList.add('fa-pause-circle');
            } else {
                item.classList.remove('fa-pause-circle');
                item.classList.add('fa-play-circle');
            }
        });
    }
    
    playButton.addEventListener('click', () => {
        if (audioElement.src) {
            audioElement.play();
            updatePlayPauseUI(true);
        }
    });
    
    pauseButton.addEventListener('click', () => {
        if (!audioElement.paused) {
            audioElement.pause();
            updatePlayPauseUI(false);
        }
    });
    
    audioElement.addEventListener('timeupdate', () => {
        if (audioElement.duration) {
            let progress = (audioElement.currentTime / audioElement.duration) * 100;
            myProgressBar.value = progress;
        }
    });
    
    myProgressBar.addEventListener('input', () => {
        if (audioElement.duration) {
            let seekTime = (myProgressBar.value * audioElement.duration) / 100;
            audioElement.currentTime = seekTime;
        }
    });
    
    document.getElementById('next').addEventListener('click', () => {
        if (likedSongs.length > 0) {
            songIndex = (songIndex + 1) % likedSongs.length;
            playSong(songIndex);
        }
    });
    
    document.getElementById('previous').addEventListener('click', () => {
        if (likedSongs.length > 0) {
            songIndex = (songIndex - 1 + likedSongs.length) % likedSongs.length;
            playSong(songIndex);
        }
    });
    
    displayLikedSongs(); // Initial call to display songs
    });