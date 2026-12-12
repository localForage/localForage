<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>Mini City 3D — @gtamobilh</title>
<style>
  *{box-sizing:border-box;}
  html,body{margin:0;height:100%;overflow:hidden;background:#000;font-family:system-ui,sans-serif;
    -webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:none;}

  /* ===== Загрузка ===== */
  #loading{position:fixed;inset:0;background:#08080e;display:flex;flex-direction:column;
    align-items:center;justify-content:center;z-index:2000;transition:opacity .6s;}
  #loading.hidden{opacity:0;pointer-events:none;}

  #channelBar{position:absolute;top:24px;left:0;right:0;display:flex;justify-content:center;
    align-items:center;gap:10px;font-size:15px;font-weight:600;}
  #channelBar .tg{color:#5aa6ff;letter-spacing:1px;}
  #channelBar .badge{background:linear-gradient(135deg,#ff4d4d,#d02020);color:#fff;
    padding:3px 10px;border-radius:8px;font-size:11px;font-weight:800;letter-spacing:2px;
    box-shadow:0 2px 8px rgba(255,60,60,.5);}

  #rLogo{font-family:Georgia,serif;font-size:140px;font-weight:900;color:#f5c542;
    text-shadow:0 0 50px rgba(245,197,66,.55),0 4px 12px rgba(0,0,0,.9);
    animation:rspin 3.2s linear infinite;line-height:1;transform-origin:center;}
  @keyframes rspin{0%{transform:rotate(0);}100%{transform:rotate(360deg);}}
  #loadBarOuter{width:62%;max-width:420px;height:6px;background:#16161e;border-radius:3px;
    margin-top:48px;overflow:hidden;}
  #loadBar{height:100%;width:0%;background:linear-gradient(90deg,#f5c542,#ff7b42);
    transition:width .25s;}
  #loadText{color:#777;margin-top:16px;font-size:12px;letter-spacing:4px;}

  /* ===== Экран ключа ===== */
  #keyScreen{position:fixed;inset:0;background:radial-gradient(circle at 50% 30%, #0e1420, #05070c);
    display:none;flex-direction:column;align-items:center;justify-content:center;
    z-index:1800;padding:24px;gap:18px;}
  #keyScreen.show{display:flex;}
  #keyScreen.shake .keyBox{animation:shake .35s;}
  @keyframes shake{0%,100%{transform:translateX(0);}25%{transform:translateX(-10px);}
    50%{transform:translateX(10px);}75%{transform:translateX(-6px);}}
  .keyBox{display:flex;flex-direction:column;align-items:center;gap:14px;
    background:rgba(20,26,38,.85);border:1px solid rgba(120,160,255,.35);
    border-radius:18px;padding:28px 26px;max-width:420px;width:100%;
    box-shadow:0 20px 60px rgba(0,0,0,.6);}
  .keyTitle{color:#f5c542;font-size:20px;font-weight:800;letter-spacing:2px;
    text-align:center;}
  .keySub{color:#8aa8d0;font-size:12px;text-align:center;line-height:1.4;}
  #keyInput{width:100%;background:rgba(0,0,0,.5);border:2px solid rgba(120,160,255,.45);
    border-radius:12px;padding:14px 16px;color:#fff;font-size:16px;font-weight:700;
    letter-spacing:2px;text-align:center;outline:none;font-family:monospace;
    -webkit-user-select:text;user-select:text;text-transform:uppercase;}
  #keyInput:focus{border-color:#f5c542;}
  #keyBtn{width:100%;background:linear-gradient(90deg,#f5c542,#ff7b42);border:none;
    color:#111;padding:14px;border-radius:12px;font-size:15px;font-weight:800;
    letter-spacing:2px;cursor:pointer;}
  #keyBtn:active{filter:brightness(.9);}
  #keyError{color:#ff5a5a;font-size:13px;font-weight:600;min-height:18px;text-align:center;}
  .keyHint{color:#4a5568;font-size:11px;text-align:center;margin-top:4px;}
  .keyHint a{color:#5aa6ff;text-decoration:none;}

  /* ===== Игра ===== */
  #app{position:fixed;inset:0;}
  canvas{display:block;}
  #hud{position:fixed;inset:0;pointer-events:none;}
  #top{position:absolute;top:10px;left:14px;color:#fff;font-size:13px;
    text-shadow:0 2px 6px #000;opacity:.95;line-height:1.5;}
  #top b{color:#f5c542;}

  #btnAuto{position:absolute;top:10px;right:10px;pointer-events:auto;
    background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.4);
    color:#fff;padding:7px 14px;border-radius:18px;font-size:12px;font-weight:600;cursor:pointer;}
  #btnAuto.on{background:rgba(60,180,80,.55);border-color:rgba(120,255,140,.7);}

  #btnChat{position:absolute;top:50px;right:10px;pointer-events:auto;
    background:rgba(80,140,255,.55);border:1px solid rgba(140,180,255,.7);
    color:#fff;padding:8px 14px;border-radius:18px;font-size:12px;font-weight:600;
    cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:6px;}
  #btnChat .dot{width:7px;height:7px;border-radius:50%;background:#7fff9f;
    box-shadow:0 0 6px #7fff9f;}

  #hint{position:absolute;bottom:26px;left:50%;transform:translateX(-50%);
    color:#f5c542;font-size:14px;font-weight:600;text-shadow:0 2px 6px #000;
    background:rgba(0,0,0,.55);padding:8px 16px;border-radius:20px;
    border:1px solid rgba(245,197,66,.4);display:none;pointer-events:auto;cursor:pointer;
    white-space:nowrap;}
  #hint.show{display:block;}

  .btn{position:absolute;border-radius:50%;background:rgba(255,255,255,.14);
    border:2px solid rgba(255,255,255,.35);color:#fff;font-size:12px;font-weight:700;
    display:flex;align-items:center;justify-content:center;pointer-events:auto;
    -webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);}
  .btn:active{background:rgba(255,255,255,.32);}

  #btnAction{right:118px;bottom:118px;width:88px;height:88px;}
  #btnFire  {right:20px; bottom:118px;width:88px;height:88px;background:rgba(255,90,60,.22);
    border-color:rgba(255,120,90,.6);display:none;}
  #btnFire.show{display:flex;}
  #btnJump  {right:118px;bottom:24px;width:88px;height:88px;background:rgba(90,200,255,.22);
    border-color:rgba(120,220,255,.6);}
  #btnFist  {right:20px; bottom:24px;width:88px;height:88px;background:rgba(255,200,80,.22);
    border-color:rgba(255,220,120,.65);}

  #joyBase{position:fixed;left:0;top:0;width:120px;height:120px;border-radius:50%;
    background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.2);display:none;}
  #joyKnob{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;
    border-radius:50%;background:rgba(255,255,255,.35);}

  #toast{position:fixed;bottom:220px;left:50%;transform:translateX(-50%);
    background:rgba(0,0,0,.85);color:#f5c542;padding:10px 18px;border-radius:20px;
    font-size:13px;z-index:3000;opacity:0;transition:opacity .3s;pointer-events:none;}
  #toast.show{opacity:1;}

  /* ===== ЧАТ ===== */
  #chatPanel{position:fixed;right:10px;top:96px;width:320px;max-width:calc(100vw - 20px);
    height:min(420px, 62vh);background:rgba(12,16,24,.96);border:1px solid rgba(120,160,255,.4);
    border-radius:14px;z-index:1200;display:none;flex-direction:column;
    box-shadow:0 12px 40px rgba(0,0,0,.7);overflow:hidden;
    -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);}
  #chatPanel.open{display:flex;}
  #chatHeader{background:linear-gradient(90deg,#1c2f4a,#12203a);padding:10px 12px;
    display:flex;justify-content:space-between;align-items:center;
    color:#fff;font-size:13px;font-weight:600;border-bottom:1px solid rgba(120,160,255,.25);
    flex-shrink:0;}
  #chatHeader .title{display:flex;align-items:center;gap:8px;}
  #chatHeader .avatar{width:24px;height:24px;border-radius:50%;
    background:radial-gradient(circle at 30% 30%, #7fb0ff, #3a6bd0);
    display:flex;align-items:center;justify-content:center;font-size:12px;}
  #chatClose{background:none;border:none;color:#888;font-size:20px;cursor:pointer;
    padding:0 4px;line-height:1;}
  #chatClose:hover{color:#fff;}
  #chatMsgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;
    font-size:13px;line-height:1.45;}
  #chatMsgs::-webkit-scrollbar{width:6px;}
  #chatMsgs::-webkit-scrollbar-thumb{background:rgba(120,160,255,.35);border-radius:3px;}
  .msg{max-width:85%;padding:8px 12px;border-radius:12px;word-wrap:break-word;
    animation:msgIn .2s ease-out;}
  @keyframes msgIn{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}
  .msg.bot{background:rgba(60,90,160,.45);color:#e8eeff;border-bottom-left-radius:3px;
    align-self:flex-start;}
  .msg.user{background:rgba(80,140,255,.5);color:#fff;border-bottom-right-radius:3px;
    align-self:flex-end;}
  .msg.typing{color:#8aa8d0;font-style:italic;display:flex;gap:3px;align-items:center;}
  .msg.typing .d{width:5px;height:5px;border-radius:50%;background:#8aa8d0;
    animation:blink 1.2s infinite;}
  .msg.typing .d:nth-child(2){animation-delay:.2s;}
  .msg.typing .d:nth-child(3){animation-delay:.4s;}
  @keyframes blink{0%,80%,100%{opacity:.2;}40%{opacity:1;}}
  #chatInputWrap{padding:8px;border-top:1px solid rgba(120,160,255,.25);display:flex;gap:6px;
    background:rgba(0,0,0,.3);flex-shrink:0;}
  #chatInput{flex:1;background:rgba(255,255,255,.08);border:1px solid rgba(120,160,255,.35);
    border-radius:20px;padding:9px 14px;color:#fff;font-size:13px;outline:none;
    font-family:inherit;-webkit-user-select:text;user-select:text;}
  #chatInput::placeholder{color:#6a7a99;}
  #chatSend{background:rgba(80,140,255,.7);border:none;color:#fff;width:38px;height:38px;
    border-radius:50%;font-size:16px;cursor:pointer;flex-shrink:0;
    display:flex;align-items:center;justify-content:center;}
  #chatSend:active{background:rgba(80,140,255,1);}
  #chatQuick{display:flex;gap:5px;padding:8px 8px 0;flex-wrap:wrap;flex-shrink:0;
    max-height:60px;overflow-y:auto;}
  .quickBtn{background:rgba(120,160,255,.15);border:1px solid rgba(120,160,255,.35);
    color:#b8ceff;font-size:11px;padding:4px 10px;border-radius:12px;cursor:pointer;
    white-space:nowrap;}
  .quickBtn:active{background:rgba(120,160,255,.35);}

  /* ===== Магазин ===== */
  #shopUI{position:fixed;inset:0;background:rgba(0,0,0,.88);display:none;
    z-index:900;flex-direction:column;align-items:center;justify-content:center;
    padding:20px;gap:8px;}
  #shopUI.open{display:flex;}
  .shopTitle{color:#f5c542;font-size:26px;letter-spacing:6px;font-weight:900;margin-bottom:6px;}
  .shopSub{color:#888;font-size:13px;margin-bottom:14px;}
  #shopList{max-height:60vh;overflow-y:auto;width:100%;display:flex;flex-direction:column;
    align-items:center;gap:8px;padding:4px;}
  .shopItem{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);
    padding:12px 20px;border-radius:10px;color:#fff;width:100%;max-width:420px;
    display:flex;justify-content:space-between;align-items:center;gap:16px;
    cursor:pointer;transition:background .15s;}
  .shopItem:active{background:rgba(255,255,255,.22);}
  .shopItem.owned{opacity:.45;}
  .shopItem.cant{opacity:.45;}
  .shopItem .name{font-weight:600;font-size:15px;}
  .shopItem .desc{color:#999;font-size:12px;}
  .shopItem .price{color:#f5c542;font-weight:700;font-size:15px;white-space:nowrap;}
  #closeShop{margin-top:20px;background:rgba(255,255,255,.15);color:#fff;
    border:1px solid rgba(255,255,255,.3);padding:10px 30px;border-radius:24px;
    font-size:14px;letter-spacing:2px;cursor:pointer;}
</style>
</head>
<body>

<div id="loading">
  <div id="channelBar">
    <span class="tg">@gtamobilh</span>
    <span class="badge">ТГК</span>
  </div>
  <div id="rLogo">R</div>
  <div id="loadBarOuter"><div id="loadBar"></div></div>
  <div id="loadText">ЗАГРУЗКА ГОРОДА</div>
</div>

<!-- ===== ЭКРАН ВВОДА КЛЮЧА ===== -->
<div id="keyScreen">
  <div class="keyBox">
    <div class="keyTitle">🔐 ВВЕДИТЕ КЛЮЧ</div>
    <div class="keySub">Ключ выдаётся в Telegram-канале<br><b>@gtamobilh</b></div>
    <input id="keyInput" type="text" placeholder="MDKAV..." maxlength="24" autocomplete="off" spellcheck="false">
    <div id="keyError"></div>
    <button id="keyBtn">ВОЙТИ В ИГРУ</button>
    <div class="keyHint">Ключ сохраняется на этом устройстве</div>
  </div>
</div>

<div id="app"></div>
<div id="hud">
  <div id="top">
    <div>Деньги: <b id="money">100 ₽</b></div>
    <div>Убийства: <b id="score">0</b></div>
    <div id="weaponInfo" style="display:none;">Оружие: <b id="weapon">—</b></div>
  </div>

  <div id="btnAuto">АВТО: ВЫКЛ</div>
  <div id="btnChat"><span class="dot"></span>💬 Помощник</div>

  <div id="hint">🏪 Магазин оружия — нажмите</div>
  <div id="joyBase"><div id="joyKnob"></div></div>
  <div class="btn" id="btnAction">В МАШИНУ</div>
  <div class="btn" id="btnFire">ОГОНЬ</div>
  <div class="btn" id="btnJump">ПРЫЖОК</div>
  <div class="btn" id="btnFist">КУЛАК</div>
</div>

<div id="chatPanel">
  <div id="chatHeader">
    <div class="title">
      <div class="avatar">🤖</div>
      <div>
        <div>Помощник</div>
        <div style="font-size:10px;color:#7fff9f;font-weight:400;">● онлайн</div>
      </div>
    </div>
    <button id="chatClose">×</button>
  </div>
  <div id="chatMsgs"></div>
  <div id="chatQuick">
    <div class="quickBtn" data-q="Как управлять?">Управление</div>
    <div class="quickBtn" data-q="Как купить оружие?">Оружие</div>
    <div class="quickBtn" data-q="Как сесть в машину?">Машина</div>
    <div class="quickBtn" data-q="Как заработать деньги?">Деньги</div>
    <div class="quickBtn" data-q="Что за магазин?">Магазин</div>
    <div class="quickBtn" data-q="Есть ли полиция?">Полиция</div>
  </div>
  <div id="chatInputWrap">
    <input id="chatInput" type="text" placeholder="Напишите вопрос..." autocomplete="off">
    <button id="chatSend">➤</button>
  </div>
</div>

<div id="toast"></div>

<div id="shopUI">
  <div class="shopTitle">ОРУЖИЕ</div>
  <div class="shopSub">Деньги: <span id="shopMoney">0</span> ₽</div>
  <div id="shopList"></div>
  <button id="closeShop">ЗАКРЫТЬ</button>
</div>

<script type="importmap">
{ "imports": { "three": "https://unpkg.com/three@0.160.0/build/three.module.js" } }
</script>

<script type="module">
import * as THREE from 'three';

/* ================= КЛЮЧ АКТИВАЦИИ ================= */
const CORRECT_KEY = 'MDKAV21SVIBECODED';
const KEY_STORAGE = 'mc3d_activated_v1';
const keyScreen  = document.getElementById('keyScreen');
const keyInput   = document.getElementById('keyInput');
const keyBtn     = document.getElementById('keyBtn');
const keyError   = document.getElementById('keyError');

function isActivated() {
  try { return localStorage.getItem(KEY_STORAGE) === 'ok'; } catch(e) { return false; }
}
function setActivated() {
  try { localStorage.setItem(KEY_STORAGE, 'ok'); } catch(e) {}
}

function showKeyScreen() {
  keyScreen.classList.add('show');
  setTimeout(() => keyInput.focus(), 100);
}
function hideKeyScreen() {
  keyScreen.classList.remove('show');
  keyScreen.classList.remove('shake');
}

function tryActivate() {
  const entered = (keyInput.value || '').trim().toUpperCase();
  if (entered === CORRECT_KEY) {
    setActivated();
    hideKeyScreen();
    startGame();
  } else {
    keyError.textContent = '❌ Неверный ключ. Проверь @gtamobilh';
    keyScreen.classList.remove('shake');
    void keyScreen.offsetWidth;
    keyScreen.classList.add('shake');
    keyInput.select();
    setTimeout(() => { keyError.textContent = ''; }, 2200);
  }
}

keyBtn.addEventListener('click', tryActivate);
keyInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); tryActivate(); }
});

