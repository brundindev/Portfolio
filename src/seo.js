// Título y descripción de cada dirección. Los usan la web al navegar y el HTML que leen los buscadores.
export const ORIGEN = "https://brundindev-portfolio.vercel.app";
export const PAGINAS = {
  "/": { titulo: "brundindev | Desarrollador full stack en Alicante", texto: "Portfolio de brundindev, desarrollador full stack, web y de aplicaciones multiplataforma en Alicante, España. Freelancer con Vue.js, React, JavaScript, Java y Spring Boot.", indexa: true },
  "/about": { titulo: "Sobre mí: programador web y multiplataforma en Alicante | brundindev", texto: "Quién es brundindev: programador de Alicante con experiencia en Vue.js, React, Node.js, Java, Python, Go, Firebase, MongoDB y PostgreSQL.", indexa: true },
  "/project": { titulo: "Proyectos de desarrollo web con Vue, Java y Spring Boot | brundindev", texto: "Proyectos de brundindev con demo y código: gestor de contraseñas, marketplace, análisis de datos, gestión de tareas y plataforma de cursos online.", indexa: true },
  "/resume": { titulo: "Currículum de desarrollador full stack en Alicante | brundindev", texto: "Currículum de brundindev: experiencia como desarrollador full stack, técnico en Desarrollo de Aplicaciones Multiplataforma y lista de tecnologías. Descárgalo en PDF.", indexa: true },
  "/presentation": { titulo: "Presentación | brundindev" },
  "/activity": { titulo: "Actividad en GitHub | brundindev" },
  "/contact": { titulo: "Contacto | brundindev" },
};
// Las páginas que solo son un punto del recorrido apuntan a la principal, para no competir con ella
export const canonica = (ruta) => ORIGEN + (PAGINAS[ruta]?.indexa ? ruta : "/");
