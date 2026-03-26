    // ===== YOUR PHOTOS — file names must match files in the same folder =====
    const photos = [
      { src: "images/scre1.png", caption: "Beautiful you ✨" },
      { src: "images/scre2.png", caption: "Superhero vibes 🕷️" },
      { src: "images/scre3.png", caption: "Slaying always 💃" },
      { src: "images/scre4.png", caption: "Pretty in pink 💕" },
      { src: "images/scre5.png", caption: "Birthday recap 🎂" },
      { src: "images/scre6.png", caption: "Gorgeous queen 👑" },
    ];

    // ===== YOUR VIDEOS — file names must match files in the same folder =====
    const videos = [
      { title: "Birthday surprise 🎁", src: "images/vid1.mp4" },
      { title: "Fun moments together 💃", src: "images/vid3.mp4" },
    ];

    // Build gallery
    const grid = document.getElementById("galleryGrid");
    photos.forEach((p, i) => {
      const div = document.createElement("div");
      div.className = "gallery-item reveal";
      div.style.transitionDelay = `${i * 0.1}s`;
      div.innerHTML = `<img src="${p.src}" alt="${p.caption}" loading="lazy"><div class="gallery-overlay"><span>${p.caption}</span></div>`;
      div.onclick = () => openLightbox(p.src);
      grid.appendChild(div);
    });

    // Build videos
    const vGrid = document.getElementById("videosGrid");
    videos.forEach((v, i) => {
      const div = document.createElement("div");
      div.className = "video-card reveal";
      div.style.transitionDelay = `${i * 0.15}s`;
      div.innerHTML = `<video src="${v.src}" controls playsinline preload="metadata"></video><p class="video-label">${v.title}</p>`;
      vGrid.appendChild(div);
    });

    // Floating hearts
    const floaters = document.getElementById("floaters");
    ["❤️","✨","❤️","✨","❤️","✨"].forEach((s, i) => {
      const el = document.createElement("span");
      el.className = "floater"; el.textContent = s;
      el.style.left = `${15 + i * 14}%`;
      el.style.fontSize = `${1.2 + i * 0.3}rem`;
      el.style.animationDuration = `${8 + i * 2}s`;
      el.style.animationDelay = `${i * 1.5}s`;
      floaters.appendChild(el);
    });

    // Stars
    const starsEl = document.getElementById("stars");
    for (let i = 0; i < 4; i++) {
      const s = document.createElement("span");
      s.className = "star"; s.textContent = "⭐";
      s.style.left = `${20 + i * 20}%`; s.style.top = `${15 + (i % 2) * 55}%`;
      s.style.fontSize = `${0.9 + i * 0.25}rem`; s.style.animationDuration = `${6 + i}s`;
      starsEl.appendChild(s);
    }

    // Lightbox
    function openLightbox(src) {
      document.getElementById("lightboxImg").src = src;
      document.getElementById("lightbox").classList.add("active");
    }
    function closeLightbox() { document.getElementById("lightbox").classList.remove("active"); }
    document.getElementById("lightbox").addEventListener("click", e => { if (e.target === e.currentTarget) closeLightbox(); });

    // Scroll reveal
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
