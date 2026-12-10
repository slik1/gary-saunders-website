// Flows the jobs (#experience) and sidebar sections (#sidebar) onto fixed-size
// pages. Jobs split between bullets; sidebar sections split between entries.
(async () => {
  await document.fonts.ready;

  const tpl = id => document.getElementById(id).content;
  const content = document.getElementById('content');
  const pages = [];

  function page(i) {
    while (pages.length <= i) {
      const frag = tpl('page').cloneNode(true);
      const el = frag.querySelector('.page');
      el.prepend(tpl('page-header').cloneNode(true));
      el.append(tpl('page-footer').cloneNode(true));
      el.querySelector('.section-title').textContent =
        pages.length ? 'Work Experience (Continued)' : 'Work Experience';
      content.before(el);
      pages.push({
        timeline: el.querySelector('.timeline'),
        side: el.querySelector('.col-side'),
      });
    }
    return pages[i];
  }

  const overflows = box => box.scrollHeight > box.clientHeight + 0.5;

  // ---- Work experience ----
  let p = 0;
  for (const job of [...document.querySelectorAll('#experience > .job')]) {
    let box = page(p).timeline;
    box.append(job);
    if (!overflows(box)) continue;

    // Split: keep title/company/summary together, then move bullets one at a time.
    const bullets = job.querySelector('.bullets');
    const items = bullets ? [...bullets.children] : [];
    const moved = [];
    while (overflows(box) && items.length) {
      const li = items.pop();
      moved.unshift(li);
      li.remove();
    }
    const headFits = !overflows(box) && box.children.length > 0;

    if (!headFits || (bullets && !bullets.children.length && moved.length)) {
      // Not even the job heading fits, or only the heading would be left: move the whole job.
      if (bullets) bullets.append(...moved);
      if (box.children.length > 1) {
        p++;
        box = page(p).timeline;
        box.append(job);
      }
      continue;
    }

    if (moved.length) {
      const cont = document.createElement('li');
      cont.className = 'job job--continued';
      cont.innerHTML = '<div class="job-content"><ul class="bullets"></ul></div>';
      cont.querySelector('.bullets').append(...moved);
      p++;
      page(p).timeline.append(cont);
    }
  }

  // ---- Sidebar ----
  // Sections split between entries (list items or .side-item blocks); the
  // remainder continues on the next page under a "(Continued)" heading.
  const entriesOf = section => {
    const list = section.querySelector('.side-list');
    return { parent: list || section, items: [...(list ? list.children : section.querySelectorAll(':scope > .side-item'))] };
  };

  p = 0;
  let queue = [...document.querySelectorAll('#sidebar > .side-section')];
  while (queue.length) {
    const section = queue.shift();
    const box = page(p).side;
    box.append(section);
    if (!overflows(box)) continue;

    const { parent, items } = entriesOf(section);
    const moved = [];
    // data-keep-together: never split; move the whole section to the next page.
    while (overflows(box) && items.length && !('keepTogether' in section.dataset)) {
      const item = items.pop();
      moved.unshift(item);
      item.remove();
    }

    if (overflows(box) || !items.length) {
      // Nothing (or only the heading) fits here: move the whole section on.
      parent.append(...moved);
      if (box.children.length > 1) { section.remove(); queue.unshift(section); p++; }
      continue;
    }

    if (moved.length) {
      const cont = section.cloneNode(true);
      const title = cont.querySelector('.section-title');
      title.textContent = `${section.querySelector('.section-title').textContent} (Continued)`;
      const { parent: cParent, items: cItems } = entriesOf(cont);
      cItems.forEach(el => el.remove());
      cParent.append(...moved);
      queue.unshift(cont);
      p++;
    }
  }

  // Pages created only for the sidebar get an empty work column.
  pages.forEach(({ timeline }) => {
    if (!timeline.children.length) timeline.parentElement.replaceChildren();
  });

  content.remove();
})();
