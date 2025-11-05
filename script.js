let sideNavbar=document.getElementById("sidenavbar");
let button=document.getElementById("games");

function openNavBar(){
    sideNavbar.style.width="250px";
}
function closeNavBar(){
    sideNavbar.style.width="0px"; 
}


button.addEventListener("click",openNavBar);
sideNavbar.addEventListener("mouseleave",()=>{
    setTimeout(closeNavBar,300);
});

// Create video element dynamically
const video = document.createElement('video');
video.classList.add('video-wrapper');
video.autoplay = true;
video.muted = true;
video.loop = true;
video.playsInline = true;

// Add video source
const source = document.createElement('source');
source.src = './ASSETS/games-background video.mp4';
source.type = 'video/mp4';

const text=document.createElement("h1");
text.textContent="play and chill"


// Append source to video
video.appendChild(source);

// Insert video at the beginning of <body>
document.body.prepend(video);
document.body.appendChild(text);