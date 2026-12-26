import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { internal } from "../locales/pt-BR";

// A hidratação é a única transição. Não há eventos para assinar.
const subscribe = () => () => {};

interface VideoProps {
  src: string;
  aspectRatio?: string;
  poster: string;
  alt: string;
}

export function ProjectVideo({ src, poster, alt, aspectRatio = "16 / 9" }: VideoProps) {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const video = useRef<HTMLVideoElement>(null);
  const manualOnly = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player || !window.matchMedia || !window.IntersectionObserver) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function updatePlayback() {
      if (!player) return;
      if (!visible || document.hidden || motion.matches) {
        player.pause();
      } else if (!manualOnly.current && player.paused) {
        void player.play().catch((error: unknown) => {
          if (!(error instanceof DOMException && error.name === "AbortError")) {
            manualOnly.current = true;
          }
        });
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      updatePlayback();
    });
    observer.observe(player);
    motion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      player.pause();
    };
  }, [failed]);

  if (failed)
    return (
      <>
        <img className="w-full rounded-xl" src={poster} alt={alt} />
        <p role="status" className="mt-3">
          {internal.unavailable}
        </p>
      </>
    );

  return (
    <div className="text-center">
      <video
        ref={video}
        controls={!hydrated}
        style={{ aspectRatio }}
        className="w-full rounded-xl bg-black object-contain"
        src={src}
        poster={poster}
        preload="none"
        aria-describedby="demo-description"
        muted
        loop
        playsInline
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        hidden={!hydrated}
        type="button"
        className="mt-4 min-h-11 rounded-lg border border-rule px-5 text-action hover:text-title"
        onClick={() => {
          const player = video.current;
          if (!player) return;
          manualOnly.current = !player.paused;
          if (!player.paused) player.pause();
          else
            void player.play().catch((error: unknown) => {
              if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
            });
        }}
      >
        {playing ? internal.pause : internal.play}
      </button>
    </div>
  );
}
