const CONFIG = {
  githubRepo: "https://github.com/TU-USUARIO/arqui-code-hub",
  githubDiscussions: "https://github.com/TU-USUARIO/arqui-code-hub/discussions"
};

const tools = [
  {
    id:"excel-python-latex",
    name:"Memoria Excel · Python · LaTeX",
    category:"Cálculo estructural",
    icon:"X→PY→TEX",
    version:"v1.0.0",
    description:"Flujo base para leer datos de Excel, procesarlos con Python y generar variables para una memoria de cálculo en LaTeX.",
    tags:["Excel","Python","XeLaTeX"],
    file:"/downloads/excel-python-latex.zip",
    size:"Paquete ZIP",
    requirements:["Python 3.10 o posterior","MiKTeX o TeX Live","Microsoft Excel, LibreOffice o equivalente"],
    includes:["Plantilla datos.xlsx","Script generar.py","Archivo memoria.tex","requirements.txt","Manual README.md"],
    install:["Extrae el archivo ZIP.","Instala Python y MiKTeX.","Ejecuta: pip install -r requirements.txt","Edita datos.xlsx y ejecuta python generar.py.","Compila memoria.tex con XeLaTeX."]
  },
  {
    id:"autocad-columnas",
    name:"Generador de columnas AutoLISP",
    category:"AutoCAD",
    icon:"LSP",
    version:"v0.1.0",
    description:"Rutina inicial para dibujar la sección de una columna rectangular, estribo, varillas, cotas y texto de armado.",
    tags:["AutoCAD","AutoLISP","Columnas"],
    file:"/downloads/autocad-columnas.zip",
    size:"Paquete ZIP",
    requirements:["AutoCAD con soporte AutoLISP","Unidades del dibujo configuradas en centímetros"],
    includes:["Rutina columna.lsp","Manual de instalación","Ejemplo de parámetros","Notas para ampliación"],
    install:["Extrae el archivo ZIP.","En AutoCAD escribe APPLOAD.","Selecciona columna.lsp y presiona Cargar.","Escribe COLUMNAAC en la línea de comandos.","Introduce dimensiones y armado."]
  },
  {
    id:"autocad-excel",
    name:"AutoCAD + Excel: lote de secciones",
    category:"Próximamente",
    icon:"XLS→CAD",
    version:"En diseño",
    description:"Importación de una tabla de columnas para producir varias secciones y etiquetas automáticamente.",
    tags:["Excel","AutoCAD","Automatización"],
    file:null,
    size:"Próximamente",
    requirements:["En desarrollo"],
    includes:["Planeado: plantilla Excel","Planeado: lector de datos","Planeado: rutina de dibujo"],
    install:["Esta herramienta todavía no está disponible para descarga."]
  }
];

const grid = document.querySelector("#toolGrid");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const modal = document.querySelector("#toolModal");
const modalContent = document.querySelector("#modalContent");

document.querySelectorAll("[data-github]").forEach(a => a.href = CONFIG.githubRepo);
document.querySelector("#toolCount").textContent = tools.filter(t => t.file).length;

[...new Set(tools.map(t => t.category))].forEach(cat => {
  const option = document.createElement("option");
  option.value = cat; option.textContent = cat;
  categoryFilter.appendChild(option);
});

function render(){
  const q = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const filtered = tools.filter(t => {
    const haystack = [t.name,t.category,t.description,...t.tags].join(" ").toLowerCase();
    return (!q || haystack.includes(q)) && (cat === "all" || t.category === cat);
  });
  grid.innerHTML = filtered.map(t => `
    <article class="tool-card">
      <div class="tool-icon">${t.icon}</div>
      <div class="tool-meta"><span class="badge">${t.category}</span><span class="version">${t.version}</span></div>
      <h3>${t.name}</h3>
      <p>${t.description}</p>
      <div class="tool-tags">${t.tags.map(x=>`<span>${x}</span>`).join("")}</div>
      <div class="tool-actions">
        <button class="btn details" onclick="openTool('${t.id}')">Ver detalles</button>
        ${t.file ? `<a class="btn primary" href="${t.file}" download>Descargar</a>` : `<button class="btn primary" disabled>Próximamente</button>`}
      </div>
    </article>`).join("");
  document.querySelector("#emptyState").hidden = filtered.length !== 0;
}
window.openTool = id => {
  const t = tools.find(x=>x.id===id);
  modalContent.innerHTML = `
    <div class="modal-title-row"><div class="tool-icon">${t.icon}</div><div><span class="badge">${t.category}</span><h2 id="modalTitle">${t.name}</h2><span class="version">${t.version} · ${t.size}</span></div></div>
    <p>${t.description}</p>
    <h4>Requisitos</h4><ul>${t.requirements.map(x=>`<li>${x}</li>`).join("")}</ul>
    <h4>Archivos incluidos</h4><ul>${t.includes.map(x=>`<li>${x}</li>`).join("")}</ul>
    <h4>Instalación y uso</h4><ol>${t.install.map(x=>`<li>${x}</li>`).join("")}</ol>
    <div class="notice">La descarga se realiza desde esta página. GitHub se utiliza para recibir sugerencias, reportes y contribuciones al código.</div>
    <div class="modal-download">
      ${t.file ? `<a class="btn primary" href="${t.file}" download>Descargar paquete</a>` : ""}
      <a class="btn secondary" href="${CONFIG.githubDiscussions}" target="_blank" rel="noopener">Pedir ayuda en GitHub ↗</a>
    </div>`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
};
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
searchInput.addEventListener("input",render);
categoryFilter.addEventListener("change",render);
document.querySelector("#menuBtn").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
render();
