'use client';

import Draggable from 'react-draggable';
import { useEffect, useMemo, useRef, useState } from 'react';

type WindowId = 'message' | 'gallery' | 'trash' | 'photo' | 'stickyWelcome';

type WindowPosition = {
  x: number;
  y: number;
};

type WindowState = {
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
  position: WindowPosition;
};

type PhotoItem = {
  id: string;
  title: string;
  src: string;
  caption: string;
};

const recipientName = process.env.NEXT_PUBLIC_RECIPIENT_NAME ?? 'Fiona Felisa';
const correctPassword = process.env.NEXT_PUBLIC_GRAD_PASSWORD ?? '';

const bootLines = [
  '[OK] Loading graduation_vibes.sys...',
  '[OK] Initializing memory_drive_0.bin...',
  '[OK] Detecting core_affection_level: OVERFLOW',
  '[WARN] Low photo count detected, compensating with high effort...',
  '',
  `Enter password to access ${recipientName}'s Desktop:`
];

const messageText = `Hai ${recipientName},

Kalau dulu kamu pernah ngasih gambar wajah, hari ini aku balas dengan sesuatu yang dibikin lebih lama, lebih ribet, dan lebih personal: satu desktop kecil yang cuma hidup kalau password-nya benar.

Makasih sudah jadi orang yang ikut bikin momen ini terasa spesial. Semoga kelulusan ini jadi pintu buat hal-hal yang lebih luas, lebih enak, dan lebih layak buat kamu rayakan. Tetap sehat, tetap waras, tetap punya alasan buat bangga sama diri sendiri.

Selamat lulus. Sisanya tinggal kamu buka satu-satu di desktop ini.`;

const trashText = `Isi pikiran saat mikirin ide kado ini yang sempat mau bikin foto hujan tapi gak jadi karena dinasihati ChatGPT.

Folder ini sengaja dibiarkan absurd biar terasa kayak komputer jadul yang nemu file nyasar.`;

const musicTrack = {
  title: 'Assassination Classroom - Tabidachi no Uta',
  src: '/music/surprise.mp3'
};

const galleryPhotos: PhotoItem[] = [
  {
    id: 'photo-1',
    title: 'Photo 1.jpg',
    src: '/assets/photo-1.jpg',
    caption: 'Momen pertama yang paling wajib diingat.'
  },
  {
    id: 'photo-2',
    title: 'Photo 2.JPG',
    src: '/assets/photo-2.JPG',
    caption: 'Apakah kamu mengigat ini foto dengan siapa?'
  },
  {
    id: 'photo-3',
    title: 'Photo 3.JPG',
    src: '/assets/photo-3.JPG',
    caption: 'Setiap berkeliling sekolah, aku selalu ditawari danus oleh orang ini. Aku gak pernah nolak, karena aku tahu kamu pasti senang kalau aku makan kripset itu. pernah nolak si, tapi sesekali kwkw, KRIPSET KEUDU MANTAP'
  },
  {
    id: 'photo-4',
    title: 'Fiona Grad 1.JPG',
    src: '/assets/fiona_grad_1.png',
    caption: 'ini gambar yang belum selesai aku bikin, tapi gambar ini serupa dengan senyuman yang kamu kasih waktu aku bilang aku mau bikin kejutan ini buat kamu. senyuman yang bikin aku yakin kalau kamu pasti bakal suka sama kejutan ini, dan senyuman yang bikin aku pengen cepet-cepet ngasih kejutan ini ke kamu.'
  },
  {
    id: 'photo-5',
    title: 'Fiona Grad 2.JPG',
    src: '/assets/fiona_grad_2.png',
    caption: 'mungkin coretan tanganku tak seindah fotomu, tapi aku harap kamu bisa ngerasain usaha dan perhatianku lewat gambar ini.'
  },
];

const desktopIcons = [
  { id: 'message', label: 'baca_ini_dulu.txt', emoji: '📝' },
  { id: 'gallery', label: 'galeri_memori.exe', emoji: '🗂️' },
  { id: 'trash', label: 'trash_bin', emoji: '🗑️' },
  { id: 'shutdown', label: 'shutdown.exe', emoji: '⏻' }
] as const;

function useOpenActivation(onOpen: () => void, immediate: boolean) {
  const clickTimeoutRef = useRef<number | null>(null);

  return () => {
    if (immediate) {
      onOpen();
      return;
    }

    if (clickTimeoutRef.current !== null) {
      window.clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = null;
      onOpen();
      return;
    }

    clickTimeoutRef.current = window.setTimeout(() => {
      clickTimeoutRef.current = null;
    }, 240);
  };
}

