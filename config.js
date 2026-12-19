/**
 * Configuración personal del portafolio de Ender Colmenares.
 * Edita este archivo si quieres añadir más proyectos, tecnologías o enlaces.
 */
window.SITE_CONFIG = {
  // Alias corto para la barra de ventana y la terminal
  handle: "ender",
  host: "linux",
  kernelLabel: "linux · x86_64",
  githubRepo: "Settqlon/ender-portfolio",

  // Datos principales de la vista "inicio"
  name: "Ender Colmenares",
  role: "Programador · Software, Datos, Arduino & Linux",
  bio: "Me apasiona programar y unir software con el mundo real: desde código en C/C++ y proyectos con Arduino/electrónica hasta Java, apps en Python/Tkinter, análisis de datos, APIs, SQL y Docker.",

  // Pequeña ficha tipo neofetch
  specs: [
    { key: "os", value: "Linux" },
    { key: "lenguajes", value: "C · C++ · Java · Python · JS · SQL" },
    { key: "enfoque", value: "APIs, datos, Arduino/embebidos, n8n y backend" },
    { key: "github", value: "github.com/Settqlon" }
  ],

  // Resumen rápido al pie de "inicio" (cada elemento abre su detalle en "conocimientos")
  stack: ["C", "C++", "Java", "Python", "Tkinter", "JavaScript", "SQL", "MariaDB", "Análisis de datos", "n8n", "Arduino", "Docker"],

  // Saludos breves que muestra Tux al hacer clic sobre él en "inicio"
  tuxGreetings: [
    "hola_",
    "gcc -Wall ✓",
    "Serial.begin(9600)",
    "javac Main.java ✓",
    "docker compose up",
    "uptime: 100%"
  ],

  // Mensajes de Tux llamando al hacer clic sobre él en "contacto"
  tuxCallPhrases: [
    "en línea_",
    "ring ring!",
    "¡hablemos!",
    "ping ender ✓",
    "escríbeme_"
  ],

  // Funciones / ideas en la nube de pensamiento de Tux en "proyectos"
  tuxProjectThoughts: [
    "def solve(x):",
    "int main(void)",
    "void loop() {}",
    "SELECT * FROM",
    "async fetch()",
    "public void run()",
    "f(x) => O(n)",
    "docker up -d"
  ],

  // Vista "conocimientos" — 4 grupos equilibrados estilo gestor de paquetes Linux
  skillsSubtitle: "Lenguajes, frameworks, bases de datos y herramientas con los que construyo. Haz clic en cualquiera para ver detalle.",
  skillCategories: [
    {
      id: "lenguajes",
      label: "lenguajes",
      items: [
        {
          name: "C",
          core: true,
          desc: "Programación de bajo nivel, manejo manual de memoria, punteros, estructuras de datos y utilidades cercanas al sistema Linux.",
          uses: ["punteros y memoria", "CLI en Linux", "estructuras de datos"]
        },
        {
          name: "C++",
          core: true,
          desc: "Código de alto rendimiento, POO, STL, algoritmos y herramientas rápidas de consola y sistemas.",
          uses: ["C++17 / STL", "algoritmos", "rendimiento"]
        },
        {
          name: "Java",
          core: true,
          desc: "Programación orientada a objetos sólida, aplicaciones estructuradas, servicios backend y lógica robusta multiplataforma.",
          uses: ["POO", "servicios HTTP", "backends modulares"]
        },
        {
          name: "Python",
          core: true,
          desc: "Scripts, automatización, análisis de datos, APIs y aplicaciones de escritorio claras y mantenibles.",
          uses: ["análisis de datos", "APIs", "Tkinter y scripts"]
        },
        {
          name: "JavaScript",
          core: true,
          desc: "Interfaces web dinámicas, consumo e integración de APIs, interactividad y servicios ligeros en el ecosistema JS.",
          uses: ["DOM / fetch", "apps web", "integración REST"]
        },
        {
          name: "SQL",
          core: true,
          desc: "Diseño de esquemas relacionales, consultas complejas, joins, índices e integridad de datos en motores SQL.",
          uses: ["modelado relacional", "joins e índices", "consultas optimizadas"]
        },
        {
          name: "TypeScript",
          core: false,
          desc: "Tipado estático sobre JavaScript para mantener proyectos web y backends más predecibles al crecer.",
          uses: ["tipado seguro", "interfaces", "escala en JS"]
        },
        {
          name: "Bash",
          core: false,
          desc: "Automatización de tareas en terminal, scripts de respaldo y configuración limpia de entornos Linux.",
          uses: ["scripts shell", "automatización", "administración Linux"]
        },
        {
          name: "HTML / CSS",
          core: false,
          desc: "Maquetación semántica, diseño responsivo, animaciones CSS puras y vistas limpias sin dependencias pesadas.",
          uses: ["layouts Grid/Flex", "SVG animado", "responsive"]
        }
      ]
    },
    {
      id: "frameworks",
      label: "frameworks & librerías",
      items: [
        {
          name: "Tkinter",
          core: true,
          desc: "Interfaces gráficas de escritorio en Python: herramientas internas, gestores locales y apps ligeras conectadas a SQL.",
          uses: ["apps de escritorio", "CRUD local", "integración SQLite"]
        },
        {
          name: "CustomTkinter",
          core: true,
          desc: "Extensión moderna de Tkinter para crear aplicaciones de escritorio en Python con estética oscura y widgets limpios.",
          uses: ["UI moderna en Python", "paneles de control", "apps de escritorio"]
        },
        {
          name: "FastAPI",
          core: true,
          desc: "Creación de APIs REST rápidas en Python con validación automática, tipado y documentación OpenAPI lista para probar.",
          uses: ["endpoints REST", "validación Pydantic", "Swagger / OpenAPI"]
        },
        {
          name: "Flask",
          core: false,
          desc: "Microframework en Python ideal para prototipos rápidos, microservicios y paneles web minimalistas.",
          uses: ["microservicios", "prototipos", "rutas ligeras"]
        },
        {
          name: "Django",
          core: false,
          desc: "Framework completo en Python con ORM integrado, panel de administración y arquitectura ordenada para apps con SQL.",
          uses: ["ORM", "autenticación", "backends completos"]
        },
        {
          name: "SQLAlchemy",
          core: false,
          desc: "Toolkit SQL y ORM en Python para interactuar de forma limpia con MariaDB, PostgreSQL y SQLite.",
          uses: ["modelos SQL", "sesiones y queries", "migraciones"]
        },
        {
          name: "Matplotlib / Seaborn",
          core: false,
          desc: "Librerías de visualización en Python para graficar métricas, tendencias y resultados de análisis de datos.",
          uses: ["gráficas de datos", "exploración visual", "reportes"]
        },
        {
          name: "PySerial / Requests",
          core: true,
          desc: "Puente práctico en Python entre comunicación serial con placas Arduino y consumo de APIs HTTP externas.",
          uses: ["lectura serial Arduino", "peticiones HTTP", "telemetría"]
        },
        {
          name: "Spring Boot",
          core: false,
          desc: "Desarrollo de servicios backend y APIs REST en Java con arquitectura ordenada, inyección de dependencias y persistencia SQL.",
          uses: ["APIs en Java", "JPA / SQL", "servicios empresariales"]
        },
        {
          name: "Node.js",
          core: false,
          desc: "JavaScript en servidor para APIs, herramientas CLI y utilidades en tiempo real.",
          uses: ["backend JS", "scripts CLI", "servicios ligeros"]
        },
        {
          name: "Express",
          core: false,
          desc: "Enrutamiento limpio y middlewares en Node.js para construir endpoints REST sin sobrecarga.",
          uses: ["middlewares", "rutas REST", "APIs rápidas"]
        },
        {
          name: "React",
          core: false,
          desc: "Interfaces web modulares basadas en componentes reutilizables y manejo claro del estado.",
          uses: ["componentes", "SPAs", "estado reactivo"]
        },
        {
          name: "Next.js",
          core: false,
          desc: "Framework sobre React para aplicaciones web completas con enrutamiento, renderizado híbrido y API routes.",
          uses: ["apps full-stack", "SSR / estático", "rutas API"]
        },
        {
          name: "Tailwind CSS",
          core: false,
          desc: "Estilado ágil basado en utilidades para construir interfaces consistentes y responsivas rápidamente.",
          uses: ["UI rápida", "diseño responsivo", "sistemas de diseño"]
        }
      ]
    },
    {
      id: "datos",
      label: "datos & apis",
      items: [
        {
          name: "APIs REST",
          core: true,
          desc: "Diseño, consumo e integración de endpoints HTTP/JSON, autenticación por tokens, códigos de estado y pruebas.",
          uses: ["HTTP / JSON", "auth por tokens", "integraciones"]
        },
        {
          name: "Análisis de datos",
          core: true,
          desc: "Limpieza, exploración, transformación y lectura de conjuntos de datos con Python y SQL para generar reportes y métricas claras.",
          uses: ["limpieza y ETL", "métricas y KPIs", "Python + SQL"]
        },
        {
          name: "Pandas / NumPy",
          core: true,
          desc: "Manipulación tabular de datos, cruces entre CSV, JSON y bases SQL, agregaciones y cálculo numérico en Python.",
          uses: ["DataFrames", "agregaciones", "procesamiento CSV/SQL"]
        },
        {
          name: "Jupyter",
          core: false,
          desc: "Notebooks interactivos para experimentar, documentar análisis de datos y probar modelos o consultas paso a paso.",
          uses: ["exploración de datos", "notebooks", "prototipos Python"]
        },
        {
          name: "n8n",
          core: true,
          desc: "Automatización de flujos de trabajo, webhooks, integración entre APIs, bases de datos SQL y servicios self-hosted con Docker.",
          uses: ["flujos automatizados", "webhooks", "self-hosted en Docker"]
        },
        {
          name: "MariaDB",
          core: true,
          desc: "Motor SQL relacional open-source rápido y compatible con MySQL, ideal para servidores Linux, backends y contenedores Docker.",
          uses: ["servidores Linux", "persistencia SQL", "contenedores Docker"]
        },
        {
          name: "PostgreSQL",
          core: true,
          desc: "Base de datos relacional robusta para backends en producción, consultas avanzadas y persistencia segura.",
          uses: ["consultas avanzadas", "integridad ACID", "producción"]
        },
        {
          name: "SQLite",
          core: true,
          desc: "Motor SQL embebido ideal para apps de escritorio en Tkinter, utilidades locales y proyectos ligeros sin servidor.",
          uses: ["apps locales", "Tkinter", "pruebas en memoria"]
        },
        {
          name: "MySQL",
          core: false,
          desc: "Modelado relacional, consultas SQL y mantenimiento de bases de datos clásicas para aplicaciones web y Java.",
          uses: ["tablas relacionales", "consultas SQL", "migraciones"]
        },
        {
          name: "Redis",
          core: false,
          desc: "Caché en memoria y estructuras rápidas para acelerar respuestas de APIs y gestionar sesiones.",
          uses: ["caché rápida", "sesiones", "colas"]
        },
        {
          name: "Webhooks",
          core: false,
          desc: "Comunicación orientada a eventos entre servicios externos, bots, automatizaciones en n8n y APIs propias.",
          uses: ["eventos HTTP", "notificaciones", "automatización"]
        },
        {
          name: "JSON / OpenAPI",
          core: false,
          desc: "Contratos claros de entrada/salida, serialización de datos y documentación interactiva para APIs.",
          uses: ["contratos de API", "documentación", "validación"]
        }
      ]
    },
    {
      id: "entorno",
      label: "devops & linux",
      items: [
        {
          name: "Docker",
          core: true,
          desc: "Empaquetado de aplicaciones en contenedores reproducibles para correr igual en desarrollo y producción.",
          uses: ["Dockerfiles", "entornos aislados", "despliegue reproducible"]
        },
        {
          name: "Docker Compose",
          core: true,
          desc: "Orquestación local multi-contenedor (API + MariaDB/PostgreSQL + n8n) levantada con un solo comando.",
          uses: ["multi-contenedor", "volúmenes y redes", "stacks locales"]
        },
        {
          name: "Linux",
          core: true,
          desc: "Trabajo diario en terminal, permisos, procesos, servicios systemd y entornos de desarrollo limpios.",
          uses: ["terminal diaria", "permisos y procesos", "servidores"]
        },
        {
          name: "Git",
          core: true,
          desc: "Control de versiones, flujo por ramas, historial limpio y trabajo colaborativo en repositorios.",
          uses: ["ramas y merges", "GitHub CLI", "historial limpio"]
        },
        {
          name: "GCC / Make",
          core: false,
          desc: "Compilación, flags de advertencia y automatización de builds para proyectos en C y C++ sobre Linux.",
          uses: ["gcc / g++", "Makefiles", "flags -Wall -Wextra"]
        },
        {
          name: "GitHub Actions",
          core: false,
          desc: "Pipelines básicos de integración continua para correr pruebas automatizadas y publicar cambios en repositorios.",
          uses: ["CI/CD", "tests automáticos", "GitHub Pages"]
        },
        {
          name: "curl / Postman",
          core: false,
          desc: "Pruebas rápidas de endpoints HTTP, cabeceras, payloads JSON y depuración de APIs desde terminal o GUI.",
          uses: ["depuración HTTP", "colecciones REST", "testing rápido"]
        },
        {
          name: "Nginx",
          core: false,
          desc: "Proxy inverso ligero para servir sitios estáticos y exponer APIs detrás de contenedores.",
          uses: ["reverse proxy", "sitios estáticos", "enrutamiento"]
        },
        {
          name: "SSH / systemd",
          core: false,
          desc: "Acceso remoto seguro por llaves, gestión de servicios en segundo plano y revisión de logs en servidores Linux.",
          uses: ["llaves SSH", "servicios daemon", "journalctl"]
        }
      ]
    },
    {
      id: "hardware",
      label: "hardware & arduino",
      items: [
        {
          name: "Arduino",
          core: true,
          desc: "Prototipado electrónico y programación en C/C++ sobre microcontroladores para automatización, sensores y control físico.",
          uses: ["C/C++ embebido", "prototipado", "control físico"]
        },
        {
          name: "ESP32 / IoT",
          core: true,
          desc: "Microcontroladores con Wi-Fi/Bluetooth para enviar telemetría a APIs REST, bases SQL o flujos en n8n.",
          uses: ["Wi-Fi / HTTP", "telemetría", "proyectos IoT"]
        },
        {
          name: "Sensores & Actuadores",
          core: true,
          desc: "Lectura analógica/digital, PWM, relés, servos y módulos de medición integrados en circuitos prácticos.",
          uses: ["lectura de sensores", "PWM y servos", "automatización"]
        },
        {
          name: "Serial / I2C / SPI",
          core: false,
          desc: "Protocolos de comunicación entre microcontroladores, periféricos y scripts en Python desde Linux.",
          uses: ["puerto serie UART", "bus I2C / SPI", "conexión con PC"]
        },
        {
          name: "PlatformIO",
          core: false,
          desc: "Flujo moderno de compilación, gestión de librerías y carga de firmware para Arduino y ESP32.",
          uses: ["builds C/C++", "librerías embebidas", "monitor serial"]
        },
        {
          name: "MQTT",
          core: false,
          desc: "Protocolo ligero de mensajería publish/subscribe para conectar dispositivos IoT con backends y dashboards.",
          uses: ["mensajería IoT", "brokers ligeros", "tiempo real"]
        }
      ]
    }
  ],

  // Vista "proyectos" — código real + demo interactiva en cada uno
  projectsSubtitle: "Proyectos reales incluidos en este repositorio: puedes probar la demo en vivo o abrir su código aquí mismo.",
  projects: [
    {
      name: "desk-manager",
      description: "Aplicación de escritorio en Python y Tkinter conectada a SQLite para gestionar registros locales con pruebas unitarias.",
      tags: ["Python", "Tkinter", "SQLite"],
      folder: "projects/desk-manager",
      files: ["README.md", "db.py", "app.py", "test_db.py"],
      demoUrl: "projects/desk-manager/demo/index.html"
    },
    {
      name: "pulse-api",
      description: "API REST en Python + SQLite con CRUD JSON, pruebas automatizadas y empaquetado en Docker y Docker Compose.",
      tags: ["Python", "APIs REST", "SQL", "Docker"],
      folder: "projects/pulse-api",
      files: ["README.md", "server.py", "Dockerfile", "docker-compose.yml", "test_api.py"],
      demoUrl: "projects/pulse-api/demo/index.html"
    },
    {
      name: "sys-scan",
      description: "Utilidad CLI en C y C++17 para leer uptime/memoria desde /proc y escanear directorios en Linux con Makefile.",
      tags: ["C", "C++", "Linux", "Make"],
      folder: "projects/sys-scan",
      files: ["README.md", "Makefile", "src/sysinfo.h", "src/sysinfo.c", "src/main.cpp"],
      demoUrl: "projects/sys-scan/demo/index.html"
    },
    {
      name: "service-hub",
      description: "Sonda HTTP en Java 11+ acompañada de un panel interactivo en JavaScript para monitorear latencia y códigos de estado.",
      tags: ["Java", "JavaScript", "APIs REST"],
      folder: "projects/service-hub",
      files: ["README.md", "java/ServiceCheck.java", "web/monitor.js", "web/index.html"],
      demoUrl: "projects/service-hub/web/index.html"
    }
  ],

  // Vista "contacto"
  contactNote: "Si quieres hablar sobre un proyecto, colaborar o charlar de programación, APIs y Linux, escríbeme directo.",
  contacts: [
    {
      key: "email",
      label: "ender4hee@gmail.com",
      href: "mailto:ender4hee@gmail.com",
      copyValue: "ender4hee@gmail.com"
    },
    {
      key: "github",
      label: "github.com/Settqlon",
      href: "https://github.com/Settqlon"
    }
  ]
};
