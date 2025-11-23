// ===== MUSIC PLAYER =====
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progressSlider = document.getElementById('progressSlider');
const progressFill = document.getElementById('progressFill');
const currentTimeLabel = document.getElementById('currentTime');
const durationLabel = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const volumeLabel = document.getElementById('volumeLabel');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const albumArt = document.getElementById('albumArt');
const playlistContainer = document.getElementById('playlist');

// Playlist - Suas músicas locais
const playlist = [
    {
        title: 'MUEVELOU',
        artist: 'VAD BOYZ',
        url: 'VAD BOYZ - MUEVELOU.mp3',
        cover: '996363a8fb657787670ca3a749c36eea.jpg',
        duration: 0
    },
    {
        title: 'GOZALO (Super Slowed)',
        artist: 'Unknown Artist',
        url: 'GOZALO (Super Slowed).mp3',
        cover: null,
        duration: 0
    },
    {
        title: 'Sinceramente',
        artist: 'Sotam',
        url: 'Sotam - Sinceramente.mp3',
        cover: null,
        duration: 0
    },
    {
        title: 'Classical Piano',
        artist: 'Public Domain',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        cover: null,
        duration: 0
    },
    {
        title: 'Ambient Music',
        artist: 'Free Music',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        cover: null,
        duration: 0
    }
];

let currentTrackIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// ===== INITIALIZE =====
function init() {
    renderPlaylist();
    loadTrack(currentTrackIndex);
    setupEventListeners();
}

// ===== RENDER PLAYLIST =====
function renderPlaylist() {
    playlistContainer.innerHTML = '';

    playlist.forEach((track, index) => {
        const item = document.createElement('div');
        item.className = 'playlist-item';
        if (index === currentTrackIndex) {
            item.classList.add('active');
        }

        item.innerHTML = `
            <div class="playlist-item-number">${(index + 1).toString().padStart(2, '0')}</div>
            <div class="playlist-item-info">
                <div class="playlist-item-title">${track.title}</div>
                <div class="playlist-item-artist">${track.artist}</div>
            </div>
            <div class="playlist-item-duration" id="duration-${index}">--:--</div>
        `;

        item.addEventListener('click', () => {
            loadTrack(index);
            play();
        });

        playlistContainer.appendChild(item);
    });
}

// ===== LOAD TRACK =====
function loadTrack(index) {
    currentTrackIndex = index;
    const track = playlist[index];

    audioPlayer.src = track.url;
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;

    // Update album art
    const placeholder = albumArt.querySelector('.album-placeholder');
    if (track.cover) {
        albumArt.style.backgroundImage = `url('${track.cover}')`;
        albumArt.style.backgroundSize = 'cover';
        albumArt.style.backgroundPosition = 'center';
        if (placeholder) placeholder.style.display = 'none';
    } else {
        albumArt.style.backgroundImage = '';
        if (placeholder) placeholder.style.display = 'flex';
    }

    // Update active playlist item
    document.querySelectorAll('.playlist-item').forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Reset progress
    progressFill.style.width = '0%';
    progressSlider.value = 0;
    currentTimeLabel.textContent = '0:00';
}

// ===== PLAY/PAUSE =====
function togglePlay() {
    if (isPlaying) {
        pause();
    } else {
        play();
    }
}

function play() {
    audioPlayer.play();
    isPlaying = true;
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
    albumArt.classList.add('playing');
}

function pause() {
    audioPlayer.pause();
    isPlaying = false;
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
    albumArt.classList.remove('playing');
}

// ===== NEXT/PREVIOUS =====
function nextTrack() {
    if (isShuffle) {
        currentTrackIndex = Math.floor(Math.random() * playlist.length);
    } else {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    }
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        play();
    }
}

function prevTrack() {
    if (audioPlayer.currentTime > 3) {
        audioPlayer.currentTime = 0;
    } else {
        currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            play();
        }
    }
}

// ===== SHUFFLE/REPEAT =====
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active');
}

function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active');
}

// ===== TIME UPDATE =====
function updateProgress() {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFill.style.width = `${progress}%`;
        progressSlider.value = progress;

        currentTimeLabel.textContent = formatTime(audioPlayer.currentTime);
        durationLabel.textContent = formatTime(audioPlayer.duration);
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ===== SEEK =====
function seek(e) {
    const percent = e.target.value;
    const time = (percent / 100) * audioPlayer.duration;
    audioPlayer.currentTime = time;
}

// ===== VOLUME =====
function updateVolume(e) {
    const volume = e.target.value / 100;
    audioPlayer.volume = volume;
    volumeLabel.textContent = `${e.target.value}%`;
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    playBtn.addEventListener('click', togglePlay);
    nextBtn.addEventListener('click', nextTrack);
    prevBtn.addEventListener('click', prevTrack);
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    progressSlider.addEventListener('input', seek);
    volumeSlider.addEventListener('input', updateVolume);

    audioPlayer.addEventListener('timeupdate', updateProgress);

    audioPlayer.addEventListener('loadedmetadata', () => {
        durationLabel.textContent = formatTime(audioPlayer.duration);
        const durationEl = document.getElementById(`duration-${currentTrackIndex}`);
        if (durationEl) {
            durationEl.textContent = formatTime(audioPlayer.duration);
        }
    });

    audioPlayer.addEventListener('ended', () => {
        if (isRepeat) {
            audioPlayer.currentTime = 0;
            play();
        } else {
            nextTrack();
            if (isPlaying) {
                play();
            }
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
            e.preventDefault();
            togglePlay();
        } else if (e.code === 'ArrowRight') {
            nextTrack();
        } else if (e.code === 'ArrowLeft') {
            prevTrack();
        }
    });
}

// ===== INITIALIZE ON LOAD =====
window.addEventListener('DOMContentLoaded', init);
audioPlayer.volume = 0.7;

console.log('🎵 Music Player carregado!');
console.log('📁 Para adicionar músicas: coloque arquivos MP3 na pasta e atualize o array "playlist"');