/* ================= АВТО-ВЕРТИКАЛЬ ================= */
async function tryPortrait() {
  try {
    if (screen.orientation && screen.orientation.lock) {
      await screen.orientation.lock('portrait');
    }
  } catch (e) {}
}
tryPortrait();
const lockOnce = () => { tryPortrait(); };
document.addEventListener('click', lockOnce, { once: true, passive: true });
document.addEventListener('touchstart', lockOnce, { once: true, passive: true });
document.addEventListener('pointerdown', lockOnce, { once: true, passive: true });

/* ================= ЗАГРУЗКА ================= */
let progress = 0;
const loadBar = document.getElementById('loadBar');
const loadingEl = document.getElementById('loading');
const loadTick = setInterval(() => {
  progress += 8 + Math.random() * 12;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loadTick);
    setTimeout(() => {
      loadingEl.classList.add('hidden');
      // После загрузки — экран ключа (если ещё не активирован)
      if (!isActivated()) {
        setTimeout(() => showKeyScreen(), 350);
      } else {
        startGame();
      }
    }, 500);
  }
  loadBar.style.width = progress + '%';
}, 200);

const toastEl = document.getElementById('toast');
let toastT = 0;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

/* ================= АВТО ================= */
let autoMode = false;
const btnAuto = document.getElementById('btnAuto');
btnAuto.addEventListener('click', () => {
  autoMode = !autoMode;
  btnAuto.textContent = 'АВТО: ' + (autoMode ? 'ВКЛ' : 'ВЫКЛ');
  btnAuto.classList.toggle('on', autoMode);
});

