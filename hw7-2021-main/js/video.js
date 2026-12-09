window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

let video = document.querySelector("video");
video.autoplay = false;
video.loop = false;

let oldSchoolButton = document.querySelector("#vintage");
let originalButton = document.querySelector("#orig");

oldSchoolButton.addEventListener("click", function() {
	video.classList.add("oldSchool");
});

originalButton.addEventListener("click", function() {
	video.classList.remove("oldSchool");
});

let playVid = document.querySelector("#play");

playVid.addEventListener("click", function() {
	video.play()
	volumeDisplay.textContent = video.volume * 100 + "%";
});

let pauseVid = document.querySelector("#pause");

pauseVid.addEventListener("click", function() {
	video.pause()
});

let slowVid = document.querySelector("#slower");

slowVid.addEventListener("click", function() {
	video.playbackRate = video.playbackRate * 0.9
	console.log(video.playbackRate);
});

let speedVid = document.querySelector("#faster");

speedVid.addEventListener("click", function() {
	video.playbackRate = video.playbackRate / 0.9
	console.log(video.playbackRate);
});


function skipAhead(seconds) {

	let nextTime = video.currentTime + seconds;

	if (nextTime > video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime = nextTime;
	}
	console.log(video.currentTime);
};

let skipVid = document.querySelector("#skip");
skipVid.addEventListener("click", function() {
	skipAhead(10)
});


const muteButton = document.querySelector("#mute");
function toggleMute() {
	if (video.muted === false) {
		video.muted = true
		muteButton.textContent = "Unmute"
	} else {
		video.muted = false
		muteButton.textContent = "Mute"
	}
};
  
muteButton.addEventListener('click', toggleMute);

let volumeSlider = document.querySelector("#slider");
let volumeDisplay =  document.querySelector("#volume");

volumeSlider.addEventListener("input", function() {
	let volumeValue = volumeSlider.value;
	volumeDisplay.textContent = volumeValue + "%";
	video.volume = volumeValue / 100
});