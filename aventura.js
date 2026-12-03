class Aventura {
  constructor(idioma = "es") {
    this.idioma = idioma;
    this.gramatica = {};
  }

  fijarGramatica(gramatica) {
    this.gramatica = gramatica;
  }

  probarGramatica(gramatica) {
    const g = gramatica || this.gramatica;
    for (const regla in g) {
      g[regla].forEach((opcion) => {
        const etiquetas = opcion.match(/#([^#]+)#/g) || [];
        etiquetas.forEach((et) => {
          const clave = et.replace(/#/g, "");
          if (!g[clave]) {
            console.warn(`Regla no definida: #${clave}#`);
          }
        });
      });
    }
    return true;
  }

  expandirGramatica(reglaInicial = "inicio") {
    const opciones = this.gramatica[reglaInicial];
    if (!opciones || opciones.length === 0) return `[Regla "${reglaInicial}" no encontrada]`;

    const elegida = opciones[Math.floor(Math.random() * opciones.length)];
    return elegida.replace(/#([^#]+)#/g, (_, subregla) => {
      return this.expandirGramatica(subregla);
    });
  }
}