/* ================= РЕНДЕР ================= */
const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9cc6ea);
scene.fog = new THREE.Fog(0x9cc6ea, 90, 230);
const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, 0.1, 600);

scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x2a2a30, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(50, 90, 40);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -100; sun.shadow.camera.right = 100;
sun.shadow.camera.top = 100;   sun.shadow.camera.bottom = -100;
sun.shadow.camera.near = 1;    sun.shadow.camera.far = 220;
sun.shadow.bias = -0.0008;
scene.add(sun);

/* ================= ТЕКСТУРЫ ================= */
function makeTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const asphaltTex = makeTexture(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#2b2d31'; ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 32;
    img.data[i]   = Math.max(0, Math.min(255, img.data[i]   + n));
    img.data[i+1] = Math.max(0, Math.min(255, img.data[i+1] + n));
    img.data[i+2] = Math.max(0, Math.min(255, img.data[i+2] + n));
  }
  ctx.putImageData(img, 0, 0);
});
asphaltTex.repeat.set(60, 60);

const sidewalkTex = makeTexture(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#909090'; ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 22;
    img.data[i] += n; img.data[i+1] += n; img.data[i+2] += n;
  }
  ctx.putImageData(img, 0, 0);
  ctx.strokeStyle = '#5a5a5a'; ctx.lineWidth = 2;
  const t = w / 4;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(i*t, 0); ctx.lineTo(i*t, h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i*t); ctx.lineTo(w, i*t); ctx.stroke();
  }
});

function windowTexture(baseColor, litChance = 0.3) {
  return makeTexture(128, 256, (ctx, w, h) => {
    ctx.fillStyle = baseColor; ctx.fillRect(0, 0, w, h);
    const cols = 4, rows = 8, cw = w/cols, ch = h/rows, pad = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = Math.random() < litChance ? '#ffd980' : '#2a3746';
        ctx.fillRect(c*cw+pad, r*ch+pad, cw-pad*2, ch-pad*2);
        ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 1;
        ctx.strokeRect(c*cw+pad, r*ch+pad, cw-pad*2, ch-pad*2);
      }
    }
  });
}

function signTexture(text, bg, fg) {
  return makeTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg;
    ctx.font = 'bold 84px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, w/2, h/2);
  });
}

/* ================= ГОРОД ================= */
const CITY = 5, BLOCK = 22, ROAD = 8, CELL = BLOCK + ROAD;
const colliders = [];
const LIMIT = 82;

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(600, 600),
  new THREE.MeshLambertMaterial({map: asphaltTex})
);
ground.rotation.x = -Math.PI/2;
ground.receiveShadow = true;
scene.add(ground);

const lineMat = new THREE.MeshBasicMaterial({color: 0xf0e6c0});
const dashGeoZ = new THREE.PlaneGeometry(0.28, 2.6);
const dashGeoX = new THREE.PlaneGeometry(2.6, 0.28);
const roadCenters = [];
for (let i = 0; i <= CITY; i++) roadCenters.push((i - CITY/2) * CELL);

for (const rc of roadCenters) {
  for (let z = -82; z <= 82; z += 6) {
    const d = new THREE.Mesh(dashGeoZ, lineMat);
    d.rotation.x = -Math.PI/2; d.position.set(rc, 0.03, z); scene.add(d);
  }
  for (let x = -82; x <= 82; x += 6) {
    const d = new THREE.Mesh(dashGeoX, lineMat);
    d.rotation.x = -Math.PI/2; d.position.set(x, 0.03, rc); scene.add(d);
  }
}

const facades = [
  ['#c8b89c', .30], ['#b2bcc4', .25], ['#d8c8b8', .35],
  ['#a8b0bc', .20], ['#c8bcb0', .30], ['#b8b8b8', .28], ['#d0c0a0', .32],
  ['#e0b0a0', .30], ['#a0c0a0', .28], ['#c0a0d0', .30]
];
const sidewalkMat = new THREE.MeshLambertMaterial({map: sidewalkTex});

