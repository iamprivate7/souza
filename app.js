(() => {
  const cfg = window.PROFILE_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const discordId = params.get("id") || cfg.DISCORD_ID;

  const els = {
    banner: document.getElementById("banner"),
    avatar: document.getElementById("avatar"),
    decoration: document.getElementById("avatar-decoration"),
    statusDot: document.getElementById("status-dot"),
    copyHandle: document.getElementById("copy-handle"),
    displayName: document.getElementById("display-name"),
    username: document.getElementById("username"),
    customStatus: document.getElementById("custom-status"),
    bio: document.getElementById("bio"),
    activityCard: document.getElementById("activity-card"),
    activityImg: document.getElementById("activity-img"),
    activityType: document.getElementById("activity-type"),
    activityName: document.getElementById("activity-name"),
    activityDetails: document.getElementById("activity-details"),
    links: document.getElementById("links"),
    viewCount: document.getElementById("view-count"),
    musicAudio: document.getElementById("bg-music"),
    musicToggle: document.getElementById("music-toggle"),
    musicIcon: document.getElementById("music-icon"),
    musicLabel: document.getElementById("music-label"),
    enterOverlay: document.getElementById("enter-overlay"),
    toast: document.getElementById("toast")
  };

  if (cfg.ACCENT_COLOR) {
    document.documentElement.style.setProperty("--accent", cfg.ACCENT_COLOR);
  }

  const ICONS = {
    github: `<svg class="link-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    twitter: `<svg class="link-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    discord: `<svg class="link-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028Z"/></svg>`,
    link: `<svg class="link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
  };

  const ARROW_SVG = `<svg class="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>`;

  function renderLinks() {
    const list = Array.isArray(cfg.LINKS) ? cfg.LINKS : [];
    els.links.innerHTML = "";
    els.links.classList.toggle("hidden", list.length === 0);
    list.forEach((item) => {
      const a = document.createElement("a");
      a.className = "link-item";
      a.href = item.url === "https://discord.com/users/" && discordId && discordId !== "YOUR_DISCORD_USER_ID"
        ? `https://discord.com/users/${discordId}`
        : item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `
        <span class="link-left">
          ${ICONS[item.icon] || ICONS.link}
          <span>${escapeHtml(item.label)}</span>
        </span>
        ${ARROW_SVG}
      `;
      els.links.appendChild(a);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove("show"), 1600);
  }

  let currentHandle = "";
  els.copyHandle.addEventListener("click", () => {
    if (!currentHandle) return;
    navigator.clipboard?.writeText(currentHandle).then(() => showToast(`copied @${currentHandle}`));
  });

  function avatarUrl(user) {
    if (cfg.CUSTOM_AVATAR) return cfg.CUSTOM_AVATAR;
    if (user.avatar) {
      const ext = user.avatar.startsWith("a_") ? "gif" : "png";
      return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=256`;
    }
    const idx = user.discriminator && user.discriminator !== "0"
      ? Number(user.discriminator) % 5
      : Number((BigInt(user.id) >> 22n) % 6n);
    return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
  }

  function resolveAssetUrl(appId, asset) {
    if (!asset) return "";
    if (asset.startsWith("mp:external/")) {
      return `https://media.discordapp.net/external/${asset.slice(12)}`;
    }
    return `https://cdn.discordapp.com/app-assets/${appId}/${asset}.png`;
  }

  function renderPresence(data) {
    const user = data.discord_user;
    if (!user) return;

    const displayName = user.global_name || user.username;
    const handle = user.discriminator && user.discriminator !== "0"
      ? `${user.username}#${user.discriminator}`
      : user.username;

    currentHandle = handle;
    els.displayName.textContent = displayName;
    els.username.textContent = `@${handle}`;
    document.title = cfg.CUSTOM_TITLE || displayName;

    els.avatar.src = avatarUrl(user);

    if (user.avatar_decoration_data?.asset) {
      els.decoration.src = `https://cdn.discordapp.com/avatar-decoration-presets/${user.avatar_decoration_data.asset}.png?size=256`;
      els.decoration.classList.remove("hidden");
    } else {
      els.decoration.classList.add("hidden");
    }

    const status = data.discord_status || "offline";
    els.statusDot.className = `status-dot ${status}`;
    els.statusDot.title = status;

    const activities = Array.isArray(data.activities) ? data.activities : [];
    const custom = activities.find((a) => a.type === 4);
    if (custom && (custom.state || custom.emoji?.name)) {
      const emoji = custom.emoji?.name && !custom.emoji?.id ? `${custom.emoji.name} ` : "";
      els.customStatus.textContent = `${emoji}${custom.state || ""}`.trim();
      els.customStatus.classList.remove("hidden");
    } else {
      els.customStatus.classList.add("hidden");
    }

    els.bio.textContent = cfg.CUSTOM_BIO || "";
    els.bio.classList.toggle("hidden", !cfg.CUSTOM_BIO);

    if (data.listening_to_spotify && data.spotify) {
      els.activityCard.classList.remove("hidden");
      els.activityType.textContent = "Listening to Spotify";
      els.activityName.textContent = data.spotify.song;
      els.activityDetails.textContent = `by ${data.spotify.artist}`;
      if (data.spotify.album_art_url) {
        els.activityImg.src = data.spotify.album_art_url;
        els.activityImg.classList.remove("hidden");
      } else {
        els.activityImg.classList.add("hidden");
      }
      return;
    }

    const game = activities.find((a) => a.type !== 4);
    if (game) {
      els.activityCard.classList.remove("hidden");
      els.activityType.textContent = game.type === 2 ? "Listening" : game.type === 3 ? "Watching" : "Playing";
      els.activityName.textContent = game.name;
      els.activityDetails.textContent = [game.details, game.state].filter(Boolean).join(" — ");
      const img = resolveAssetUrl(game.application_id, game.assets?.large_image);
      if (img) {
        els.activityImg.src = img;
        els.activityImg.classList.remove("hidden");
      } else {
        els.activityImg.classList.add("hidden");
      }
    } else {
      els.activityCard.classList.add("hidden");
    }
  }

  async function fetchExtendedBanner(id) {
    try {
      const res = await fetch(`https://dcdn.dstn.to/profile/${id}`);
      if (!res.ok) return;
      const profile = await res.json();
      const user = profile.user;
      if (user?.banner) {
        const ext = user.banner.startsWith("a_") ? "gif" : "png";
        els.banner.style.backgroundImage = `url(https://cdn.discordapp.com/banners/${id}/${user.banner}.${ext}?size=600)`;
      } else if (user?.accent_color) {
        const hex = `#${user.accent_color.toString(16).padStart(6, "0")}`;
        els.banner.style.background = `linear-gradient(135deg, ${hex}33 0%, #111114 100%)`;
      }
    } catch {
      // Optional banner lookup failed; keep default gradient
    }
  }

  async function initViewCounter(id) {
    if (!els.viewCount) return;
    const key = `discord-profile-${id || "default"}`;
    const format = (n) => Number(n).toLocaleString("en-US");

    try {
      const res = await fetch(`https://abacus.jasoncameron.dev/hit/${key}/views`);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.value === "number") {
          els.viewCount.textContent = format(data.value);
          return;
        }
      }
    } catch {
      // fallback below
    }

    try {
      const res = await fetch(`https://countapi.mileshilliard.com/api/v1/hit/${key}`);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.value === "number") {
          els.viewCount.textContent = format(data.value);
          return;
        }
      }
    } catch {
      // fallback to localStorage
    }

    const localKey = `views:${key}`;
    const next = (Number(localStorage.getItem(localKey)) || 0) + 1;
    localStorage.setItem(localKey, String(next));
    els.viewCount.textContent = format(next);
  }

  function setSyncState() {}

  async function fetchPublicDiscordUser(id) {
    try {
      const res = await fetch(`https://japi.rest/discord/v1/user/${id}`);
      if (!res.ok) return false;
      const json = await res.json();
      if (!json?.data) return false;
      renderPresence({
        discord_user: json.data,
        discord_status: "offline",
        activities: []
      });
      setSyncState(true, "discord · public");
      return true;
    } catch {
      return false;
    }
  }

  function connectLanyard(id) {
    let hasLanyard = false;

    fetch(`https://api.lanyard.rest/v1/users/${id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((res) => {
        if (res.success && res.data) {
          hasLanyard = true;
          renderPresence(res.data);
          setSyncState(true, "live · discord");
        }
      })
      .catch(async () => {
        const ok = await fetchPublicDiscordUser(id);
        if (!ok) {
          els.displayName.textContent = cfg.CUSTOM_TITLE || "Discord Profile";
          els.username.textContent = `@${id}`;
          setSyncState(false, "join discord.gg/lanyard");
        }
      });

    let ws;
    let hbTimer;

    function openSocket() {
      ws = new WebSocket("wss://api.lanyard.rest/socket");

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.op === 1) {
          ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: id } }));
          clearInterval(hbTimer);
          hbTimer = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 3 }));
          }, msg.d.heartbeat_interval);
        } else if (msg.op === 0 && (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE")) {
          if (msg.d?.discord_user) {
            hasLanyard = true;
            renderPresence(msg.d);
            setSyncState(true, "live · discord");
          }
        }
      };

      ws.onclose = () => {
        clearInterval(hbTimer);
        if (hasLanyard) setSyncState(false, "reconnecting");
        setTimeout(openSocket, 3000);
      };
    }

    openSocket();
  }

  if (cfg.CUSTOM_AVATAR) {
    els.avatar.src = cfg.CUSTOM_AVATAR;
  }

  if (cfg.CUSTOM_BANNER) {
    els.banner.style.backgroundImage = `url(${cfg.CUSTOM_BANNER})`;
  }

  // Background music starting at MUSIC_START_TIME (default 76s = 1:16)
  if (cfg.CUSTOM_MUSIC && els.musicAudio && els.musicToggle) {
    const startAt = Number(cfg.MUSIC_START_TIME) || 0;
    const targetVol = typeof cfg.MUSIC_VOLUME === "number" ? cfg.MUSIC_VOLUME : 0.15;
    const ICON_PLAY = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
    const ICON_PAUSE = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`;
    let hasStartedOnce = false;
    let audioReady = false;
    let pendingStart = false;

    const updateMusicUi = (playing) => {
      els.musicIcon.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      els.musicLabel.textContent = playing ? "playing" : "play";
    };

    const seekAndPlay = () => {
      if (!audioReady) {
        pendingStart = true;
        return;
      }
      if (!hasStartedOnce && startAt > 0) {
        els.musicAudio.currentTime = startAt;
        hasStartedOnce = true;
      }
      els.musicAudio.volume = targetVol;
      els.musicAudio.play()
        .then(() => updateMusicUi(true))
        .catch(() => updateMusicUi(false));
    };

    els.musicToggle.classList.remove("hidden");
    els.musicAudio.volume = targetVol;
    updateMusicUi(false);

    // Load as Blob so seeking to 1:16 works even on servers without HTTP Range support
    fetch(cfg.CUSTOM_MUSIC)
      .then((r) => r.blob())
      .then((blob) => {
        els.musicAudio.src = URL.createObjectURL(blob);
      })
      .catch(() => {
        els.musicAudio.src = cfg.CUSTOM_MUSIC;
      });

    els.musicAudio.addEventListener("loadedmetadata", () => {
      audioReady = true;
      if (startAt > 0) {
        els.musicAudio.currentTime = startAt;
      }
      if (pendingStart) {
        pendingStart = false;
        seekAndPlay();
      }
    });

    const dismissGate = () => {
      if (els.enterOverlay && !els.enterOverlay.classList.contains("dismissed")) {
        els.enterOverlay.classList.add("dismissed");
      }
      if (els.musicAudio.paused) {
        seekAndPlay();
      }
    };

    if (els.enterOverlay) {
      els.enterOverlay.addEventListener("click", dismissGate);
      els.enterOverlay.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          dismissGate();
        }
      });
    }

    els.musicToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      if (els.musicAudio.paused) {
        seekAndPlay();
      } else {
        els.musicAudio.pause();
        updateMusicUi(false);
      }
    });
  } else if (els.enterOverlay) {
    els.enterOverlay.addEventListener("click", () => {
      els.enterOverlay.classList.add("dismissed");
    });
  }

  // 3D tilt + ambient glow tracking (shared for profile card & invite card)
  function attachTiltGlow(wrap, targetCard, maxTilt = 10) {
    if (!wrap || !targetCard) return;

    wrap.addEventListener("mousemove", (e) => {
      const rect = wrap.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - ny) * (maxTilt * 2);
      const ry = (nx - 0.5) * (maxTilt * 2);

      targetCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      wrap.style.setProperty("--glow-x", `${(nx * 100).toFixed(1)}%`);
      wrap.style.setProperty("--glow-y", `${(ny * 100).toFixed(1)}%`);
    });

    wrap.addEventListener("mouseleave", () => {
      targetCard.style.transform = "rotateX(0deg) rotateY(0deg)";
      wrap.style.setProperty("--glow-x", "50%");
      wrap.style.setProperty("--glow-y", "50%");
    });
  }

  attachTiltGlow(document.querySelector(".container"), document.querySelector(".card"), 10);
  attachTiltGlow(document.querySelector(".details-inner"), document.querySelector(".invite-card"), 10);

  // Disable right-click context menu & inspect shortcuts
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("dragstart", (e) => e.preventDefault());
  document.addEventListener("keydown", (e) => {
    const k = e.key.toUpperCase();
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && (k === "I" || k === "J" || k === "C" || k === "K")) ||
      (e.ctrlKey && (k === "U" || k === "S"))
    ) {
      e.preventDefault();
    }
  });

  renderLinks();

  if (!discordId || discordId === "YOUR_DISCORD_USER_ID") {
    els.displayName.textContent = "Configure Discord ID";
    els.username.textContent = "@set DISCORD_ID in config.js";
    els.bio.textContent = "Set your Discord User ID in config.js and join discord.gg/lanyard for automatic live sync.";
    els.avatar.src = "https://cdn.discordapp.com/embed/avatars/0.png";
    setSyncState(false, "unconfigured");
    return;
  }

  // Load live Discord server invite card
  async function loadServerInvite(code) {
    if (!code) return;
    const bannerEl = document.getElementById("invite-banner");
    const iconEl = document.getElementById("invite-icon");
    const nameEl = document.getElementById("invite-name");
    const onlineEl = document.getElementById("invite-online");
    const membersEl = document.getElementById("invite-members");
    const descEl = document.getElementById("invite-desc");
    const btnEl = document.getElementById("invite-btn");
    if (!btnEl) return;

    btnEl.href = `https://discord.gg/${code}`;

    try {
      const res = await fetch(`https://discord.com/api/v10/invites/${code}?with_counts=true`);
      if (!res.ok) return;
      const data = await res.json();
      const g = data.guild;
      if (!g) return;

      if (g.name && nameEl) nameEl.textContent = g.name;
      if (g.description && descEl) descEl.textContent = g.description;
      if (typeof data.approximate_presence_count === "number" && onlineEl) {
        onlineEl.textContent = data.approximate_presence_count.toLocaleString("pt-BR");
      }
      if (typeof data.approximate_member_count === "number" && membersEl) {
        membersEl.textContent = data.approximate_member_count.toLocaleString("pt-BR");
      }
      if (g.icon && iconEl) {
        const ext = g.icon.startsWith("a_") ? "gif" : "png";
        iconEl.src = `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.${ext}?size=256`;
      }
      if (g.banner && bannerEl) {
        const ext = g.banner.startsWith("a_") ? "gif" : "png";
        bannerEl.style.backgroundImage = `url(https://cdn.discordapp.com/banners/${g.id}/${g.banner}.${ext}?size=600)`;
      }
    } catch {
      // Keep static fallback values
    }
  }

  initViewCounter(discordId);
  loadServerInvite(cfg.DISCORD_INVITE_CODE || "zeroms");
  if (!cfg.CUSTOM_BANNER) {
    fetchExtendedBanner(discordId);
  }
  connectLanyard(discordId);
})();
