/*
 * Vídeo de abertura do hero: o copo "explode" uma vez e congela no último quadro.
 *
 * O MP4 é "empilhado": metade de cima = cor (já multiplicada pela transparência, sobre preto),
 * metade de baixo = transparência em tons de cinza, com as bordas esmaecidas embutidas.
 * Um shader WebGL junta as duas metades num <canvas> com fundo transparente. Funciona com um
 * único H.264 em todos os navegadores (inclusive Safari/iOS).
 *
 * Ao terminar, troca o canvas pela foto .hero-cup, que é exatamente o último quadro,
 * e libera vídeo e WebGL. Estados em `data-video` do palco:
 * loading → playing → done | fallback. O CSS do Hero.astro cuida das trocas.
 */

const VERT = `
attribute vec2 p;
varying vec2 v;
void main() {
  v = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 v;
uniform sampler2D t;
void main() {
  vec3 c = texture2D(t, vec2(v.x, v.y * 0.5)).rgb;
  float a = texture2D(t, vec2(v.x, 0.5 + v.y * 0.5)).r;
  gl_FragColor = vec4(min(c, vec3(a)), a);
}`;

/**
 * Tempo máximo para baixar o vídeo. Na conexão do celular ele pode demorar alguns segundos:
 * enquanto isso fica o pôster (1º quadro). Só desiste (e mostra a foto final) se passar disso.
 */
const LOAD_TIMEOUT = 25000;

type State = 'loading' | 'playing' | 'done' | 'fallback';

export function initHeroVideo(stage: HTMLElement, root: HTMLElement) {
  let gl: WebGLRenderingContext | null = null;
  let dead = false;
  const setState = (s: State) => {
    if (!dead) stage.dataset.video = s;
  };

  const video = root.querySelector<HTMLVideoElement>('video');
  const canvas = root.querySelector<HTMLCanvasElement>('canvas');

  function cleanup() {
    dead = true;
    video?.pause();
    video?.removeAttribute('src');
    video?.load();
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    gl = null;
    if (blobUrl) URL.revokeObjectURL(blobUrl);
  }
  function finish(s: 'done' | 'fallback') {
    if (dead) return;
    setState(s);
    cleanup();
  }
  const fail = () => finish('fallback');

  const small = window.matchMedia('(max-width: 700px)').matches;
  const src = (small && root.dataset.srcMobile) || root.dataset.src;
  if (!video || !canvas || !src) return fail();

  setState('loading');

  gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return fail();

  const prog = program(gl, VERT, FRAG);
  if (!prog) return fail();
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  let started = false;
  let blobUrl = '';

  function draw() {
    if (!gl || video!.readyState < 2) return;
    const w = video!.videoWidth;
    const h = video!.videoHeight / 2;
    if (canvas!.width !== w || canvas!.height !== h) {
      canvas!.width = w;
      canvas!.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video!);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!started) {
      started = true;
      setState('playing');
    }
  }

  const rvfc = 'requestVideoFrameCallback' in HTMLVideoElement.prototype;
  const loop = () => {
    if (dead || video.paused || video.ended) return;
    draw();
    if (rvfc) video.requestVideoFrameCallback(loop);
    else requestAnimationFrame(loop);
  };

  // Último quadro desenhado → troca pela foto idêntica e libera tudo.
  video.addEventListener('ended', () => {
    if (dead) return;
    draw();
    requestAnimationFrame(() => finish('done'));
  });
  video.addEventListener('error', fail);

  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';

  // 1) Baixa o vídeo inteiro antes de tocar: assim a animação roda lisa, sem engasgar no meio
  //    esperando rede. 2) Só toca quando o palco aparece na tela. Até lá fica o pôster (1º quadro).
  let loaded = false;
  let visible = false;
  let waitingGesture = false;

  const loadTimer = window.setTimeout(() => {
    if (!loaded) fail();
  }, LOAD_TIMEOUT);

  const onReady = () => {
    if (dead || loaded) return;
    loaded = true;
    window.clearTimeout(loadTimer);
    maybePlay();
  };

  // Espera o navegador ter quadros prontos. Ouve vários eventos e confere readyState
  // porque alguns navegadores pulam eventos quando o arquivo já está todo na memória.
  const whenReady = (minState: number, events: string[]) => {
    const check = () => {
      if (video.readyState >= minState) {
        events.forEach((ev) => video.removeEventListener(ev, check));
        onReady();
      }
    };
    events.forEach((ev) => video.addEventListener(ev, check));
    check();
  };

  const useStream = () => {
    if (dead) return;
    video.src = src;
    whenReady(4, ['canplaythrough', 'progress']);
  };

  if ('fetch' in window && 'URL' in window && 'createObjectURL' in URL) {
    fetch(src)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((blob) => {
        if (dead) return;
        blobUrl = URL.createObjectURL(blob);
        video.src = blobUrl;
        whenReady(3, ['loadeddata', 'canplay', 'canplaythrough']);
      })
      .catch(useStream);
  } else {
    useStream();
  }

  // Alguns celulares (ex.: iPhone em modo de economia de bateria) bloqueiam o autoplay.
  // Nesse caso o 1º quadro continua na tela e a animação começa no primeiro toque.
  const onGesture = () => {
    if (!waitingGesture) return;
    waitingGesture = false;
    removeGesture();
    play();
  };
  const gestureEvents = ['pointerdown', 'touchend', 'keydown'] as const;
  const removeGesture = () => gestureEvents.forEach((ev) => window.removeEventListener(ev, onGesture));

  function play() {
    if (dead) return;
    video!.play().then(loop, (err: DOMException) => {
      if (dead) return;
      if (err && err.name === 'NotAllowedError') {
        waitingGesture = true;
        gestureEvents.forEach((ev) => window.addEventListener(ev, onGesture, { passive: true }));
      } else {
        fail();
      }
    });
  }

  function maybePlay() {
    if (dead || !loaded || !visible || started || waitingGesture) return;
    if (document.visibilityState === 'hidden') {
      document.addEventListener('visibilitychange', maybePlay, { once: true });
      return;
    }
    play();
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          visible = true;
          maybePlay();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(stage);
  } else {
    visible = true;
  }
}

function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const make = (type: number, code: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const v = make(gl.VERTEX_SHADER, vs);
  const f = make(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  const p = gl.createProgram()!;
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}