function addCollider(x, z, w, d) {
  colliders.push({minX: x-w/2, maxX: x+w/2, minZ: z-d/2, maxZ: z+d/2});
}

function buildBoxHouse(cx, cz) {
  const w = 6 + Math.random()*4, d = 6 + Math.random()*4;
  const h = 10 + Math.random()*24;
  const bx = cx + (Math.random()-0.5) * (BLOCK - w - 2);
  const bz = cz + (Math.random()-0.5) * (BLOCK - d - 2);
  const [base, lit] = facades[(Math.random()*facades.length)|0];
  const tex = windowTexture(base, lit);
  tex.repeat.set(Math.max(1, Math.round(w/4)), Math.max(2, Math.round(h/4)));
  const side = new THREE.MeshLambertMaterial({map: tex});
  const roof = new THREE.MeshLambertMaterial({color: 0x55565a});
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side,side,roof,roof,side,side]);
  m.position.set(bx, h/2 + 0.02, bz);
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  addCollider(bx, bz, w, d);
}

function buildFlatHouse(cx, cz) {
  const w = 10 + Math.random()*4, d = 8 + Math.random()*3;
  const h = 3.5 + Math.random()*2;
  const bx = cx + (Math.random()-0.5) * (BLOCK - w - 2);
  const bz = cz + (Math.random()-0.5) * (BLOCK - d - 2);
  const [base] = facades[(Math.random()*facades.length)|0];
  const tex = windowTexture(base, 0.15);
  tex.repeat.set(Math.round(w/4), 1);
  const side = new THREE.MeshLambertMaterial({map: tex});
  const roof = new THREE.MeshLambertMaterial({color: 0x7a3020});
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side,side,roof,roof,side,side]);
  m.position.set(bx, h/2 + 0.02, bz);
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  addCollider(bx, bz, w, d);
  const awn = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.2, 1.2),
    new THREE.MeshLambertMaterial({color: 0xd04040}));
  awn.position.set(bx, h - 0.4, bz + d/2 + 0.6);
  awn.castShadow = true;
  scene.add(awn);
}

function buildTowerHouse(cx, cz) {
  const r = 4 + Math.random()*2;
  const h = 18 + Math.random()*18;
  const bx = cx + (Math.random()-0.5) * (BLOCK - r*2 - 3);
  const bz = cz + (Math.random()-0.5) * (BLOCK - r*2 - 3);
  const [base, lit] = facades[(Math.random()*facades.length)|0];
  const tex = windowTexture(base, lit);
  tex.repeat.set(4, Math.round(h/4));
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(r, r, h, 16),
    new THREE.MeshLambertMaterial({map: tex})
  );
  m.position.set(bx, h/2 + 0.02, bz);
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  addCollider(bx, bz, r*2, r*2);
}

function buildCompoundHouse(cx, cz) {
  const w1 = 8 + Math.random()*2, d1 = 6 + Math.random()*2;
  const w2 = 5 + Math.random()*2, d2 = 5 + Math.random()*2;
  const h1 = 8 + Math.random()*8, h2 = 6 + Math.random()*6;
  const bx = cx + (Math.random()-0.5) * 4;
  const bz = cz + (Math.random()-0.5) * 4;

  const [base, lit] = facades[(Math.random()*facades.length)|0];
  const tex = windowTexture(base, lit);
  tex.repeat.set(Math.round(w1/4), Math.round(h1/4));
  const side = new THREE.MeshLambertMaterial({map: tex});
  const roof = new THREE.MeshLambertMaterial({color: 0x50525a});
  const m1 = new THREE.Mesh(new THREE.BoxGeometry(w1, h1, d1), [side,side,roof,roof,side,side]);
  m1.position.set(bx - w1/2 + 0.5, h1/2 + 0.02, bz);
  m1.castShadow = true; m1.receiveShadow = true;
  scene.add(m1);
  addCollider(bx - w1/2 + 0.5, bz, w1, d1);

  const [base2] = facades[(Math.random()*facades.length)|0];
  const tex2 = windowTexture(base2, lit);
  tex2.repeat.set(Math.round(w2/4), Math.round(h2/4));
  const side2 = new THREE.MeshLambertMaterial({map: tex2});
  const m2 = new THREE.Mesh(new THREE.BoxGeometry(w2, h2, d2), [side2,side2,roof,roof,side2,side2]);
  m2.position.set(bx + w2/2 + 0.5, h2/2 + 0.02, bz + 3);
  m2.castShadow = true; m2.receiveShadow = true;
  scene.add(m2);
  addCollider(bx + w2/2 + 0.5, bz + 3, w2, d2);
}

const SHOP_I = 2, SHOP_J = 2;
const SHOP_POS = new THREE.Vector3(0, 0, 0);

function buildWeaponShop(cx, cz) {
  const w = 12, d = 10, h = 5;
  const tex = windowTexture('#3a3a44', 0.6);
  tex.repeat.set(3, 2);
  const side = new THREE.MeshLambertMaterial({map: tex});
  const roof = new THREE.MeshLambertMaterial({color: 0x222228});
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side,side,roof,roof,side,side]);
  m.position.set(cx, h/2 + 0.02, cz);
  m.castShadow = true; m.receiveShadow = true;
  scene.add(m);
  addCollider(cx, cz, w, d);

  const signTex = signTexture('ОРУЖИЕ', '#f5c542', '#111');
  signTex.repeat.set(1, 1);
  const signMat = new THREE.MeshBasicMaterial({map: signTex});
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), signMat);
  sign.position.set(cx, h + 1.5, cz + d/2 + 0.05);
  scene.add(sign);
  const sign2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), signMat.clone());
  sign2.position.set(cx, h + 1.5, cz - d/2 - 0.05);
  sign2.rotation.y = Math.PI;
  scene.add(sign2);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 16, 8, 0, Math.PI*2, 0, Math.PI/2),
    new THREE.MeshLambertMaterial({color: 0xd02020})
  );
  dome.position.set(cx, h + 3.5, cz);
  scene.add(dome);

  SHOP_POS.set(cx, 0, cz);
}

for (let i = 0; i < CITY; i++) {
  for (let j = 0; j < CITY; j++) {
    const cx = (i - (CITY-1)/2) * CELL;
    const cz = (j - (CITY-1)/2) * CELL;

    const sw = new THREE.Mesh(new THREE.PlaneGeometry(BLOCK, BLOCK), sidewalkMat);
    sw.rotation.x = -Math.PI/2;
    sw.position.set(cx, 0.02, cz);
    sw.receiveShadow = true;
    scene.add(sw);

    if (i === SHOP_I && j === SHOP_J) { buildWeaponShop(cx, cz); continue; }

    const r = Math.random();
    if (r < 0.30) buildBoxHouse(cx, cz);
    else if (r < 0.55) buildFlatHouse(cx, cz);
    else if (r < 0.75) buildTowerHouse(cx, cz);
    else buildCompoundHouse(cx, cz);

    if (Math.random() < 0.5) buildBoxHouse(cx, cz);
  }
}

