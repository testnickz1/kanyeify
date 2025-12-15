$(document).ready(function () {
  const tracks = [
      {
          title: "Dark Fantasy",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav"
      },
      {
          title: "Gorgeous",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/ImperialMarch60.wav"
      },
      {
          title: "Power",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "All of the Lights (Interlude)",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "All of the Lights",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/100.wav"
      },
      {
          title: "Monster",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav"
      },
      {
          title: "So Appalled",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/ImperialMarch60.wav"
      },
      {
          title: "Devil in a New Dress",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Runaway",
          cover: "mbdtf.jpg",
          file: "music/run.mp3"
      },
      {
          title: "Hell of a Life",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/ImperialMarch60.wav"
      },
      {
          title: "Blame Game",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/Short_Fanfare.wav"
      },
      {
          title: "Lost in the World",
          cover: "mbdtf.jpg",
          file: "https://www2.cs.uic.edu/~i101/SoundFiles/100.wav"
      },
      {
          title: "Who Will Survive in America",
          cover: "mbdtf.jpg",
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