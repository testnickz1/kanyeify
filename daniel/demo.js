$(".play-btn").click(function () {
  alert("Play button clicked!");
});

$(".subscribe-btn").click(function () {
  $(this).text("Подписаны ✓");
  $(this).css({ background: "white", color: "black" });
});
