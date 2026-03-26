const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

arrows.forEach((arrow, i) => {
  const itemNumber = movieLists[i].querySelectorAll("img").length;
  let clickCounter = 0;
  arrow.addEventListener("click", () => {
    const ratio = Math.floor(window.innerWidth / 270);
    clickCounter++;
    if (itemNumber - (4 + clickCounter) + (4 - ratio) >= 0) {
      movieLists[i].style.transform = `translateX(${
        movieLists[i].computedStyleMap().get("transform")[0].x.value - 300
      }px)`;
    } else {
      movieLists[i].style.transform = "translateX(0)";
      clickCounter = 0;
    }
  });

  console.log(Math.floor(window.innerWidth / 270));
});

//TOGGLE

const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  ".container,.movie-list-title,.navbar-container,.sidebar,.left-menu-icon,.toggle"
);

ball.addEventListener("click", () => {
  items.forEach((item) => {
    item.classList.toggle("active");
  });
  ball.classList.toggle("active");
});

function toggleDropdown() {
  const dropdown = document.getElementById('dropdown-menu');
  dropdown.classList.toggle('show');
}

// Trailer 

// Function to play the correct trailer
function playTrailer(trailerSrc) {
  const videoContainer = document.getElementById('video-container');
  const video = document.getElementById('trailer-video');
  const videoSource = document.getElementById('trailer-source');

  // Set the correct video source
  videoSource.src = trailerSrc;
  video.load(); // Reload video with the new source
  videoContainer.style.display = 'block'; // Make video container visible

  // Play the video in fullscreen
  if (video.requestFullscreen) {
      video.requestFullscreen();
  } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen(); // Safari compatibility
  } else if (video.mozRequestFullScreen) {
      video.mozRequestFullScreen(); // Firefox compatibility
  } else if (video.msRequestFullscreen) {
      video.msRequestFullscreen(); // IE/Edge compatibility
  }
  video.play();

  // Listen for fullscreen exit to hide the video
  document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
          videoContainer.style.display = 'none';
          video.pause();
      }
  });
}