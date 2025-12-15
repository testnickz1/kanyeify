$(document).ready(function () {
  const tracks = [
      {
          title: "Good Morning",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Champion",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Stronger",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav"
      },
      {
          title: "I Wonder",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Good Life",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/100.wav"
      },
      {
          title: "Can't Tell Me Nothing",
          cover: "Graduation.jpg",
          file: "music/tell.mp3"
      },
      {
          title: "Barry Bonds",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Drunk and Hot Girls",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Flashing Lights",
          cover: "Graduation.jpg",
          file: "music/flash.mp3"
      },
      {
          title: "Everything I Am",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "The Glory",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Homecoming",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Big Brother",
          cover: "Graduation.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      }
  ];

  let audio = $("#audio")[0];
  let currentTrackIndex = 0;
  let isPlaying = false;

  function playTrack(index) {
    const t = tracks[index];
    currentTrackIndex = index;

    $("#player-cover").attr("src", t.cover);
    $("#player-title").text(t.title);

    audio.src = t.file;

    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise.then(() => {
        $("#play-btn").text("⏸");
        isPlaying = true;
      }).catch(error => {
        console.log("Автовоспроизведение заблокировано:", error);
        $("#play-btn").text("⏵");
        isPlaying = false;
      });
    }
    
    $(".track").removeClass("active");
    $(".track").eq(index).addClass("active");
  }

  function playNextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    playTrack(currentTrackIndex);
  }

  function playPrevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    playTrack(currentTrackIndex);
  }

  $(".play-btn").click(function () {
    if (!isPlaying || audio.paused || audio.src === "") {
      playTrack(currentTrackIndex);
    }
  });

  $(".track").each(function(index) {
      $(this).click(function() {
          playTrack(index);
      });
  });

  $("#prev-btn").click(function() {
    playPrevTrack();
  });

  $("#next-btn").click(function() {
    playNextTrack();
  });

  audio.onended = function() {
    playNextTrack();
  };

  audio.onpause = function() {
    $("#play-btn").text("⏵");
    isPlaying = false;
  };

  audio.onplay = function() {
    $("#play-btn").text("⏸");
    isPlaying = true;
  };

  $("#play-btn").click(function () {
      if (audio.paused) {
          audio.play().then(() => {
              $(this).text("⏸");
              isPlaying = true;
          }).catch(error => {
              console.log("Ошибка воспроизведения:", error);
          });
      } else {
          audio.pause();
          $(this).text("⏵");
          isPlaying = false;
      }
  });

  audio.ontimeupdate = function () {
      if (audio.duration) {
          let percent = (audio.currentTime / audio.duration) * 100;
          $("#progress").val(percent);
          $("#progress").css("--progress", percent + "%");
      }
  };
  
  $("#progress").on("input", function () {
      if (audio.duration) {
          audio.currentTime = (audio.duration * ($(this).val() / 100));
      }
  });

  audio.onerror = function() {
    console.error("Ошибка загрузки аудио:", audio.error);
    $("#player-title").text("Ошибка загрузки трека");
  };
});