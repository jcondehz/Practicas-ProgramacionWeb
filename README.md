## PASOS PARA EJECUTAR LA APLICACIÓN WEB

1. Accede al directorio raiz usando **cd practica-1**
2. Instala las dependencias del proyecto usando **npx install**
3. Ejecuta el server **npm run dev**

## REALIZACION DEL PROYECTO

El proyecto consiste en realizar una aplicación web utilizando React que consuma datos reales de la SWAPI (Star Wars API). Para ello hay que cargar los datos, mostrar loading mientras llegan y cargar más si se piden. Además hay que manejar errores. Usaremos los hooks **useState** y **useEffect**. Cuando la página se renderiza y se hace el fetch usamos useEffect para manejar la carga/errores y llega la respuesta que se renderiza y guardamos la lista de personajes mediante el useState.

## PROBLEMAS DURANTE EL DESARROLLO

El principal problema del desarrollo de la web es manejar los hooks y como interactuan cons los distintos componentes. Hay que tener diferentes estados para la carga y entender como puede cambiar cada uno y como debe afectar ya que existe la posibilidad de cargar más personajes lo cual vuelve a cambiar el estado. Un problema que me ha ocurrido durante el uso de useEffect es entrar en bucle ya que al hacer fetch sin querer le pase nextUrl que llama de nuevo al fetch.
Luego está el problema de los estilos y si la página queda agradable a la vista, pero esa otra historia...






Flujo de Trabajo con Git y GitHub (Creación de una Pull Request):
Sigue estos pasos para crear una Pull Request:
Crea la rama feature/practica-1:
git checkout -b feature/practica-1 develop
Realiza tus cambios y commitea tu código
Escribe el código para los ejercicios en la rama feature/practica-1.
Commitea tus cambios con mensajes descriptivos
git add .
git commit -m "Implementación de Ejercicio 1"
git add .
git commit -m "Implementación de Ejercicio 2"
git add .
git commit -m "Implementación de Ejercicio 3"
Sube la rama feature/practica-1 a GitHub
git push origin feature/practica-1
Crea una Pull Request (PR)
Ve a tu repositorio en GitHub.
Deberías ver un mensaje que te pregunta si quieres crear una PR para la rama feature/practica-1. Haz clic en "Compare & pull request".
Asegúrate de que la rama base sea develop y la rama comparada sea feature/practica-1.
Escribe un título descriptivo para tu PR (por ejemplo, "Implementación de Práctica 1: Fundamentos de TypeScript").
Describe los cambios realizados en la descripción de la PR. Explica brevemente qué has hecho y por qué.
Haz clic en "Create pull request".