/* ================= КОЛЛИЗИИ ================= */
function resolveCollision(p, r) {
  for (const b of colliders) {
    const cx = Math.max(b.minX, Math.min(p.x, b.maxX));
    const cz = Math.max(b.minZ, Math.min(p.z, b.maxZ));
    const dx = p.x - cx, dz = p.z - cz;
    const d2 = dx*dx + dz*dz;
    if (d2 < r*r) {
      if (d2 > 1e-6) {
        const d = Math.sqrt(d2);
        p.x = cx + dx/d*r; p.z = cz + dz/d*r;
      } else {
        const l = p.x-b.minX, rt = b.maxX-p.x, t = p.z-b.minZ, bt = b.maxZ-p.z;
        const m = Math.min(l,rt,t,bt);
        if (m === l) p.x = b.minX - r;
        else if (m === rt) p.x = b.maxX + r;
        else if (m === t) p.z = b.minZ - r;
        else p.z = b.maxZ + r;
      }
    }
  }
}
function clampBounds(p) {
  p.x = THREE.MathUtils.clamp(p.x, -LIMIT, LIMIT);
  p.z = THREE.MathUtils.clamp(p.z, -LIMIT, LIMIT);
}
function isFree(x, z, r) {
  for (const b of colliders) {
    const cx = Math.max(b.minX, Math.min(x, b.maxX));
    const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
    if ((x-cx)**2 + (z-cz)**2 < r*r) return false;
  }
  return true;
}
function randomFreePos(r) {
  for (let t = 0; t < 40; t++) {
    const x = (Math.random()-0.5) * 130;
    const z = (Math.random()-0.5) * 130;
    if (isFree(x, z, r)) return new THREE.Vector3(x, 0, z);
  }
  return new THREE.Vector3(0, 0, 0);
}

/* ================= ПЕРСОНАЖ ================= */
function createCharacter(opts = {}) {
  const g = new THREE.Group();
  const skin  = new THREE.MeshLambertMaterial({color: opts.skin  || 0xe2b48c});
  const shirt = new THREE.MeshLambertMaterial({color: opts.shirt || 0x2a5fa0});
  const pants = new THREE.MeshLambertMaterial({color: opts.pants || 0x1c2636});
  const shoes = new THREE.MeshLambertMaterial({color: opts.shoes || 0x0e0e10});
  const hair  = new THREE.MeshLambertMaterial({color: opts.hair  || 0x2a1810});
  const dark  = new THREE.MeshBasicMaterial({color: 0x101010});

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.62, 0.32), shirt);
  torso.position.y = 1.15; g.add(torso);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 8), skin);
  neck.position.y = 1.5; g.add(neck);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.4, 0.32), skin);
  head.position.y = 1.74; g.add(head);
  const hairMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.36), hair);
  hairMesh.position.y = 1.95; g.add(hairMesh);
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02), dark);
  eyeL.position.set(-0.08, 1.79, 0.165); g.add(eyeL);
  const eyeR = eyeL.clone(); eyeR.position.x = 0.08; g.add(eyeR);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.06), skin);
  nose.position.set(0, 1.72, 0.17); g.add(nose);

  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side*0.34, 1.42, 0);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.35, 0.14), shirt);
    upper.position.y = -0.175; pivot.add(upper);
    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.3, 0.13), skin);
    lower.position.y = -0.5; pivot.add(lower);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.14, 0.14), skin);
    hand.position.y = -0.72; pivot.add(hand);
    return pivot;
  }
  const leftArm = makeArm(-1), rightArm = makeArm(1);
  g.add(leftArm, rightArm);

  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side*0.13, 0.84, 0);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.4, 0.18), pants);
    upper.position.y = -0.2; pivot.add(upper);
    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.38, 0.16), pants);
    lower.position.y = -0.58; pivot.add(lower);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.3), shoes);
    shoe.position.set(0, -0.82, 0.05); pivot.add(shoe);
    return pivot;
  }
  const leftLeg = makeLeg(-1), rightLeg = makeLeg(1);
  g.add(leftLeg, rightLeg);

  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.userData = { leftArm, rightArm, leftLeg, rightLeg, walkPhase: 0 };
  return g;
}

function animateWalk(char, dt, speed) {
  const d = char.userData;
  if (speed > 0.15) {
    d.walkPhase += dt * speed * 2.2;
    const amp = Math.min(speed / 6, 1) * 0.75;
    const s = Math.sin(d.walkPhase) * amp;
    d.leftArm.rotation.x  = -s;
    d.rightArm.rotation.x =  s;
    d.leftLeg.rotation.x  =  s;
    d.rightLeg.rotation.x = -s;
  } else {
    const k = 1 - Math.exp(-12 * dt);
    d.leftArm.rotation.x  += (0 - d.leftArm.rotation.x)  * k;
    d.rightArm.rotation.x += (0 - d.rightArm.rotation.x) * k;
    d.leftLeg.rotation.x  += (0 - d.leftLeg.rotation.x)  * k;
    d.rightLeg.rotation.x += (0 - d.rightLeg.rotation.x) * k;
  }
}

const player = createCharacter({skin:0xe2b48c, shirt:0x2a5fa0, pants:0x1c2636, shoes:0x0e0e10, hair:0x2a1810});
player.position.set(15, 0, 15);
scene.add(player);

/* ================= ПЕШЕХОДЫ ================= */
const pedestrians = [];
const pedPalettes = [
  {shirt:0xd04040, pants:0x1a1a1a, hair:0x2a1810},
  {shirt:0x40a040, pants:0x2a2a2a, hair:0x101010},
  {shirt:0x4040d0, pants:0x1a1a1a, hair:0x3a2818},
  {shirt:0xd0d040, pants:0x3a3a3a, hair:0x201008},
  {shirt:0xa040d0, pants:0x1a1a1a, hair:0x101008},
  {shirt:0xd08040, pants:0x2a2a2a, hair:0x3a2008},
  {shirt:0x50b0b0, pants:0x1a1a2a, hair:0x101010},
];

function spawnPedestrian() {
  const c = pedPalettes[(Math.random()*pedPalettes.length)|0];
  const ped = createCharacter({shirt: c.shirt, pants: c.pants, hair: c.hair});
  ped.position.copy(randomFreePos(1.2));
  scene.add(ped);
  const a = Math.random() * Math.PI * 2;
  pedestrians.push({
    model: ped,
    dir: new THREE.Vector3(Math.sin(a), 0, Math.cos(a)),
    t: 2, speed: 1.4 + Math.random()*0.6
  });
}
for (let i = 0; i < 6; i++) spawnPedestrian();

/* ================= МАШИНА ================= */
const car = new THREE.Group();
const bodyMat = new THREE.MeshLambertMaterial({color: 0xd8323c});
const cabinMat = new THREE.MeshLambertMaterial({color: 0x1a2632});

const carBody = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 4.1), bodyMat);
carBody.position.y = 0.75; carBody.castShadow = true;
const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 1.9), cabinMat);
cabin.position.set(0, 1.3, -0.15); cabin.castShadow = true;
car.add(carBody, cabin);

const headLightMat = new THREE.MeshBasicMaterial({color: 0xfff2b0});
const tailLightMat = new THREE.MeshBasicMaterial({color: 0xff3030});
for (const sx of [-0.7, 0.7]) {
  const hl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.08), headLightMat);
  hl.position.set(sx, 0.75, 2.06); car.add(hl);
  const tl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.08), tailLightMat);
  tl.position.set(sx, 0.75, -2.06); car.add(tl);
}

const wheels = [];
const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.28, 14);
const wheelMat = new THREE.MeshLambertMaterial({color: 0x14161a});
[[-0.95,1.3],[0.95,1.3],[-0.95,-1.3],[0.95,-1.3]].forEach(([x,z]) => {
  const wg = new THREE.Group();
  wg.position.set(x, 0.36, z);
  const w = new THREE.Mesh(wheelGeo, wheelMat);
  w.rotation.z = Math.PI/2; w.castShadow = true;
  wg.add(w); car.add(wg); wheels.push(wg);
});
car.position.set(15, 0, 25);
scene.add(car);

