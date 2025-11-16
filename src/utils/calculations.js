const actividadFactor = {
  Sedentario: 1.2,
  Moderado: 1.4,
  Activo: 1.6,
}

export const calcularIMC = (peso, altura) => {
  if (!peso || !altura) return 0
  const alturaMetros = altura / 100
  return +(peso / (alturaMetros ** 2)).toFixed(1)
}

export const calcularTDEE = ({ pesoActual, altura, edad, genero, actividad }) => {
  if (!pesoActual || !altura || !edad) return 0
  const base = 10 * pesoActual + 6.25 * altura - 5 * edad
  const ajusteGenero = genero === 'Masculino' ? 5 : -161
  const bmr = base + ajusteGenero
  const factor = actividadFactor[actividad] ?? 1.3
  return Math.round(bmr * factor)
}

export const obtenerMetaCalorica = (pesoActual, pesoDeseado, tdee) => {
  if (!tdee) return 0
  const diferencia = pesoDeseado - pesoActual
  const ajuste = Math.min(Math.abs(diferencia) * 15, 400)
  const objetivo = diferencia < 0 ? tdee - ajuste : tdee + ajuste
  return Math.max(1400, Math.round(objetivo))
}

export const interpretarIMC = (imc) => {
  if (!imc) return 'Completa tus datos.'
  if (imc < 18.5) return 'Bajo peso'
  if (imc < 25) return 'Saludable'
  if (imc < 30) return 'Sobrepeso'
  return 'Atiende con un especialista'
}