function WindowFrame({
  id,
  title,
  children,
  state,
  variant = 'default',
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onDrag,
  defaultBounds = { left: 12, top: 12, right: 12, bottom: 12 }
}: Readonly<{
  id: WindowId;
  title: string;
  children: React.ReactNode;
  state: WindowState;
  variant?: 'default' | 'sticky';
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onDrag: (position: WindowPosition) => void;
  defaultBounds?: { left: number; top: number; right: number; bottom: number };
}>) {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const isMaximized = state.maximized;

  if (!state.open || state.minimized) {
    return null;
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".title-bar"
      defaultPosition={state.position}
      disabled={isMaximized}
      bounds={defaultBounds}
      onStart={onFocus}
      onStop={(_, data) => onDrag({ x: data.x, y: data.y })}
    >
      <div
        ref={nodeRef}
        className={variant === 'sticky' ? 'window-shell window-shell--sticky' : 'window-shell'}
        style={{
          zIndex: state.zIndex,
          ...(isMaximized ? { position: 'fixed', inset: '16px' } : {})
        }}
      >
        <div className={`window ${variant === 'sticky' ? 'window--sticky' : ''}`}>
          <div className={`title-bar ${variant === 'sticky' ? 'title-bar--sticky' : ''}`} onMouseDown={onFocus} onTouchStart={onFocus}>
            <div className="title-bar-text">{title}</div>
            <div className="title-bar-controls">
              <button aria-label={`Maximize ${title}`} onClick={onMaximize} type="button" />
              <button aria-label={`Close ${title}`} onClick={onClose} type="button" />
            </div>
          </div>
          <div className={variant === 'sticky' ? 'window-body window-body--sticky' : 'window-body'}>{children}</div>
        </div>
      </div>
    </Draggable>
  );
}
 
