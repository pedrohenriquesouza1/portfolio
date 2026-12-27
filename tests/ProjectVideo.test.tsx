import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router";
import { projects } from "../src/data/projects";
import ProjectPage from "../src/pages/ProjectPage";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function setup(reduced = false) {
  let paused = true;
  const media = HTMLMediaElement.prototype;
  vi.spyOn(media, "paused", "get").mockImplementation(() => paused);
  const play = vi.spyOn(media, "play").mockImplementation(async function (this: HTMLMediaElement) {
    paused = false;
    this.dispatchEvent(new Event("playing"));
  });
  const pause = vi.spyOn(media, "pause").mockImplementation(function (this: HTMLMediaElement) {
    paused = true;
    this.dispatchEvent(new Event("pause"));
  });
  const motion = Object.assign(new EventTarget(), { matches: reduced });
  vi.stubGlobal("matchMedia", () => motion);
  let notify: IntersectionObserverCallback;
  const disconnect = vi.fn();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: IntersectionObserverCallback) {
        notify = callback;
      }
      observe() {}
      disconnect = disconnect;
    },
  );
  const { container } = render(
    <MemoryRouter>
      <ProjectPage
        project={{
          ...projects[1],
          demo: { description: "Descrição de teste", video: "/videos/teste.mp4" },
        }}
      />
    </MemoryRouter>,
  );
  const video = container.querySelector("video")!;
  const visible = (isIntersecting: boolean) =>
    act(() =>
      notify([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver),
    );
  return { play, pause, visible, video, disconnect };
}

test("a reprodução acompanha a visibilidade e preserva a pausa manual", () => {
  const { play, pause, visible, video, disconnect } = setup();
  expect(video.getAttribute("poster")).toBe(projects[1].cover);
  expect(video.muted && video.loop && video.playsInline).toBe(true);
  visible(true);
  expect(play).toHaveBeenCalledOnce();
  visible(false);
  expect(pause).toHaveBeenCalledOnce();
  visible(true);
  fireEvent.click(screen.getByRole("button", { name: "Pausar demonstração" }));
  visible(false);
  visible(true);
  expect(play).toHaveBeenCalledTimes(2);
  cleanup();
  expect(disconnect).toHaveBeenCalledOnce();
});

test("movimento reduzido mantém o controle manual disponível", () => {
  const { play, visible } = setup(true);
  visible(true);
  expect(play).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Reproduzir demonstração" }));
  expect(play).toHaveBeenCalledOnce();
});

test("após bloqueio do autoplay aguarda uma ação explícita", async () => {
  const { play, visible } = setup();
  play.mockRejectedValueOnce(new DOMException("", "NotAllowedError"));
  visible(true);
  await act(async () => {
    await Promise.resolve();
  });
  visible(false);
  visible(true);
  expect(play).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole("button", { name: "Reproduzir demonstração" }));
  expect(play).toHaveBeenCalledTimes(2);
});

test("mantém a capa, a descrição e o relato se o MP4 falhar", () => {
  const { video } = setup();
  fireEvent.error(video);
  expect(screen.getByRole("status").textContent).toContain("carregar o vídeo");
  expect(screen.getByRole("img").getAttribute("src")).toBe(projects[1].cover);
  expect(screen.getByText("Descrição de teste")).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Resultado" })).toBeTruthy();
});
