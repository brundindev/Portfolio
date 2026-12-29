/*=================================================================================================
                                    Alejandro Jimenez Brundin
                                    brundindev@gmail.com
                                    https://brundindev-portfolio.vercel.app
=================================================================================================*/
// Todo el texto de la web está aquí. Los fragmentos entre * van destacados.
import avatar from "./Assets/avatar.svg";
import cv from "./Assets/brundindev_curriculum.pdf";
import passwd from "./Assets/Projects/passwd_example.webp";
import fyndit from "./Assets/Projects/fyndit_example.webp";
import impulsedata from "./Assets/Projects/impulsedata_example.webp";
import taskmanager from "./Assets/Projects/taskmanager.webp";
import futuralab from "./Assets/Projects/alicantefuturalab_example.webp";
import cursos from "./Assets/Projects/plataformacursosonline_example.webp";

export { avatar, cv };

export const roles = [
  "Desarrollador de Software",
  "Freelancer",
  "Desarrollador Full Stack",
  "Desarrollador de Aplicaciones Multiplataforma",
  "Desarrollador Web",
];

export const presentacion = [
  "Me he enamorado de la programación y he aprendido bastante, creo... 🤷‍♂️",
  "Tengo fluidez en lenguajes clásicos como *Vue, Javascript, React, Flutter y Go.*",
  "Mis campos de interés son construir nuevas *Tecnologías y Páginas Web* y también en áreas relacionadas con *backend.*",
  "Siempre que es posible, aplico mi pasión por desarrollar productos con *Vue.js* y *Bibliotecas y Frameworks Modernos de Javascript* como *React.js.*",
];

export const sobreMi = [
  "Hola a todos, soy *brundindev* de *Alicante, España.*",
  "Actualmente trabajo como desarrollador de aplicaciones multiplataforma.",
  "Soy desarrollador full stack con experiencia en tecnologías modernas.",
];
export const aficionesIntro = "Además de programar, ¡estas son otras actividades que me encanta hacer!";
export const aficiones = ["Jugar Videojuegos", "Estar con mis amigos", "Viajar"];
export const cita = "¡Esfuérzate por construir cosas que marquen la diferencia!";

export const habilidades = [
  ["cpp", "C++"], ["js", "JavaScript"], ["go", "Go"], ["node", "Node.js"], ["react", "React"], ["mongo", "MongoDB"],
  ["vue", "Vue.js"], ["git", "Git"], ["firebase", "Firebase"], ["postgres", "PostgreSQL"], ["python", "Python"], ["java", "Java"],
];
export const herramientas = [["macos", "macOS"], ["vscode", "VS Code"], ["postman", "Postman"], ["java", "Java"], ["vue", "Vue.js"]];

const gh = "https://github.com/brundindev/";
export const proyectos = [
  { id: "passwd", titulo: "Passwd", img: passwd, github: gh + "passwd", demo: "https://passwd-web.vercel.app",
    texto: "Gestor de contraseñas seguro desarrollado con tecnologías web modernas. Permite almacenar, generar y gestionar contraseñas de forma segura mediante encriptación avanzada. Incluye funcionalidades como autenticación de doble factor y sincronización entre dispositivos." },
  { id: "fyndit", titulo: "Fyndit", img: fyndit, github: gh + "fyndit", demo: "https://fynditmarket.vercel.app",
    texto: "Marketplace de productos nuevos y usados. Desarrollado con VUE-3, Tailwind CSS, Firebase. Incluye autenticación con Google y Stripe para pagos." },
  { id: "impulsedata", titulo: "ImpulseData", img: impulsedata, github: gh + "ImpulseData", demo: "https://impulsedata.vercel.app",
    texto: "Plataforma de análisis de datos y visualización para empresas desarrollada con VUE-3, Java y Spring Boot. Facilita la transformación de datos complejos en insights accionables mediante dashboards interactivos y reportes personalizados, mejorando la toma de decisiones." },
  { id: "taskmanager", titulo: "Task Manager", img: taskmanager, github: gh + "taskmanager", demo: "https://taskmanager-i5m1.onrender.com",
    texto: "Aplicación de gestión de tareas desarrollada con Java, Spring Boot y Thymeleaf. Incluye sección de perfil para cambiar contraseña, sistema completo para crear, editar y eliminar tareas, categorización por prioridad y fecha, y autenticación segura con Spring Security. Implementa un diseño responsive para acceso desde cualquier dispositivo." },
  { id: "futuralab", titulo: "Alicante Futura Lab", img: futuralab, github: gh + "Alicante-Futura-Lab-Web", demo: "https://brundindev-dmfku-studio.wp.build/",
    texto: "Web hecha en Wordpress para la empresa Alicante Futura Lab. Incluye un blog y un formulario de contacto." },
  { id: "cursos", titulo: "Plataforma Cursos Online", img: cursos, github: gh + "plataformacursosonline", demo: "https://cursos.brundindev.es",
    texto: "Plataforma integral de gestión de cursos en línea desarrollada con Spring Boot y Thymeleaf. Permite la administración de usuarios con roles diferenciados, edición de perfiles y control de acceso basado en autorizaciones. Incorpora autenticación segura con Spring Security y almacenamiento de datos mediante JPA e H2." },
];

