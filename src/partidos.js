function validarGoles(golesLocal, golesVisitante) {
  if (!Number.isInteger(golesLocal) || !Number.isInteger(golesVisitante)) {
    throw new Error("Los goles deben ser números enteros");
  }

  if (golesLocal < 0 || golesVisitante < 0) {
    throw new Error("Los goles no pueden ser negativos");
  }
}

export function tipoResultado(golesLocal, golesVisitante) {
  validarGoles(golesLocal, golesVisitante);

  if (golesLocal > golesVisitante) {
    return "local";
  } else if (golesVisitante > golesLocal) {
    return "visitante";
  } else {
    return "empate";
  }
}

export function describirPartido(partido) {
  validarPartido(partido);

  const resultado = tipoResultado(partido.golesLocal, partido.golesVisitante);
  const marcador = `${partido.idLocal} ${partido.golesLocal} - ${partido.golesVisitante} ${partido.idVisitante}`;

  if (resultado === "local") {
    return `${marcador} → ganó ${partido.idLocal}`;
  } else if (resultado === "visitante") {
    return `${marcador} → ganó ${partido.idVisitante}`;
  } else {
    return `${marcador} → empate`;
  }
}

export function validarPartido(partido) {
  if (partido === null || typeof partido !== "object") {
    throw new Error("El partido debe ser un objeto válido");
  }

  if (typeof partido.idLocal !== "string" || partido.idLocal.trim() === "") {
    throw new Error("El equipo local debe tener un nombre válido");
  }

  if (typeof partido.idVisitante !== "string" || partido.idVisitante.trim() === "") {
    throw new Error("El equipo visitante debe tener un nombre válido");
  }

  if (partido.idLocal.trim().toLocaleLowerCase("es") === partido.idVisitante.trim().toLocaleLowerCase("es")) {
    throw new Error(`Un equipo no puede jugar contra sí mismo (${partido.idLocal})`);
  }

  validarGoles(partido.golesLocal, partido.golesVisitante);

  return true;
}

export function barraDeGoles(goles) {
  if (!Number.isInteger(goles) || goles < 0) {
    throw new Error("Los goles deben ser un entero no negativo");
  }

  let barra = "";

  for (let i = 0; i < goles; i++) {
    barra += "●";
  }

  return barra;
}
