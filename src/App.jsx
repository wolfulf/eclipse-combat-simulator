import React, { useState, useMemo, useCallback } from "react";

const DATA = {"species":{"eridani":{"name":"Eridani Empire","color":"#CC0000","paired_with":"terran_directorate","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"],"bonus_energy":1},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"],"bonus_energy":1},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"],"bonus_energy":1},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"terran_directorate":{"name":"Terran Directorate","color":"#CC0000","paired_with":"eridani","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"hydran":{"name":"Hydran Progress","color":"#1A5FB4","paired_with":"terran_federation","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"terran_federation":{"name":"Terran Federation","color":"#1A5FB4","paired_with":"hydran","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"planta":{"name":"Planta","color":"#00E096","paired_with":"terran_union","combat_notes":"Reduced initiative, +computer, -1 slot","ships":{"interceptor":{"base_initiative":0,"part_slots":3,"default_parts":["ion_cannon","nuclear_source","nuclear_drive"],"bonus_energy":2,"bonus_computer":1},"cruiser":{"base_initiative":0,"part_slots":5,"default_parts":["ion_cannon","nuclear_source",null,"hull","nuclear_drive"],"bonus_energy":2,"bonus_computer":1},"dreadnought":{"base_initiative":0,"part_slots":7,"default_parts":["ion_cannon","ion_cannon","nuclear_source",null,"hull","hull","nuclear_drive"],"bonus_energy":2,"bonus_computer":1},"starbase":{"base_initiative":2,"part_slots":4,"default_parts":["electron_computer","hull","ion_cannon","hull"],"bonus_energy":5,"bonus_computer":1}}},"terran_union":{"name":"Terran Union","color":"#00E096","paired_with":"planta","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"descendants":{"name":"Descendants of Draco","color":"#FFD700","paired_with":"terran_republic","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"terran_republic":{"name":"Terran Republic","color":"#FFD700","paired_with":"descendants","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"mechanema":{"name":"Mechanema","color":"#E0E0E0","paired_with":"terran_conglomerate","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"terran_conglomerate":{"name":"Terran Conglomerate","color":"#E0E0E0","paired_with":"mechanema","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"orion":{"name":"Orion Hegemony","color":"#4A4A4A","paired_with":"terran_alliance","combat_notes":"Increased initiative, +energy","ships":{"interceptor":{"base_initiative":3,"part_slots":4,"default_parts":["ion_cannon","nuclear_source","gauss_shield","nuclear_drive"],"bonus_energy":1},"cruiser":{"base_initiative":2,"part_slots":6,"default_parts":["ion_cannon","electron_computer","gauss_shield","hull","nuclear_source","nuclear_drive"],"bonus_energy":2},"dreadnought":{"base_initiative":1,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer","gauss_shield","hull","hull","nuclear_source","nuclear_drive"],"bonus_energy":3},"starbase":{"base_initiative":5,"part_slots":5,"default_parts":["electron_computer","gauss_shield","ion_cannon","hull","hull"],"bonus_energy":3}}},"terran_alliance":{"name":"Terran Alliance","color":"#4A4A4A","paired_with":"orion","ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"exiles":{"name":"The Exiles","color":"#9E9E9E","paired_with":null,"ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source","electron_computer","nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer","electron_computer","hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer","electron_computer","hull","hull","nuclear_source","nuclear_drive"]},"orbital":{"base_initiative":0,"part_slots":3,"default_parts":["hull","exiles_ion_turret","electron_computer"],"bonus_energy":4,"bonus_hull":2}}},"rho_indi":{"name":"Rho Indi Syndicate","color":"#8B5E3C","paired_with":null,"ships":{"interceptor":{"base_initiative":3,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"],"bonus_shield":1},"cruiser":{"base_initiative":2,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"],"bonus_shield":1},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3,"bonus_shield":1}}},"wardens":{"name":"Wardens of Magellan","color":"#FA8072","paired_with":null,"ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}},"enlightened":{"name":"Enlightened of Lyra","color":"#FF9800","paired_with":null,"ships":{"interceptor":{"base_initiative":2,"part_slots":4,"default_parts":["ion_cannon","nuclear_source",null,"nuclear_drive"]},"cruiser":{"base_initiative":1,"part_slots":6,"default_parts":["ion_cannon","electron_computer",null,"hull","nuclear_source","nuclear_drive"]},"dreadnought":{"base_initiative":0,"part_slots":8,"default_parts":["ion_cannon","ion_cannon","electron_computer",null,"hull","hull","nuclear_source","nuclear_drive"]},"starbase":{"base_initiative":4,"part_slots":5,"default_parts":["electron_computer","ion_cannon",null,"hull","hull"],"bonus_energy":3}}}},"weapons":{"ion_cannon":{"name":"Ion Cannon","die_color":"yellow","dice_count":1,"damage":1,"is_missile":false,"is_rift":false},"plasma_cannon":{"name":"Plasma Cannon","die_color":"orange","dice_count":1,"damage":2,"is_missile":false,"is_rift":false},"antimatter_cannon":{"name":"Antimatter Cannon","die_color":"red","dice_count":1,"damage":4,"is_missile":false,"is_rift":false},"plasma_missile":{"name":"Plasma Missile","die_color":"orange","dice_count":2,"damage":2,"is_missile":true,"is_rift":false},"soliton_cannon":{"name":"Soliton Cannon","die_color":"blue","dice_count":1,"damage":3,"is_missile":false,"is_rift":false},"flux_missile":{"name":"Flux Missile","die_color":"yellow","dice_count":2,"damage":1,"is_missile":true,"is_rift":false},"rift_cannon":{"name":"Rift Cannon","die_color":"pink","dice_count":1,"damage":null,"is_missile":false,"is_rift":true},"exiles_ion_turret":{"name":"Ion Turret (Exiles)","die_color":"yellow","dice_count":2,"damage":1,"is_missile":false,"is_rift":false}},"computers":{"electron_computer":{"name":"Electron Computer","to_hit_bonus":1},"positron_computer":{"name":"Positron Computer","to_hit_bonus":2},"gluon_computer":{"name":"Gluon Computer","to_hit_bonus":3}},"rift":{"1":{"outgoing_damage":0,"self_damage":0},"2":{"outgoing_damage":0,"self_damage":0},"3":{"outgoing_damage":0,"self_damage":1},"4":{"outgoing_damage":1,"self_damage":0},"5":{"outgoing_damage":2,"self_damage":0},"6":{"outgoing_damage":3,"self_damage":1}}};

const DIE_COLORS = {
  yellow: { label: "Gelb", dmg: 1, hex: "#eda100" },
  orange: { label: "Orange", dmg: 2, hex: "#eb6834" },
  blue: { label: "Blau", dmg: 3, hex: "#2a78d6" },
  red: { label: "Rot", dmg: 4, hex: "#e34948" },
};

const SHIP_TYPE_LABELS = {
  interceptor: "Interceptor",
  cruiser: "Cruiser",
  dreadnought: "Dreadnought",
  starbase: "Starbase",
  orbital: "Orbital",
};

function hitProbability(computer, shield) {
  let hits = 0;
  for (let roll = 1; roll <= 6; roll++) {
    if (roll === 1) continue;
    if (roll === 6) { hits++; continue; }
    if (roll + computer - shield >= 6) hits++;
  }
  return hits / 6;
}

function rollDie() {
  return 1 + Math.floor(Math.random() * 6);
}

function buildWeaponsFromParts(defaultParts) {
  const groups = {};
  let computerBonus = 0;
  let riftCount = 0;
  for (const partId of defaultParts) {
    if (!partId) continue;
    if (DATA.weapons[partId]) {
      const w = DATA.weapons[partId];
      if (w.is_rift) {
        riftCount += w.dice_count;
        continue;
      }
      const key = w.die_color;
      if (!groups[key]) groups[key] = { color: w.die_color, count: 0, damage: w.damage };
      groups[key].count += w.dice_count;
    }
    if (DATA.computers[partId]) {
      computerBonus += DATA.computers[partId].to_hit_bonus;
    }
  }
  return { weaponGroups: Object.values(groups), computerBonus, riftCount };
}

function runSimulation(weaponGroups, computer, shield, riftCount, trials) {
  const p = hitProbability(computer, shield);
  const points = new Array(trials);
  const totalDice = weaponGroups.reduce((s, g) => s + g.count, 0);

  for (let t = 0; t < trials; t++) {
    let hits = 0;
    let damage = 0;
    for (const group of weaponGroups) {
      for (let d = 0; d < group.count; d++) {
        const roll = rollDie();
        let isHit;
        if (roll === 1) isHit = false;
        else if (roll === 6) isHit = true;
        else isHit = roll + computer - shield >= 6;
        if (isHit) {
          hits++;
          damage += group.damage;
        }
      }
    }
    for (let r = 0; r < riftCount; r++) {
      const roll = rollDie();
      const effect = DATA.rift[String(roll)];
      damage += effect.outgoing_damage;
    }
    points[t] = { hits, damage };
  }

  return { points, totalDice, hitProb: p };
}

function summarize(values) {
  const n = values.length;
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
  const std = Math.sqrt(variance);
  const sorted = [...values].sort((a, b) => a - b);
  const median = sorted[Math.floor(n / 2)];
  const max = sorted[n - 1];
  return { mean, std, median, max, n };
}

function ScatterPlot({ points, maxHits, maxDamage }) {
  const width = 620;
  const height = 380;
  const padding = { left: 46, right: 20, top: 16, bottom: 40 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const jittered = useMemo(() => {
    return points.map((pt) => ({
      hits: pt.hits + (Math.random() - 0.5) * 0.55,
      damage: pt.damage + (Math.random() - 0.5) * 0.55,
    }));
  }, [points]);

  const xDomainMax = Math.max(maxHits, 1) + 0.5;
  const yDomainMax = Math.max(maxDamage, 1) + 0.5;
  const xScale = (v) => padding.left + ((v + 0.5) / (xDomainMax + 0.5)) * plotWidth;
  const yScale = (v) => padding.top + plotHeight - ((v + 0.5) / (yDomainMax + 0.5)) * plotHeight;

  const xTicks = [];
  for (let v = 0; v <= maxHits; v++) xTicks.push(v);
  const yStep = maxDamage > 12 ? Math.ceil(maxDamage / 8) : 1;
  const yTicks = [];
  for (let v = 0; v <= maxDamage; v += yStep) yTicks.push(v);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="Streudiagramm: Trefferzahl gegen Schaden je simulierter Salve">
      {yTicks.map((v) => (
        <g key={`y${v}`}>
          <line x1={padding.left} y1={yScale(v)} x2={width - padding.right} y2={yScale(v)} stroke="var(--border)" strokeWidth="1" />
          <text x={padding.left - 8} y={yScale(v) + 3} fontSize="10" textAnchor="end" fill="var(--text-muted)">{v}</text>
        </g>
      ))}
      {xTicks.map((v) => (
        <g key={`x${v}`}>
          <line x1={xScale(v)} y1={height - padding.bottom} x2={xScale(v)} y2={height - padding.bottom + 4} stroke="var(--border-strong)" strokeWidth="1" />
          <text x={xScale(v)} y={height - padding.bottom + 18} fontSize="10" textAnchor="middle" fill="var(--text-muted)">{v}</text>
        </g>
      ))}
      <line x1={padding.left} y1={height - padding.bottom} x2={width - padding.right} y2={height - padding.bottom} stroke="var(--border-strong)" strokeWidth="1" />
      <line x1={padding.left} y1={padding.top} x2={padding.left} y2={height - padding.bottom} stroke="var(--border-strong)" strokeWidth="1" />
      <text x={(padding.left + width - padding.right) / 2} y={height - 4} fontSize="11" textAnchor="middle" fill="var(--text-secondary)">Treffer</text>
      <text x={12} y={(padding.top + height - padding.bottom) / 2} fontSize="11" textAnchor="middle" fill="var(--text-secondary)" transform={`rotate(-90, 12, ${(padding.top + height - padding.bottom) / 2})`}>Schaden</text>
      {jittered.map((pt, i) => (
        <circle key={i} cx={xScale(pt.hits)} cy={yScale(pt.damage)} r="2.4" fill="#378ADD" opacity="0.35" />
      ))}
    </svg>
  );
}

function StatCard({ label, value }) {
  return (
    <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: "0.75rem 1rem" }}>
      <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: "0 0 4px" }}>{label}</p>
      <p style={{ fontSize: 20, fontWeight: 500, margin: 0 }}>{value}</p>
    </div>
  );
}