/* ================= СОСТОЯНИЕ ================= */
let camYaw = 0, camPitch = 0.42;
const camTarget = new THREE.Vector3(player.position.x, 1.6, player.position.z);
const camLookAt = new THREE.Vector3(player.position.x, 1.6, player.position.z);

let driving = false;
let playerYaw = 0;
let carYaw = 0, carSpeed = 0;
let playerMoving = 0;

const GRAVITY = -28;
const JUMP_VEL = 9;
let playerVy = 0;
let grounded = true;

let punchAnim = 0;
let fistCooldown = 0;

let money = 100;
let score = 0;
let currentWeapon = null;
let ownedWeapons = new Set();

const moneyEl = document.getElementById('money');
const scoreEl = document.getElementById('score');
const weaponEl = document.getElementById('weapon');
const weaponInfoEl = document.getElementById('weaponInfo');
const btnAction = document.getElementById('btnAction');
const btnFire = document.getElementById('btnFire');
const btnJump = document.getElementById('btnJump');
const btnFist = document.getElementById('btnFist');
const hintEl = document.getElementById('hint');

const bullets = [];
const bulletGeo = new THREE.SphereGeometry(0.12, 6, 6);
const bulletMat = new THREE.MeshBasicMaterial({color: 0xffe066});
let fireHeld = false, fireCooldown = 0;

/* ================= УПРАВЛЕНИЕ ================= */
const joyBase = document.getElementById('joyBase');
const joyKnob = document.getElementById('joyKnob');
const JOY_R = 52;
const joyOrigin = {x:0, y:0};
const joyVec = {x:0, y:0};
let joyId = null, lookId = null;
const lastLook = {x:0, y:0};

function startJoy(x, y) {
  joyOrigin.x = x; joyOrigin.y = y;
  joyBase.style.display = 'block';
  joyBase.style.left = (x - 60) + 'px';
  joyBase.style.top  = (y - 60) + 'px';
  joyKnob.style.transform = 'translate(0,0)';
}
function moveJoy(x, y) {
  let dx = x - joyOrigin.x, dy = y - joyOrigin.y;
  const d = Math.hypot(dx, dy);
  if (d > JOY_R) { dx = dx/d*JOY_R; dy = dy/d*JOY_R; }
  joyKnob.style.transform = `translate(${dx}px,${dy}px)`;
  joyVec.x = dx / JOY_R; joyVec.y = -dy / JOY_R;
}
function endJoy() {
  joyBase.style.display = 'none';
  joyVec.x = 0; joyVec.y = 0;
  joyId = null;
}

document.addEventListener('pointerdown', e => {
  if (e.target.closest('.btn') || e.target.closest('#hint') || e.target.closest('#shopUI')
      || e.target.closest('#btnAuto')
      || e.target.closest('#chatPanel') || e.target.closest('#btnChat')) return;
  if (!keyScreen.classList.contains('show') === false) return;
  const touch = e.pointerType !== 'mouse';
  if (touch && e.clientX < innerWidth * 0.5 && joyId === null) {
    joyId = e.pointerId; startJoy(e.clientX, e.clientY);
  } else if (lookId === null) {
    lookId = e.pointerId;
    lastLook.x = e.clientX; lastLook.y = e.clientY;
  }
}, {passive:true});

document.addEventListener('pointermove', e => {
  if (e.pointerId === joyId) moveJoy(e.clientX, e.clientY);
  else if (e.pointerId === lookId) {
    const dx = e.clientX - lastLook.x, dy = e.clientY - lastLook.y;
    lastLook.x = e.clientX; lastLook.y = e.clientY;
    camYaw -= dx * 0.005;
    camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.004, 0.08, 1.15);
  }
}, {passive:true});

function onUp(e) {
  if (e.pointerId === joyId) endJoy();
  if (e.pointerId === lookId) lookId = null;
}
document.addEventListener('pointerup', onUp);
document.addEventListener('pointercancel', onUp);

btnAction.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); action(); });
btnFire.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); fireHeld = true; tryFire(); });
btnFire.addEventListener('pointerup', () => fireHeld = false);
btnFire.addEventListener('pointercancel', () => fireHeld = false);
btnFire.addEventListener('pointerleave', () => fireHeld = false);
btnJump.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); doJump(); });
btnFist.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); doPunch(); });

hintEl.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); openShop(); });

const keys = {};
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  keys[e.code] = true;
  if (e.code === 'KeyE') action();
  if (e.code === 'Space') doJump();
  if (e.code === 'KeyF') doPunch();
  if (e.code === 'ShiftLeft' && currentWeapon) { fireHeld = true; tryFire(); }
});
addEventListener('keyup', e => {
  keys[e.code] = false;
  if (e.code === 'ShiftLeft') fireHeld = false;
});

/* ================= ДЕЙСТВИЯ ================= */
function doJump() {
  if (driving) return;
  if (grounded) {
    playerVy = JUMP_VEL;
    grounded = false;
  }
}

function action() {
  if (!driving) {
    if (player.position.distanceTo(car.position) < 3.6) {
      driving = true; player.visible = false;
      carSpeed = 0; carYaw = car.rotation.y;
      camYaw = carYaw + Math.PI;
      btnAction.textContent = 'ВЫЙТИ';
      player.position.y = 0; playerVy = 0; grounded = true;
    }
  } else {
    driving = false; player.visible = true;
    const side = new THREE.Vector3(Math.cos(carYaw), 0, -Math.sin(carYaw));
    player.position.copy(car.position).addScaledVector(side, 2.2);
    player.position.y = 0;
    resolveCollision(player.position, 0.5); clampBounds(player.position);
    playerYaw = carYaw; player.rotation.y = playerYaw;
    carSpeed = 0;
    btnAction.textContent = 'В МАШИНУ';
  }
}

function makePedsFlee(dist) {
  for (const p of pedestrians) {
    if (p.model.position.distanceTo(player.position) < dist) {
      const away = p.model.position.clone().sub(player.position).normalize();
      p.dir.copy(away); p.t = 2.5; p.speed = 3.5;
    }
  }
}

function doPunch() {
  if (driving) return;
  if (fistCooldown > 0) return;
  fistCooldown = 0.55;
  punchAnim = 0.35;

  const fwd = new THREE.Vector3(Math.sin(playerYaw), 0, Math.cos(playerYaw));
  let target = null, bestD = 2.2;
  for (const p of pedestrians) {
    const to = p.model.position.clone().sub(player.position);
    to.y = 0;
    const d = to.length();
    if (d < bestD) {
      const dir = to.clone().normalize();
      if (dir.dot(fwd) > 0.25) { bestD = d; target = p; }
    }
  }

  if (target) {
    const idx = pedestrians.indexOf(target);
    scene.remove(target.model);
    pedestrians.splice(idx, 1);
    score++; money += 2;
    updateHUD();
    spawnPedestrian();
    makePedsFlee(15);
  }
}

function tryFire() {
  if (!currentWeapon || fireCooldown > 0) return;
  fireCooldown = 0.34;
  makePedsFlee(22);

  const origin = new THREE.Vector3();
  const dir = new THREE.Vector3();
  if (driving) {
    dir.set(Math.sin(carYaw), 0, Math.cos(carYaw));
    origin.copy(car.position).addScaledVector(dir, 2.5);
    origin.y = 1.2;
  } else {
    dir.set(Math.sin(playerYaw), 0, Math.cos(playerYaw));
    origin.copy(player.position).addScaledVector(dir, 0.8);
    origin.y = player.position.y + 1.4;
  }
  const m = new THREE.Mesh(bulletGeo, bulletMat);
  m.position.copy(origin);
  scene.add(m);
  bullets.push({mesh: m, vel: dir.multiplyScalar(60), life: 1.4});
}

