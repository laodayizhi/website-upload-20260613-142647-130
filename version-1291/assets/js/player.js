(function () {
    var video = document.querySelector(".js-player");
    var shell = document.querySelector(".player-shell");
    var playButton = document.querySelector(".js-play-toggle");
    var message = document.querySelector(".js-player-message");

    if (!video || !shell) {
        return;
    }

    var source = video.getAttribute("data-src") || "";
    var loaded = false;
    var hls = null;

    function showMessage(text) {
        if (!message) {
            return;
        }
        message.textContent = text;
        message.classList.add("is-visible");
    }

    function loadVideo() {
        if (loaded || !source) {
            return;
        }

        loaded = true;

        if (video.canPlayType("application/vnd.apple.mpegurl")) {
            video.src = source;
            return;
        }

        if (window.Hls && window.Hls.isSupported()) {
            hls = new window.Hls({
                enableWorker: true,
                lowLatencyMode: true
            });
            hls.loadSource(source);
            hls.attachMedia(video);
            hls.on(window.Hls.Events.ERROR, function (eventName, data) {
                if (data && data.fatal) {
                    showMessage("播放暂时不可用，请稍后重试");
                }
            });
            return;
        }

        showMessage("播放暂时不可用，请稍后重试");
    }

    function playVideo() {
        loadVideo();
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function () {
                showMessage("点击视频区域即可继续播放");
            });
        }
    }

    function toggleVideo(event) {
        if (event) {
            event.preventDefault();
        }
        if (video.paused) {
            playVideo();
        } else {
            video.pause();
        }
    }

    if (playButton) {
        playButton.addEventListener("click", toggleVideo);
    }

    video.addEventListener("click", function () {
        if (!video.controls) {
            toggleVideo();
        }
    });

    video.addEventListener("play", function () {
        shell.classList.add("is-playing");
    });

    video.addEventListener("pause", function () {
        shell.classList.remove("is-playing");
    });

    video.addEventListener("ended", function () {
        shell.classList.remove("is-playing");
    });

    window.addEventListener("beforeunload", function () {
        if (hls) {
            hls.destroy();
        }
    });
})();