function EclipseDashboard() {
  const [speciesKey, setSpeciesKey] = useState("eridani");
  const [shipType, setShipType] = useState("cruiser");
  const [computerOverride, setComputerOverride] = useState(null);
  const [shield, setShield] = useState(0);
  const [trials, setTrials] = useState(400);
  const [includeRift, setIncludeRift] = useState(true);
  const [extraIonCannons, setExtraIonCannons] = useState(0);
  const [seed, setSeed] = useState(0);

  const species = DATA.species[speciesKey];
  const availableShipTypes = Object.keys(species.ships);
  const currentShipType = availableShipTypes.includes(shipType) ? shipType : availableShipTypes[0];
  const blueprint = species.ships[currentShipType];

  const { weaponGroups, computerBonus, riftCount } = useMemo(
    () => buildWeaponsFromParts(blueprint.default_parts),
    [blueprint]
  );

  const baseComputer = computerBonus + (blueprint.bonus_computer || 0);
  const effectiveComputer = computerOverride !== null ? computerOverride : baseComputer;
  const effectiveShield = shield + (blueprint.bonus_shield || 0);
  const effectiveRift = includeRift ? riftCount : 0;

  const finalWeaponGroups = useMemo(() => {
    const groups = weaponGroups.map((g) => ({ ...g }));
    if (extraIonCannons > 0) {
      const existing = groups.find((g) => g.color === "yellow" && g.damage === 1);
      if (existing) existing.count += extraIonCannons;
      else groups.push({ color: "yellow", count: extraIonCannons, damage: 1 });
    }
    return groups;
  }, [weaponGroups, extraIonCannons]);

  const totalDice = finalWeaponGroups.reduce((s, g) => s + g.count, 0);

  const { points, hitProb } = useMemo(
    () => runSimulation(finalWeaponGroups, effectiveComputer, effectiveShield, effectiveRift, trials),
    [finalWeaponGroups, effectiveComputer, effectiveShield, effectiveRift, trials, seed]
  );

  const hitStats = useMemo(() => summarize(points.map((p) => p.hits)), [points]);
  const dmgStats = useMemo(() => summarize(points.map((p) => p.damage)), [points]);

  const maxHits = Math.max(totalDice, 1);
  const maxDamage = Math.max(dmgStats.max, 1);

  const reroll = useCallback(() => setSeed((s) => s + 1), []);

  const handleSpeciesChange = (key) => {
    setSpeciesKey(key);
    setComputerOverride(null);
  };

  const handleShipTypeChange = (type) => {
    setShipType(type);
    setComputerOverride(null);
  };

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: "var(--text-primary)", maxWidth: 920 }}>
      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, display: "block", marginBottom: 6 }}>Spezies</label>
            <select
              value={speciesKey}
              onChange={(e) => handleSpeciesChange(e.target.value)}
              style={{ width: "100%" }}
            >
              {Object.entries(DATA.species).map(([key, s]) => (
                <option key={key} value={key}>{s.name}</option>
              ))}
            </select>
            {species.combat_notes && (
              <p style={{ fontSize: 11, color: "var(--text-secondary)", margin: "6px 0 0" }}>
                Besonderheit: {species.combat_notes}
              </p>
            )}
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 500, display: "block", marginBottom: 6 }}>Schiffstyp</label>
            <select
              value={currentShipType}
              onChange={(e) => handleShipTypeChange(e.target.value)}
              style={{ width: "100%" }}
            >
              {availableShipTypes.map((t) => (
                <option key={t} value={t}>{SHIP_TYPE_LABELS[t] || t}</option>
              ))}
            </select>
          </div>

          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: "0.75rem 1rem", fontSize: 12 }}>
            <p style={{ margin: "0 0 6px", fontWeight: 500, color: "var(--text-secondary)" }}>Start-Blueprint</p>
            <p style={{ margin: "0 0 2px" }}>Basis-Initiative: {blueprint.base_initiative}</p>
            <p style={{ margin: "0 0 2px" }}>Teile-Slots: {blueprint.part_slots}</p>
            <p style={{ margin: 0 }}>
              Waffen: {finalWeaponGroups.length === 0 ? "keine" : finalWeaponGroups.map((g) => `${g.count}× ${DIE_COLORS[g.color].label}`).join(", ")}
              {effectiveRift > 0 ? `, ${effectiveRift}× Rift` : ""}
            </p>
          </div>

          <div style={{ borderTop: "0.5px solid var(--border)", paddingTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <label style={{ fontSize: 13, color: "var(--text-secondary)" }}>Computer-Bonus</label>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{effectiveComputer}</span>
            </div>
            <input
              type="range" min="0" max="6" step="1"
              value={effectiveComputer}
              onChange={(e) => setComputerOverride(parseInt(e.target.value))}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <label style={{ fontSize: 13, color: "var(--text-secondary)" }}>Ziel-Schild</label>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{effectiveShield}</span>
            </div>
            <input
              type="range" min="0" max="4" step="1"
              value={shield}
              onChange={(e) => setShield(parseInt(e.target.value))}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <label style={{ fontSize: 13, color: "var(--text-secondary)" }}>Zusätzliche Ion Cannons</label>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{extraIonCannons}</span>
            </div>
            <input
              type="range" min="0" max="6" step="1"
              value={extraIonCannons}
              onChange={(e) => setExtraIonCannons(parseInt(e.target.value))}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <label style={{ fontSize: 13, color: "var(--text-secondary)" }}>Simulationen</label>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{trials}</span>
            </div>
            <input
              type="range" min="50" max="2000" step="50"
              value={trials}
              onChange={(e) => setTrials(parseInt(e.target.value))}
              style={{ width: "100%" }}
            />
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: riftCount > 0 ? "pointer" : "default", opacity: riftCount > 0 ? 1 : 0.5 }}>
            <input type="checkbox" checked={includeRift} onChange={(e) => setIncludeRift(e.target.checked)} disabled={riftCount === 0} />
            Rift Cannon einbeziehen {riftCount === 0 ? "(nicht verbaut)" : ""}
          </label>

          <button onClick={reroll} style={{ fontSize: 13, alignSelf: "flex-start" }}>
            Neu simulieren
          </button>
        </div>

        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 20 }}>
            <StatCard label="Trefferchance/Würfel" value={`${Math.round(hitProb * 100)}%`} />
            <StatCard label="Ø Treffer" value={hitStats.mean.toFixed(2)} />
            <StatCard label="Ø Schaden" value={dmgStats.mean.toFixed(2)} />
            <StatCard label="Std.-Abw. Schaden" value={dmgStats.std.toFixed(2)} />
          </div>

          <div>
            <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: "0 0 8px" }}>
              {trials} simulierte Salven, je ein Punkt: Treffer gegen Schaden ({totalDice} Würfel je Salve)
            </p>
            <ScatterPlot points={points} maxHits={maxHits} maxDamage={maxDamage} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ width: "100%", maxWidth: 960 }}>
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 4px" }}>Eclipse Kampf-Simulator</h1>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>
          Monte-Carlo-Simulation von Kampfsalven für Spezies und Schiffstypen aus Eclipse: New Dawn for the Galaxy
        </p>
      </header>
      <EclipseDashboard />
    </div>
  );
}
