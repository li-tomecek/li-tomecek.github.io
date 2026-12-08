// Builds the page from the SITE object in content.js.
// You shouldn't need to edit this file to change content.
{
  const $ = (id) => document.getElementById(id);

  // Escape text so characters like < or & in content.js display as-is.
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const visible = (list) => (list || []).filter((p) => p.show !== false);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Header, about, footer ----------
  $("name").textContent = SITE.name;
  $("role").textContent = SITE.role;
  document.title = `${SITE.name}, Portfolio`;

  const linkHtml = (links) => links.map((l) => {
    const external = l.url.startsWith("http");
    return `<a href="${esc(l.url)}"${external ? ' target="_blank" rel="noopener"' : ""}>${esc(l.text || l.label)}</a>`;
  }).join("");
  $("header-links").innerHTML = linkHtml(SITE.links.filter((l) => l.header !== false).map((l) => ({ ...l, text: l.label })));
  $("footer-links").innerHTML = linkHtml(SITE.links);
  $("copyright").textContent = `© ${new Date().getFullYear()} ${SITE.name}`;

  const about = SITE.about;
  const initials = SITE.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  $("photo").innerHTML = about.photo
    ? `<div class="photo"><img src="${esc(about.photo)}" alt="Photo of ${esc(SITE.name)}"
         style="object-position:${esc(about.photoFocus || "50% 50%")};transform-origin:${esc(about.photoFocus || "50% 50%")};transform:scale(${Number(about.photoZoom) || 1})"></div>`
    : `<div class="photo" aria-hidden="true">${esc(initials)}</div>`;
  $("intro").innerHTML = about.intro.map((p) => `<p>${esc(p)}</p>`).join("");
  $("education").innerHTML = about.education
    .map((e) => `<li><b>${esc(e.school)}</b><span>${esc(e.detail)}</span></li>`).join("");

  // ---------- Building blocks ----------
  const tagList = (tags) => tags?.length
    ? `<ul class="tags">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>` : "";

  const mediaEl = (m, main) => m.type === "video"
    ? `<video src="${esc(m.src)}#t=${main ? "0.1" : "1"}" muted playsinline preload="metadata"
         ${main ? `loop controls aria-label="${esc(m.alt)}"` : ""}></video>`
    : `<img src="${esc(m.src)}" alt="${main ? esc(m.alt) : ""}" loading="lazy">`;

  const mediaBlock = (media) => {
    if (!media?.length) return "";
    const thumbs = media.length > 1
      ? `<div class="thumbs">${media.map((m, i) =>
          `<button type="button" data-i="${i}" aria-current="${i === 0}" aria-label="Show ${esc(m.alt || "item " + (i + 1))}">${mediaEl(m, false)}</button>`).join("")}</div>`
      : "";
    return `<div class="media" data-media='${esc(JSON.stringify(media))}'>
              <div class="media-main">${mediaEl(media[0], true)}</div>${thumbs}</div>`;
  };

  const paras = (d) => (Array.isArray(d) ? d : [d]).map((p) => `<p>${esc(p)}</p>`).join("");
  const links = (ls) => ls?.length ? `<div class="links">${linkHtml(ls)}</div>` : "";

  const featureCard = (p) => `
    <article class="feature">
      ${mediaBlock(p.media)}
      <div>
        <h3>${esc(p.title)}</h3>
        ${tagList(p.tags)}
        ${p.summary ? `<p class="summary">${esc(p.summary)}</p>` : ""}
        ${paras(p.description)}
        ${links(p.links)}
      </div>
    </article>`;

  const smallCard = (p) => `
    <article class="card">
      ${mediaBlock(p.media)}
      <div class="body">
        <h3>${esc(p.title)}</h3>
        ${tagList(p.tags)}
        ${paras(p.description)}
        ${links(p.links)}
      </div>
    </article>`;

  // ---------- Projects ----------
  const projects = visible(SITE.projects);
  const feat = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  $("featured").innerHTML = feat.map(featureCard).join("");
  $("featured").hidden = !feat.length;
  $("others").innerHTML = rest.map(smallCard).join("");
  $("others-head").hidden = !rest.length || !feat.length;

  // ---------- More work ----------
  $("more-grid").innerHTML = visible(SITE.more).map(smallCard).join("");
  if (!visible(SITE.more).length) $("more").hidden = true;

  // ---------- Thumbnails swap the main picture ----------
  document.addEventListener("click", (e) => {
    const thumb = e.target.closest(".thumbs button");
    if (!thumb) return;
    const block = thumb.closest(".media");
    const media = JSON.parse(block.dataset.media);
    block.querySelector(".media-main").innerHTML = mediaEl(media[+thumb.dataset.i], true);
    block.querySelectorAll(".thumbs button").forEach((b) => b.setAttribute("aria-current", b === thumb));
    watchVideos();
  });

  // ---------- Play videos only while on screen ----------
  const videoObserver = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting && !reduceMotion) en.target.play().catch(() => {});
      else en.target.pause();
    }
  }, { threshold: 0.5 });
  function watchVideos() {
    document.querySelectorAll(".media-main video").forEach((v) => videoObserver.observe(v));
  }

  // ---------- Lightbox for images ----------
  const box = $("lightbox");
  const boxImg = box.querySelector("img");
  const closeBox = () => box.classList.remove("open");
  document.addEventListener("click", (e) => {
    const img = e.target.closest(".media-main img");
    if (img) { boxImg.src = img.src; boxImg.alt = img.alt; box.classList.add("open"); box.querySelector("button").focus(); }
  });
  box.addEventListener("click", closeBox);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBox(); });

  watchVideos();
}