/* ================= МАГАЗИН ================= */
const shopUI = document.getElementById('shopUI');
const shopList = document.getElementById('shopList');
const shopMoney = document.getElementById('shopMoney');

const WEAPONS = [
  {id:'p1',  name:'Пистолет Макарова', desc:'Классика',  price:12},
  {id:'p2',  name:'Glock 17',           desc:'Австрия',   price:12},
  {id:'p3',  name:'Beretta M9',         desc:'Италия',    price:12},
  {id:'p4',  name:'Sig P226',           desc:'Точность',  price:12},
  {id:'p5',  name:'USP 45',             desc:'Мощь',      price:12},
  {id:'p6',  name:'Desert Eagle',       desc:'Тяжёлый',   price:12},
  {id:'p7',  name:'Five-seveN',         desc:'Быстрый',   price:12},
  {id:'p8',  name:'CZ 75',              desc:'Чехия',     price:12},
  {id:'p9',  name:'Px4 Storm',          desc:'Лёгкий',    price:12},
  {id:'p10', name:'Walther P99',        desc:'Германия',  price:12},
];

function openShop() {
  if (player.position.distanceTo(SHOP_POS) > 7) return;
  shopUI.classList.add('open');
  renderShop();
}
function closeShop() { shopUI.classList.remove('open'); }
document.getElementById('closeShop').addEventListener('click', closeShop);

function renderShop() {
  shopMoney.textContent = money;
  shopList.innerHTML = '';
  for (const w of WEAPONS) {
    const owned = ownedWeapons.has(w.id);
    const cant = !owned && money < w.price;
    const active = currentWeapon === w.id;
    const div = document.createElement('div');
    div.className = 'shopItem' + (owned ? ' owned' : cant ? ' cant' : '');
    div.innerHTML = `
      <div>
        <div class="name">${w.name}${active ? ' ✓' : ''}</div>
        <div class="desc">${w.desc}</div>
      </div>
      <div class="price">${owned ? 'ВЗЯТЬ' : w.price + ' ₽'}</div>`;
    if (!owned && !cant) {
      div.addEventListener('click', () => {
        money -= w.price;
        ownedWeapons.add(w.id);
        currentWeapon = w.id;
        updateHUD();
        renderShop();
        closeShop();
        showToast('Куплен ' + w.name);
      });
    } else if (owned) {
      div.addEventListener('click', () => {
        currentWeapon = w.id;
        updateHUD();
        renderShop();
        closeShop();
        showToast('Взят ' + w.name);
      });
    }
    shopList.appendChild(div);
  }
}

function updateHUD() {
  moneyEl.textContent = money + ' ₽';
  scoreEl.textContent = score;
  if (currentWeapon) {
    const w = WEAPONS.find(x => x.id === currentWeapon);
    weaponEl.textContent = w ? w.name : '—';
    weaponInfoEl.style.display = 'block';
    btnFire.classList.add('show');
  }
}

/* ================= ИИ-ПОМОЩНИК ================= */
const chatPanel   = document.getElementById('chatPanel');
const chatMsgs    = document.getElementById('chatMsgs');
const chatInput   = document.getElementById('chatInput');
const chatSend    = document.getElementById('chatSend');
const btnChat     = document.getElementById('btnChat');
const chatClose   = document.getElementById('chatClose');
let typingEl = null;

function addMsg(text, who='bot') {
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  div.innerHTML = text.replace(/\n/g, '<br>');
  chatMsgs.appendChild(div);
  chatMsgs.scrollTop = chatMsgs.scrollHeight;
  return div;
}
function showTyping() {
  typingEl = document.createElement('div');
  typingEl.className = 'msg bot typing';
  typingEl.innerHTML = 'печатает <span class="d"></span><span class="d"></span><span class="d"></span>';
  chatMsgs.appendChild(typingEl);
  chatMsgs.scrollTop = chatMsgs.scrollHeight;
}
function hideTyping() {
  if (typingEl) { typingEl.remove(); typingEl = null; }
}

const BOT_RULES = [
  { keywords: ['привет','здравств','хай','hello','hi','прив'],
    answer: () => `Привет! 👋 Я помощник по игре.\n\nМогу рассказать про управление, оружие, машину, магазин, деньги. Спроси!` },
  { keywords: ['ключ','активац','код','mdkav'],
    answer: () => `🔐 Ключ активации выдаётся в Telegram-канале @gtamobilh.\n\nПосле правильного ввода ключ сохраняется на устройстве.` },
  { keywords: ['как играть','управлен','как управля','как двигат','как ходит','как идти'],
    answer: () => `🎮 <b>Управление:</b>\n• Левая половина — джойстик\n• Свайп справа — камера\n• Кнопки: В МАШИНУ, ПРЫЖОК, КУЛАК, ОГОНЬ\n• АВТО — сам идёт вперёд` },
  { keywords: ['оружие','пистолет','купить','магазин','gun','weapon'],
    answer: () => `🔫 <b>Оружие:</b> здание «ОРУЖИЕ» в центре, 10 пистолетов по 12 ₽.` },
  { keywords: ['машин','тачк','авто','car','сесть','поехат','водит'],
    answer: () => `🚗 <b>Машина:</b> подойди ближе 3.6 м → кнопка «В МАШИНУ».` },
  { keywords: ['деньг','денег','заработ','money','рубл','₽'],
    answer: () => `💰 Кулаком +2 ₽, из пистолета +3 ₽. Старт: 100 ₽.` },
  { keywords: ['полици','полицейск','мент','коп','police'],
    answer: () => `👮 Полиции пока нет — мирная песочница.` },
  { keywords: ['кулак','удар','драк','бить','punch'],
    answer: () => `👊 Кнопка КУЛАК, радиус 2.2 м, +2 ₽.` },
  { keywords: ['прыж','прыг','jump'],
    answer: () => `🦘 Кнопка ПРЫЖОК.` },
  { keywords: ['авто','auto'],
    answer: () => `🤖 АВТО — сам идёт/едет.` },
  { keywords: ['город','дом','здани','city','улиц','карта'],
    answer: () => `🏙️ Сетка 5×5, 4 типа зданий, магазин в центре.` },
  { keywords: ['ориентац','поверн','горизонт','вертикал'],
    answer: () => `📱 Игра автоматически блокирует вертикальный режим.` },
  { keywords: ['лут','труп','обыскат'],
    answer: () => `💵 Деньги начисляются автоматически.` },
  { keywords: ['картел','банда','враг'],
    answer: () => `😎 Картели в разработке.` },
  { keywords: ['самолёт','самолет','летат'],
    answer: () => `✈️ Самолёта пока нет.` },
  { keywords: ['стрел','выстрел','shoot'],
    answer: () => `🎯 Купи пистолет → появится кнопка ОГОНЬ.` },
  { keywords: ['сохранит','сохран','save'],
    answer: () => `💾 Прогресс не сохраняется. Ключ активации — да.` },
  { keywords: ['помощь','help','бот'],
    answer: () => `🤖 Спроси про управление, оружие, машину, деньги, ключ.` },
  { keywords: ['спасиб','thank','благодар'],
    answer: () => `Рад помочь! 😊` },
  { keywords: ['пока','bye'],
    answer: () => `Пока! Удачи 🏙️` }
];

