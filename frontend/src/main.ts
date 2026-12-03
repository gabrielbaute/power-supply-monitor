/** Punto de entrada principal de la aplicación Vue para Power Supply Monitor. */

import { createApp } from "https://esm.sh/vue@3.5.13/dist/vue.esm-browser.js";
import App from "./App.vue";

/** Crea y monta la instancia raíz de Vue en el contenedor `#app`.
 *
 * Args:
 *     Ninguno.
 *
 * Returns:
 *     void: Inicializa y monta la aplicación en el DOM.
 */
function bootstrapApp(): void {
  const app = createApp(App);
  app.mount("#app");
}

bootstrapApp();
