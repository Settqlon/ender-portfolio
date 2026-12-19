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
  role: "Programador · Software, Sistemas, APIs & Linux",
  bio: "Me apasiona programar y construir software sólido desde cero: desde código eficiente en C/C++ y proyectos estructurados en Java hasta apps de escritorio en Python/Tkinter, APIs, SQL y entornos con Docker.",

  // Pequeña ficha tipo neofetch
  specs: [
    { key: "os", value: "Linux" },
    { key: "lenguajes", value: "C · C++ · Java · Python · JS · SQL" },
    { key: "enfoque", value: "Sistemas, APIs, automatización (n8n) y backend" },
    { key: "github", value: "github.com/Settqlon" }
  ],

  // Resumen rápido al pie de "inicio" (cada elemento abre su detalle en "conocimientos")
  stack: ["C", "C++", "Java", "Python", "Tkinter", "JavaScript", "SQL", "APIs REST", "n8n", "Docker"],

  // Saludos breves que muestra Tux al hacer clic sobre él en "inicio"
  tuxGreetings: [
    "hola_",
    "gcc -Wall ✓",
    "javac Main.java ✓",
    "docker compose up",
    "python3 app.py",
    "uptime: 100%"
  ],

  // Mensajes de Tux leyendo al hacer clic sobre él en "conocimientos"
  tuxReadPhrases: [
    "man tux_",
    "rtfm ✓",
    "leyendo docs",
    "K&R C",
    "aprendiendo_"
  ],

  // Mensajes de Tux llamando al hacer clic sobre él en "contacto"
  tuxCallPhrases: [
    "en línea_",
    "ring ring!",
    "¡hablemos!",
    "ping ender ✓",
    "escríbeme_"
  ],

  // Vista "conocimientos" — categorías estilo gestor de paquetes Linux
  skillsSubtitle: "Lenguajes, frameworks y herramientas con los que trabajo. Haz clic en cualquiera para ver detalle.",
  skillCategories: [
    {
      id: "lenguajes",
      label: "lenguajes",
      items: [
        {
          name: "C",
          core: true,
          desc: "Programación de bajo nivel, manejo manual de memoria, punteros, estructuras de datos y utilidades cercanas al sistema Linux."
        },
        {
          name: "C++",
          core: true,
          desc: "Código de alto rendimiento, POO, STL, algoritmos y herramientas rápidas de consola y sistemas."
        },
        {
          name: "Java",
          core: true,
          desc: "Programación orientada a objetos sólida, aplicaciones estructuradas, servicios backend y lógica robusta multiplataforma."
        },
        {
          name: "Python",
          core: true,
          desc: "Scripts, automatización, APIs, procesamiento de datos y aplicaciones de escritorio claras y mantenibles."
        },
        {
          name: "JavaScript",
          core: true,
          desc: "Interfaces web dinámicas, consumo e integración de APIs, interactividad y servicios ligeros en el ecosistema JS."
        },
        {
          name: "SQL",
          core: true,
          desc: "Diseño de esquemas relacionales, consultas complejas, joins, índices e integridad de datos en motores SQL."
        },
        {
          name: "TypeScript",
          core: false,
          desc: "Tipado estático sobre JavaScript para mantener proyectos web y backends más predecibles al crecer."
        },
        {
          name: "Bash",
          core: false,
          desc: "Automatización de tareas en terminal, scripts de respaldo y configuración limpia de entornos Linux."
        }
      ]
    },
    {
      id: "frameworks",
      label: "frameworks & ui",
      items: [
        {
          name: "Tkinter",
          core: true,
          desc: "Interfaces gráficas de escritorio en Python: herramientas internas, gestores locales y apps ligeras conectadas a SQL."
        },
        {
          name: "FastAPI",
          core: true,
          desc: "Creación de APIs REST rápidas en Python con validación automática, tipado y documentación OpenAPI lista para probar."
        },
        {
          name: "Spring Boot",
          core: false,
          desc: "Desarrollo de servicios backend y APIs REST en Java con arquitectura ordenada, inyección de dependencias y persistencia SQL."
        },
        {
          name: "Flask",
          core: false,
          desc: "Microframework en Python ideal para prototipos rápidos, microservicios y paneles web minimalistas."
        },
        {
          name: "Node.js",
          core: false,
          desc: "JavaScript en servidor para APIs, herramientas CLI y utilidades en tiempo real."
        },
        {
          name: "Express",
          core: false,
          desc: "Enrutamiento limpio y middlewares en Node.js para construir endpoints REST sin sobrecarga."
        },
        {
          name: "React",
          core: false,
          desc: "Interfaces web modulares basadas en componentes reutilizables y manejo claro del estado."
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
          desc: "Diseño, consumo e integración de endpoints HTTP/JSON, autenticación por tokens, códigos de estado y pruebas."
        },
        {
          name: "n8n",
          core: true,
          desc: "Automatización de flujos de trabajo, webhooks, integración entre APIs, bases de datos SQL y servicios self-hosted con Docker."
        },
        {
          name: "PostgreSQL",
          core: true,
          desc: "Base de datos relacional robusta para backends en producción, consultas avanzadas y persistencia segura."
        },
        {
          name: "SQLite",
          core: true,
          desc: "Motor SQL embebido ideal para apps de escritorio en Tkinter, utilidades locales y proyectos ligeros sin servidor."
        },
        {
          name: "MySQL",
          core: false,
          desc: "Modelado relacional, consultas SQL y mantenimiento de bases de datos clásicas para aplicaciones web y Java."
        },
        {
          name: "Redis",
          core: false,
          desc: "Caché en memoria y estructuras rápidas para acelerar respuestas de APIs y gestionar sesiones."
        },
        {
          name: "JSON / OpenAPI",
          core: false,
          desc: "Contratos claros de entrada/salida, serialización de datos y documentación interactiva para APIs."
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
          desc: "Empaquetado de aplicaciones en contenedores reproducibles para correr igual en desarrollo y producción."
        },
        {
          name: "Docker Compose",
          core: true,
          desc: "Orquestación local multi-contenedor (API + base de datos SQL + caché) levantada con un solo comando."
        },
        {
          name: "Linux",
          core: true,
          desc: "Trabajo diario en terminal, permisos, procesos, servicios systemd y entornos de desarrollo limpios."
        },
        {
          name: "Git",
          core: true,
          desc: "Control de versiones, flujo por ramas, historial limpio y trabajo colaborativo en repositorios."
        },
        {
          name: "GCC / Make",
          core: false,
          desc: "Compilación, flags de advertencia y automatización de builds para proyectos en C y C++ sobre Linux."
        },
        {
          name: "curl / Postman",
          core: false,
          desc: "Pruebas rápidas de endpoints HTTP, cabeceras, payloads JSON y depuración de APIs desde terminal o GUI."
        },
        {
          name: "Nginx",
          core: false,
          desc: "Proxy inverso ligero para servir sitios estáticos y exponer APIs detrás de contenedores."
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
