(() => {
  const root = document.getElementById("imgui-showcase");
  if (!root) return;

  const state = {
    tab: 0,
    aim: {
      loaded: false,
      loading: false,
      mode: 0, // 0=None, 1=Rage, 2=Legit
      enabledRage: false,
      enabledLegit: false,
      enableKb: false,
      kbKey: "RBUTTON",
      kbMode: 0,
      neck: false,
      precision: false,
      scope2x: false
    },
    memory: {
      enable: false,
      type: 0, // 0=Safe, 1=Memory
      bind: "XBUTTON1",
      ignoreKnocked: true,
      ignoreBots: false,
      maxDist: 250,
      smoothing: 120
    },
    exploit: {
      noRecoil: false,
      recoilStr: 80,
      weaponAttr: false,
      weaponLvl: 0,
      fastReload: false,
      speedBoost: false,
      spinBot: false,
      spinSpeed: 25,
      fastMedkit: false,
      removeFireDelay: false,
      maxDamage: false,
      silentAim: false,
      silentBind: "NONE",
      silentIgnoreBots: false,
      drawSilentFov: true,
      silentHitbox: 0,
      silentFov: 140
    },
    chams: {
      loaded: false,
      loading: false,
      enable: false,
      antenaM: false,
      antenaF: false
    },
    esp: {
      loaded: false,
      loading: false,
      enable: false,
      lines: true,
      box: true,
      filledBox: false,
      name: true,
      healthBar: true,
      distance: true,
      skeleton: false,
      weaponIcon: false,
      secondMonitor: false,
      webcamMode: false,
      maxDist: 250
    },
    configs: {
      topMost: false,
      streamMode: 0,
      connectStatus: "idle", // idle | connecting | connected
      cleanerMsg: ""
    }
  };

  const TABS = [
    { name: "Aim", icon: `<i class="fa-solid fa-crosshairs"></i>` },
    { name: "Memory", icon: `<i class="fa-solid fa-memory"></i>` },
    { name: "Exploit", icon: `<i class="fa-solid fa-bug"></i>` },
    { name: "Chams", icon: `<i class="fa-solid fa-palette"></i>` },
    { name: "Esp", icon: `<i class="fa-solid fa-eye"></i>` },
    { name: "Configs", icon: `<i class="fa-solid fa-gear"></i>` }
  ];

  const RISK_ICON = `<span class="imgui-risk" title="Risk"><i class="fa-solid fa-triangle-exclamation"></i></span>`;
  const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg>`;

  function el(tag, cls, html) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function checkbox(label, checked, onChange, needsRerender = false) {
    let current = checked;
    const row = el(
      "div",
      `imgui-check${current ? " checked" : ""}`,
      `<span>${label}</span><span class="imgui-check-box"><span class="imgui-check-fill"></span>${CHECK_SVG}</span>`
    );
    row.addEventListener("click", () => {
      current = !current;
      row.classList.toggle("checked", current);
      if (needsRerender) {
        setTimeout(() => onChange(current), 180);
      } else {
        onChange(current);
      }
    });
    return row;
  }

  function button(label, onClick) {
    const b = el("button", "imgui-btn", label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  function combo(label, options, value, onChange) {
    const wrap = el("div", "imgui-field");
    wrap.appendChild(el("span", "", label));

    const box = el("div", "imgui-combo");
    const btn = el("button", "imgui-combo-btn", `<span>${options[value] || options[0]}</span><i class="fa-solid fa-caret-down"></i>`);
    btn.type = "button";

    const popup = el("div", "imgui-combo-popup");
    options.forEach((opt, i) => {
      const item = el("button", `imgui-combo-item${i === value ? " selected" : ""}`, opt);
      item.type = "button";
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        box.classList.remove("open");
        onChange(i);
      });
      popup.appendChild(item);
    });

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".imgui-combo.open").forEach((other) => {
        if (other !== box) other.classList.remove("open");
      });
      box.classList.toggle("open");
    });

    box.appendChild(btn);
    box.appendChild(popup);
    wrap.appendChild(box);
    return wrap;
  }

  function keybind(label, keyName, onChange) {
    const wrap = el("div", "imgui-field");
    wrap.appendChild(el("span", "", label));
    const btn = el("button", "imgui-keybind", keyName);
    btn.type = "button";
    btn.addEventListener("click", () => {
      btn.classList.add("listening");
      btn.textContent = "...";
      const onKey = (e) => {
        e.preventDefault();
        window.removeEventListener("keydown", onKey, true);
        onChange(e.key.length === 1 ? e.key.toUpperCase() : e.code.replace("Key", "").toUpperCase());
      };
      window.addEventListener("keydown", onKey, true);
    });
    wrap.appendChild(btn);
    return wrap;
  }

  function slider(label, min, max, step, val, unit, onChange) {
    const wrap = el("div", "imgui-slider-wrap");
    const head = el("div", "imgui-slider-label");
    const valSpan = el("span", "", `${val}${unit}`);
    head.appendChild(el("span", "", label));
    head.appendChild(valSpan);
    const input = document.createElement("input");
    input.type = "range";
    input.className = "imgui-slider";
    input.min = min;
    input.max = max;
    input.step = step;
    input.value = val;
    input.addEventListener("input", () => {
      const v = Number(input.value);
      valSpan.textContent = `${v}${unit}`;
      onChange(v, false);
    });
    wrap.appendChild(head);
    wrap.appendChild(input);
    return wrap;
  }

  function card(title, risk, children) {
    const c = el("div", "imgui-card");
    const head = el("div", "imgui-card-head", `<span class="imgui-card-title">${title}</span>${risk ? RISK_ICON : ""}`);
    const body = el("div", "imgui-card-body");
    children.forEach((ch) => ch && body.appendChild(ch));
    c.appendChild(head);
    c.appendChild(body);
    return c;
  }

  function render() {
    root.innerHTML = "";
    const win = el("div", "imgui-window");

    // Sidebar
    const sb = el("div", "imgui-sidebar");
    const tabsEl = el("div", "imgui-tabs");
    TABS.forEach((t, idx) => {
      const btn = el(
        "button",
        `imgui-tab${state.tab === idx ? " active" : ""}`,
        `<span class="imgui-tab-icon">${t.icon}</span><span class="imgui-tab-label">${t.name}</span>`
      );
      btn.type = "button";
      btn.addEventListener("click", () => {
        state.tab = idx;
        window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
      });
      tabsEl.appendChild(btn);
    });

    const sbFooter = el("div", "imgui-sb-footer", `
      <span class="imgui-sb-avatar-wrap">
        <span class="imgui-sb-avatar">
          <i class="fa-solid fa-user"></i>
        </span>
      </span>
      <span class="imgui-sb-user">
        <span class="imgui-sb-name">souza</span>
        <span class="imgui-sb-role">User</span>
      </span>
    `);

    sb.appendChild(tabsEl);
    sb.appendChild(sbFooter);

    // Main
    const main = el("div", "imgui-main");
    const topbar = el("div", "imgui-topbar", `
      <span class="imgui-sun" title="Drag window from topbar">
        <i class="fa-solid fa-sun"></i>
      </span>
    `);

    const content = el("div", "imgui-content");

    if (state.tab === 0) {
      const aimLeft = [
        button(state.aim.loading ? "Loading..." : (state.aim.loaded ? "Unload Aim" : "Load Aim"), () => {
          if (!state.aim.loaded && !state.aim.loading) {
            state.aim.loading = true;
            window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
            setTimeout(() => {
              state.aim.loading = false;
              state.aim.loaded = true;
              window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
            }, 450);
          } else if (state.aim.loaded) {
            state.aim.loaded = false;
            state.aim.mode = 0;
            window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
          }
        })
      ];
      if (state.aim.loaded) {
        aimLeft.push(combo("Mode", ["None", "Rage", "Legit"], state.aim.mode, (v) => { state.aim.mode = v; render(); }));
        if (state.aim.mode === 1) aimLeft.push(checkbox("Enabled Rage", state.aim.enabledRage, (v) => { state.aim.enabledRage = v; render(); }));
        if (state.aim.mode === 2) aimLeft.push(checkbox("Enabled Legit", state.aim.enabledLegit, (v) => { state.aim.enabledLegit = v; render(); }));
        if (state.aim.mode !== 0) {
          aimLeft.push(checkbox("Enable Keybind", state.aim.enableKb, (v) => { state.aim.enableKb = v; render(); }, true));
          if (state.aim.enableKb) {
            aimLeft.push(keybind("Keybind", state.aim.kbKey, (k) => { state.aim.kbKey = k; render(); }));
            aimLeft.push(combo("Mode", ["Hold", "Toggle"], state.aim.kbMode, (v) => { state.aim.kbMode = v; render(); }));
          }
        }
      }
      content.appendChild(card("Aim", false, aimLeft));
      content.appendChild(card("Others", false, [
        checkbox("Hs Neck", state.aim.neck, (v) => { state.aim.neck = v; render(); }),
        checkbox("Precision", state.aim.precision, (v) => { state.aim.precision = v; render(); }),
        checkbox("Scope 2x", state.aim.scope2x, (v) => { state.aim.scope2x = v; render(); })
      ]));
    } else if (state.tab === 1) {
      content.appendChild(card("General", false, [
        checkbox("Aimbot", state.memory.enable, (v) => { state.memory.enable = v; render(); })
      ]));
      content.appendChild(card("Config", state.memory.type !== 0, [
        combo("Type", ["Safe", "Memory"], state.memory.type, (v) => { state.memory.type = v; render(); }),
        keybind("Bind", state.memory.bind, (k) => { state.memory.bind = k; render(); }),
        checkbox("Ignore Knocked", state.memory.ignoreKnocked, (v) => { state.memory.ignoreKnocked = v; render(); }),
        checkbox("Ignore Bots", state.memory.ignoreBots, (v) => { state.memory.ignoreBots = v; render(); }),
        slider("Max Distance", 10, 500, 5, state.memory.maxDist, "m", (v) => { state.memory.maxDist = v; }),
        slider("Smoothing", 0, 500, 5, state.memory.smoothing, "ms", (v) => { state.memory.smoothing = v; })
      ]));
    } else if (state.tab === 2) {
      const expLeft = [
        checkbox("No Recoil", state.exploit.noRecoil, (v) => { state.exploit.noRecoil = v; render(); }, true)
      ];
      if (state.exploit.noRecoil) {
        const sub = el("div", "imgui-sub");
        sub.appendChild(slider("Recoil", 0, 100, 1, state.exploit.recoilStr, "%", (v) => { state.exploit.recoilStr = v; }));
        expLeft.push(sub);
      }
      expLeft.push(checkbox("Weapon Attributes", state.exploit.weaponAttr, (v) => { state.exploit.weaponAttr = v; render(); }, true));
      if (state.exploit.weaponAttr) {
        const sub = el("div", "imgui-sub");
        sub.appendChild(combo("Level", ["Lv 1", "Lv 2", "Lv 3", "Lv 4"], state.exploit.weaponLvl, (v) => { state.exploit.weaponLvl = v; render(); }));
        expLeft.push(sub);
      }
      expLeft.push(checkbox("Fast Reload", state.exploit.fastReload, (v) => { state.exploit.fastReload = v; }));
      expLeft.push(checkbox("Speed Boost", state.exploit.speedBoost, (v) => { state.exploit.speedBoost = v; }));
      expLeft.push(checkbox("Spin Bot", state.exploit.spinBot, (v) => { state.exploit.spinBot = v; render(); }, true));
      if (state.exploit.spinBot) {
        const sub = el("div", "imgui-sub");
        sub.appendChild(slider("Speed", 1, 100, 1, state.exploit.spinSpeed, "", (v) => { state.exploit.spinSpeed = v; }));
        expLeft.push(sub);
      }
      expLeft.push(checkbox("Fast Medkit", state.exploit.fastMedkit, (v) => { state.exploit.fastMedkit = v; render(); }));
      expLeft.push(checkbox("Remove Fire Delay", state.exploit.removeFireDelay, (v) => { state.exploit.removeFireDelay = v; render(); }));
      expLeft.push(checkbox("Max Damage", state.exploit.maxDamage, (v) => { state.exploit.maxDamage = v; render(); }));

      content.appendChild(card("Exploit", false, expLeft));
      content.appendChild(card("Silent", true, [
        checkbox("Silent Aim", state.exploit.silentAim, (v) => { state.exploit.silentAim = v; render(); }),
        keybind("Silent Bind", state.exploit.silentBind, (k) => { state.exploit.silentBind = k; render(); }),
        checkbox("Silent Ignore Bots", state.exploit.silentIgnoreBots, (v) => { state.exploit.silentIgnoreBots = v; render(); }),
        checkbox("Draw Silent Fov", state.exploit.drawSilentFov, (v) => { state.exploit.drawSilentFov = v; render(); }),
        combo("HitBox", ["Head", "Neck", "Hip"], state.exploit.silentHitbox, (v) => { state.exploit.silentHitbox = v; render(); }),
        slider("Silent Fov", 10, 500, 5, state.exploit.silentFov, "", (v) => { state.exploit.silentFov = v; })
      ]));
    } else if (state.tab === 3) {
      content.appendChild(card("Chams", false, [
        button(state.chams.loading ? "Loading..." : (state.chams.loaded ? "Unload Chams" : "Load Chams"), () => {
          if (!state.chams.loaded && !state.chams.loading) {
            state.chams.loading = true;
            window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
            setTimeout(() => { state.chams.loading = false; state.chams.loaded = true; state.chams.enable = true; render(); }, 550);
          } else if (state.chams.loaded) {
            state.chams.loaded = false; state.chams.enable = false; render();
          }
        }),
        checkbox("Enable Chams", state.chams.enable, (v) => { state.chams.enable = v; render(); })
      ]));
      content.appendChild(card("Misc", false, [
        checkbox("Antena M", state.chams.antenaM, (v) => { state.chams.antenaM = v; render(); }),
        checkbox("Antena F", state.chams.antenaF, (v) => { state.chams.antenaF = v; render(); })
      ]));
    } else if (state.tab === 4) {
      content.appendChild(card("Esp", false, [
        checkbox("Enable Esp", state.esp.enable, (v) => { state.esp.enable = v; render(); }),
        checkbox("Lines", state.esp.lines, (v) => { state.esp.lines = v; render(); }),
        checkbox("Box", state.esp.box, (v) => { state.esp.box = v; render(); }),
        checkbox("FilledBox", state.esp.filledBox, (v) => { state.esp.filledBox = v; render(); }),
        checkbox("Name", state.esp.name, (v) => { state.esp.name = v; render(); }),
        checkbox("Health Bar", state.esp.healthBar, (v) => { state.esp.healthBar = v; render(); }),
        checkbox("Distance", state.esp.distance, (v) => { state.esp.distance = v; render(); }),
        checkbox("Skeleton", state.esp.skeleton, (v) => { state.esp.skeleton = v; render(); }),
        checkbox("Weapon Icon", state.esp.weaponIcon, (v) => { state.esp.weaponIcon = v; render(); })
      ]));
      content.appendChild(card("Misc", false, [
        checkbox("Second Monitor", state.esp.secondMonitor, (v) => { state.esp.secondMonitor = v; render(); }),
        checkbox("Webcam Mode", state.esp.webcamMode, (v) => { state.esp.webcamMode = v; render(); }),
        slider("Max Distance", 10, 500, 5, state.esp.maxDist, "m", (v) => { state.esp.maxDist = v; }),
        button(state.esp.loading ? "Loading..." : (state.esp.loaded ? "Unload Esp" : "Load Esp"), () => {
          if (!state.esp.loaded && !state.esp.loading) {
            state.esp.loading = true;
            window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
            setTimeout(() => { state.esp.loading = false; state.esp.loaded = true; state.esp.enable = true; render(); }, 550);
          } else if (state.esp.loaded) {
            state.esp.loaded = false; state.esp.enable = false; render();
          }
        })
      ]));
    } else if (state.tab === 5) {
      content.appendChild(card("Settings", false, [
        checkbox("Top Most", state.configs.topMost, (v) => { state.configs.topMost = v; render(); }),
        combo("Stream Mode", ["None", "Normal", "SS"], state.configs.streamMode, (v) => { state.configs.streamMode = v; render(); })
      ]));
      const bypassItems = [
        button(
          state.configs.connectStatus === "connected" ? "Connected" :
          state.configs.connectStatus === "connecting" ? "Connecting..." : "Connect",
          () => {
            if (state.configs.connectStatus === "idle") {
              state.configs.connectStatus = "connecting";
              window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
              setTimeout(() => { state.configs.connectStatus = "connected"; render(); }, 650);
            }
          }
        )
      ];
      if (state.configs.connectStatus === "connected") {
        bypassItems.push(el("span", "imgui-status-msg", "Ready · session active"));
      }
      bypassItems.push(button("Cleaner Bypass", () => {
        state.configs.cleanerMsg = "Cleaned traces";
        window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
        setTimeout(() => { state.configs.cleanerMsg = ""; render(); }, 1800);
      }));
      if (state.configs.cleanerMsg) {
        bypassItems.push(el("span", "imgui-status-msg", state.configs.cleanerMsg));
      }
      bypassItems.push(button("Exit", () => {
        root.style.opacity = "0.25";
        setTimeout(() => { root.style.opacity = "1"; }, 400);
      }));
      content.appendChild(card("Bypass", false, bypassItems));
    }

    main.appendChild(topbar);
    main.appendChild(content);
    win.appendChild(sb);
    win.appendChild(main);
    root.appendChild(win);
  }

  window.addEventListener("click", () => {
    document.querySelectorAll(".imgui-combo.open").forEach((b) => b.classList.remove("open"));
  });

  render();
})();
