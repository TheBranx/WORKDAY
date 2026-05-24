
// DATOS LOCALES DEL GRUPO (MOCK DATA FRONTEND)

const listaIntegrantesGrupo = [
    { nombre: "Jose Luis Uyuni Pachacopa", carrera: "Ing. de Sistemas", cu: "35-5990", iniciales: "JL" },
    { nombre: "Roberto Carlos Morales Choque", carrera: "Ing. Ciencias de la Computación", cu: "111-465", iniciales: "RC" },
    { nombre: "Laura Alejandra Arando Martinez", carrera: "Ing. de Sistemas", cu: "35-5735", iniciales: "LA" }
];

// Estado de la marcación de asistencia
let asistenciaLogs = [];

// INICIALIZACIÓN CUANDO CARGA LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    inicializarNavegacionSPA();
    inicializarRelojes();
    inicializarTema();
    
    // Cargar las vistas iniciales de los módulos principales
    cargarModuloHCM();
    cargarModuloFinanzas();
    cargarModuloInventario();
});

// Enrutador SPA (Ocultar y mostrar secciones al hacer clic en el menú)
function inicializarNavegacionSPA() {
    const menuItems = document.querySelectorAll(".menu-item");
    const sections = document.querySelectorAll(".module-section");
    const sidebar = document.getElementById("sidebar");

    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetModule = item.getAttribute("data-module");
            
            // Cambiar clase activa en los botones del menú
            menuItems.forEach(m => m.classList.remove("active"));
            item.classList.add("active");
            
            // Cambiar sección visible
            sections.forEach(s => s.classList.remove("active"));
            const targetSection = document.getElementById(`modulo-${targetModule}`);
            if (targetSection) {
                targetSection.classList.add("active");
            }
        });
    });

    // Soporte para colapsar menú lateral
    const toggleSidebar = document.getElementById("toggle-sidebar");
    if (toggleSidebar) {
        toggleSidebar.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
        });
    }
}

// Reloj Digital de la Interfaz
function inicializarRelojes() {
    const sidebarTime = document.getElementById("sidebar-time");
    const sidebarDate = document.getElementById("sidebar-date");
    const digitalClock = document.getElementById("digital-clock");
    const digitalDate = document.getElementById("digital-date");

    function actualizarHora() {
        const ahora = new Date();
        const horaStr = ahora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
        const fechaStr = ahora.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
        
        if (sidebarTime) sidebarTime.textContent = horaStr;
        if (sidebarDate) sidebarDate.textContent = fechaStr;
        if (digitalClock) digitalClock.textContent = horaStr;
        if (digitalDate) digitalDate.textContent = fechaStr;
    }
    actualizarHora();
    setInterval(actualizarHora, 1000);
}

// Control de Modo Oscuro / Claro
function inicializarTema() {
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
        });
    }
}

// CONTROLADORES DE LOS MÓDULOS (NIVEL 3)

// 1. MÓDULO DE GESTIÓN DE PERSONAL (HCM) - Aquí se muestran tus datos y los de tu grupo
function cargarModuloHCM() {
    const container = document.getElementById("hcm-employees-container");
    if (!container) return;

    container.innerHTML = ""; // Limpiar cargador
    
    listaIntegrantesGrupo.forEach(integrante => {
        const card = document.createElement("div");
        card.className = "employee-card";
        card.innerHTML = `
            <div class="emp-avatar-styled" style="background: var(--gradient-accent); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; border-radius: 50%; width: 50px; height: 50px; margin: 0 auto 10px;">
                ${integrante.iniciales}
            </div>
            <div class="emp-name-title" style="font-weight: bold; text-align: center; margin-bottom: 5px;">${integrante.nombre}</div>
            <div class="emp-role-title" style="text-align: center; color: var(--text-muted); font-size: 0.9rem; margin-bottom: 5px;">CU: ${integrante.cu}</div>
            <div class="emp-dept-badge" style="background: rgba(99, 102, 241, 0.1); color: var(--color-primary); text-align: center; border-radius: 4px; padding: 4px; font-size: 0.8rem;">
                ${integrante.carrera}
            </div>
        `;
        container.appendChild(card);
    });
}

// 2. MÓDULO DE FINANZAS (Tabla Estática Simple)
function cargarModuloFinanzas() {
    const tableBody = document.getElementById("finances-transactions-body");
    if (!tableBody) return;

    tableBody.innerHTML = `
        <tr>
            <td>TX-1001</td>
            <td>2026-05-24</td>
            <td>Presupuesto Inicial Proyecto</td>
            <td>Institucional</td>
            <td><span class="badge badge-success">INGRESO</span></td>
            <td class="align-right font-monospace">+$50,000.00</td>
            <td><span class="badge badge-info">Completado</span></td>
        </tr>
        <tr>
            <td>TX-1002</td>
            <td>2026-05-24</td>
            <td>Compra de Insumos Varios</td>
            <td>Operaciones</td>
            <td><span class="badge badge-danger">EGRESO</span></td>
            <td class="align-right font-monospace">-$1,200.00</td>
            <td><span class="badge badge-info">Completado</span></td>
        </tr>
    `;
}

// 3. MÓDULO DE TIEMPO Y ASISTENCIA (Interactividad Local)
const btnIn = document.getElementById("btn-clock-in");
const btnOut = document.getElementById("btn-clock-out");
const indicator = document.getElementById("clock-status-indicator");
const logList = document.getElementById("attendance-log");

if (btnIn && btnOut) {
    btnIn.onclick = () => {
        const hora = new Date().toLocaleTimeString('es-ES');
        btnIn.disabled = true;
        btnOut.disabled = false;
        if (indicator) indicator.innerHTML = `<span class="status-dot dot-green"></span> En Servicio (Jornada Activa)`;
        
        asistenciaLogs.unshift(`<li><span class="badge badge-success">Entrada</span> Marcada a las ${hora}</li>`);
        if (logList) logList.innerHTML = asistenciaLogs.join("");
    };

    btnOut.onclick = () => {
        const hora = new Date().toLocaleTimeString('es-ES');
        btnIn.disabled = false;
        btnOut.disabled = true;
        if (indicator) indicator.innerHTML = `<span class="status-dot dot-red"></span> Fuera de Servicio`;
        
        asistenciaLogs.unshift(`<li><span class="badge badge-danger">Salida</span> Marcada a las ${hora}</li>`);
        if (logList) logList.innerHTML = asistenciaLogs.join("");
    };
}

// 4. MÓDULO DE INVENTARIO (Listado Simple)
function cargarModuloInventario() {
    const tableBody = document.getElementById("inventory-table-body");
    if (!tableBody) return;

    tableBody.innerHTML = `
        <tr>
            <td class="font-monospace">INV-001</td>
            <td><strong>Equipos Computación</strong></td>
            <td>Infraestructura</td>
            <td>5 u.</td>
            <td>5 u.</td>
            <td><span class="badge badge-success">Stock Óptimo</span></td>
            <td>Laboratorio Centro</td>
        </tr>
    `;
}