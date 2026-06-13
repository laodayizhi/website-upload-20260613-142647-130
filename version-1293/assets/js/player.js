(function () {
  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var players = Array.prototype.slice.call(document.querySelectorAll('.player-card'));

    players.forEach(function (player) {
      var video = player.querySelector('video');
      var cover = player.querySelector('.player-cover');
      var url = player.getAttribute('data-video');
      var prepared = false;
      var hls = null;

      function prepare() {
        if (prepared || !video || !url) {
          return;
        }

        prepared = true;
        video.setAttribute('controls', 'controls');

        if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = url;
        } else if (window.Hls && window.Hls.isSupported()) {
          hls = new window.Hls({
            enableWorker: true,
            lowLatencyMode: true
          });
          hls.loadSource(url);
          hls.attachMedia(video);
        } else {
          video.src = url;
        }
      }

      function start() {
        prepare();

        if (cover) {
          cover.hidden = true;
        }

        if (video) {
          var playing = video.play();

          if (playing && typeof playing.catch === 'function') {
            playing.catch(function () {});
          }
        }
      }

      if (cover) {
        cover.addEventListener('click', start);
      }

      if (video) {
        video.addEventListener('click', function () {
          if (!prepared) {
            start();
          }
        });
      }

      window.addEventListener('pagehide', function () {
        if (hls && typeof hls.destroy === 'function') {
          hls.destroy();
        }
      });
    });
  });
})();