export const educacion = [
  ["Escuela FP FEMPA", "Técnico en Desarrollo de Aplicaciones Multiplataforma", "Sept. 2023 - Jun. 2025", "Alicante, España"],
  ["Universidad CEU Cardenal Herrera (Inacabado)", "Grado en Derecho", "Sept. 2020 - Jul. 2023", "Elche, España"],
  ["IES Radio Exterior", "Bachillerato, Humanidades y Ciencias Sociales", "Sept. 2018 - Jun. 2020", "Alicante, España"],
  ["Colegio El Valle", "Educación Secundaria Obligatoria (ESO)", "Sept. 2015 - Jun. 2018", "Alicante, España"],
];
export const experiencia = {
  empresa: "Alicante Futura Lab", puesto: "Desarrollador FullStack", fecha: "May. - Jun. 2025", lugar: "Alicante, España",
  texto: "Durante mi período de prácticas en Alicante Futura, he participado activamente en el desarrollo de ImpulseData, una plataforma innovadora para la gestión eficiente de datos para empresas. Mi trabajo ha abarcado desde la integración de Firebase como base de datos y autenticación, hasta la implementación de Spring Boot para el backend, asegurando un rendimiento óptimo y seguro.",
  aprendido: ["Desarrollo backend con Spring Boot", "Desarrollo frontend con VUE-3", "Integración de Firebase (Firestore y Auth)", "Gestión de APIs y servicios en la nube", "Uso de Git y GitHub para control de versiones", "Optimización de seguridad en bases de datos", "Manejo de bcrypt.js y JWT"],
  cierre: "Esta experiencia me ha permitido fortalecer mis habilidades en desarrollo tanto backend como frontend, gestión de bases de datos en la nube y buenas prácticas en desarrollo de software.",
};
export const tecnicas = [
  ["Áreas Fuertes", "Web, Java Projects, Web Frameworks"],
  ["Programming Languages", "Java, Javascript, React, Python, MySQL, PL-SQL, GoLang, PHP, Kotlin, Flutter"],
  ["Librerías/Frameworks", "React.js, Vue.js, Next.js, Typescript, Git, Bootstrap, Docker, HTML5, CSS3, Springboot"],
  ["Database", "MongoDB, Firebase, PostgreSQL, MySQL, Oracle"],
  ["Plataformas", "Vercel, Render"],
];
export const redes = [
  ["github", "GitHub", "https://github.com/brundindev"],
  ["twitter", "Twitter", "https://twitter.com/brundindev"],
  ["linkedin", "LinkedIn", "https://www.linkedin.com/in/alejandrojimenezb/"],
  ["instagram", "Instagram", "https://www.instagram.com/brundindev"],
];
export const repo = "https://github.com/brundindev/Portfolio";
