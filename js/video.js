var video;

window.addEventListener("load", function () {
	console.log("Good job opening the window")
	video = this.document.querySelector("#player1")
	video.autoplay = false;
	console.log("autoplay is set to " + video.autoplay)
	video.loop = false;
	console.log("loop is set to " + video.loop);
});

document.querySelector("#play").addEventListener("click", function () {
	console.log("Play Video");
	video.play();
	document.querySelector("#volume").textContent = (video.volume * 100) + "%";
});

document.querySelector("#pause").addEventListener("click", function () {
	console.log("Pause Video");
	video.pause();
});

document.querySelector("#slower").addEventListener("click", function () {
	video.playbackRate *= 0.9;
	console.log("New speed is " + video.playbackRate.toFixed(5));
});

document.querySelector("#faster").addEventListener("click", function () {
	video.playbackRate /= 0.9;
	console.log("New speed is " + video.playbackRate.toFixed(5));
});

document.querySelector("#skip").addEventListener("click", function () {
	if (video.currentTime + 10 > video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	}
	console.log("Current location: " + video.currentTime);
});
document.querySelector("#mute").addEventListener("click", function () {
	console.log("Mute Video");
	if (video.muted == true) {
		video.muted = false;
		document.querySelector("#mute").innerHTML = "Mute";
	} else {
		video.muted = true;
		document.querySelector("#mute").innerHTML = "Unmute";
	}
});
document.querySelector("#slider").addEventListener("input", function () {
	video.volume = this.value / 100;
	document.querySelector("#volume").textContent = (video.volume * 100) + "%";
});

document.querySelector("#vintage").addEventListener("click", function () {
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function () {
	video.classList.remove("oldSchool");
});
// document.querySelector("#play").addEventListener("click", function() {
// 	console.log("Play Video");
// });