function askBot(text) {
  const q = text.toLowerCase().trim();
  if (!q) return;
  showTyping();
  setTimeout(() => {
    hideTyping();
    let best = null, bestScore = 0;
    for (const rule of BOT_RULES) {
      let score = 0;
      for (const kw of rule.keywords) if (q.includes(kw)) score += kw.length;
      if (score > bestScore) { bestScore = score; best = rule; }
    }
    if (best && bestScore > 0) addMsg(best.answer());
    else addMsg(`🤔 Не понял вопрос.\n\nПопробуй: «как управлять?», «где магазин?», «что за ключ?»`);
  }, 400 + Math.random() * 400);
}

function openChat() {
  chatPanel.classList.add('open');
  if (chatMsgs.children.length === 0) {
    setTimeout(() => addMsg(`Привет! 👋 Я помощник игры.`), 250);
  }
}
function closeChat() { chatPanel.classList.remove('open'); }

btnChat.addEventListener('click', e => { e.stopPropagation(); openChat(); });
chatClose.addEventListener('click', e => { e.stopPropagation(); closeChat(); });
chatSend.addEventListener('click', e => {
  e.stopPropagation();
  const t = chatInput.value.trim();
  if (!t) return;
  addMsg(t, 'user');
  chatInput.value = '';
  askBot(t);
});
chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); chatSend.click(); }
});
document.querySelectorAll('.quickBtn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const q = btn.dataset.q;
    addMsg(q, 'user');
    askBot(q);
  });
});

/* ================= ОБНОВЛЕНИЕ ================= */
function lerpAngle(a, b, t) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function updatePlayer(dt, ix, iy) {
  const mag = Math.min(Math.hypot(ix, iy), 1);
  playerMoving = 0;
  if (mag > 0.1) {
    const nx = ix / Math.hypot(ix, iy);
    const ny = iy / Math.hypot(ix, iy);
    const fwd   = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    const right = new THREE.Vector3( Math.cos(camYaw), 0, -Math.sin(camYaw));
    const dir = new THREE.Vector3().addScaledVector(fwd, ny).addScaledVector(right, nx);
    if (dir.lengthSq() > 0.0001) {
      dir.normalize();
      const step = 6.5 * mag * dt;
      player.position.addScaledVector(dir, step);
      playerMoving = step / dt;
      const targetYaw = Math.atan2(dir.x, dir.z);
      playerYaw = lerpAngle(playerYaw, targetYaw, 1 - Math.exp(-16 * dt));
      player.rotation.y = playerYaw;
    }
  }
  playerVy += GRAVITY * dt;
  player.position.y += playerVy * dt;
  if (player.position.y <= 0) {
    player.position.y = 0; playerVy = 0; grounded = true;
  } else { grounded = false; }

  resolveCollision(player.position, 0.5);
  clampBounds(player.position);
  animateWalk(player, dt, playerMoving);

  if (punchAnim > 0) {
    player.userData.rightArm.rotation.x = -1.4 * Math.sin((punchAnim / 0.35) * Math.PI);
  }
}

function updateCar(dt, ix, iy) {
  carSpeed += iy * 20 * dt;
  carSpeed -= carSpeed * 1.3 * dt;
  if (Math.abs(iy) < 0.05) carSpeed -= carSpeed * 0.9 * dt;
  carSpeed = THREE.MathUtils.clamp(carSpeed, -10, 26);
  if (Math.abs(carSpeed) < 0.3) carSpeed = 0;
  carYaw -= ix * carSpeed * 0.06 * dt * 1.2;
  car.rotation.y = carYaw;
  const fwd = new THREE.Vector3(Math.sin(carYaw), 0, Math.cos(carYaw));
  const before = car.position.clone();
  car.position.addScaledVector(fwd, carSpeed * dt);
  resolveCollision(car.position, 1.5);
  clampBounds(car.position);
  if (before.distanceTo(car.position) > 0.02) carSpeed *= 0.25;
  for (const w of wheels) w.rotation.x += carSpeed * dt / 0.36;
}

function updatePedestrians(dt) {
  for (let i = pedestrians.length - 1; i >= 0; i--) {
    const p = pedestrians[i];
    p.t -= dt;
    if (p.t <= 0) {
      p.t = 2 + Math.random() * 3;
      const a = Math.random() * Math.PI * 2;
      p.dir.set(Math.sin(a), 0, Math.cos(a));
      p.speed = 1.4 + Math.random() * 0.6;
    }
    p.model.position.addScaledVector(p.dir, p.speed * dt);
    resolveCollision(p.model.position, 0.5);
    clampBounds(p.model.position);
    p.model.rotation.y = Math.atan2(p.dir.x, p.dir.z);
    animateWalk(p.model, dt, p.speed * 3);
  }
}

function updateBullets(dt) {
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.mesh.position.addScaledVector(b.vel, dt);
    b.life -= dt;
    let hit = false;
    for (let j = pedestrians.length - 1; j >= 0; j--) {
      const ep = pedestrians[j].model.position;
      const dx = b.mesh.position.x - ep.x;
      const dy = b.mesh.position.y - 1.0;
      const dz = b.mesh.position.z - ep.z;
      if (dx*dx + dy*dy + dz*dz < 1.4) {
        scene.remove(pedestrians[j].model);
        pedestrians.splice(j, 1);
        score++; money += 3;
        updateHUD();
        spawnPedestrian();
        hit = true;
        break;
      }
    }
    if (hit || b.life <= 0 || Math.abs(b.mesh.position.x) > 120 || Math.abs(b.mesh.position.z) > 120) {
      scene.remove(b.mesh);
      bullets.splice(i, 1);
    }
  }
}

function updateShopHint() {
  if (driving) { hintEl.classList.remove('show'); return; }
  const dist = player.position.distanceTo(SHOP_POS);
  if (dist < 7 && dist > 0.1) hintEl.classList.add('show');
  else hintEl.classList.remove('show');
}

function updateCamera(dt) {
  const target = driving ? car.position : player.position;
  camLookAt.set(target.x, target.y + 1.6, target.z);
  camTarget.lerp(camLookAt, 1 - Math.exp(-12 * dt));
  const dist = driving ? 11 : 7.5;
  const off = new THREE.Vector3(
    Math.sin(camYaw) * Math.cos(camPitch),
    Math.sin(camPitch),
    Math.cos(camYaw) * Math.cos(camPitch)
  ).multiplyScalar(dist);
  const desired = camTarget.clone().add(off);
  if (desired.y < 1.2) desired.y = 1.2;
  resolveCollision(desired, 0.7);
  camera.position.lerp(desired, 1 - Math.exp(-14 * dt));
  camera.lookAt(camTarget);
}

let last = performance.now();
let gameStarted = false;
function startGame() {
  if (gameStarted) return;
  gameStarted = true;
  camera.position.set(15, 5, 23);
  last = performance.now();
  requestAnimationFrame(frame);
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  if (fistCooldown > 0) fistCooldown -= dt;
  if (punchAnim > 0)    punchAnim    -= dt;

  let ix = joyVec.x, iy = joyVec.y;
  if (keys['KeyW'] || keys['ArrowUp'])    iy = 1;
  if (keys['KeyS'] || keys['ArrowDown'])  iy = -1;
  if (keys['KeyA'] || keys['ArrowLeft'])  ix = -1;
  if (keys['KeyD'] || keys['ArrowRight']) ix = 1;

  if (autoMode) { iy = 1; ix = 0; }

  fireCooldown -= dt;
  if (fireHeld && currentWeapon) tryFire();

  if (driving) updateCar(dt, ix, iy);
  else updatePlayer(dt, ix, iy);

  updatePedestrians(dt);
  updateBullets(dt);
  updateCamera(dt);
  updateShopHint();

  renderer.render(scene, camera);
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
</script>
</body>
</html>
