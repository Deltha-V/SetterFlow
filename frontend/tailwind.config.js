/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Esto le dice: "Buscá clases en todos estos archivos"
  ],
  theme: {
    extend: {
      // Aquí podés agregar colores personalizados si querés más adelante
    },
  },
  plugins: [],
}