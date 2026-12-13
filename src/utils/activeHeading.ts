/**
 * 追蹤「目前閱讀中的章節」：頂端已越過 offset 線的最後一個目標元素。
 *
 * 一般捲動由 IntersectionObserver 回報（threshold 1 會在元素頂端越線時觸發），
 * 不必在每個捲動影格讀取版面。拖曳捲軸、Home/End 這類跳躍式捲動可能直接略過
 * 觀察門檻而不觸發，因此在 scrollend 時一次性重新校正。
 *
 * 目標元素需比視窗矮（例如標題），太高的元素永遠無法完整進入觀察範圍。
 */
export function watchActiveHeading(
  targets: HTMLElement[],
  onChange: (active: HTMLElement | null) => void,
  offset = 100,
): void {
  if (targets.length === 0) return;

  const passed = new Map<HTMLElement, boolean>();
  let atBottom = false;
  let current: HTMLElement | null | undefined;

  const emit = () => {
    let active: HTMLElement | null = null;
    if (atBottom) {
      // 捲到底時最後幾節可能永遠無法越線，直接視為最後一節
      active = targets[targets.length - 1];
    } else {
      for (const target of targets) {
        if (passed.get(target)) active = target;
      }
    }
    if (active !== current) {
      current = active;
      onChange(active);
    }
  };

  const headingObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        passed.set(
          entry.target as HTMLElement,
          entry.boundingClientRect.top < offset,
        );
      }
      emit();
    },
    { rootMargin: `-${offset}px 0px 0px 0px`, threshold: [0, 1] },
  );
  for (const target of targets) headingObserver.observe(target);

  const footer = document.querySelector(".page-footer");
  if (footer) {
    new IntersectionObserver(([entry]) => {
      atBottom = entry.isIntersecting;
      emit();
    }).observe(footer);
  }

  window.addEventListener("scrollend", () => {
    for (const target of targets) {
      passed.set(target, target.getBoundingClientRect().top < offset);
    }
    emit();
  });
}