export default function Page() {
  const [bootComplete, setBootComplete] = useState(false);
  const [bootLinesVisible, setBootLinesVisible] = useState(1);
  const [password, setPassword] = useState('');
  const [bootError, setBootError] = useState('');
  const [glitching, setGlitching] = useState(false);
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>({
    stickyWelcome: { open: true, minimized: false, maximized: false, zIndex: 4, position: { x: 48, y: 74 } },
    message: { open: false, minimized: false, maximized: false, zIndex: 6, position: { x: 232, y: 82 } },
    gallery: { open: false, minimized: false, maximized: false, zIndex: 6, position: { x: 84, y: 198 } },
    trash: { open: false, minimized: false, maximized: false, zIndex: 6, position: { x: 312, y: 344 } },
    photo: { open: false, minimized: false, maximized: false, zIndex: 7, position: { x: 548, y: 104 } }
  });
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const nextZIndexRef = useRef(10);

  const messageWindow = windows.message;
  const galleryWindow = windows.gallery;
  const trashWindow = windows.trash;
  const photoWindow = windows.photo;
  const stickyWelcomeWindow = windows.stickyWelcome;

  useEffect(() => {
    const touchQuery = window.matchMedia('(pointer: coarse)');
    setIsTouchDevice(touchQuery.matches);

    const updateTouchState = (event: MediaQueryListEvent) => {
      setIsTouchDevice(event.matches);
    };

    touchQuery.addEventListener('change', updateTouchState);

    const timer = window.setInterval(() => {
      setBootLinesVisible((current) => Math.min(current + 1, bootLines.length));
    }, 620);

    return () => {
      touchQuery.removeEventListener('change', updateTouchState);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const audio = new Audio(musicTrack.src);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (!musicPlaying) {
      audio.pause();
    }
  }, [musicPlaying]);

  const updateWindow = (windowId: WindowId, patch: Partial<WindowState>) => {
    setWindows((currentWindows) => ({
      ...currentWindows,
      [windowId]: {
        ...currentWindows[windowId],
        ...patch,
        zIndex: patch.open === false ? currentWindows[windowId].zIndex : patch.zIndex ?? currentWindows[windowId].zIndex
      }
    }));
  };

  const focusWindow = (windowId: WindowId) => {
    setWindows((currentWindows) => ({
      ...currentWindows,
      [windowId]: {
        ...currentWindows[windowId],
        open: true,
        minimized: false,
        zIndex: nextZIndexRef.current++
      }
    }));
  };

  const closeWindow = (windowId: WindowId) => updateWindow(windowId, { open: false, minimized: false, maximized: false });
  const minimizeWindow = (windowId: WindowId) => updateWindow(windowId, { minimized: true, maximized: false });
  const toggleMaximizeWindow = (windowId: WindowId) => {
    setWindows((currentWindows) => ({
      ...currentWindows,
      [windowId]: {
        ...currentWindows[windowId],
        open: true,
        minimized: false,
        maximized: !currentWindows[windowId].maximized,
        zIndex: nextZIndexRef.current++
      }
    }));
  };
  const moveWindow = (windowId: WindowId, position: WindowPosition) => updateWindow(windowId, { position });

  const handleBootSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedPassword = password.trim();
    if (!correctPassword) {
      setBootError('Password belum diset di .env.local.');
      return;
    }
    if (trimmedPassword !== correctPassword) {
      setBootError('Access denied. Coba lagi.');
      setPassword('');
      return;
    }

    setBootError('');
    setGlitching(true);
    if (audioRef.current) {
      audioRef.current.loop = true;
      void audioRef.current.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    }
    window.setTimeout(() => {
      setBootComplete(true);
      setGlitching(false);
    }, 700);
  };

  const typedBootLines = useMemo(() => bootLines.slice(0, bootLinesVisible), [bootLinesVisible]);
  const messageClick = useOpenActivation(() => focusWindow('message'), isTouchDevice);
  const galleryClick = useOpenActivation(() => focusWindow('gallery'), isTouchDevice);
  const trashClick = useOpenActivation(() => focusWindow('trash'), isTouchDevice);
  const shutdownClick = useOpenActivation(() => {
    window.location.reload();
  }, isTouchDevice);

  return (
    <main className="app-shell scanlines">
      {!bootComplete ? (
        <section className="boot-screen">
          <div className="boot-terminal">
            <div className="boot-lines">
              {typedBootLines.map((line, index) => (
                <span className="typing-line" key={`${line}-${index}`}>
                  {line}
                </span>
              ))}
              {bootLinesVisible >= bootLines.length ? (
                <form className="prompt-row" onSubmit={handleBootSubmit}>
                  <span>{'>'}</span>
                  <label className="sr-only" htmlFor="boot-password">Password</label>
                  <input
                    id="boot-password"
                    className="password-input"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="type password..."
                    autoComplete="off"
                    autoFocus
                  />
                  <span className="password-caret">_</span>
                </form>
              ) : null}
              {bootError ? <span className="typing-line">{bootError}</span> : null}
            </div>
            <div className={`glitch-overlay ${glitching ? 'active' : ''}`} />
          </div>
        </section>
      ) : (
        <section className="desktop-root">
          <div className="desktop-hero">
            <div className="desktop-hero__eyebrow">Happy Graduation</div>
            <div className="desktop-hero__title">{recipientName}</div>
            <div className="desktop-hero__subtitle">computer memory edition</div>
          </div>

          <button className="desktop-icon desktop-icon--shutdown" type="button" onClick={shutdownClick}>
            <div className="icon-art icon-art--shutdown" aria-hidden="true">
              <span style={{ fontSize: '34px', lineHeight: 1 }}>⏻</span>
            </div>
            <div className="icon-label">shutdown.exe</div>
          </button>

          <div className="desktop-grid">
            {desktopIcons.map((icon) => (
              <button
                key={icon.id}
                className="desktop-icon"
                type="button"
                onClick={
                  icon.id === 'message'
                    ? messageClick
                    : icon.id === 'gallery'
                      ? galleryClick
                      : icon.id === 'trash'
                        ? trashClick
                        : shutdownClick
                }
              >
                <div className="icon-art" aria-hidden="true">
                  <span style={{ fontSize: '32px', lineHeight: 1 }}>{icon.emoji}</span>
                </div>
                <div className="icon-label">{icon.label}</div>
              </button>
            ))}
          </div>

          {stickyWelcomeWindow.open ? (
            <WindowFrame
              id="stickyWelcome"
              title="Sticky Note"
              state={stickyWelcomeWindow}
              variant="sticky"
              onClose={() => closeWindow('stickyWelcome')}
              onMinimize={() => minimizeWindow('stickyWelcome')}
              onMaximize={() => toggleMaximizeWindow('stickyWelcome')}
              onFocus={() => focusWindow('stickyWelcome')}
              onDrag={(position) => moveWindow('stickyWelcome', position)}
            >
              <div className="sticky-note-copy">
                Halo! Selamat datang di komputer memori kamu.
                <br />
                Coba double-click folder di sebelah kiri buat lihat isinya ya!
              </div>
            </WindowFrame>
          ) : null}

          {messageWindow.open ? (
            <WindowFrame
              id="message"
              title="Notepad - baca_ini_dulu.txt"
              state={messageWindow}
              onClose={() => closeWindow('message')}
              onMinimize={() => minimizeWindow('message')}
              onMaximize={() => toggleMaximizeWindow('message')}
              onFocus={() => focusWindow('message')}
              onDrag={(position) => moveWindow('message', position)}
            >
              <div className="message-card">
                <div className="window-header">Surat kecil buat kelulusan.</div>
                <div style={{ whiteSpace: 'pre-wrap' }}>{messageText}</div>
              </div>
            </WindowFrame>
          ) : null}

          {galleryWindow.open ? (
            <WindowFrame
              id="gallery"
              title="Explorer - galeri_memori.exe"
              state={galleryWindow}
              onClose={() => closeWindow('gallery')}
              onMinimize={() => minimizeWindow('gallery')}
              onMaximize={() => toggleMaximizeWindow('gallery')}
              onFocus={() => focusWindow('gallery')}
              onDrag={(position) => moveWindow('gallery', position)}
              defaultBounds={{ left: 0, top: 0, right: 18, bottom: 18 }}
            >
              <div className="gallery-grid">
                {galleryPhotos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    className="gallery-item"
                    onClick={() => {
                      setActivePhoto(photo);
                      focusWindow('photo');
                    }}
                  >
                    <img
                      className="gallery-thumb"
                      src={photo.src}
                      alt={photo.title}
                      onError={(event) => {
                        const image = event.currentTarget;
                        image.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22240%22 viewBox=%220 0 320 240%22%3E%3Crect width=%22320%22 height=%22240%22 fill=%22%23111111%22/%3E%3Cpath d=%22M0 185L68 120L128 160L189 88L320 168V240H0Z%22 fill=%22%2330c98d%22/%3E%3Ccircle cx=%2290%22 cy=%2286%22 r=%2222%22 fill=%22%23f7d74a%22/%3E%3Ctext x=%2216%22 y=%22226%22 fill=%22%23f5f5f5%22 font-family=%22monospace%22 font-size=%2218%22%3Ereplace with %3C/text%3E%3C/svg%3E';
                      }}
                    />
                    <div className="gallery-caption">
                      <strong>{photo.title}</strong>
                      <div>{photo.caption}</div>
                    </div>
                  </button>
                ))}
              </div>
            </WindowFrame>
          ) : null}

          {trashWindow.open ? (
            <WindowFrame
              id="trash"
              title="Recycle Bin - trash_bin"
              state={trashWindow}
              onClose={() => closeWindow('trash')}
              onMinimize={() => minimizeWindow('trash')}
              onMaximize={() => toggleMaximizeWindow('trash')}
              onFocus={() => focusWindow('trash')}
              onDrag={(position) => moveWindow('trash', position)}
            >
              <div className="trash-note">{trashText}</div>
            </WindowFrame>
          ) : null}

          {photoWindow.open && activePhoto ? (
            <WindowFrame
              id="photo"
              title={`Image Viewer - ${activePhoto.title}`}
              state={photoWindow}
              onClose={() => {
                setActivePhoto(null);
                closeWindow('photo');
              }}
              onMinimize={() => minimizeWindow('photo')}
              onMaximize={() => toggleMaximizeWindow('photo')}
              onFocus={() => focusWindow('photo')}
              onDrag={(position) => moveWindow('photo', position)}
              defaultBounds={{ left: 12, top: 12, right: 12, bottom: 12 }}
            >
              <div className="message-card">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  style={{ width: '100%', maxHeight: 360, objectFit: 'contain', background: '#101010' }}
                  onError={(event) => {
                    const image = event.currentTarget;
                    image.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22640%22 height=%22480%22 viewBox=%220 0 640 480%22%3E%3Crect width=%22640%22 height=%22480%22 fill=%22%230d0d0d%22/%3E%3Cpath d=%22M0 360L100 280L190 330L284 220L384 278L640 168V480H0Z%22 fill=%22%23008080%22/%3E%3Ccircle cx=%22164%22 cy=%22166%22 r=%2240%22 fill=%22%23f5d76e%22/%3E%3Ctext x=%2230%22 y=%22452%22 fill=%22%23f5f5f5%22 font-family=%22monospace%22 font-size=%2230%22%3Eput your webp here%3C/text%3E%3C/svg%3E';
                  }}
                />
                <div>
                  <strong>{activePhoto.title}</strong>
                  <div>{activePhoto.caption}</div>
                </div>
              </div>
            </WindowFrame>
          ) : null}

          <div className="music-dock">
            <div className="music-dock__title">{musicTrack.title}</div>
            <div className="music-dock__controls">
              <button
                type="button"
                onClick={() => {
                  if (audioRef.current) {
                    audioRef.current.loop = true;
                    void audioRef.current.play();
                  }
                  setMusicPlaying(true);
                }}
              >
                Play
              </button>
              <button
                type="button"
                onClick={() => {
                  audioRef.current?.pause();
                  setMusicPlaying(false);
                }}
              >
                Pause
              </button>
              <button
                type="button"
                onClick={() => {
                  if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                  }
                  setMusicPlaying(false);
                }}
              >
                Stop
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}