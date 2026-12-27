document.addEventListener("DOMContentLoaded", () => {
  const data = window.CONVERGENCE_DATA;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  // 1. Server IP & Discord Setup
  const ipLabel = document.getElementById("serverIpLabel");
  const copyIpBtn = document.getElementById("copyIpBtn");
  const discordBtn = document.getElementById("discordLinkBtn");
  if (ipLabel) ipLabel.textContent = `SERVER: ${data.serverIp}`;
  if (discordBtn && data.discordInvite && data.discordInvite !== "#") {
    discordBtn.href = data.discordInvite;
    discordBtn.textContent = "JOIN DISCORD COMMS";
  }
  if (copyIpBtn) {
    copyIpBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(data.serverIp);
      ipLabel.textContent = "COPIED TO CLIPBOARD!";
      setTimeout(() => (ipLabel.textContent = `SERVER: ${data.serverIp}`), 1800);
    });
  }

  // 2. Main Tab Navigation & Mobile Dropdown
  const topNav = document.getElementById("topNav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenuLabel = document.getElementById("mobileMenuLabel");
  const navBtns = document.querySelectorAll(".nav-btn");
  const panels = document.querySelectorAll(".tab-panel");

  function setMobileMenuOpen(open) {
    if (!topNav || !mobileMenuBtn) return;
    topNav.classList.toggle("menu-open", open);
    mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (mobileMenuLabel) mobileMenuLabel.textContent = open ? "CLOSE" : "MENU";
  }

  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = topNav?.classList.contains("menu-open");
    setMobileMenuOpen(!isOpen);
  });

  function switchTab(tabId) {
    navBtns.forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
    panels.forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
    setMobileMenuOpen(false);
    if (tabId === "manual") showManualOverview();
  }
  navBtns.forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  document.querySelectorAll("[data-jump]").forEach(node => {
    node.addEventListener("click", () => switchTab(node.dataset.jump));
  });
  document.querySelectorAll("[data-jump-dossier]").forEach(node => {
    node.addEventListener("click", () => {
      switchTab("manual");
      openDossier(node.dataset.jumpDossier);
    });
  });
  // 3. Interactive Planet Map & Admin Pin Picker
  const markersLayer = document.getElementById("mapMarkersLayer");
  const mapStage = document.getElementById("mapStage");
  const pinPickerToggle = document.getElementById("pinPickerToggle");
  const pickerReadout = document.getElementById("pickerReadout");

  if (markersLayer && Array.isArray(data.mapMarkers)) {
    data.mapMarkers.forEach(m => {
      const pin = el("div", "map-pin");
      pin.style.left = `${m.xPct}%`;
      pin.style.top = `${m.yPct}%`;
      const card = el("div", "pin-card");
      const thumb = el("img", "pin-thumb");
      thumb.src = m.thumb;
      thumb.alt = m.name;
      thumb.onerror = () => { thumb.style.display = "none"; };
      card.appendChild(thumb);
      card.appendChild(el("div", "pin-card-tag", m.tag));
      card.appendChild(el("h4", "", m.name.toUpperCase()));
      card.appendChild(el("p", "", m.desc));
      pin.appendChild(card);
      pin.appendChild(el("div", "pin-dot"));
      pin.appendChild(el("div", "pin-label", m.name));
      markersLayer.appendChild(pin);
    });
  }

  if (mapStage && pinPickerToggle) {
    mapStage.addEventListener("click", e => {
      if (!pinPickerToggle.checked) return;
      const rect = mapStage.getBoundingClientRect();
      const xPct = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
      const yPct = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
      const snippet = `xPct: ${xPct}, yPct: ${yPct}`;
      navigator.clipboard?.writeText(snippet);
      pickerReadout.textContent = `COPIED: ${snippet}`;
    });
  }

  // 4. Live Thermal Heat Simulator
  const hlInputs = ["hlGridScale", "hlMass", "hlElec", "hlSmallH2", "hlLargeH2", "hlVents", "hlCoolActive", "hlWepGat", "hlWepAss", "hlWepArt", "hlWepRail"];
  function recalcHeat() {
    const scaleEl = document.getElementById("hlGridScale");
    if (!scaleEl) return;
    const scaleKey = scaleEl.value === "Large" ? "large" : "small";
    const sc = data.heatConfig[scaleKey];
    const mass = parseFloat(document.getElementById("hlMass").value) || 1000;
    const elecMw = parseFloat(document.getElementById("hlElec").value) || 0;
    const sH2 = parseInt(document.getElementById("hlSmallH2").value, 10) || 0;
    const lH2 = parseInt(document.getElementById("hlLargeH2").value, 10) || 0;
    const vents = parseInt(document.getElementById("hlVents").value, 10) || 0;
    const coolOn = document.getElementById("hlCoolActive").value === "1";

    const wGat = parseInt(document.getElementById("hlWepGat").value, 10) || 0;
    const wAss = parseInt(document.getElementById("hlWepAss").value, 10) || 0;
    const wArt = parseInt(document.getElementById("hlWepArt").value, 10) || 0;
    const wRail = parseInt(document.getElementById("hlWepRail").value, 10) || 0;

    document.getElementById("hlMassVal").textContent = `${mass.toLocaleString()} kg`;
    document.getElementById("hlElecVal").textContent = `${elecMw.toFixed(1)} MW`;

    const maxCap = mass * sc.capMult;
    const passiveCool = (maxCap * sc.passivePctMin) / 60;
    const activeCool = coolOn ? (vents * sc.ventCool) : 0;
    const totalCool = passiveCool + activeCool;

    const hydroMw = (sH2 * sc.smallH2Mw) + (lH2 * sc.largeH2Mw);
    const powerHeat = (elecMw + hydroMw) * sc.heatPerMw;

    const wh = data.heatConfig.weaponHeatPerSec;
    const rawWepHeat = (wGat * wh.gatling) + (wAss * wh.assault) + (wArt * wh.artillery) + (wRail * wh.railgun);
    const coldXferLimit = mass * sc.coldXferKg;
    const xferRatio = coldXferLimit > 0 ? (rawWepHeat / coldXferLimit) : 0;
    const effWepHeat = xferRatio > 1 ? rawWepHeat * Math.min(2.0, xferRatio) : rawWepHeat;
    const netHeat = (powerHeat + effWepHeat) - totalCool;

    document.getElementById("outNetHeat").textContent = `${netHeat >= 0 ? "+" : ""}${Math.round(netHeat).toLocaleString()} /s`;
    document.getElementById("outCoolBreakdown").textContent = `Passive: -${passiveCool.toFixed(1)}/s | Vents: -${activeCool.toFixed(0)}/s | Power/Thrust: +${powerHeat.toFixed(0)}/s`;
    document.getElementById("barNetHeat").style.width = `${Math.min(100, Math.max(5, ((powerHeat + effWepHeat) / Math.max(100, totalCool * 2)) * 100))}%`;

    document.getElementById("outCapTotal").textContent = `${Math.round(maxCap).toLocaleString()} HU`;
    if (netHeat <= 0) {
      document.getElementById("outTimeToOverheat").textContent = "SUSTAINED FIRE: INDEFINITE (COOLING SURPLUS)";
      document.getElementById("barOverheat").style.width = "18%";
    } else {
      const sec = maxCap / netHeat;
      document.getElementById("outTimeToOverheat").textContent = `TIME TO 100% OVERHEAT: ${sec.toFixed(1)} SECONDS`;
      document.getElementById("barOverheat").style.width = `${Math.min(100, Math.max(20, (60 / Math.max(1, sec)) * 100))}%`;
    }

    document.getElementById("outXferStatus").textContent = `${Math.round(rawWepHeat).toLocaleString()} / ${Math.round(coldXferLimit).toLocaleString()} /s`;
    document.getElementById("barXfer").style.width = `${Math.min(100, (xferRatio / 2.0) * 100)}%`;
    document.getElementById("outXferDetail").textContent = xferRatio >= 2.0
      ? "LOCKOUT WARNING: Weapon transfer rate exceeds 200% overload!"
      : (xferRatio > 1.0 ? `OVERLOAD PENALTY (${(xferRatio * 100).toFixed(0)}%): Heat multiplier active` : "NOMINAL: Weapon capacitors unlocked");
  }
  hlInputs.forEach(id => document.getElementById(id)?.addEventListener("input", recalcHeat));
  recalcHeat();
  // 5. 6-Axis Hull Balance Hexagon
  function createHexBalancerNode() {
    const box = el("div", "dossier-visual-box");
    box.appendChild(el("h4", "", "// INTERACTIVE 6-AXIS HULL BALANCE HEXAGON (DRAG SLIDERS OR CLICK PRESETS)"));

    const grid = el("div", "hex-sim-grid");
    const canvasWrap = el("div", "hex-canvas-wrap");
    const svgNs = "http://www." + "w3.org/2000/svg";
    const svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("viewBox", "0 0 360 310");
    svg.setAttribute("width", "100%");
    svg.style.maxWidth = "380px";

    const cx = 180, cy = 155, maxR = 105;
    const labels = [
      ["FIREPOWER", 180, 26],
      ["PROTECTION", 295, 86],
      ["THERMAL CAP", 295, 232],
      ["ENERGY ECON", 180, 294],
      ["SPEED & AGILITY", 65, 232],
      ["VENT COOLING", 65, 86]
    ];

    [0.33, 0.66, 1.0].forEach(ring => {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const ang = (-Math.PI / 2) + (i * Math.PI / 3);
        pts.push(`${(cx + Math.cos(ang) * maxR * ring).toFixed(1)},${(cy + Math.sin(ang) * maxR * ring).toFixed(1)}`);
      }
      const p = document.createElementNS(svgNs, "polygon");
      p.setAttribute("points", pts.join(" "));
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", "#3a291e");
      p.setAttribute("stroke-width", "1");
      svg.appendChild(p);
    });

    for (let i = 0; i < 6; i++) {
      const ang = (-Math.PI / 2) + (i * Math.PI / 3);
      const line = document.createElementNS(svgNs, "line");
      line.setAttribute("x1", String(cx));
      line.setAttribute("y1", String(cy));
      line.setAttribute("x2", (cx + Math.cos(ang) * maxR).toFixed(1));
      line.setAttribute("y2", (cy + Math.sin(ang) * maxR).toFixed(1));
      line.setAttribute("stroke", "#3a291e");
      svg.appendChild(line);
    }

    const poly = document.createElementNS(svgNs, "polygon");
    poly.setAttribute("fill", "rgba(240, 136, 68, 0.28)");
    poly.setAttribute("stroke", "#5ce1e6");
    poly.setAttribute("stroke-width", "2.5");
    svg.appendChild(poly);

    labels.forEach(([txt, lx, ly]) => {
      const t = document.createElementNS(svgNs, "text");
      t.setAttribute("x", String(lx));
      t.setAttribute("y", String(ly));
      t.setAttribute("text-anchor", "middle");
      t.setAttribute("fill", "#ebe1d6");
      t.setAttribute("font-family", "JetBrains Mono");
      t.setAttribute("font-size", "10");
      t.textContent = txt;
      svg.appendChild(t);
    });

    canvasWrap.appendChild(svg);
    const presetRow = el("div", "preset-btn-row");
    canvasWrap.appendChild(presetRow);
    const ctrlCol = el("div");
    function makeSlider(lblText, initVal) {
      const row = el("div", "form-row");
      const lbl = el("label", "", lblText + ": ");
      const st = el("strong", "", `${initVal}%`);
      st.style.color = "var(--rift-cyan)";
      lbl.appendChild(st);
      const inp = el("input");
      inp.type = "range"; inp.min = "0"; inp.max = "100"; inp.value = String(initVal);
      row.appendChild(lbl); row.appendChild(inp); ctrlCol.appendChild(row);
      return { inp, st };
    }

    const wepCtrl = makeSlider("Weapon Damage Loadout", 45);
    const armCtrl = makeSlider("Protection & Armor Plating", 50);
    const propCtrl = makeSlider("Propulsion Tuning", 55);
    const modeRow = el("div", "form-row");
    modeRow.appendChild(el("label", "", "Chassis Drivetrain"));
    const modeSel = el("select");
    const optRover = el("option", "", "Wheeled Desert Rover (Zero Gravity MW)"); optRover.value = "rover";
    const optAir = el("option", "", "Airborne Thruster Hull (Hover Gravity Load)"); optAir.value = "air";
    modeSel.appendChild(optRover); modeSel.appendChild(optAir);
    modeRow.appendChild(modeSel); ctrlCol.appendChild(modeRow);

    const summaryBox = el("div", "rust-card");
    summaryBox.style.padding = "0.85rem";
    const verdictTitle = el("div", "info-highlight-title", "BALANCED FRONTIER RIG");
    const verdictDesc = el("p", "", "");
    verdictDesc.style.fontSize = "0.82rem"; verdictDesc.style.color = "var(--sand-text)"; verdictDesc.style.marginTop = "0.35rem";
    summaryBox.appendChild(verdictTitle); summaryBox.appendChild(verdictDesc);
    ctrlCol.appendChild(summaryBox);

    function clamp(v) { return Math.max(12, Math.min(100, v)); }

    function updateHex() {
      const w = parseFloat(wepCtrl.inp.value);
      const a = parseFloat(armCtrl.inp.value);
      const p = parseFloat(propCtrl.inp.value);
      const isRover = modeSel.value === "rover";

      wepCtrl.st.textContent = `${Math.round(w)}%`;
      armCtrl.st.textContent = `${Math.round(a)}%`;
      propCtrl.st.textContent = `${Math.round(p)}%`;

      const effectiveMass = (a * 0.65) + (w * 0.35);
      const firepower = clamp(15 + w * 0.85);
      const protection = clamp(15 + a * 0.85);
      const thermalCap = clamp(18 + effectiveMass * 0.82);
      const speedAgility = clamp(92 - effectiveMass * 0.58 + p * 0.42);
      const gravPenalty = isRover ? 0 : (14 + effectiveMass * 0.28);
      const energyEcon = clamp(95 - (w * 0.32) - (p * 0.34) - gravPenalty);
      const ventCooling = clamp(96 - (w * 0.38) - (p * 0.30) - gravPenalty);

      const vals = [firepower, protection, thermalCap, energyEcon, speedAgility, ventCooling];
      const pts = vals.map((val, idx) => {
        const ang = (-Math.PI / 2) + (idx * Math.PI / 3);
        const r = (val / 100) * maxR;
        return `${(cx + Math.cos(ang) * r).toFixed(1)},${(cy + Math.sin(ang) * r).toFixed(1)}`;
      });
      poly.setAttribute("points", pts.join(" "));

      if (!isRover && w > 75 && p > 70) {
        verdictTitle.style.color = "var(--danger-red)";
        verdictTitle.textContent = "WARNING: POWER & THERMAL STARVATION";
        verdictDesc.textContent = "High airborne propulsion + heavy weapons starves Heat Vents of spare MW. Switch to a Wheeled Rover or reduce propulsion burn.";
      } else if (isRover && w > 70 && a > 70) {
        verdictTitle.style.color = "var(--safe-green)";
        verdictTitle.textContent = "HEAVY DESERT CRAWLER (OPTIMAL)";
        verdictDesc.textContent = "Wheels eliminate hover MW drain, leaving huge spare power for Heat Vents while armor mass absorbs heavy turret heat.";
      } else if (speedAgility > 78) {
        verdictTitle.style.color = "var(--rift-cyan)";
        verdictTitle.textContent = "HIGH-G RIFT INTERCEPTOR";
        verdictDesc.textContent = "Light frame reaches high sprint speeds above 170 m/s, but low mass means a small Heat Capacity—use hit-and-run bursts.";
      } else {
        verdictTitle.style.color = "var(--rust-glow)";
        verdictTitle.textContent = "BALANCED FRONTIER RIG";
        verdictDesc.textContent = "Moderate armor mass supports sustained weapon transfer while keeping enough spare MW for active cooling.";
      }
    }

    const presets = [
      ["Heavy Rover", 85, 90, 35, "rover"],
      ["Rift Interceptor", 30, 20, 95, "air"],
      ["Atmo Gunship", 60, 55, 55, "air"],
      ["Overloaded Brick", 95, 85, 90, "air"]
    ];
    presets.forEach(([name, pw, pa, pp, pm]) => {
      const b = el("button", "preset-btn", name);
      b.addEventListener("click", () => {
        wepCtrl.inp.value = String(pw); armCtrl.inp.value = String(pa); propCtrl.inp.value = String(pp); modeSel.value = pm;
        updateHex();
      });
      presetRow.appendChild(b);
    });

    [wepCtrl.inp, armCtrl.inp, propCtrl.inp].forEach(i => i.addEventListener("input", updateHex));
    modeSel.addEventListener("change", updateHex);
    updateHex();

    grid.appendChild(canvasWrap); grid.appendChild(ctrlCol); box.appendChild(grid);
    return box;
  }
  // 6. Visual Range Envelope & Tactical Battlefield Comparator
  function computeDropoffScalar(dist, maxRange) {
    if (dist > maxRange) return 0;
    const ratio = dist / maxRange;
    const nominal = 0.75;
    if (ratio <= nominal) return 1.20 - ((ratio / nominal) * 0.20);
    return 1.00 - (((ratio - nominal) / (1.0 - nominal)) * 0.50);
  }

  function createDuelArenaNode(weapons, sharedDistSlider) {
    const arena = el("div", "duel-arena-stage");
    arena.appendChild(el("h4", "", "// TACTICAL RANGE ENVELOPE & WEAPON REACH COMPARATOR (0m - 3,000m SCALE)"));

    const topRow = el("div", "duel-controls-row");
    const leftCol = el("div");
    leftCol.appendChild(el("label", "", "LEFT SHIP WEAPON (CYAN CONE)"));
    const leftSel = el("select");
    weapons.forEach(w => {
      const o = el("option", "", `${w.name} (${w.range}m)`);
      o.value = w.id;
      if (w.id === "plasma-cannon") o.selected = true;
      leftSel.appendChild(o);
    });
    leftCol.appendChild(leftSel);

    const midCol = el("div");
    const midLbl = el("label", "", "SEPARATION DISTANCE: ");
    const midVal = el("strong", "", "1,200 m");
    midVal.style.color = "var(--rift-cyan)";
    midLbl.appendChild(midVal);
    const localSlider = el("input");
    localSlider.type = "range";
    localSlider.min = "0";
    localSlider.max = "3000";
    localSlider.step = "25";
    localSlider.value = sharedDistSlider.value;
    midCol.appendChild(midLbl);
    midCol.appendChild(localSlider);

    const rightCol = el("div");
    rightCol.appendChild(el("label", "", "RIGHT SHIP WEAPON (AMBER CONE)"));
    const rightSel = el("select");
    weapons.forEach(w => {
      const o = el("option", "", `${w.name} (${w.range}m)`);
      o.value = w.id;
      if (w.id === "heavy-artillery") o.selected = true;
      rightSel.appendChild(o);
    });
    rightCol.appendChild(rightSel);

    const fireBtn = el("button", "btn-primary", "TEST ENGAGEMENT");
    fireBtn.style.padding = "0.52rem 0.95rem";
    topRow.appendChild(leftCol); topRow.appendChild(midCol); topRow.appendChild(rightCol); topRow.appendChild(fireBtn);
    arena.appendChild(topRow);

    const svgNs = "http://www." + "w3.org/2000/svg";
    const svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("viewBox", "0 0 760 205");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "205");

    const x0 = 60, xMax = 700, spanW = xMax - x0;
    const rangeTicks = new Array(0, 750, 1500, 2250, 3000);
    rangeTicks.forEach(m => {
      const gx = x0 + (m / 3000) * spanW;
      const gl = document.createElementNS(svgNs, "line");
      gl.setAttribute("x1", String(gx)); gl.setAttribute("y1", "36");
      gl.setAttribute("x2", String(gx)); gl.setAttribute("y2", "168");
      gl.setAttribute("stroke", "#2c2119"); gl.setAttribute("stroke-dasharray", "3 3");
      svg.appendChild(gl);

      const gt = document.createElementNS(svgNs, "text");
      gt.setAttribute("x", String(gx)); gt.setAttribute("y", "184");
      gt.setAttribute("text-anchor", "middle"); gt.setAttribute("fill", "#9e9183");
      gt.setAttribute("font-family", "JetBrains Mono"); gt.setAttribute("font-size", "9");
      gt.textContent = `${m}m`;
      svg.appendChild(gt);
    });
    const coneL = document.createElementNS(svgNs, "polygon");
    coneL.setAttribute("fill", "rgba(92, 225, 230, 0.16)");
    coneL.setAttribute("stroke", "#5ce1e6"); coneL.setAttribute("stroke-dasharray", "4 3");
    svg.appendChild(coneL);

    const pbL = document.createElementNS(svgNs, "polygon");
    pbL.setAttribute("fill", "rgba(92, 225, 230, 0.28)");
    svg.appendChild(pbL);

    const coneR = document.createElementNS(svgNs, "polygon");
    coneR.setAttribute("fill", "rgba(240, 136, 68, 0.16)");
    coneR.setAttribute("stroke", "#f08844"); coneR.setAttribute("stroke-dasharray", "4 3");
    svg.appendChild(coneR);

    const pbR = document.createElementNS(svgNs, "polygon");
    pbR.setAttribute("fill", "rgba(240, 136, 68, 0.28)");
    svg.appendChild(pbR);

    const leftShip = document.createElementNS(svgNs, "polygon");
    leftShip.setAttribute("points", `${x0 - 24},62 ${x0 + 14},74 ${x0 - 24},86 ${x0 - 14},74`);
    leftShip.setAttribute("fill", "#5ce1e6");
    svg.appendChild(leftShip);

    const rightShip = document.createElementNS(svgNs, "polygon");
    svg.appendChild(rightShip);

    const shotL = document.createElementNS(svgNs, "line");
    shotL.setAttribute("stroke", "#5ce1e6"); shotL.setAttribute("stroke-width", "3");
    svg.appendChild(shotL);

    const shotR = document.createElementNS(svgNs, "line");
    shotR.setAttribute("stroke", "#f08844"); shotR.setAttribute("stroke-width", "3");
    svg.appendChild(shotR);

    function makeSvgTxt(x, y, anchor, fill, size) {
      const t = document.createElementNS(svgNs, "text");
      t.setAttribute("x", String(x)); t.setAttribute("y", String(y));
      t.setAttribute("text-anchor", anchor); t.setAttribute("fill", fill);
      t.setAttribute("font-family", "JetBrains Mono"); t.setAttribute("font-size", String(size));
      svg.appendChild(t); return t;
    }

    const txtLeftTop = makeSvgTxt(x0 - 24, 18, "start", "#5ce1e6", 11);
    const txtRightTop = makeSvgTxt(xMax + 24, 18, "end", "#f08844", 11);
    const txtBanner = makeSvgTxt(380, 199, "middle", "#ebe1d6", 11);
    arena.appendChild(svg);

    function refreshDuel(pulse) {
      const dist = parseFloat(localSlider.value) || 0;
      midVal.textContent = `${dist.toLocaleString()} m`;
      const wL = weapons.find(x => x.id === leftSel.value) || weapons.at(0);
      const wR = weapons.find(x => x.id === rightSel.value) || weapons.at(0);

      const rx = x0 + (dist / 3000) * spanW;
      rightShip.setAttribute("points", `${rx + 24},118 ${rx - 14},130 ${rx + 24},142 ${rx + 14},130`);

      const reachL = x0 + (wL.range / 3000) * spanW;
      const pbEndL = x0 + ((wL.range * 0.75) / 3000) * spanW;
      coneL.setAttribute("points", `${x0},74 ${reachL},44 ${reachL},104`);
      pbL.setAttribute("points", `${x0},74 ${pbEndL},65 ${pbEndL},83`);

      const reachR = rx - (wR.range / 3000) * spanW;
      const pbEndR = rx - ((wR.range * 0.75) / 3000) * spanW;
      coneR.setAttribute("points", `${rx},130 ${reachR},100 ${reachR},160`);
      pbR.setAttribute("points", `${rx},130 ${pbEndR},121 ${pbEndR},139`);

      const scL = computeDropoffScalar(dist, wL.range);
      const scR = computeDropoffScalar(dist, wR.range);
      const dpsL = Math.round(wL.baseDps * scL);
      const dpsR = Math.round(wR.baseDps * scR);

      shotL.setAttribute("x1", String(x0 + 14)); shotL.setAttribute("y1", "74");
      shotL.setAttribute("x2", String(scL > 0 ? rx : reachL)); shotL.setAttribute("y2", scL > 0 ? "130" : "74");
      shotL.setAttribute("stroke-dasharray", scL > 0 ? "none" : "4 4");

      shotR.setAttribute("x1", String(rx - 14)); shotR.setAttribute("y1", "130");
      shotR.setAttribute("x2", String(scR > 0 ? x0 : reachR)); shotR.setAttribute("y2", scR > 0 ? "74" : "130");
      shotR.setAttribute("stroke-dasharray", scR > 0 ? "none" : "4 4");

      txtLeftTop.textContent = scL > 0 ? `LEFT (${wL.range}m): ${scL.toFixed(2)}x -> ${dpsL.toLocaleString()} DPS` : `LEFT (${wL.range}m): OUT OF RANGE`;
      txtRightTop.textContent = scR > 0 ? `RIGHT (${wR.range}m): ${scR.toFixed(2)}x -> ${dpsR.toLocaleString()} DPS` : `RIGHT (${wR.range}m): OUT OF RANGE`;

      if (scL === 0 && scR > 0) txtBanner.textContent = `RANGE ADVANTAGE: RIGHT SHIP HITS UNCONTESTED AT ${dist}m!`;
      else if (scR === 0 && scL > 0) txtBanner.textContent = `RANGE ADVANTAGE: LEFT SHIP HITS UNCONTESTED AT ${dist}m!`;
      else if (scL === 0 && scR === 0) txtBanner.textContent = `BOTH WEAPONS OUT OF RANGE AT ${dist}m — CLOSE DISTANCE!`;
      else txtBanner.textContent = `BOTH IN RANGE AT ${dist}m: LEFT ${dpsL.toLocaleString()} DPS vs RIGHT ${dpsR.toLocaleString()} DPS`;

      if (pulse) {
        shotL.setAttribute("stroke-width", "5.5"); shotR.setAttribute("stroke-width", "5.5");
        setTimeout(() => { shotL.setAttribute("stroke-width", "2.5"); shotR.setAttribute("stroke-width", "2.5"); }, 300);
      }
    }

    localSlider.addEventListener("input", () => { sharedDistSlider.value = localSlider.value; sharedDistSlider.dispatchEvent(new Event("input")); });
    sharedDistSlider.addEventListener("input", () => { localSlider.value = sharedDistSlider.value; refreshDuel(false); });
    leftSel.addEventListener("change", () => refreshDuel(true));
    rightSel.addEventListener("change", () => refreshDuel(true));
    fireBtn.addEventListener("click", () => refreshDuel(true));
    refreshDuel(false);
    return arena;
  }
  function createBallisticsVisualizerNode() {
    const box = el("div", "dossier-visual-box");
    const weapons = data.weaponsDatabase || [];
    const controls = el("div", "ballistics-controls");
    const distWrap = el("div");
    const distLbl = el("label", "", "LOADOUT CONFIGURATOR RANGE: ");
    const distStrong = el("strong", "", "1,200 m");
    distStrong.style.color = "var(--rift-cyan)";
    distLbl.appendChild(distStrong);
    const distSlider = el("input");
    distSlider.type = "range"; distSlider.min = "0"; distSlider.max = "3000"; distSlider.step = "25"; distSlider.value = "1200";
    distWrap.appendChild(distLbl); distWrap.appendChild(distSlider);

    box.appendChild(createDuelArenaNode(weapons, distSlider));
    box.appendChild(el("h4", "", "// FULL 11-WEAPON LOADOUT & THERMAL CAPACITOR CONFIGURATOR"));

    const scaleWrap = el("div");
    scaleWrap.appendChild(el("label", "", "TEST HULL SCALE"));
    const hullScaleEl = el("select");
    const optLarge = el("option", "", "Large Grid (0.017 Xfer/kg)"); optLarge.value = "Large";
    const optSmall = el("option", "", "Small Grid (0.025 Xfer/kg)"); optSmall.value = "Small";
    hullScaleEl.appendChild(optLarge); hullScaleEl.appendChild(optSmall);
    scaleWrap.appendChild(hullScaleEl);

    const massWrap = el("div");
    massWrap.appendChild(el("label", "", "TEST HULL DRY MASS (KG)"));
    const hullMassEl = el("input");
    hullMassEl.type = "number"; hullMassEl.min = "5000"; hullMassEl.max = "10000000"; hullMassEl.step = "25000"; hullMassEl.value = "350000";
    massWrap.appendChild(hullMassEl);

    controls.appendChild(distWrap); controls.appendChild(scaleWrap); controls.appendChild(massWrap);
    box.appendChild(controls);

    const listWrap = el("div", "wep-stack-list");
    const rowRefs = [];
    weapons.forEach(w => {
      const row = el("div", "wep-stack-row");
      const nameCol = el("div", "wep-name-col");
      nameCol.appendChild(el("strong", "", w.name));
      nameCol.appendChild(el("span", "", `${w.range.toLocaleString()}m • ${w.speed} • ${w.spread}`));
      const barWrap = el("div", "range-bar-wrap");
      const rFill = el("div", "range-bar-fill");
      rFill.style.width = `${Math.min(100, (w.range / 3000) * 100).toFixed(1)}%`;
      const rCurs = el("div", "range-cursor-line");
      const rTxt = el("div", "range-bar-text");
      barWrap.appendChild(rFill); barWrap.appendChild(rCurs); barWrap.appendChild(rTxt);
      const rDps = el("div", "wep-dps-col");
      const qtyInput = el("input", "wep-qty-input");
      qtyInput.type = "number"; qtyInput.min = "0"; qtyInput.max = "40"; qtyInput.value = String(w.defaultQty || 0);
      row.appendChild(nameCol); row.appendChild(barWrap); row.appendChild(rDps); row.appendChild(qtyInput);
      listWrap.appendChild(row);
      rowRefs.push({ w, rFill, rCurs, rTxt, rDps, qtyInput });
    });
    box.appendChild(listWrap);
    const summary = el("div", "loadout-summary-strip");
    function makeKpi(labelText, initVal, color) {
      const k = el("div", "ls-kpi"); k.appendChild(el("small", "", labelText));
      const st = el("strong", "", initVal); if (color) st.style.color = color;
      k.appendChild(st); summary.appendChild(k); return st;
    }
    const totDpsEl = makeKpi("LOADOUT SCALED DPS AT RANGE", "0 DPS");
    const totAlphaEl = makeKpi("LOADOUT ALPHA VOLLEY AT RANGE", "0 DMG");
    const totHeatEl = makeKpi("TOTAL WEAPON HEAT OUTPUT", "0 HU/s");
    const xferPctEl = makeKpi("HULL CAPACITOR TRANSFER LOAD", "0% (NOMINAL)", "var(--safe-green)");
    box.appendChild(summary);

    function updateVisualizer() {
      const dist = parseFloat(distSlider.value) || 0;
      const scaleKey = hullScaleEl.value === "Large" ? "large" : "small";
      const mass = Math.max(1000, parseFloat(hullMassEl.value) || 350000);
      const coldLimit = mass * data.heatConfig[scaleKey].coldXferKg;
      distStrong.textContent = `${dist.toLocaleString()} m`;
      const cursorPct = Math.min(100, (dist / 3000) * 100);
      let totalDps = 0, totalAlpha = 0, totalRawHeat = 0;

      rowRefs.forEach(({ w, rFill, rCurs, rTxt, rDps, qtyInput }) => {
        const qty = Math.max(0, parseInt(qtyInput.value, 10) || 0);
        const scalar = computeDropoffScalar(dist, w.range);
        const inRange = scalar > 0;
        rCurs.style.left = `${cursorPct}%`;
        rFill.classList.toggle("out-of-range", !inRange);
        const scaledDps = Math.round(w.baseDps * scalar);
        const scaledDmg = Math.round(w.baseDmg * scalar);
        rTxt.textContent = inRange ? `${scalar.toFixed(2)}x DMG (${scaledDmg.toLocaleString()}) • ${w.heatPerSec.toLocaleString()} HU/s` : `OUT OF RANGE (> ${w.range.toLocaleString()}m) • ${w.heatPerSec.toLocaleString()} HU/s`;
        rDps.classList.toggle("dead", !inRange);
        rDps.textContent = inRange ? `${scaledDps.toLocaleString()} DPS${qty > 0 ? ` (x${qty})` : ""}` : "0 DPS (OOR)";
        if (qty > 0) { totalDps += scaledDps * qty; totalAlpha += scaledDmg * qty; totalRawHeat += w.heatPerSec * qty; }
      });

      const xferRatio = coldLimit > 0 ? (totalRawHeat / coldLimit) : 0;
      const effHeat = xferRatio > 1.0 ? totalRawHeat * Math.min(2.0, xferRatio) : totalRawHeat;
      totDpsEl.textContent = `${totalDps.toLocaleString()} DPS`;
      totAlphaEl.textContent = `${totalAlpha.toLocaleString()} DMG`;
      totHeatEl.textContent = `${Math.round(effHeat).toLocaleString()} HU/s`;
      const pct = Math.round(xferRatio * 100);
      if (xferRatio >= 2.0) { xferPctEl.style.color = "var(--danger-red)"; xferPctEl.textContent = `${pct}% (CAPACITOR LOCKOUT!)`; }
      else if (xferRatio > 1.0) { xferPctEl.style.color = "var(--rust-glow)"; xferPctEl.textContent = `${pct}% (${Math.min(2.0, xferRatio).toFixed(2)}x HEAT PENALTY)`; }
      else { xferPctEl.style.color = "var(--safe-green)"; xferPctEl.textContent = `${pct}% (${Math.round(coldLimit).toLocaleString()} MAX)`; }
    }

    distSlider.addEventListener("input", updateVisualizer);
    hullScaleEl.addEventListener("change", updateVisualizer);
    hullMassEl.addEventListener("input", updateVisualizer);
    rowRefs.forEach(r => r.qtyInput.addEventListener("input", updateVisualizer));
    updateVisualizer();
    return box;
  }
  // 7. Interactive Relative Speed, Mass-Proportional Drag & Coasting Simulator
  function createSpeedVisualizerNode() {
    const box = el("div", "dossier-visual-box");
    box.appendChild(el("h4", "", "// RELATIVE SPEED, MASS-PROPORTIONAL DRAG & COASTING SIMULATOR (170 -> 330 m/s)"));

    const controls = el("div", "ballistics-controls");

    const massWrap = el("div");
    const massLbl = el("label", "", "SHIP DRY MASS: ");
    const massStrong = el("strong", "", "120,000 kg");
    massStrong.style.color = "var(--rift-cyan)";
    massLbl.appendChild(massStrong);
    const massSlider = el("input");
    massSlider.type = "range"; massSlider.min = "10000"; massSlider.max = "3000000"; massSlider.step = "10000"; massSlider.value = "120000";
    massWrap.appendChild(massLbl); massWrap.appendChild(massSlider);

    const thrustWrap = el("div");
    thrustWrap.appendChild(el("label", "", "FORWARD THRUST (kN)"));
    const thrustInput = el("input");
    thrustInput.type = "number"; thrustInput.min = "100"; thrustInput.max = "250000"; thrustInput.step = "100"; thrustInput.value = "2800";
    thrustWrap.appendChild(thrustInput);

    const propWrap = el("div");
    propWrap.appendChild(el("label", "", "PROPULSION TYPE"));
    const propSelect = el("select");
    const optH2 = el("option", "", "Hydrogen Thrusters (High TWR)"); optH2.value = "h2";
    const optAtmo = el("option", "", "Atmospheric Thrusters (High MW)"); optAtmo.value = "atmo";
    propSelect.appendChild(optH2); propSelect.appendChild(optAtmo);
    propWrap.appendChild(propSelect);

    controls.appendChild(massWrap); controls.appendChild(thrustWrap); controls.appendChild(propWrap);
    box.appendChild(controls);

    const m1 = el("div", "meter-block");
    const h1 = el("div", "meter-hdr");
    h1.appendChild(el("span", "", "SPEED ENVELOPE (170 m/s ZERO-DRAG CRUISE -> 330 m/s HARD CAP)"));
    const topSpeedHdr = el("strong", "", "250 m/s");
    h1.appendChild(topSpeedHdr);
    const t1 = el("div", "meter-track");
    const f1 = el("div", "meter-fill fill-cyan");
    t1.appendChild(f1);
    const sub1 = el("small", "", "");
    m1.appendChild(h1); m1.appendChild(t1); m1.appendChild(sub1);
    box.appendChild(m1);

    const strip = el("div", "loadout-summary-strip");
    function makeKpi(lbl, val, col) {
      const k = el("div", "ls-kpi"); k.appendChild(el("small", "", lbl));
      const st = el("strong", "", val); if (col) st.style.color = col;
      k.appendChild(st); strip.appendChild(k); return st;
    }
    const kpiTop = makeKpi("EQUILIBRIUM TOP SPEED", "0 m/s", "var(--rift-cyan)");
    const kpiToCruise = makeKpi("0 -> 170 m/s CRUISE TIME", "0.0 s");
    const kpiToTop = makeKpi("170 m/s -> 95% TOP SPEED", "0.0 s");
    const kpiCoast = makeKpi("COAST BACK TO 170 m/s CRUISE", "0.0 s", "var(--safe-green)");
    box.appendChild(strip);

    function updateSpeedSim() {
      const mass = Math.max(5000, parseFloat(massSlider.value) || 120000);
      const thrustKn = Math.max(50, parseFloat(thrustInput.value) || 2800);
      const thrustN = thrustKn * 1000;
      const isH2 = propSelect.value === "h2";

      massStrong.textContent = `${mass.toLocaleString()} kg`;
      const cruise = 170.0, hardCap = 330.0;
      const accelMs2 = thrustN / mass;
      const twrG = accelMs2 / 9.81;
      const timeToCruise = cruise / Math.max(0.2, accelMs2);

      const kDrag = 25.0;
      const speedFrac = Math.min(0.96, Math.sqrt(accelMs2 / kDrag));
      const topSpeed = cruise + (hardCap - cruise) * speedFrac;
      const target95 = cruise + (topSpeed - cruise) * 0.95;
      let v = cruise, tClimb = 0;
      const dt = 0.1;
      while (v < target95 && tClimb < 180) {
        const drag = kDrag * Math.pow((v - cruise) / (hardCap - cruise), 2);
        v += Math.max(0.05, accelMs2 - drag) * dt;
        tClimb += dt;
      }

      let vc = topSpeed, tCoast = 0;
      while (vc > cruise + 1.0 && tCoast < 180) {
        const drag = kDrag * Math.pow((vc - cruise) / (hardCap - cruise), 2);
        vc -= Math.max(0.15, drag) * dt;
        tCoast += dt;
      }

      const mwDraw = thrustKn * (isH2 ? 0.00085 : 0.0024);
      const heatRate = mwDraw * 40;

      topSpeedHdr.textContent = `${Math.round(topSpeed)} m/s (${twrG.toFixed(2)} G) | ${mwDraw.toFixed(1)} MW (${Math.round(heatRate).toLocaleString()} HU/s)`;
      f1.style.width = `${Math.min(100, (topSpeed / hardCap) * 100)}%`;
      sub1.textContent = `Zero-drag hold at 170 m/s • Above 170 m/s, mass-proportional drag limits this hull to ${Math.round(topSpeed)} m/s`;

      kpiTop.textContent = `${Math.round(topSpeed)} m/s`;
      kpiToCruise.textContent = `${timeToCruise.toFixed(1)} sec`;
      kpiToTop.textContent = `${tClimb.toFixed(1)} sec`;
      kpiCoast.textContent = tCoast > 0.2 ? `${tCoast.toFixed(1)} sec` : "AT CRUISE";
    }

    massSlider.addEventListener("input", updateSpeedSim);
    thrustInput.addEventListener("input", updateSpeedSim);
    propSelect.addEventListener("change", updateSpeedSim);
    updateSpeedSim();
    return box;
  }

  function createHoverFeaturesNode(features) {
    const grid = el("div", "hover-feature-grid");
    const listCol = el("div", "hf-list");
    const preview = el("div", "hf-preview-pane");

    const bgImg = el("img", "hf-bg-img");
    bgImg.src = features.at(0)?.bg || "";
    bgImg.alt = features.at(0)?.title || "";
    bgImg.onerror = () => { bgImg.style.display = "none"; };

    const vignette = el("div", "hf-bg-vignette");
    const body = el("div", "hf-preview-body");

    const pTag = el("span", "slide-tag", features.at(0)?.tag || "");
    const pTitle = el("h3", "", (features.at(0)?.title || "").toUpperCase());
    pTitle.style.fontFamily = "'Chakra Petch', sans-serif";
    pTitle.style.fontSize = "1.3rem";
    pTitle.style.color = "var(--rust-glow)";
    pTitle.style.margin = "0.25rem 0 0.6rem";
    const pDesc = el("p", "", features.at(0)?.desc || "");
    pDesc.style.fontSize = "0.94rem";
    pDesc.style.color = "var(--sand-text)";

    body.appendChild(pTag);
    body.appendChild(pTitle);
    body.appendChild(pDesc);
    preview.appendChild(bgImg);
    preview.appendChild(vignette);
    preview.appendChild(body);

    features.forEach((f, idx) => {
      const item = el("div", `hf-item${idx === 0 ? " active" : ""}`);
      item.appendChild(el("span", "", f.tag));
      item.appendChild(el("strong", "", f.title));
      const activate = () => {
        listCol.querySelectorAll(".hf-item").forEach(x => x.classList.remove("active"));
        item.classList.add("active");
        pTag.textContent = f.tag;
        pTitle.textContent = f.title.toUpperCase();
        pDesc.textContent = f.desc;
        if (f.bg) {
          bgImg.style.display = "block";
          bgImg.src = f.bg;
          bgImg.alt = f.title;
        } else {
          bgImg.style.display = "none";
        }
      };
      item.addEventListener("mouseenter", activate);
      item.addEventListener("click", activate);
      listCol.appendChild(item);
    });

    grid.appendChild(listCol);
    grid.appendChild(preview);
    return grid;
  }
  function createStepTimelineNode(steps) {
    const grid = el("div", "step-timeline-grid");
    steps.forEach(s => {
      const card = el("div", "step-card");
      card.appendChild(el("span", "step-badge", s.step));
      card.appendChild(el("h4", "", s.title));
      card.appendChild(el("p", "", s.desc));
      grid.appendChild(card);
    });
    return grid;
  }

  function createEventGalleryNode(events) {
    const grid = el("div", "event-gallery-grid");
    events.forEach(ev => {
      const card = el("div", "event-thumb-card");
      const frame = el("div", "event-thumb-frame");
      const img = el("img");
      img.src = ev.thumb;
      img.alt = ev.title;
      const ph = el("div", "event-thumb-placeholder", `IMAGE SLOT: ${ev.thumb}`);
      ph.style.display = "none";
      img.onerror = () => { img.style.display = "none"; ph.style.display = "block"; };
      frame.appendChild(img);
      frame.appendChild(ph);

      const body = el("div", "event-thumb-body");
      body.appendChild(el("span", "slide-tag", ev.tag));
      body.appendChild(el("h4", "", ev.title));
      body.appendChild(el("p", "", ev.desc));

      card.appendChild(frame);
      card.appendChild(body);
      grid.appendChild(card);
    });
    return grid;
  }

  function createDiagramBox(visualType) {
    const box = el("div", "dossier-visual-box");
    if (visualType === "thermal-diagram") {
      box.appendChild(el("h4", "", "// DUAL-TANK THERMAL CUTAWAY (HOW CAPACITY & CAPACITOR TRANSFER PROTECT YOUR SHIP)"));
      const twoCol = el("div", "dossier-two-col");
      twoCol.style.marginBottom = "0";

      const tank1 = el("div", "rust-card");
      tank1.appendChild(el("h3", "card-title", "TANK 1: HULL HEAT CAPACITY"));
      const t1p = el("p", "", "Acts like a radiator sponge sized by your ship's dry mass. Power draw, hydrogen thrusters, tools, and weapons all pour heat into Tank 1 while Passive Radiation and active Heat Vents drain it away. Hitting 100% disables weapons and AI blocks until cooled back to 70%.");
      t1p.style.fontSize = "0.84rem";
      t1p.style.color = "var(--sand-text)";
      tank1.appendChild(t1p);

      const tank2 = el("div", "rust-card");
      tank2.appendChild(el("h3", "card-title", "TANK 2: ROLLING WEAPON CAPACITOR BUFFER"));
      const t2p = el("p", "", "Measures burst weapon heat over a rolling window against your hull's mass transfer limit. Pushing past 100% multiplies heat buildup up to double rate; hitting 200% locks weapon firing triggers immediately.");
      t2p.style.fontSize = "0.84rem";
      t2p.style.color = "var(--sand-text)";
      tank2.appendChild(t2p);

      twoCol.appendChild(tank1);
      twoCol.appendChild(tank2);
      box.appendChild(twoCol);
      return box;
    }
    return null;
  }
  function createCopyRowNode(item) {
    const li = el("li", "code-row");
    const left = el("div");
    const isCopyable = item.copyable !== false;
    const titleNode = isCopyable ? el("code", "", item.code) : el("div", "info-highlight-title", item.code);
    const noteEl = el("div", "", item.note);
    noteEl.style.color = "var(--sand-muted)";
    noteEl.style.fontSize = "0.78rem";
    noteEl.style.marginTop = "3px";
    left.appendChild(titleNode);
    left.appendChild(noteEl);
    li.appendChild(left);

    if (isCopyable) {
      const btn = el("button", "copy-mini", "COPY");
      btn.addEventListener("click", e => {
        e.stopPropagation();
        navigator.clipboard?.writeText(item.code);
        btn.textContent = "COPIED";
        setTimeout(() => (btn.textContent = "COPY"), 1200);
      });
      li.appendChild(btn);
    }
    return li;
  }

  // 8. Reusable Dossier Builder + Master-Detail Field Manual
  const overviewWrap = document.getElementById("manualOverviewWrap");
  const detailWrap = document.getElementById("manualDetailWrap");
  const detailContent = document.getElementById("manualDetailContent");
  const siblingPills = document.getElementById("detailSiblingPills");
  const backToManualBtn = document.getElementById("backToManualBtn");
  const manualContainer = document.getElementById("manualCardsContainer");
  const manualSearch = document.getElementById("manualSearch");
  let activeCat = "all";

  function showManualOverview() {
    if (overviewWrap) overviewWrap.style.display = "block";
    if (detailWrap) detailWrap.style.display = "none";
  }

  function renderNotesGrid(notesArr) {
    const twoCol = el("div", "dossier-two-col");
    notesArr.forEach(n => {
      const c = el("div", "rust-card");
      c.appendChild(el("h3", "card-title", n.title.toUpperCase()));
      const p = el("p", "", n.body);
      p.style.fontSize = "0.88rem";
      p.style.color = "var(--sand-text)";
      c.appendChild(p);
      twoCol.appendChild(c);
    });
    return twoCol;
  }
  function populateDossierInto(container, entry) {
    container.innerHTML = "";
    const hero = el("div", "dossier-hero");
    hero.appendChild(el("span", "slide-tag", entry.code || "SYSTEM DOSSIER"));
    hero.appendChild(el("h2", "", entry.title.toUpperCase()));
    hero.appendChild(el("p", "", entry.summary));
    container.appendChild(hero);

    if (entry.hasHexBalancer) container.appendChild(createHexBalancerNode());
    if (entry.hasBallisticsVisualizer) container.appendChild(createBallisticsVisualizerNode());
    if (entry.hasSpeedVisualizer) container.appendChild(createSpeedVisualizerNode());
    if (entry.visualType) {
      const diag = createDiagramBox(entry.visualType);
      if (diag) container.appendChild(diag);
    }
    if (Array.isArray(entry.hoverFeatures) && entry.hoverFeatures.length > 0) container.appendChild(createHoverFeaturesNode(entry.hoverFeatures));
    if (Array.isArray(entry.stepTimeline) && entry.stepTimeline.length > 0) container.appendChild(createStepTimelineNode(entry.stepTimeline));
    if (Array.isArray(entry.eventGallery) && entry.eventGallery.length > 0) container.appendChild(createEventGalleryNode(entry.eventGallery));

    if (entry.tableHeaders && entry.tableRows) {
      const wrap = el("div", "stat-table-wrap");
      const tbl = el("table", "stat-table");
      const thead = el("thead");
      const trH = el("tr");
      entry.tableHeaders.forEach(h => trH.appendChild(el("th", "", h)));
      thead.appendChild(trH); tbl.appendChild(thead);
      const tbody = el("tbody");
      entry.tableRows.forEach(row => {
        const tr = el("tr");
        row.forEach((cell, idx) => tr.appendChild(el("td", idx >= 1 && idx <= 6 ? "mono" : "", cell)));
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody); wrap.appendChild(tbl); container.appendChild(wrap);
    }

    if (Array.isArray(entry.notes) && entry.notes.length > 0) container.appendChild(renderNotesGrid(entry.notes));
    if (Array.isArray(entry.items) && entry.items.length > 0) {
      const hasAnyCopyable = entry.items.some(i => i.copyable !== false);
      const cmdCard = el("div", "rust-card");
      cmdCard.style.marginBottom = "1.25rem";
      cmdCard.appendChild(el("h3", "card-title", hasAnyCopyable ? "COMMANDS, TAGS & QUICK-COPY REFERENCE" : "KEY PARAMETERS & COMBAT NOTES"));
      const ul = el("ul", "code-list");
      entry.items.forEach(it => ul.appendChild(createCopyRowNode(it)));
      cmdCard.appendChild(ul); container.appendChild(cmdCard);
    }
    if (Array.isArray(entry.bottomNotes) && entry.bottomNotes.length > 0) container.appendChild(renderNotesGrid(entry.bottomNotes));
  }

  function openDossier(entryId) {
    const entry = data.manualEntries.find(e => e.id === entryId);
    if (!entry || !overviewWrap || !detailWrap || !detailContent) return;
    overviewWrap.style.display = "none";
    detailWrap.style.display = "block";
    if (siblingPills) {
      siblingPills.innerHTML = "";
      data.manualEntries.forEach(e => {
        const shortName = e.title.split("&").at(0).split(",").at(0).split("(").at(0).trim().toUpperCase();
        const pill = el("button", `sib-pill${e.id === entry.id ? " active" : ""}`, shortName);
        pill.addEventListener("click", () => openDossier(e.id));
        siblingPills.appendChild(pill);
      });
    }
    populateDossierInto(detailContent, entry);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const embeddedThermalWrap = document.getElementById("embeddedThermalGuideWrap");
  const thermalEntry = data.manualEntries.find(e => e.id === "thermal-heat");
  if (embeddedThermalWrap && thermalEntry) populateDossierInto(embeddedThermalWrap, thermalEntry);
  backToManualBtn?.addEventListener("click", showManualOverview);

  function renderManual() {
    if (!manualContainer) return;
    const q = (manualSearch?.value || "").trim().toLowerCase();
    manualContainer.innerHTML = "";
    data.manualEntries
      .filter(entry => activeCat === "all" || entry.category === activeCat)
      .filter(entry => !q || entry.title.toLowerCase().includes(q) || entry.summary.toLowerCase().includes(q) ||
        (entry.items && entry.items.some(i => i.code.toLowerCase().includes(q) || i.note.toLowerCase().includes(q))) ||
        (entry.tableRows && entry.tableRows.some(r => r.some(c => c.toLowerCase().includes(q)))))
      .forEach(entry => {
        const card = el("div", "manual-card");
        const top = el("div");
        top.appendChild(el("span", "slide-tag", entry.code || "SYSTEM"));
        top.appendChild(el("h3", "", entry.title));
        top.appendChild(el("p", "", entry.summary));
        if (Array.isArray(entry.items) && entry.items.length > 0) {
          const ul = el("ul", "code-list");
          entry.items.slice(0, 2).forEach(it => ul.appendChild(createCopyRowNode(it)));
          top.appendChild(ul);
        }
        const openBtn = el("button", "open-dossier-btn");
        openBtn.appendChild(el("span", "", "OPEN FULL DOSSIER & INTERACTIVE TOOLS"));
        openBtn.appendChild(el("span", "", "→"));
        openBtn.addEventListener("click", () => openDossier(entry.id));
        card.appendChild(top); card.appendChild(openBtn);
        manualContainer.appendChild(card);
      });
  }

  document.querySelectorAll(".sub-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sub-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active"); activeCat = btn.dataset.cat; renderManual();
    });
  });
  manualSearch?.addEventListener("input", renderManual);
  renderManual();

  // 9. Vandar Live Telemetry, News Ticker & Leaderboards
  function buildSmallTable(headers, rows) {
    const wrap = el("div", "stat-table-wrap");
    wrap.style.marginBottom = "0";
    const tbl = el("table", "stat-table");
    const thead = el("thead");
    const trH = el("tr");
    headers.forEach(h => trH.appendChild(el("th", "", h)));
    thead.appendChild(trH); tbl.appendChild(thead);
    const tbody = el("tbody");
    rows.forEach(r => {
      const tr = el("tr");
      r.forEach((cell, i) => tr.appendChild(el("td", i >= 1 ? "mono" : "", cell)));
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody); wrap.appendChild(tbl);
    return wrap;
  }

  function renderKpiStrip(containerId, items) {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.innerHTML = "";
    (items || new Array()).forEach(b => {
      const k = el("div", "ls-kpi");
      k.appendChild(el("small", "", b.label));
      k.appendChild(el("strong", "", b.value));
      box.appendChild(k);
    });
  }

  let tickerTimer = null;
  function renderLiveTelemetry(payload, isLive) {
    const badge = document.getElementById("liveFeedStatusBadge");
    const tickerText = document.getElementById("liveNewsTickerText");
    if (!badge) return;

    badge.textContent = isLive ? "UPLINK: LIVE CLOUDFLARE WORKER FEED" : (payload.statusLabel || "UPLINK: SAMPLE TELEMETRY");
    badge.style.color = isLive ? "var(--safe-green)" : "var(--rift-cyan)";

    const headlines = payload.tickerHeadlines || new Array();
    if (headlines.length > 0 && tickerText) {
      let idx = 0;
      tickerText.textContent = headlines.at(0);
      if (tickerTimer) clearInterval(tickerTimer);
      tickerTimer = setInterval(() => {
        idx = (idx + 1) % headlines.length;
        tickerText.textContent = headlines.at(idx);
      }, 6500);
    }

    renderKpiStrip("liveEventBanner", payload.eventBanner);
    renderKpiStrip("liveGlobalMetrics", payload.globalMetrics);

    const tables = new Array(
      new Array("liveApexTableWrap", new Array("Rank", "Pilot", "Faction", "Apex Score", "Standing"), payload.apexTop10),
      new Array("liveFactionTableWrap", new Array("Rank", "Faction", "Apex Score", "Roster"), payload.factionTop5),
      new Array("liveKdTableWrap", new Array("Rank", "Pilot", "K / D Ratio", "Record"), payload.kdTop5),
      new Array("liveGridDmgTableWrap", new Array("Rank", "Grid Name", "Commander", "Damage Dealt"), payload.gridDamageTop5),
      new Array("liveOutlawTableWrap", new Array("Outlaw", "Threat Tier", "Warrant", "Radar Ping"), payload.outlawRows),
      new Array("liveEconomyTableWrap", new Array("Track Circuit", "All-Time Record"), payload.economyRows)
    );
    tables.forEach(([id, hdrs, rows]) => {
      const target = document.getElementById(id);
      if (target) {
        target.innerHTML = "";
        target.appendChild(buildSmallTable(hdrs, rows || new Array()));
      }
    });

    const wireList = document.getElementById("liveCommandWireList");
    if (wireList) {
      wireList.innerHTML = "";
      (payload.commandWire || new Array()).forEach(w => {
        wireList.appendChild(createCopyRowNode({ code: w.code, note: w.note, copyable: false }));
      });
    }
  }

  async function refreshLiveFeed() {
    renderLiveTelemetry(data.sampleLiveTelemetry, false);
    if (!data.liveTelemetryUrl) return;
    try {
      const res = await fetch(`${data.liveTelemetryUrl}?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && json.apexTop10) renderLiveTelemetry(json, true);
      }
    } catch (_) {
    }
  }

  refreshLiveFeed();
  setInterval(refreshLiveFeed, 60000);
});
