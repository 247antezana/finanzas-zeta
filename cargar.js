// Carga cartolas.json en la app. Corre una vez por versión.
// Si actualizas cartolas.json, sube VERSION (v2, v3...) y se suma lo nuevo.
(async function () {
  const VERSION = 'v1';
  if (db.sembrado === VERSION) return;
  try {
    const r = await fetch('cartolas.json?t=' + Date.now());
    if (!r.ok) return;
    const d = await r.json();
    let n = 0;
    for (const k of ['movs', 'ahorros', 'deudas', 'metas']) {
      const ids = new Set(db[k].map(x => x.id));
      for (const it of (d[k] || [])) {
        if (it && it.id && !ids.has(it.id)) { db[k].push(it); ids.add(it.id); n++; }
      }
    }
    db.sembrado = VERSION;
    guardar();
    render();
  } catch (e) {}
})();
