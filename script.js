document.querySelector(".o-log").addEventListener('click', () => {
    location.href = "login-form/index.html";
});
console.log("JavaScript initializing..");

function formatTime(seconds) {
    seconds = Math.floor(seconds);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

document.querySelector(".sign-up").addEventListener('click',()=>{
    alert("Server is Under Maintenance!\n If you are an existing user log in to your account")
})

document.querySelector(".instagram").addEventListener('click',()=>{
    location.href = "https://www.instagram.com/itz_ankit_singh_rajput?igsh=YWFibnE2MmZ3Y2Vj";
})

document.querySelector(".linkedin").addEventListener('click',()=>{
    location.href = "https://www.linkedin.com/in/ankit-singh-chouhan-6612bb252?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
})

document.querySelector(".whatsapp").addEventListener('click',()=>{
         alert("Not available!")
})

let songs = [];
let currentSong = new Audio();
let currFolder = "";
let currentlyPlayingIndex = -1;

// Fetch the list of songs
async function getSongs(folder) {
    currFolder = folder;
    const response = await fetch(`http://127.0.0.1:3000/${currFolder}/`);
    const responseText = await response.text();

    const div = document.createElement("div");
    div.innerHTML = responseText;
    const anchors = div.getElementsByTagName("a");

    songs = [];
    for (let anchor of anchors) {
        if (anchor.href.endsWith(".mp3")) {
            songs.push(anchor.href.split(`${currFolder}/`)[1]);
        }
    }

    const songUl = document.querySelector(".songList");
    songUl.innerHTML = ""; // Clear existing content
    for (const song of songs) {
        songUl.innerHTML += `
            <li class="box-shadow border border-[#0f4d01] rounded-[4px] p-2 flex justify-between items-center h-14 w-64 li-hover-shadow">
                <div class="flex items-center gap-4">
                    <img src="music.svg" alt="">
                    <div class="flex flex-col font-sans font-semibold text-[12px] text-slate-300">
                        <span class="i-am-song w-28 truncate">${song}</span>
                        <span>&lt;Unknown&gt;</span>
                    </div>
                </div>
                <span class="mt-1 flex flex-row items-center gap-1">
                    <span class="play-pause-lib material-symbols-outlined text-[#38f10fe3]">play_circle</span>
                    <span class="favorite2">
                        <img src="heart-tick-empty.svg" alt="">
                    </span>
                </span>
            </li>`;
    }

    document.querySelectorAll(".play-pause-lib").forEach((icon, index) => {
        icon.addEventListener("click", () => {
            if (currentlyPlayingIndex === index && icon.innerHTML === "pause_circle") {
                // Stop the song if already playing and clicked again
                currentSong.pause();
                currentSong.currentTime = 0;
                icon.innerHTML = "play_circle";
            } else {
                playMusic(songs[index], false, index);
            }
        });
    });


    // Add click event listeners to favorite2 elements
// Add click event listeners to favorite2 elements
document.querySelectorAll(".favorite2").forEach((heart) => {
    heart.addEventListener("click", () => {
        const img = heart.querySelector("img"); // Get the <img> inside the span
        img.src = img.src.includes("heart-tick-empty.svg")
            ? "heart-tick-fill.svg"
            : "heart-tick-empty.svg";
    });
});



    return songs;
}

// Play a song
const playMusic = (track, pause = false, index = -1) => {
    const fullPath = `/${currFolder}/${track}`;
    currentSong.src = fullPath;

    if (!pause) {
        currentSong.play();

        // Reset all play-pause-lib icons to play_circle
        document.querySelectorAll(".play-pause-lib").forEach((icon) => {
            icon.innerHTML = "play_circle";
        });

        // Set the current icon to pause_circle
        if (index !== -1) {
            document.querySelectorAll(".play-pause-lib")[index].innerHTML = "pause_circle";
            currentlyPlayingIndex = index;
        }
    }
    document.querySelector(".songinfo").innerHTML = track;
};

// Initialize the app
async function main() {
    await getSongs('songs/Animal');

    if (songs.length > 0) playMusic(songs[0], true);

    const playPauseButton = document.getElementById("play-pause");
    playPauseButton.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            playPauseButton.innerHTML = "pause_circle";
        } else {
            currentSong.pause();
            playPauseButton.innerHTML = "play_circle";
        }
    });

    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songTime").innerHTML = `${formatTime(currentSong.currentTime)} / ${formatTime(currentSong.duration)}`;
        const progress = (currentSong.currentTime / currentSong.duration) * 100 || 0;
        document.querySelector(".circle").style.left = `${progress}%`;
        document.querySelector(".progress").style.width = `${progress}%`;
    });

    document.querySelector(".seekbar").addEventListener("click", (e) => {
        const width = e.target.getBoundingClientRect().width;
        const offsetX = e.offsetX;
        const seekTime = (offsetX / width) * currentSong.duration;
        currentSong.currentTime = seekTime;
    });

    document.getElementById("previous").addEventListener("click", () => {
        const prevIndex = currentlyPlayingIndex === 0 ? songs.length - 1 : currentlyPlayingIndex - 1;
        playMusic(songs[prevIndex], false, prevIndex);
    });

    document.getElementById("next").addEventListener("click", () => {
        const nextIndex = (currentlyPlayingIndex + 1) % songs.length;
        playMusic(songs[nextIndex], false, nextIndex);
    });

    Array.from(document.getElementsByClassName("card")).forEach((element) => {
        element.addEventListener('click', async (item) => {
            const newSongs = await getSongs(`songs/${item.currentTarget.dataset.folder}`);
            
            if (newSongs.length > 0) {
                playMusic(newSongs[0], false, 0);
            } else {
                console.log("No songs found in the selected folder.");
            }
        });
    });
}

// Heart toggle for favorite
document.querySelectorAll(".favorite2").forEach((heart) => {
    heart.addEventListener("click", () => {
        heart.src = heart.src.includes("heart-tick-empty.svg") ? "heart-tick-fill.svg" : "heart-tick-empty.svg";
    });
});

document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".first").style.display = "block";
});
document.querySelector(".return").addEventListener("click", () => {
    document.querySelector(".first").style.display = "none";
});

document.getElementById("favorite1").addEventListener('click',()=>{
    let x = document.getElementById("favorite1");
    if(x.src.includes("heart-empty.svg")){
        x.src = "heart-fill.svg";
    }
    else{
        x.src = "heart-empty.svg";
    }
})

// Start the app
main();
