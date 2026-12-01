/** Native anchor navigation, enhanced with chapter progress as the reader scrolls. */
for (const outline of document.querySelectorAll<HTMLElement>('[data-article-outline]')) {
  const article = outline.closest('article');
  const rail = outline.querySelector<HTMLOListElement>('.article-outline-sections');
  const start = document.getElementById(outline.dataset.startId ?? '');
  const end = document.getElementById(outline.dataset.endId ?? '');
  const sections = Array.from(outline.querySelectorAll<HTMLAnchorElement>('[data-outline-link]')).flatMap((link) => {
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    return target ? [{ link, target }] : [];
  });
  const cite = outline.querySelector<HTMLAnchorElement>('[data-outline-cite]');
  const citation = cite ? document.getElementById(decodeURIComponent(cite.hash.slice(1))) : null;
  if (!article || !rail || !start || !end || sections.length < 2) continue;

  let frame = 0;
  let previousActive = -1;
  let previousVisible = false;

  function update() {
    frame = 0;
    const height = outline.getBoundingClientRect().height;
    article!.style.setProperty('--article-outline-height', `${height}px`);
    // Match the heading's scroll margin plus the site's native scroll padding.
    const rootStyle = getComputedStyle(document.documentElement);
    const marker = height + parseFloat(rootStyle.fontSize) + (parseFloat(rootStyle.scrollPaddingTop) || 0) + 2;
    const positions = sections.map(({ target }) => target.getBoundingClientRect().top);
    const endTop = end!.getBoundingClientRect().top;
    const inReading = start!.getBoundingClientRect().top <= marker && endTop > height;
    // The fixed strip has no space in the document and cannot move its own
    // trigger. Keep a focused link available until the reader tabs away.
    const visible = inReading || outline.matches(':focus-within');
    outline.toggleAttribute('data-visible', visible);
    outline.inert = !visible;
    if (visible) outline.removeAttribute('aria-hidden');
    else outline.setAttribute('aria-hidden', 'true');
    const citationTop = citation?.getBoundingClientRect().top;
    let active = -1;
    positions.forEach((top, index) => { if (top <= marker) active = index; });
    if (inReading && active < 0) active = 0;
    let atCitation = citationTop !== undefined && citationTop <= marker;
    const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    // Short closing sections cannot always reach the reading marker. Honor a
    // visible fragment target there, otherwise mark the end of the article.
    if (atBottom) {
      const selected = sections.findIndex(({ link }, index) => link.hash === window.location.hash && positions[index] >= height && positions[index] < window.innerHeight);
      active = selected >= 0 ? selected : sections.length - 1;
      atCitation = Boolean(citation) && selected < 0;
    }

    sections.forEach(({ link }, index) => {
      const next = positions[index + 1] ?? citationTop ?? endTop;
      const progress = atBottom ? 1 : Math.max(0, Math.min(1, (marker - positions[index]) / Math.max(1, next - positions[index])));
      link.style.setProperty('--section-progress', String(progress));
      link.dataset.state = progress >= 1 ? 'complete' : 'upcoming';
      if (index === active && !atCitation) {
        link.setAttribute('aria-current', 'location');
        link.dataset.state = 'active';
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (atCitation) cite?.setAttribute('aria-current', 'location');
    else cite?.removeAttribute('aria-current');

    // Reveal an offscreen active tab without moving the page or the keyboard focus.
    if (visible && (!previousVisible || active !== previousActive) && active >= 0 && !rail!.matches(':focus-within')) {
      const item = sections[active].link.getBoundingClientRect();
      const viewport = rail!.getBoundingClientRect();
      if (item.left < viewport.left) rail!.scrollLeft -= viewport.left - item.left;
      else if (item.right > viewport.right) rail!.scrollLeft += item.right - viewport.right;
    }
    previousActive = active;
    previousVisible = visible;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('pageshow', schedule);
  outline.addEventListener('focusout', schedule);
  // Fonts and figures can change section positions after initial rendering.
  const observer = new ResizeObserver(schedule);
  observer.observe(article);
  observer.observe(outline);
  document.fonts.ready.then(schedule);
  update();
}
