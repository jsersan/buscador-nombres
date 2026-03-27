Buscador Universal de Nombres
Buscador de nombres propios por países y regiones. Incluye España desglosada por comunidades autónomas con datos de popularidad, orígenes y tendencias actuales.

Características
Búsqueda global por país (España, Francia, Italia, México, etc.).

En España: filtro por 17 comunidades autónomas + 2 ciudades autónomas.

Estadísticas de uso: frecuencia, ranking anual y evolución histórica.

Origen etimológico y variantes internacionales.

Instalación
bash
git clone https://github.com/jsersan/buscador-nombres.git
cd buscador-nombres
# Abrir index.html en navegador
Sin dependencias. Funciona 100% offline.

Uso
Selecciona país o comunidad autónoma.

Escribe nombre parcial o completo.

Filtra por género, año o popularidad.

Ve resultados con gráficos de tendencias.

Ejemplos España:

text
Comunidad: País Vasco → "Ainhoa" (top 10 niñas 2024)
Comunidad: Cataluña → "Aina" (top 5 niñas)
Comunidad: Andalucía → "Carmen" (clásico vigente)
Datos Incluidos
Países: 50+ países con top 100 nombres anuales.

España por CCAA: INE datos oficiales por comunidad desde 2002-2025.

Formatos: JSON optimizado para frontend.

Muestra datos:

País/Región	Nombre	Posición 2025	Tendencia
España (total)	Martín	#1 niño	↑
País Vasco	Ekhiñe	#8 niña	→
Galicia	Iria	#12 niña	↑
Madrid	Hugo	#1 niño	→
Tecnologías
HTML5, CSS3, Vanilla JavaScript

Charts.js para visualizaciones

PWA ready (instalable)

Estructura Archivos
text
├── data/
│   ├── spain-ccaa/     # Datos por comunidad
│   ├── countries/      # Datos internacionales
│   └── global.json     # Rankings mundiales
├── src/
│   ├── buscador.js
│   └── charts.js
└── index.html
API y Datos
Datos oficiales:

España: INE (Instituto Nacional de Estadística)

Internacional: ONS (UK), SSA (USA), etc.

Actualizado hasta 2025

Contribuir
Fork → rama feature/nombre-funcion

Commit claro: git commit -m "feat: añade datos CCAA 2025"

PR con descripción detallada

Buenas prácticas:

Añade datos en formato JSON estándar

Documenta nuevas fuentes

Testea en móviles

Roadmap
 Búsqueda por CCAA España

 Rankings internacionales

 Predicción IA tendencias 2026

 Filtros avanzados (gemelos, santos)

 Exportar CSV/PDF

Licencia
MIT © 2026 Txema Serrano (jsersan)

Contacto
Txema Serrano
Donostia / San Sebastián, Euskal Herria
jsersan@github | Full-stack developer
