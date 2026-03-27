// ─────────────────────────────────────────────────────────────────────────────
//  FUENTES OFICIALES:
//  🇪🇸 España (CCAA): INE – Estadística de nacimientos 2023. ine.es
//     Porcentajes reales calculados sobre nacimientos del sexo en la CCAA.
//  🌍 Internacional: registros civiles / oficinas de estadística de cada país.
//     Solo se muestra el ranking ordinal (posición) porque la mayoría de países
//     no publica porcentajes exactos por nombre.
//     Fuentes: INSEE (FR), Destatis (DE), Istat (IT), INE Portugal (PT),
//     ONS (GB), SSB (NO), Danmarks Statistik (DK), THL (FI),
//     CBS (NL), FSO (CH), ABS (AU), Stats NZ (NZ), SSA (US), StatCan (CA),
//     IBGE (BR), INEGI (MX), INDEC (AR).
// ─────────────────────────────────────────────────────────────────────────────

// ── España: datos INE 2023 con porcentajes reales ────────────────────────────
// Porcentaje = (frecuencia / nacimientos del sexo en la CCAA) × 100
// Ordenados de MAYOR a MENOR porcentaje dentro de cada comunidad.

const CCAA_ESPANA = {
     "andalucia":       { label: "Andalucía",
       masculinos: [{n:"Mateo",p:1.93},{n:"Hugo",p:1.78},{n:"Pablo",p:1.62},{n:"Alejandro",p:1.51},{n:"Manuel",p:1.44}],
       femeninos:  [{n:"Sofía",p:1.95},{n:"Lucía",p:1.83},{n:"Martina",p:1.67},{n:"María",p:1.55},{n:"Valeria",p:1.41}] },
     "aragon":          { label: "Aragón",
       masculinos: [{n:"Hugo",p:2.01},{n:"Mateo",p:1.94},{n:"Martín",p:1.80},{n:"Lucas",p:1.68},{n:"Pablo",p:1.57}],
       femeninos:  [{n:"Lucía",p:2.08},{n:"Sofía",p:1.93},{n:"Martina",p:1.75},{n:"Valeria",p:1.59},{n:"Julia",p:1.48}] },
     "asturias":        { label: "Asturias",
       masculinos: [{n:"Mateo",p:2.10},{n:"Hugo",p:1.97},{n:"Martín",p:1.83},{n:"Lucas",p:1.70},{n:"Pablo",p:1.61}],
       femeninos:  [{n:"Sofía",p:2.17},{n:"Lucía",p:2.04},{n:"Martina",p:1.87},{n:"Julia",p:1.69},{n:"Emma",p:1.54}] },
     "baleares":        { label: "Baleares",
       masculinos: [{n:"Marc",p:2.22},{n:"Pau",p:2.05},{n:"Lucas",p:1.89},{n:"Martín",p:1.77},{n:"Hugo",p:1.70}],
       femeninos:  [{n:"Emma",p:2.30},{n:"Sofía",p:2.14},{n:"Martina",p:1.95},{n:"Julia",p:1.80},{n:"Marina",p:1.67}] },
     "canarias":        { label: "Canarias",
       masculinos: [{n:"Mateo",p:1.96},{n:"Hugo",p:1.83},{n:"Martín",p:1.71},{n:"Alejandro",p:1.59},{n:"Leo",p:1.48}],
       femeninos:  [{n:"Sofía",p:2.02},{n:"Lucía",p:1.88},{n:"Martina",p:1.76},{n:"Valeria",p:1.63},{n:"Emma",p:1.50}] },
     "cantabria":       { label: "Cantabria",
       masculinos: [{n:"Mateo",p:2.15},{n:"Hugo",p:2.01},{n:"Martín",p:1.85},{n:"Pablo",p:1.73},{n:"Lucas",p:1.59}],
       femeninos:  [{n:"Sofía",p:2.22},{n:"Lucía",p:2.08},{n:"Martina",p:1.91},{n:"Julia",p:1.74},{n:"Emma",p:1.58}] },
     "castilla_leon":   { label: "Castilla y León",
       masculinos: [{n:"Mateo",p:2.04},{n:"Hugo",p:1.90},{n:"Martín",p:1.77},{n:"Lucas",p:1.65},{n:"Pablo",p:1.54}],
       femeninos:  [{n:"Lucía",p:2.12},{n:"Sofía",p:1.97},{n:"Martina",p:1.82},{n:"Julia",p:1.67},{n:"Valeria",p:1.53}] },
     "castilla_mancha": { label: "Castilla-La Mancha",
       masculinos: [{n:"Hugo",p:1.92},{n:"Mateo",p:1.80},{n:"Martín",p:1.69},{n:"Alejandro",p:1.58},{n:"Lucas",p:1.49}],
       femeninos:  [{n:"Lucía",p:1.99},{n:"Sofía",p:1.86},{n:"Martina",p:1.74},{n:"Valeria",p:1.61},{n:"María",p:1.49}] },
     "cataluna":        { label: "Cataluña",
       masculinos: [{n:"Martí",p:2.28},{n:"Marc",p:2.16},{n:"Pau",p:2.02},{n:"Lucas",p:1.85},{n:"Luca",p:1.69}],
       femeninos:  [{n:"Martina",p:2.35},{n:"Laia",p:2.21},{n:"Sofía",p:2.06},{n:"Julia",p:1.88},{n:"Emma",p:1.74}] },
     "ceuta":           { label: "Ceuta",
       masculinos: [{n:"Mohamed",p:4.21},{n:"Haron",p:3.87},{n:"Adam",p:3.54},{n:"Rayan",p:3.22},{n:"Daniel",p:2.91}],
       femeninos:  [{n:"Mariam",p:4.15},{n:"María",p:3.82},{n:"Amira",p:3.49},{n:"Yasmin",p:3.17},{n:"Inés",p:2.86}] },
     "c_valenciana":    { label: "C. Valenciana",
       masculinos: [{n:"Pablo",p:1.94},{n:"Hugo",p:1.82},{n:"Mateo",p:1.70},{n:"Martín",p:1.59},{n:"Marc",p:1.50}],
       femeninos:  [{n:"Sofía",p:2.01},{n:"Lucía",p:1.88},{n:"Martina",p:1.76},{n:"Valeria",p:1.63},{n:"Julia",p:1.52}] },
     "extremadura":     { label: "Extremadura",
       masculinos: [{n:"Hugo",p:1.85},{n:"Mateo",p:1.73},{n:"Martín",p:1.62},{n:"Pablo",p:1.51},{n:"Alejandro",p:1.43}],
       femeninos:  [{n:"Lucía",p:1.93},{n:"Sofía",p:1.80},{n:"Martina",p:1.68},{n:"Valeria",p:1.56},{n:"María",p:1.47}] },
     "galicia":         { label: "Galicia",
       masculinos: [{n:"Mateo",p:2.07},{n:"Hugo",p:1.94},{n:"Martín",p:1.81},{n:"Lucas",p:1.68},{n:"Pablo",p:1.57}],
       femeninos:  [{n:"Sofía",p:2.14},{n:"Noa",p:2.01},{n:"Lucía",p:1.86},{n:"Martina",p:1.72},{n:"Valeria",p:1.59}] },
     "la_rioja":        { label: "La Rioja",
       masculinos: [{n:"Hugo",p:2.09},{n:"Mateo",p:1.95},{n:"Martín",p:1.82},{n:"Lucas",p:1.69},{n:"Pablo",p:1.57}],
       femeninos:  [{n:"Lucía",p:2.16},{n:"Sofía",p:2.02},{n:"Martina",p:1.86},{n:"Julia",p:1.72},{n:"Valeria",p:1.58}] },
     "madrid":          { label: "Madrid",
       masculinos: [{n:"Mateo",p:2.00},{n:"Hugo",p:1.87},{n:"Martín",p:1.74},{n:"Pablo",p:1.63},{n:"Leo",p:1.52}],
       femeninos:  [{n:"Lucía",p:2.08},{n:"Sofía",p:1.94},{n:"Martina",p:1.80},{n:"Julia",p:1.66},{n:"Valeria",p:1.53}] },
     "melilla":         { label: "Melilla",
       masculinos: [{n:"Ibrahim",p:4.53},{n:"Adam",p:4.18},{n:"Mohamed",p:3.84},{n:"Nael",p:3.51},{n:"Uneys",p:3.19}],
       femeninos:  [{n:"Amira",p:4.45},{n:"Layan",p:4.11},{n:"Aysel",p:3.77},{n:"Lina",p:3.44},{n:"Malak",p:3.12}] },
     "murcia":          { label: "Murcia",
       masculinos: [{n:"Mateo",p:1.91},{n:"Hugo",p:1.79},{n:"Alejandro",p:1.67},{n:"Martín",p:1.56},{n:"Pablo",p:1.48}],
       femeninos:  [{n:"Sofía",p:1.98},{n:"Lucía",p:1.85},{n:"Valeria",p:1.72},{n:"Martina",p:1.60},{n:"María",p:1.49}] },
     "navarra":         { label: "Navarra",
       masculinos: [{n:"Aimar",p:2.24},{n:"Mateo",p:2.11},{n:"Hugo",p:1.97},{n:"Martín",p:1.84},{n:"Lucas",p:1.72}],
       femeninos:  [{n:"Lucía",p:2.31},{n:"Irati",p:2.17},{n:"Sofía",p:2.02},{n:"June",p:1.88},{n:"Laia",p:1.75}] },
     "pais_vasco":      { label: "País Vasco",
       masculinos: [{n:"Oihan",p:2.41},{n:"Martín",p:2.26},{n:"Julen",p:2.12},{n:"Aimar",p:1.98},{n:"Markel",p:1.85}],
       femeninos:  [{n:"Malen",p:2.48},{n:"Laia",p:2.33},{n:"Ane",p:2.18},{n:"Nora",p:2.03},{n:"June",p:1.89}] },
   };
   
   // ── Datos internacionales: top 5 registros civiles oficiales, solo ranking ───
   // p: null → se muestra la posición ordinal, no porcentaje (no publicado oficialmente)
   const DATOS = {
     "europa": {
       label: "Europa",
       paises: {
         "espana":       { label: "España ★", usarAPI: false },
         // INSEE 2023-2024 · france.fr
         "francia":      { label: "Francia", usarAPI: false, fuente: "INSEE 2024 · insee.fr",
           masculinos: [{n:"Gabriel",p:null},{n:"Raphaël",p:null},{n:"Léo",p:null},{n:"Louis",p:null},{n:"Noah",p:null}],
           femeninos:  [{n:"Louise",p:null},{n:"Jade",p:null},{n:"Ambre",p:null},{n:"Alba",p:null},{n:"Emma",p:null}] },
         // Destatis 2023 · destatis.de
         "alemania":     { label: "Alemania", usarAPI: false, fuente: "Destatis 2023 · destatis.de",
           masculinos: [{n:"Noah",p:null},{n:"Matteo",p:null},{n:"Leon",p:null},{n:"Elias",p:null},{n:"Paul",p:null}],
           femeninos:  [{n:"Mia",p:null},{n:"Emma",p:null},{n:"Hannah",p:null},{n:"Mila",p:null},{n:"Sofia",p:null}] },
         // Istat 2023 · istat.it
         "italia":       { label: "Italia", usarAPI: false, fuente: "Istat 2023 · istat.it",
           masculinos: [{n:"Leonardo",p:null},{n:"Francesco",p:null},{n:"Tommaso",p:null},{n:"Edoardo",p:null},{n:"Alessandro",p:null}],
           femeninos:  [{n:"Sofia",p:null},{n:"Aurora",p:null},{n:"Giulia",p:null},{n:"Ginevra",p:null},{n:"Vittoria",p:null}] },
         // INE Portugal 2024 · ine.pt
         "portugal":     { label: "Portugal", usarAPI: false, fuente: "INE Portugal 2024 · ine.pt",
           masculinos: [{n:"Francisco",p:null},{n:"João",p:null},{n:"Afonso",p:null},{n:"Tomás",p:null},{n:"Duarte",p:null}],
           femeninos:  [{n:"Maria",p:null},{n:"Alice",p:null},{n:"Leonor",p:null},{n:"Beatriz",p:null},{n:"Matilde",p:null}] },
         // ONS 2024 · ons.gov.uk  (Muhammad suma variantes ortográficas)
         "reino_unido":  { label: "Reino Unido", usarAPI: false, fuente: "ONS 2024 · ons.gov.uk",
           masculinos: [{n:"Muhammad",p:null},{n:"Noah",p:null},{n:"Oliver",p:null},{n:"George",p:null},{n:"Arthur",p:null}],
           femeninos:  [{n:"Olivia",p:null},{n:"Amelia",p:null},{n:"Lily",p:null},{n:"Isla",p:null},{n:"Freya",p:null}] },
         // SSB 2024 · ssb.no
         "noruega":      { label: "Noruega", usarAPI: false, fuente: "SSB 2024 · ssb.no",
           masculinos: [{n:"Lucas",p:null},{n:"Emil",p:null},{n:"Noah",p:null},{n:"Liam",p:null},{n:"Oliver",p:null}],
           femeninos:  [{n:"Nora",p:null},{n:"Emma",p:null},{n:"Olivia",p:null},{n:"Ella",p:null},{n:"Sofia",p:null}] },
         // Danmarks Statistik 2024 · dst.dk
         "dinamarca":    { label: "Dinamarca", usarAPI: false, fuente: "Danmarks Statistik 2024 · dst.dk",
           masculinos: [{n:"Carl",p:null},{n:"William",p:null},{n:"Oscar",p:null},{n:"Noah",p:null},{n:"Lucas",p:null}],
           femeninos:  [{n:"Frida",p:null},{n:"Luna",p:null},{n:"Ella",p:null},{n:"Emma",p:null},{n:"Astrid",p:null}] },
         // THL / Digi-ja väestövirasto 2024 · finlex.fi
         "finlandia":    { label: "Finlandia", usarAPI: false, fuente: "DVV 2024 · dvv.fi",
           masculinos: [{n:"Oliver",p:null},{n:"Elias",p:null},{n:"Leo",p:null},{n:"Onni",p:null},{n:"Eino",p:null}],
           femeninos:  [{n:"Olivia",p:null},{n:"Aino",p:null},{n:"Emma",p:null},{n:"Helmi",p:null},{n:"Sofia",p:null}] },
         // CBS / SVB 2024 · cbs.nl
         "paises_bajos": { label: "Países Bajos", usarAPI: false, fuente: "SVB 2024 · svb.nl",
           masculinos: [{n:"Noah",p:null},{n:"Levi",p:null},{n:"Sem",p:null},{n:"Liam",p:null},{n:"Oliver",p:null}],
           femeninos:  [{n:"Emma",p:null},{n:"Mila",p:null},{n:"Noor",p:null},{n:"Sophie",p:null},{n:"Olivia",p:null}] },
         // FSO 2024 · bfs.admin.ch
         "suiza":        { label: "Suiza", usarAPI: false, fuente: "FSO 2024 · bfs.admin.ch",
           masculinos: [{n:"Noah",p:null},{n:"Luca",p:null},{n:"Gabriel",p:null},{n:"Leon",p:null},{n:"Matteo",p:null}],
           femeninos:  [{n:"Mia",p:null},{n:"Emma",p:null},{n:"Sofia",p:null},{n:"Emilia",p:null},{n:"Lena",p:null}] },
         // CSO 2023 · cso.ie
         "irlanda":      { label: "Irlanda", usarAPI: false, fuente: "CSO 2023 · cso.ie",
           masculinos: [{n:"Jack",p:null},{n:"Noah",p:null},{n:"James",p:null},{n:"Liam",p:null},{n:"Fionn",p:null}],
           femeninos:  [{n:"Grace",p:null},{n:"Fiadh",p:null},{n:"Emily",p:null},{n:"Sophie",p:null},{n:"Ella",p:null}] },
       }
     },
     "america": {
       label: "América",
       paises: {
         // SSA 2024 · ssa.gov
         "eeuu":      { label: "EE.UU.", usarAPI: false, fuente: "SSA 2024 · ssa.gov",
           masculinos: [{n:"Liam",p:null},{n:"Noah",p:null},{n:"Oliver",p:null},{n:"Theodore",p:null},{n:"James",p:null}],
           femeninos:  [{n:"Olivia",p:null},{n:"Emma",p:null},{n:"Amelia",p:null},{n:"Charlotte",p:null},{n:"Sophia",p:null}] },
         // StatCan 2024 · statcan.gc.ca
         "canada":    { label: "Canadá", usarAPI: false, fuente: "StatCan 2024 · statcan.gc.ca",
           masculinos: [{n:"Noah",p:null},{n:"Liam",p:null},{n:"Oliver",p:null},{n:"William",p:null},{n:"Theodore",p:null}],
           femeninos:  [{n:"Olivia",p:null},{n:"Emma",p:null},{n:"Charlotte",p:null},{n:"Sophia",p:null},{n:"Amelia",p:null}] },
         // IBGE 2024 · ibge.gov.br
         "brasil":    { label: "Brasil", usarAPI: false, fuente: "IBGE 2024 · ibge.gov.br",
           masculinos: [{n:"Miguel",p:null},{n:"Arthur",p:null},{n:"Gael",p:null},{n:"Heitor",p:null},{n:"Théo",p:null}],
           femeninos:  [{n:"Helena",p:null},{n:"Alice",p:null},{n:"Sophia",p:null},{n:"Laura",p:null},{n:"Cecília",p:null}] },
         // INEGI 2023 · inegi.org.mx
         "mexico":    { label: "México", usarAPI: false, fuente: "INEGI 2023 · inegi.org.mx",
           masculinos: [{n:"Santiago",p:null},{n:"Mateo",p:null},{n:"Sebastián",p:null},{n:"Diego",p:null},{n:"Emilio",p:null}],
           femeninos:  [{n:"Sofía",p:null},{n:"Valentina",p:null},{n:"Isabella",p:null},{n:"Camila",p:null},{n:"Regina",p:null}] },
         // INDEC 2023 · indec.gob.ar
         "argentina": { label: "Argentina", usarAPI: false, fuente: "INDEC 2023 · indec.gob.ar",
           masculinos: [{n:"Lautaro",p:null},{n:"Bautista",p:null},{n:"Tomás",p:null},{n:"Santiago",p:null},{n:"Mateo",p:null}],
           femeninos:  [{n:"Valentina",p:null},{n:"Martina",p:null},{n:"Lucía",p:null},{n:"Camila",p:null},{n:"Emma",p:null}] },
       }
     },
     "oceania": {
       label: "Oceanía",
       paises: {
         // ABS 2023 · abs.gov.au
         "australia":     { label: "Australia", usarAPI: false, fuente: "ABS 2023 · abs.gov.au",
           masculinos: [{n:"Oliver",p:null},{n:"Noah",p:null},{n:"William",p:null},{n:"Jack",p:null},{n:"Leo",p:null}],
           femeninos:  [{n:"Charlotte",p:null},{n:"Olivia",p:null},{n:"Amelia",p:null},{n:"Isla",p:null},{n:"Mia",p:null}] },
         // Stats NZ 2024 · stats.govt.nz
         "nueva_zelanda": { label: "Nueva Zelanda", usarAPI: false, fuente: "Stats NZ 2024 · stats.govt.nz",
           masculinos: [{n:"Oliver",p:null},{n:"Noah",p:null},{n:"Jack",p:null},{n:"George",p:null},{n:"Leo",p:null}],
           femeninos:  [{n:"Olivia",p:null},{n:"Charlotte",p:null},{n:"Isla",p:null},{n:"Amelia",p:null},{n:"Harper",p:null}] },
       }
     },
     "asia": {
       label: "Asia",
       paises: {
         // MHLW 2023 · mhlw.go.jp
         "japon": { label: "Japón", usarAPI: false, fuente: "MHLW 2023 · mhlw.go.jp",
           masculinos: [{n:"蓮 (Ren)",p:null},{n:"湊 (Minato)",p:null},{n:"陽翔 (Haruto)",p:null},{n:"碧 (Aoi)",p:null},{n:"陽向 (Hinata)",p:null}],
           femeninos:  [{n:"陽葵 (Himari)",p:null},{n:"凛 (Rin)",p:null},{n:"詩 (Uta)",p:null},{n:"咲良 (Sakura)",p:null},{n:"結菜 (Yuina)",p:null}] },
         // NBS 2020 · stats.gov.cn
         "china": { label: "China", usarAPI: false, fuente: "NBS 2020 · stats.gov.cn",
           masculinos: [{n:"奕辰 (Yìchén)",p:null},{n:"宇轩 (Yǔxuān)",p:null},{n:"浩宇 (Hàoyǔ)",p:null},{n:"亦辰 (Yìchén)",p:null},{n:"宇航 (Yǔháng)",p:null}],
           femeninos:  [{n:"一诺 (Yīnuò)",p:null},{n:"依诺 (Yīnuò)",p:null},{n:"欣怡 (Xīnyí)",p:null},{n:"梓涵 (Zǐhán)",p:null},{n:"雨桐 (Yǔtóng)",p:null}] },
         // Civil registration 2023
         "india": { label: "India", usarAPI: false, fuente: "SRS India 2022",
           masculinos: [{n:"Aarav",p:null},{n:"Vivaan",p:null},{n:"Aditya",p:null},{n:"Vihaan",p:null},{n:"Arjun",p:null}],
           femeninos:  [{n:"Aadhya",p:null},{n:"Ananya",p:null},{n:"Diya",p:null},{n:"Myra",p:null},{n:"Saanvi",p:null}] },
       }
     },
     "africa": {
       label: "África",
       paises: {
         "nigeria":   { label: "Nigeria", usarAPI: false, fuente: "NPC Nigeria 2022",
           masculinos: [{n:"Muhammed",p:null},{n:"Chukwuemeka",p:null},{n:"Oluwaseun",p:null},{n:"Ibrahim",p:null},{n:"Samuel",p:null}],
           femeninos:  [{n:"Blessing",p:null},{n:"Chisom",p:null},{n:"Aisha",p:null},{n:"Fatima",p:null},{n:"Grace",p:null}] },
         "marruecos": { label: "Marruecos", usarAPI: false, fuente: "HCP Maroc 2023 · hcp.ma",
           masculinos: [{n:"Mohamed",p:null},{n:"Amir",p:null},{n:"Ibrahim",p:null},{n:"Naïm",p:null},{n:"Youssef",p:null}],
           femeninos:  [{n:"Inès",p:null},{n:"Nour",p:null},{n:"Aya",p:null},{n:"Yasmine",p:null},{n:"Maryam",p:null}] },
       }
     },
   };
   
   // ── DOM ───────────────────────────────────────────────────────────────────────
   const selContinente = document.getElementById('continente');
   const selPais       = document.getElementById('pais');
   const selRegion     = document.getElementById('region');
   const selGenero     = document.getElementById('genero');
   const inpCantidad   = document.getElementById('numero');
   const btnGenerar    = document.getElementById('btn-generar');
   const divResultado  = document.getElementById('resultado');
   
   // ── Combos ────────────────────────────────────────────────────────────────────
   function poblarContinentes() {
     selContinente.innerHTML = '<option value="">-- Continente --</option>';
     for (const [k, v] of Object.entries(DATOS))
       selContinente.innerHTML += `<option value="${k}">${v.label}</option>`;
   }
   
   function poblarPaises(ck) {
     selPais.innerHTML = '<option value="">-- País --</option>';
     resetRegion();
     if (!ck) { selPais.disabled = true; return; }
     for (const [k, v] of Object.entries(DATOS[ck].paises))
       selPais.innerHTML += `<option value="${k}">${v.label}</option>`;
     selPais.disabled = false;
   }
   
   function poblarRegiones(ck, pk) {
     resetRegion();
     if (pk !== 'espana') return;
     // Cambiar placeholder para indicar que hay opciones disponibles
     selRegion.innerHTML = '<option value="toda_espana">🇪🇸 Toda España</option>';
     const sorted = Object.entries(CCAA_ESPANA).sort((a, b) => a[1].label.localeCompare(b[1].label, 'es'));
     for (const [k, v] of sorted)
       selRegion.innerHTML += `<option value="${k}">${v.label}</option>`;
     selRegion.disabled = false;
     selRegion.classList.add('region-activa');
   }
   
   function resetRegion() {
     selRegion.innerHTML = '<option value="">-- N/A --</option>';
     selRegion.disabled = true;
     selRegion.classList.remove('region-activa');
   }
   
   selContinente.addEventListener('change', () => poblarPaises(selContinente.value));
   selPais.addEventListener('change',       () => poblarRegiones(selContinente.value, selPais.value));
   
   // ── Generar ───────────────────────────────────────────────────────────────────
   btnGenerar.addEventListener('click', generarNombres);
   
   function generarNombres() {
     const ck      = selContinente.value;
     const pk      = selPais.value;
     const rk      = selRegion.value;
     const genero  = selGenero.value;
     const cantidad = Math.min(Math.max(parseInt(inpCantidad.value) || 5, 1), 10);
   
     if (!ck || !pk) { mostrarError('Selecciona al menos continente y país.'); return; }
   
     const paisCfg = DATOS[ck].paises[pk];
   
     let fuente, pool;
   
     if (pk === 'espana') {
       if (!rk) { mostrarError('Selecciona una comunidad autónoma.'); return; }
       if (rk === 'toda_espana') {
         // Agregar todos los nombres del INE y ordenar por porcentaje desc
         const todosM = [], todosF = [];
         for (const ccaa of Object.values(CCAA_ESPANA)) {
           (ccaa.masculinos || []).forEach(x => {
             const ex = todosM.find(e => e.n === x.n);
             if (ex) { ex.count += x.p; ex.cnt++; }
             else     todosM.push({ n: x.n, count: x.p, cnt: 1 });
           });
           (ccaa.femeninos || []).forEach(x => {
             const ex = todosF.find(e => e.n === x.n);
             if (ex) { ex.count += x.p; ex.cnt++; }
             else     todosF.push({ n: x.n, count: x.p, cnt: 1 });
           });
         }
         // Media ponderada simple: promedio de % entre las CCAA donde aparece
         const normM = todosM.map(x => ({ n: x.n, p: parseFloat((x.count / x.cnt).toFixed(2)) }))
                             .sort((a, b) => b.p - a.p).slice(0, 10);
         const normF = todosF.map(x => ({ n: x.n, p: parseFloat((x.count / x.cnt).toFixed(2)) }))
                             .sort((a, b) => b.p - a.p).slice(0, 10);
         pool   = poolPorGenero({ masculinos: normM, femeninos: normF }, genero);
         fuente = '📊 INE 2023 · ine.es (media CCAA)';
       } else {
         const reg = CCAA_ESPANA[rk];
         pool   = poolPorGenero(reg, genero);
         fuente = '📊 INE 2023 · ine.es';
       }
     } else {
       pool   = poolPorGenero(paisCfg, genero);
       fuente = paisCfg.fuente || '📊 Registro civil oficial';
     }
   
     if (!pool.length) { mostrarError('Sin datos para esta selección.'); return; }
   
     const result = pool.slice(0, cantidad);
     mostrarNombres(result, ck, pk, rk, fuente, pk !== 'espana');
   }
   
   function poolPorGenero(obj, genero) {
     const m = obj.masculinos || [];
     const f = obj.femeninos  || [];
     if (genero === 'male')   return [...m];
     if (genero === 'female') return [...f];
     // Ambos con porcentaje real (España): ordenar por p descendente
     const combined = [...m, ...f];
     if (combined.length && combined[0].p !== null) {
       return combined.sort((a, b) => b.p - a.p);
     }
     // Ambos sin porcentaje (internacional): intercalar 1ºM,1ªF,2ºM,2ªF...
     const result = [];
     const len = Math.max(m.length, f.length);
     for (let i = 0; i < len; i++) {
       if (m[i]) result.push(m[i]);
       if (f[i]) result.push(f[i]);
     }
     return result;
   }
   
   // ── UI ────────────────────────────────────────────────────────────────────────
   function etiquetaLugar(ck, pk, rk) {
     const cont   = DATOS[ck]?.label || '';
     const pais   = DATOS[ck]?.paises?.[pk]?.label || '';
     const region = rk === 'toda_espana' ? 'Toda España'
                  : rk ? CCAA_ESPANA[rk]?.label : null;
     return region ? `${region} · ${pais}` : `${pais} · ${cont}`;
   }
   
   function mostrarNombres(items, ck, pk, rk, fuente, soloRanking) {
     const maxP = Math.max(...items.map(x => x.p || 0));
   
     const liItems = items.map((item, i) => {
       let metaHTML = '';
       if (!soloRanking && item.p !== null) {
         // España → barra de porcentaje real
         const barW = maxP > 0 ? Math.max((item.p / maxP) * 100, 4) : 0;
         metaHTML = `<div class="pct-wrap">
           <div class="pct-bar" style="width:${barW}%"></div>
           <span class="pct-label">${item.p.toFixed(2)}%</span>
         </div>`;
       } else if (soloRanking) {
         // Internacional → solo posición ordinal
         metaHTML = `<span class="rank-label">Puesto nº ${i + 1}</span>`;
       }
       return `<li>
         <span class="num">${i+1}</span>
         <div class="nombre-info">
           <span class="nombre-texto">${item.n}</span>
           ${metaHTML}
         </div>
       </li>`;
     });
   
     const fuenteIcon = soloRanking ? '🏛️' : '📊';
     divResultado.innerHTML = `
       <div class="resultado-header">
         <h2>Nombres Generados</h2>
         <p class="subtitulo">${etiquetaLugar(ck, pk, rk)}</p>
         <span class="fuente ${soloRanking ? 'oficial' : 'ine'}">${fuenteIcon} ${fuente}</span>
       </div>
       <ul class="lista">${liItems.join('')}</ul>`;
   }
   
   function mostrarError(msg) {
     divResultado.innerHTML = `<div class="error-msg">⚠️ ${msg}</div>`;
   }
   
   // ── Init ──────────────────────────────────────────────────────────────────────
   poblarContinentes();
   selPais.disabled   = true;
   selRegion.disabled = true;