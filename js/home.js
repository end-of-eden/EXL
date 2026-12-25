(function () {
  // [글자, 모양] — tag: ONLY/OPEN 칸, b: 장르, gap: 장르와 캐릭 사이
  var NOTICE_PARTS = [
    ['비이입, CBC\n'],
    ['ONLY', 'tag'], ['THE GENESIS', 'b'], [' ', 'gap'], ['EVE / ZHEN\n'],
    ['OPEN', 'tag'], ['ARCH', 'b'], [' ', 'gap'], ['EDEN\n'],
    ['', 'tag'], ['AFTERMESS', 'b'], [' ', 'gap'], ['6\n'],
    ['탐복 X 비팔알림 / 리트윗 OFF\n1T 1D 지향\n배려 리스트는 상호기재로 진행합니다']
  ];
  var NOTICE = NOTICE_PARTS.map(function (part) { return part[0]; }).join('');
  var NG = '앵챗 양지 끌올 비선호\n드림 지우기 / 허공 저격 / 성인물 공계 발언\n겹드 견제 / 모방 동의 없는 불펌\n이별은 블락 (재연결x)\n';
  var NG_LAST = '저에게서 어떤 영향도 받지 말아주세요';
  var TYPE_MS = 28;

  var CARE_NOTE = '소중한 인연이 있어 더이상 모시지 않습니다';
  var CARE_LIST = [
    ['THEMIS', 'DAVID HART / VEIN / N'],
    ['이리와 내 사랑', 'DIETRICH'],
    ['@WOOYA', 'FELIX'],
    ['THE GENESIS', 'DREI'],
    ['FULCRUM', 'KYLE / LUCA'],
    ['AFTERMESS', '4 / 10'],
    ['EOC', 'DANIEL'],
    ['ARCH', 'HUGO / VIBE'],
    ['@KIT', '서미르 / 독고린'],
    ['@OHNYU', '서유준']
  ];
  var OWN_BANNERS = [
    ['img/banners/free-1.jpg', 'FREE 배너 1', 71],
    ['img/banners/free-2.jpg', 'FREE 배너 2']
  ];
  var MUTUALS = [
    ['https://sachamercier.carrd.co/', 'img/banners/mutual-drei-auto.jpg', 'Ta moitié !'],
    ['https://aboutmung.carrd.co/', 'img/banners/mutual-aboutmung-2.jpg', 'aboutmung'],
    ['https://xn--py2b07nwwo.cherishes.me/', 'img/banners/mutual-felix.jpg', 'FELIX']
  ];
  var TRACKS = [
    { videoId: '4FY-57Gt1TM', title: 'Sicilienne, Op.78', artist: 'Fauré', duration: 210 },
    { videoId: 'YXAkmtv5ID4', title: '私は雨', artist: 'Inaba Kumori', duration: 220 },
    { videoId: '6hzrDeceEKc', title: 'Wonderwall', artist: 'Oasis', duration: 279 }
  ];

  var root = document.documentElement;
  var stages = Array.prototype.slice.call(document.querySelectorAll('[data-stage]'));
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobileQuery = window.matchMedia('(max-width: 760px), (max-aspect-ratio: 4/5)');

  function el(tag, props, children) {
    var node = document.createElement(tag);
    Object.keys(props || {}).forEach(function (key) { node.setAttribute(key, props[key]); });
    (children || []).forEach(function (child) { node.append(child); });
    return node;
  }

  // 화면 크기에 맞춰 무대 축소
  function fit() {
    root.classList.toggle('is-mobile', mobileQuery.matches);
    var w = window.innerWidth, h = window.innerHeight;
    stages.forEach(function (stage) {
      var mobile = stage.classList.contains('stage--mobile');
      var fitScale = Math.min(w / (mobile ? 390 : 1440), h / (mobile ? 844 : 900));
      stage.style.setProperty('--s', mobile ? fitScale : Math.min(1, fitScale));
    });
  }
  window.addEventListener('resize', fit);
  fit();

  // PC 라벨 작은 글씨를 번호 뒤 단어 시작선에 맞춘다
  function indentLabels() {
    document.querySelectorAll('.stage--pc .hud-label').forEach(function (label) {
      var num = label.querySelector('.hud-num'), small = label.querySelector(':scope > small');
      var word = num && num.nextSibling;
      if (!small || !word || word.nodeType !== 3) return;
      var range = document.createRange();
      range.setStart(word, 1);
      range.setEnd(word, 2);
      var box = label.getBoundingClientRect();
      var scale = box.width / label.offsetWidth || 1;
      var indent = ((range.getBoundingClientRect().left - box.left) / scale) + 'px';
      label.querySelectorAll(':scope > small').forEach(function (line) { line.style.paddingLeft = indent; });
      var bars = label.querySelector(':scope > svg');
      if (bars) bars.style.left = indent;
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(indentLabels);
  indentLabels();

  // 우클릭·복사·끌어가기 막기 (우리 배너만 우클릭 저장 허용, 예전 사이트와 같음)
  ['copy', 'cut', 'contextmenu', 'dragstart'].forEach(function (name) {
    document.addEventListener(name, function (event) {
      if (name === 'contextmenu' && event.target.closest && event.target.closest('[data-shareable]')) return;
      event.preventDefault();
    });
  });

  // D-day
  // 한국 시간 2026년 12월 24일이 D+1
  var dday = 'D+' + (Math.floor((Date.now() + 9 * 3600000 - Date.UTC(2026, 11, 24)) / 86400000) + 1);
  document.querySelectorAll('[data-dday]').forEach(function (node) { node.textContent = dday; });

  // 리스트·배너 내용
  document.querySelectorAll('[data-care-list]').forEach(function (box) {
    box.append(el('p', { class: 'care-note' }, [CARE_NOTE]));
    CARE_LIST.forEach(function (entry) {
      box.append(el('div', { class: 'care-entry' }, [el('b', {}, [entry[0]]), el('span', {}, [entry[1]])]));
    });
  });
  document.querySelectorAll('[data-banner-list]').forEach(function (box) {
    OWN_BANNERS.forEach(function (banner) {
      box.append(el('img', { src: banner[0], alt: banner[1], width: '200', height: String(banner[2] || 40), class: banner[2] ? 'is-tall' : '', 'data-shareable': '' }));
    });
    box.append(el('span', { class: 'banner-head' }, ['MUTUALS']));
    MUTUALS.forEach(function (agent) {
      box.append(el('a', { href: agent[0], target: '_blank', rel: 'noopener noreferrer', 'aria-label': agent[2] + ' 새 창에서 열기', class: agent[3] ? 'is-tall' : '' }, [
        el('img', { src: agent[1], alt: '', width: '200', height: String(agent[3] || 40), class: agent[3] ? 'is-tall' : '' })
      ]));
    });
  });

  // 컬러 조각 글리치
  function rand(a, b) { return a + Math.random() * (b - a); }
  function sign() { return Math.random() < 0.5 ? -1 : 1; }

  function glitch(apple) {
    var reach = Number(apple.dataset.glitch) || 22;
    var base = apple.querySelector('.apple__glitch');
    var red = base.querySelector('.r');
    var cyan = base.querySelector('.c');
    var slices = [0, 1, 2].map(function () {
      var img = el('img', { class: 'apple__slice', src: 'img/home/apple-color.webp', alt: '', 'aria-hidden': 'true', hidden: '' });
      apple.append(img);
      return img;
    });

    function reset() {
      base.style.transform = red.style.transform = cyan.style.transform = '';
      slices.forEach(function (img) { img.hidden = true; });
    }

    function burst(frames) {
      if (frames <= 0) {
        reset();
        setTimeout(function () { burst(2 + Math.floor(Math.random() * 4)); }, Math.random() < 0.25 ? rand(90, 180) : rand(1200, 3500));
        return;
      }
      var power = rand(0.4, 1);
      var count = Math.floor(Math.random() * 4);
      base.style.transform = Math.random() < 0.4 ? 'translateX(' + (sign() * rand(1, reach > 15 ? 3 : 2)) + 'px)' : '';
      red.style.transform = 'translate(' + (-rand(2, reach > 15 ? 8 : 6) * power) + 'px,' + (sign() * rand(0, 1.5)) + 'px)';
      cyan.style.transform = 'translate(' + (rand(2, reach > 15 ? 8 : 6) * power) + 'px,' + (sign() * rand(0, 1.5)) + 'px)';
      slices.forEach(function (img, i) {
        img.hidden = i >= count;
        if (img.hidden) return;
        var top = rand(12, 50);
        var bottom = Math.max(48, 100 - top - rand(1, 6));
        img.style.clipPath = 'inset(' + top.toFixed(2) + '% 12% ' + bottom.toFixed(2) + '% 50%)';
        img.style.transform = 'translateX(' + (sign() * rand(reach > 15 ? 4 : 3, reach) * power).toFixed(1) + 'px)';
      });
      setTimeout(function () { burst(frames - 1); }, rand(40, 110));
    }

    setTimeout(function () { burst(2 + Math.floor(Math.random() * 4)); }, 800 + Math.random() * 1200);
  }
  if (!calm) document.querySelectorAll('[data-apple]').forEach(glitch);

  // 앞에서부터 count 글자까지 모양대로 쓴다
  function typeInto(box, parts, count) {
    box.textContent = '';
    parts.forEach(function (part) {
      var text = part[0], kind = part[1];
      if (count < 0 || (count === 0 && (text || kind !== 'tag'))) return;
      var shown = text.slice(0, count);
      count -= text.length;
      if (!kind) box.append(shown);
      else if (kind === 'b') box.append(el('b', {}, [shown]));
      else box.append(el('span', { class: 'notice-' + kind }, [kind === 'gap' ? '' : shown]));
    });
  }

  // NOTICE → NG 타자 효과
  function notice(stage) {
    var trigger = stage.querySelector('[data-notice-trigger]');
    var noticeWin = stage.querySelector('[data-notice]');
    var ngWin = stage.querySelector('[data-ng]');
    var scrim = stage.querySelector('[data-notice-close]');
    var t1 = NOTICE.length, tA = NG.length, t2 = tA + NG_LAST.length;
    var n = 0, timer = null, open = false;

    function paint() {
      var n1 = Math.min(n, t1), n2 = Math.max(0, n - t1);
      typeInto(noticeWin.querySelector('[data-typed]'), NOTICE_PARTS, n1);
      noticeWin.querySelector('[data-progress]').textContent = Math.round(n1 / t1 * 100) + '%';
      noticeWin.querySelector('[data-caret]').hidden = n >= t1;
      ngWin.hidden = !open || n < t1;
      ngWin.querySelector('[data-typed]').textContent = NG.slice(0, Math.min(n2, tA));
      ngWin.querySelector('[data-typed-bold]').textContent = NG_LAST.slice(0, Math.max(0, n2 - tA));
      ngWin.querySelector('[data-progress]').textContent = Math.round(n2 / t2 * 100) + '%';
      ngWin.querySelector('[data-caret]').classList.toggle('is-blink', n2 >= t2);
    }

    function start() {
      clearInterval(timer);
      open = true;
      n = calm ? t1 + t2 : 0;
      noticeWin.hidden = false;
      if (scrim) scrim.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      paint();
      if (calm) return;
      timer = setInterval(function () {
        if (n >= t1 + t2) { clearInterval(timer); return; }
        n = n < t1 ? Math.min(t1, n + 2) : n + 1;
        paint();
      }, TYPE_MS);
    }

    function stop() {
      clearInterval(timer);
      open = false;
      n = 0;
      noticeWin.hidden = true;
      if (scrim) scrim.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      paint();
    }

    if (trigger.dataset.noticeTrigger === 'hover') {
      trigger.addEventListener('mouseenter', start);
      trigger.addEventListener('mouseleave', stop);
      trigger.addEventListener('focus', start);
      trigger.addEventListener('blur', stop);
    } else {
      trigger.addEventListener('click', function () { if (open) stop(); else start(); });
    }
    if (scrim) scrim.addEventListener('click', stop);
    return { close: stop };
  }

  // LIST / BANNER 창: 라벨 하나로 두 창이 겹쳐 뜬다
  function boards(stage) {
    var toggle = stage.querySelector('[data-board-toggle]');
    var panels = stage.querySelectorAll('[data-board]');
    var scrim = stage.querySelector('[data-board-close]');
    var open = false;

    function show(next) {
      open = next;
      scrim.hidden = !open;
      panels.forEach(function (panel, i) {
        panel.hidden = !open;
        panel.classList.remove('is-glitching');
        if (!open) return;
        void panel.offsetWidth;
        panel.style.animationDelay = (i * 0.06) + 's';
        panel.classList.add('is-glitching');
      });
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () { show(!open); });
    scrim.addEventListener('click', function () { show(false); });
    return { close: function () { show(false); } };
  }

  var closers = [];
  stages.forEach(function (stage) {
    closers.push(notice(stage), boards(stage));
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closers.forEach(function (item) { item.close(); });
  });

  // 플레이어 (YouTube)
  var template = document.getElementById('player-template');
  var players = Array.prototype.slice.call(document.querySelectorAll('[data-player]'));
  players.forEach(function (box) { box.append(template.content.cloneNode(true)); });

  var yt = null, ready = false, index = 0, playing = false, wantPlay = false;

  function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) seconds = 0;
    return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  }

  function all(selector, fn) {
    players.forEach(function (box) { box.querySelectorAll(selector).forEach(fn); });
  }

  function paintTrack() {
    var track = TRACKS[index];
    all('[data-track-title]', function (node) { node.textContent = track.title; });
    all('[data-track-artist]', function (node) { node.textContent = track.artist; });
    paintTime(0, track.duration);
  }

  function paintTime(current, total) {
    var ratio = total ? Math.min(1, current / total) : 0;
    all('[data-time-current]', function (node) { node.textContent = formatTime(current); });
    all('[data-time-total]', function (node) { node.textContent = formatTime(total); });
    all('[data-seek-mark]', function (node) {
      // 화면 픽셀 단위로 반올림해서 빨간 막대 굵기가 흔들리지 않게
      var bar = node.parentNode, scale = bar.getBoundingClientRect().width / bar.offsetWidth || 1;
      var x = Math.round(ratio * (bar.offsetWidth - 3) * scale) / scale;
      node.style.transform = 'translateX(' + x + 'px)';
    });
  }

  function paintPlaying() {
    players.forEach(function (box) { box.classList.toggle('is-playing', playing); });
    all('[data-play]', function (node) { node.setAttribute('aria-label', playing ? '일시정지' : '재생'); });
  }

  function load(i, autoplay) {
    index = (i + TRACKS.length) % TRACKS.length;
    paintTrack();
    if (!ready) { wantPlay = autoplay; return; }
    if (autoplay) yt.loadVideoById(TRACKS[index].videoId);
    else yt.cueVideoById(TRACKS[index].videoId);
  }

  function toggle() {
    if (!ready) { wantPlay = !wantPlay; playing = wantPlay; paintPlaying(); return; }
    if (playing) yt.pauseVideo(); else yt.playVideo();
  }

  all('[data-play]', function (node) { node.addEventListener('click', toggle); });
  all('[data-prev]', function (node) {
    node.addEventListener('click', function () {
      if (ready && yt.getCurrentTime() > 3) { yt.seekTo(0, true); return; }
      load(index - 1, true);
    });
  });
  all('[data-next]', function (node) { node.addEventListener('click', function () { load(index + 1, true); }); });
  all('[data-seek]', function (node) {
    node.addEventListener('click', function (event) {
      if (!ready) return;
      var rect = node.getBoundingClientRect();
      var ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      var total = yt.getDuration() || TRACKS[index].duration;
      yt.seekTo(total * ratio, true);
      paintTime(total * ratio, total);
    });
  });

  // 첫 클릭·키 입력 때 재생 시작 (플레이어 버튼은 제외)
  function firstGesture(event) {
    if (event.target.closest && event.target.closest('[data-player]')) { stopListening(); return; }
    stopListening();
    if (!playing) { wantPlay = true; if (ready) yt.playVideo(); }
  }
  function stopListening() {
    document.removeEventListener('pointerdown', firstGesture, true);
    document.removeEventListener('keydown', firstGesture, true);
  }
  document.addEventListener('pointerdown', firstGesture, true);
  document.addEventListener('keydown', firstGesture, true);

  window.onYouTubeIframeAPIReady = function () {
    yt = new YT.Player('youtube-player', {
      width: 200,
      height: 200,
      videoId: TRACKS[index].videoId,
      playerVars: { autoplay: 1, playsinline: 1, controls: 0, rel: 0 },
      events: {
        onReady: function () {
          ready = true;
          yt.setVolume(35);
          if (yt.getDuration() > 0) paintTime(0, yt.getDuration());
          if (wantPlay) yt.playVideo();
        },
        onStateChange: function (event) {
          if (event.data === YT.PlayerState.ENDED) { load(index + 1, true); return; }
          playing = event.data === YT.PlayerState.PLAYING || event.data === YT.PlayerState.BUFFERING;
          if (playing) stopListening();
          paintPlaying();
          if (yt.getDuration() > 0) paintTime(yt.getCurrentTime(), yt.getDuration());
        },
        // 곡이 하나뿐이면 같은 곡을 계속 다시 부르지 않게 멈춘다
        onError: function () { if (TRACKS.length > 1) load(index + 1, true); }
      }
    });
  };

  setInterval(function () {
    if (!ready || !playing) return;
    paintTime(yt.getCurrentTime(), yt.getDuration() || TRACKS[index].duration);
  }, 500);

  paintTrack();
  var api = document.createElement('script');
  api.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(api);
})();
