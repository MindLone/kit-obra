import React from 'react';

const STANDALONE_PLAYER_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>VIDEO DO SITE VSL</title>
  <!-- [Playrate] VSL Player Engine - Ultra Fast Loading -->
  <link rel="preconnect" href="https://cdn.playrate.pro" crossorigin>
  <link rel="dns-prefetch" href="https://cdn.playrate.pro">
  <link rel="preload" href="https://cdn.playrate.pro/playrate-player.min.js" as="script" fetchpriority="high">
  <link rel="preconnect" href="https://pub-3f844ee1bbcd45bcbabf96613b73363b.r2.dev" crossorigin>
  <link rel="dns-prefetch" href="https://pub-3f844ee1bbcd45bcbabf96613b73363b.r2.dev">
  <script src="https://cdn.playrate.pro/playrate-player.min.js" defer></script>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background: #000000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #fff;
    }
    .video-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #playrate-vsl-vsl-1790821336609,
    .playrate-vsl-container,
    .playrate-player-root {
      width: 100% !important;
      max-width: 100% !important;
      height: 100% !important;
      max-height: 100% !important;
      margin: 0 auto !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      position: relative !important;
      background: #000 !important;
    }
    .playrate-video-wrapper {
      width: 100% !important;
      max-width: 100% !important;
      height: 100% !important;
      max-height: 100% !important;
      position: relative !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      background: #000 !important;
    }
    .playrate-video-element,
    video {
      width: 100% !important;
      max-width: 100% !important;
      height: 100% !important;
      max-height: 100% !important;
      object-fit: cover !important;
      display: block !important;
    }
    .playrate-preload-wrapper {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      min-height: 100% !important;
      border-radius: 0 !important;
      background: #000 !important;
    }
  </style>
</head>
<body>
  <div class="video-wrapper">
    <div id="playrate-vsl-vsl-1790821336609"
      class="playrate-vsl-container"
      data-config="https://pub-3f844ee1bbcd45bcbabf96613b73363b.r2.dev/videos/vsl-1790821336609/config.json"
      data-m3u8="https://pub-3f844ee1bbcd45bcbabf96613b73363b.r2.dev/videos/vsl-1790821336609/master.m3u8"
      style="display: block; margin: 0 auto; width: 100%; height: 100%; position: relative;">
      <div class="playrate-preload-wrapper" style="position: relative; width: 100%; height: 100%; min-height: 240px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #000; color: #fff; border-radius: 12px;">
        <div class="playrate-spinner" style="width: 50px; height: 50px; border-radius: 50%; background: radial-gradient(farthest-side, #fe9a00 94%, transparent) top/7px 7px no-repeat, conic-gradient(transparent 30%, #fe9a00); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 7px), #000 0); animation: pr-spin .75s infinite linear;"></div>
        <div class="playrate-pct" style="margin-top: 14px; font-size: 15px; font-weight: 700; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #ffffff; letter-spacing: -0.2px;">50%</div>
      </div>
      <style>@keyframes pr-spin { 100% { transform: rotate(360deg); } }</style>
      <script>
        (function(){
          var w = document.getElementById('playrate-vsl-vsl-1790821336609');
          if(w){
            var p = w.querySelector('.playrate-pct');
            if(p){
              var n = 50, t = setInterval(function(){
                n++;
                p.textContent = n + '%';
                if(n >= 99) clearInterval(t);
              }, 25);
            }
            var m = 'https://pub-3f844ee1bbcd45bcbabf96613b73363b.r2.dev/videos/vsl-1790821336609/master.m3u8';
            if(m && window.fetch){
              try {
                fetch(m, {mode: 'cors', credentials: 'omit'}).catch(function(){});
                var s = m.replace(/master\\.m3u8(\\?.*)?$/i, '360p.m3u8$1');
                if(s !== m) fetch(s, {mode: 'cors', credentials: 'omit'}).catch(function(){});
              } catch(e){}
            }
            var c = 'https://pub-3f844ee1bbcd45bcbabf96613b73363b.r2.dev/videos/vsl-1790821336609/config.json';
            if(c && window.fetch){
              try { fetch(c, {mode: 'cors', credentials: 'omit'}).catch(function(){}); } catch(e){}
            }
          }
        })();
      </script>
    </div>
  </div>
</body>
</html>`;

export const PlayrateVideoPlayer: React.FC = () => {
  return (
    <div className="w-full max-w-[360px] min-[400px]:max-w-[400px] sm:max-w-[440px] md:max-w-[460px] mx-auto my-5 sm:my-8 px-2 sm:px-0">
      {/* Container de Vídeo Proporção Vertical 9:16 com visual premium e tamanho alinhado */}
      <div className="relative w-full aspect-[9/16] bg-black rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-neutral-900 shadow-2xl overflow-hidden ring-4 ring-amber-500/15">
        <iframe
          srcDoc={STANDALONE_PLAYER_HTML}
          title="Vídeo VSL - Quanto Cobrar na Obra"
          className="w-full h-full border-0 absolute inset-0 block bg-black"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
};
