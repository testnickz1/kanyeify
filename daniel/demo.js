$(document).ready(function () {
  const tracks = [
      {
          title: "Flashing Lights",
          cover: "Graduation.jpg",
          file: "music/flash.mp3"
      },
      {
          title: "Heartless",
          cover: "Heartbreak.png",
          file: "music/heart.mp3"
      },
      {
          title: "Runaway",
          cover: "mbdtf.jpg",
          file: "music/run.mp3"
      },
      {
          title: "All Falls Down",
          cover: "drop.jpg",
          file: "music/down.mp3"
      },
      {
          title: "Can't Tell Me Nothing",
          cover: "Graduation.jpg",
          file: "music/tell.mp3"
      }
  ];

  let audio = $("#audio")[0];
  let currentTrackIndex = 0;
  let isPlaying = false;

  function playTrack(index, autoplay = true) {
    const t = tracks[index];
    currentTrackIndex = index;

    $("#player-cover").attr("src", t.cover);
    $("#player-title").text(t.title);

    audio.src = t.file;
    
    if (autoplay) {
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
    } else {
      $("#play-btn").text("⏵");
      isPlaying = false;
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

  $(".subscribe-btn").click(function () {
      $(this).text("Подписаны ✓");
      $(this).css({ background: "white", color: "black" });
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
    console.log("Трек закончился, переключаем на следующий...");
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