/** Lighter scroll reveals for phones and tablets. They run on the browser's own
    animation engine, and big pictures never use a live blur filter. */

export const isTouch = () =>
  window.matchMedia("(hover: none), (max-width: 767px)").matches;

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function onceVisible(el: Element, show: () => void) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      show();
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  observer.observe(el);
  return () => observer.disconnect();
}

/** Text: one blur for the whole block. Returns the cleanup. */
export function revealText(el: HTMLElement) {
  el.style.opacity = "0.1";
  const stop = onceVisible(el, () => {
    el.style.opacity = "";
    el.animate(
      [
        { opacity: 0.1, filter: "blur(6px)", transform: "translateY(20px)" },
        { opacity: 1, filter: "blur(0px)", transform: "translateY(0)" },
      ],
      { duration: 700, easing: EASE },
    );
  });
  return () => {
    stop();
    el.style.opacity = "";
  };
}

/** Picture: a tiny copy stretched over it looks blurred, then fades away. */
export function revealPicture(frame: HTMLElement) {
  const inner = frame.firstElementChild as HTMLElement | null;
  const image = frame.querySelector("img");
  if (!inner || !image) return () => {};
  let gone = false;
  const soft = document.createElement("canvas");
  inner.style.opacity = "0";

  const stop = onceVisible(frame, async () => {
    // Wait for the picture, so the reveal never opens on an empty box. Not for
    // long: a slow phone must never be left with a hidden picture.
    await Promise.race([
      image.decode().catch(() => {}),
      new Promise((done) => setTimeout(done, 1200)),
    ]);
    if (gone) return;
    inner.style.opacity = "";
    if (!image.naturalWidth) return;

    soft.width = 28;
    soft.height = Math.max(
      1,
      Math.round((28 * image.naturalHeight) / image.naturalWidth),
    );
    const context = soft.getContext("2d");
    if (context) {
      context.imageSmoothingQuality = "high";
      context.drawImage(image, 0, 0, soft.width, soft.height);
      soft.setAttribute("aria-hidden", "true");
      soft.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0";
      inner.append(soft);
      soft.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 800,
        easing: "ease-in-out",
      }).onfinish = () => soft.remove();
    }
    inner.animate([{ transform: "scale(1.08)" }, { transform: "scale(1)" }], {
      duration: 900,
      easing: EASE,
    });
    inner.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
  });

  return () => {
    gone = true;
    stop();
    soft.remove();
    inner.style.opacity = "";
  };
}
