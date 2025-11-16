import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  Apple,
  BarChart3,
  CheckCircle2,
  Dumbbell,
  Flame,
  Home as HomeIcon,
  Salad,
  Scale,
  Sparkles,
  User,
  UtensilsCrossed,
  Weight,
} from 'lucide-react'
import confetti from 'canvas-confetti'
import toast, { Toaster } from 'react-hot-toast'

import {
  environments,
  trainingTypes,
  recipeLibrary,
  workoutCatalog,
} from './data/mockData'
import {
  calcularIMC,
  calcularTDEE,
  obtenerMetaCalorica,
  interpretarIMC,
} from './utils/calculations'

const filtrosRecetas = [
  'Todos',
  'Bajo en Carbohidratos',
  'Alto en Proteína',
  'Vegano',
  'Vegetariano',
  'Alto en Fibra',
  'Energético',
]

const navLinks = [
  { id: 'inicio', label: 'Inicio', icon: HomeIcon },
  { id: 'comidas', label: 'Comidas', icon: Salad },
  { id: 'ejercicios', label: 'Ejercicios', icon: Activity },
  { id: 'progreso', label: 'Progreso', icon: BarChart3 },
  { id: 'perfil', label: 'Perfil', icon: User },
]

const somatotypeOptions = [
  { value: 'Ectomorfo', detalle: 'delgado, metabolismo rápido' },
  { value: 'Mesomorfo', detalle: 'atlético, responde rápido al entrenamiento' },
  { value: 'Endomorfo', detalle: 'estructura robusta, tendencia a acumular grasa' },
]

const KG_TO_LB = 2.20462
const CM_PER_FT = 30.48
const STORAGE_KEY = 'igfitness-state'

const roundTo = (value, decimals = 2) =>
  Math.round(value * 10 ** decimals) / 10 ** decimals

const obtenerPesoVisible = (valorKg, unidad) => {
  if (valorKg === '' || valorKg === null || valorKg === undefined) return ''
  const numero = Number(valorKg)
  if (Number.isNaN(numero)) return ''
  const visible = unidad === 'kg' ? numero : numero * KG_TO_LB
  return roundTo(visible, 1).toString()
}

const obtenerAlturaVisible = (valorCm, unidad) => {
  if (valorCm === '' || valorCm === null || valorCm === undefined) return ''
  const numero = Number(valorCm)
  if (Number.isNaN(numero)) return ''
  const visible = unidad === 'cm' ? numero : numero / CM_PER_FT
  const decimales = unidad === 'cm' ? 0 : 2
  return roundTo(visible, decimales).toString()
}

const convertirPesoAInterno = (valor, unidad) => {
  const numero = Number(valor)
  if (Number.isNaN(numero) || numero <= 0) return null
  const kg = unidad === 'kg' ? numero : numero / KG_TO_LB
  return roundTo(kg, 2)
}

const convertirAlturaAInterno = (valor, unidad) => {
  const numero = Number(valor)
  if (Number.isNaN(numero) || numero <= 0) return null
  const cm = unidad === 'cm' ? numero : numero * CM_PER_FT
  return roundTo(cm, 1)
}

const formatearPesoConUnidad = (valorKg, unidad) => {
  if (valorKg === '' || valorKg === null || valorKg === undefined) return '--'
  const numero = Number(valorKg)
  if (Number.isNaN(numero)) return '--'
  const visible = unidad === 'kg' ? numero : numero * KG_TO_LB
  const valor = roundTo(visible, 1)
  return `${valor} ${unidad}`
}

const LogoMarca = () => (
  <div className="flex items-center gap-3">
    <div className="rounded-2xl bg-gradient-to-br from-primario to-secundario p-3 shadow-lg">
      <Dumbbell className="h-5 w-5 text-white" />
    </div>
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primario/70">IG Solutions</p>
      <p className="text-base font-bold text-primario">Salud Inteligente</p>
    </div>
  </div>
)

const buildChecklist = (items) =>
  Object.fromEntries(items.map((item) => [item.id, false]))

const mealImages = {
  Desayuno: 'https://images.unsplash.com/photo-1506086679527-9a5ad3690a4d?auto=format&fit=crop&w=900&q=80',
  Almuerzo: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
  Cena: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  Snacks: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=900&q=80',
}

const crearPlanNutricion = (meta = 2000) => {
  const calorias = meta || 2000
  return [
    {
      id: 'meal-1',
      tipo: 'Desayuno',
      platillo: 'Tostadas de centeno con aguacate, huevo pochado y microgreens.',
      calorias: Math.round(calorias * 0.25),
      detalle: 'Incluye té verde o infusión digestiva.',
      imagen: mealImages.Desayuno,
    },
    {
      id: 'meal-2',
      tipo: 'Almuerzo',
      platillo: 'Buda bowl con salmón sellado, arroz integral y vegetales asados.',
      calorias: Math.round(calorias * 0.35),
      detalle: 'Acompaña con vinagreta de cítricos y semillas de sésamo.',
      imagen: mealImages.Almuerzo,
    },
    {
      id: 'meal-3',
      tipo: 'Cena',
      platillo: 'Crema de coliflor y puerro + tortilla de claras con espinaca.',
      calorias: Math.round(calorias * 0.25),
      detalle: 'Ideal para recuperación muscular y descanso profundo.',
      imagen: mealImages.Cena,
    },
    {
      id: 'meal-4',
      tipo: 'Snacks',
      platillo: 'Yogur griego con frutos azules o mix de nueces con cacao nibs.',
      calorias: Math.round(calorias * 0.15),
      detalle: 'Escoge dos opciones durante el día.',
      imagen: mealImages.Snacks,
    },
  ]
}

const obtenerRutina = (entorno, tipo) =>
  workoutCatalog[entorno]?.[tipo] ? [...workoutCatalog[entorno][tipo]] : []

function App() {
  const persistedState = useMemo(() => {
    if (typeof window === 'undefined') return null
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (!saved) return null
      return JSON.parse(saved)
    } catch (error) {
      console.error('No se pudo cargar el estado guardado', error)
      return null
    }
  }, [])

  const planInicial = useMemo(() => crearPlanNutricion(2000), [])
  const rutinaInicial = useMemo(
    () => obtenerRutina(environments[0], trainingTypes[0]),
    []
  )

  const defaultProfile = {
    nombre: '',
    edad: '',
    genero: 'Femenino',
    pesoActual: '',
    pesoDeseado: '',
    altura: '',
    complexion: 'Mesomorfo',
    actividad: 'Moderado',
  }

  const [fase, setFase] = useState(() => persistedState?.fase ?? 'onboarding')
  const [currentStep, setCurrentStep] = useState(1)
  const [profile, setProfile] = useState(
    () => persistedState?.profile ?? defaultProfile
  )
  const [metrics, setMetrics] = useState(
    () =>
      persistedState?.metrics ?? {
        imc: 0,
        tdee: 0,
        metaCalorica: 0,
        interpretacion: '',
      }
  )
  const [preferences, setPreferences] = useState(
    () =>
      persistedState?.preferences ?? {
        entorno: environments[0],
        entrenamiento: trainingTypes[0],
      }
  )
  const [planNutricion, setPlanNutricion] = useState(
    () => persistedState?.planNutricion ?? planInicial
  )
  const [selectedFilter, setSelectedFilter] = useState(
    () => persistedState?.selectedFilter ?? 'Todos'
  )
  const [selectedRecipe, setSelectedRecipe] = useState(
    () => persistedState?.selectedRecipe ?? recipeLibrary[0]
  )
  const [rutinaDia, setRutinaDia] = useState(
    () => persistedState?.rutinaDia ?? rutinaInicial
  )
  const [checklistComidas, setChecklistComidas] = useState(() =>
    persistedState?.checklistComidas ?? buildChecklist(persistedState?.planNutricion ?? planInicial)
  )
  const [checklistEjercicios, setChecklistEjercicios] = useState(() =>
    persistedState?.checklistEjercicios ?? buildChecklist(persistedState?.rutinaDia ?? rutinaInicial)
  )
  const [resumenDiario, setResumenDiario] = useState(
    () =>
      persistedState?.resumenDiario ?? {
        consumidas: 1350,
        meta: 1800,
      }
  )
  const [racha, setRacha] = useState(() => persistedState?.racha ?? 3)
  const [pesoInicio, setPesoInicio] = useState(
    () => persistedState?.pesoInicio ?? null
  )
  const [pesoHistorico, setPesoHistorico] = useState(
    () => persistedState?.pesoHistorico ?? []
  )
  const [pesoTemporal, setPesoTemporal] = useState('')
  const [activeSection, setActiveSection] = useState('inicio')
  const [celebracionActiva, setCelebracionActiva] = useState(false)
  const [units, setUnits] = useState(
    () => persistedState?.units ?? { peso: 'kg', altura: 'cm' }
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    const payload = {
      profile,
      metrics,
      preferences,
      planNutricion,
      rutinaDia,
      checklistComidas,
      checklistEjercicios,
      resumenDiario,
      racha,
      pesoInicio,
      pesoHistorico,
      selectedFilter,
      selectedRecipe,
      fase,
      units,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [
    profile,
    metrics,
    preferences,
    planNutricion,
    rutinaDia,
    checklistComidas,
    checklistEjercicios,
    resumenDiario,
    racha,
    pesoInicio,
    pesoHistorico,
    selectedFilter,
    selectedRecipe,
    fase,
    units,
  ])

  const planListo = fase === 'dashboard'

  const progresoPeso = useMemo(() => {
    const actual = Number(profile.pesoActual)
    const objetivo = Number(profile.pesoDeseado)
    if (!pesoInicio || !actual || !objetivo) return 0
    const total = Math.abs(pesoInicio - objetivo)
    if (total === 0) return 100
    const restante = Math.abs(actual - objetivo)
    return Math.min(100, Math.round((1 - restante / total) * 100))
  }, [pesoInicio, profile.pesoActual, profile.pesoDeseado])

  const progresoCalorias = useMemo(() => {
    if (!resumenDiario.meta) return 0
    return Math.min(100, Math.round((resumenDiario.consumidas / resumenDiario.meta) * 100))
  }, [resumenDiario])

  const recetasFiltradas = useMemo(() => {
    if (selectedFilter === 'Todos') return recipeLibrary
    return recipeLibrary.filter((receta) => receta.categoria.includes(selectedFilter))
  }, [selectedFilter])

  const manejarCambioPerfil = (campo, valor) => {
    setProfile((prev) => ({ ...prev, [campo]: valor }))
  }

  const manejarPesoInput = (campo, valor) => {
    if (valor === '') {
      setProfile((prev) => ({ ...prev, [campo]: '' }))
      return
    }
    const convertido = convertirPesoAInterno(valor, units.peso)
    if (convertido === null) return
    setProfile((prev) => ({ ...prev, [campo]: convertido }))
  }

  const manejarAlturaInput = (valor) => {
    if (valor === '') {
      setProfile((prev) => ({ ...prev, altura: '' }))
      return
    }
    const convertido = convertirAlturaAInterno(valor, units.altura)
    if (convertido === null) return
    setProfile((prev) => ({ ...prev, altura: convertido }))
  }

  const cambiarUnidad = (tipo, nuevoValor) => {
    setUnits((prev) => ({ ...prev, [tipo]: nuevoValor }))
  }

  const actualizarPreferencias = (campo, valor) => {
    const nuevasPreferencias = { ...preferences, [campo]: valor }
    setPreferences(nuevasPreferencias)
    if (fase === 'dashboard') {
      const nuevaRutina = obtenerRutina(
        nuevasPreferencias.entorno,
        nuevasPreferencias.entrenamiento
      )
      setRutinaDia(nuevaRutina)
      setChecklistEjercicios(buildChecklist(nuevaRutina))
      setCelebracionActiva(false)
    }
  }

  const evaluarChecklists = (estadoComidas, estadoEjercicios) => {
    if (!planListo) return
    const comidasCompletas = Object.values(estadoComidas).every(Boolean)
    const ejerciciosCompletos = Object.values(estadoEjercicios).every(Boolean)
    const todoListo = comidasCompletas && ejerciciosCompletos

    if (todoListo && !celebracionActiva) {
      toast.success('¡Completaste todas tus tareas del día!')
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } })
      setCelebracionActiva(true)
      setRacha((prev) => prev + 1)
    } else if (!todoListo && celebracionActiva) {
      setCelebracionActiva(false)
    }
  }

  const avanzarPaso = () => setCurrentStep((prev) => Math.min(prev + 1, 2))
  const retrocederPaso = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

  const handleProfileSubmit = (e) => {
    e.preventDefault()
    const pesoActual = Number(profile.pesoActual)
    const pesoDeseado = Number(profile.pesoDeseado)
    const altura = Number(profile.altura)
    const edad = Number(profile.edad)

    if (!profile.nombre || !pesoActual || !pesoDeseado || !altura || !edad) {
      toast.error('Por favor completa todos los campos requeridos.')
      return
    }

    const imc = calcularIMC(pesoActual, altura)
    const tdee = calcularTDEE({
      pesoActual,
      altura,
      edad,
      genero: profile.genero,
      actividad: profile.actividad,
    })
    const metaCalorica = obtenerMetaCalorica(pesoActual, pesoDeseado, tdee)
    const interpretacion = interpretarIMC(imc)

    setMetrics({ imc, tdee, metaCalorica, interpretacion })
    setFase('plan')
    toast.success('Perfil registrado. ¡Vamos por tu plan!')
  }

  const handleGeneratePlan = () => {
    if (!metrics.metaCalorica) {
      toast.error('Primero completa el perfil y cálculo metabólico.')
      return
    }

    const nuevaRutina = obtenerRutina(preferences.entorno, preferences.entrenamiento)
    const nuevoPlanNutricion = crearPlanNutricion(metrics.metaCalorica)

    setRutinaDia(nuevaRutina)
    setPlanNutricion(nuevoPlanNutricion)
    setResumenDiario({
      consumidas: Math.round(metrics.metaCalorica * 0.65),
      meta: metrics.metaCalorica,
    })
    setChecklistComidas(buildChecklist(nuevoPlanNutricion))
    setChecklistEjercicios(buildChecklist(nuevaRutina))
    setPesoInicio(Number(profile.pesoActual))
    setPesoHistorico([{ fecha: 'Hoy', peso: Number(profile.pesoActual) }])
    setCelebracionActiva(false)
    setFase('dashboard')
    toast.success('¡Plan personalizado generado!')
  }

  const toggleComida = (id) => {
    setChecklistComidas((prev) => {
      const actualizado = { ...prev, [id]: !prev[id] }
      evaluarChecklists(actualizado, checklistEjercicios)
      return actualizado
    })
  }

  const toggleEjercicio = (id) => {
    setChecklistEjercicios((prev) => {
      const actualizado = { ...prev, [id]: !prev[id] }
      evaluarChecklists(checklistComidas, actualizado)
      return actualizado
    })
  }

  const registrarPeso = () => {
    const pesoInterno = convertirPesoAInterno(pesoTemporal, units.peso)
    if (!pesoInterno) {
      toast.error(`Ingresa un peso válido en ${units.peso}.`)
      return
    }

    setProfile((prev) => ({ ...prev, pesoActual: pesoInterno }))
    setPesoHistorico((prev) => [...prev, { fecha: 'Actualizado', peso: pesoInterno }])
    setPesoTemporal('')
    toast.success('Peso actualizado en tu panel.')
  }

  const desplazarseASeccion = (id) => {
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const renderStepper = () => (
    <div className="flex items-center gap-4">
      {[1, 2].map((paso) => (
        <div key={paso} className="flex items-center gap-2">
          <div
            className={`h-10 w-10 rounded-full text-sm font-semibold flex items-center justify-center border ${
              currentStep === paso ? 'bg-primario text-white border-primario' : 'border-acento text-primario'
            }`}
          >
            {paso}
          </div>
          {paso < 2 && <div className="h-0.5 w-12 bg-acento/60" />}
        </div>
      ))}
    </div>
  )

  const renderOnboarding = () => (
    <section className="min-h-screen bg-fondo text-texto">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-10">
        <header className="rounded-3xl bg-white/80 p-6 shadow-suave">
          <LogoMarca />
          <h1 className="mt-4 text-4xl font-bold text-primario">
            Diseñemos tu viaje de bienestar personalizado
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-texto/80">
            Responde este onboarding rápido para calcular tu IMC, TDEE y necesidades calóricas.
            Usaremos esta información para crear un plan de entrenamiento y nutrición a tu medida.
          </p>
        </header>

        <div className="rounded-3xl bg-white p-6 shadow-suave">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-6">
            <h2 className="text-xl font-semibold text-primario">Onboarding inteligente</h2>
            {renderStepper()}
          </div>

          <form className="mt-6 space-y-6" onSubmit={handleProfileSubmit}>
            {currentStep === 1 && (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-primario">Nombre completo</span>
                  <input
                    type="text"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    placeholder="Ej. Isabel García"
                    value={profile.nombre}
                    onChange={(e) => manejarCambioPerfil('nombre', e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-primario">Edad</span>
                  <input
                    type="number"
                    min="15"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    placeholder="28"
                    value={profile.edad}
                    onChange={(e) => manejarCambioPerfil('edad', e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-primario">Género</span>
                  <select
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    value={profile.genero}
                    onChange={(e) => manejarCambioPerfil('genero', e.target.value)}
                  >
                    <option>Femenino</option>
                    <option>Masculino</option>
                    <option>No binario</option>
                  </select>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-primario">Somatotipo</span>
                  <select
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    value={profile.complexion}
                    onChange={(e) => manejarCambioPerfil('complexion', e.target.value)}
                  >
                    {somatotypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {`${option.value} (${option.detalle})`}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {currentStep === 2 && (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm font-medium text-primario">
                    <span>Peso actual ({units.peso})</span>
                    <select
                      className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs text-primario"
                      value={units.peso}
                      onChange={(e) => cambiarUnidad('peso', e.target.value)}
                    >
                      <option value="kg">kg</option>
                      <option value="lb">lb</option>
                    </select>
                  </div>
                  <input
                    type="number"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    placeholder={units.peso === 'kg' ? '70' : '154'}
                    value={obtenerPesoVisible(profile.pesoActual, units.peso)}
                    onChange={(e) => manejarPesoInput('pesoActual', e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm font-medium text-primario">
                    <span>Peso deseado ({units.peso})</span>
                  </div>
                  <input
                    type="number"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    placeholder={units.peso === 'kg' ? '62' : '136'}
                    value={obtenerPesoVisible(profile.pesoDeseado, units.peso)}
                    onChange={(e) => manejarPesoInput('pesoDeseado', e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm font-medium text-primario">
                    <span>Altura ({units.altura})</span>
                    <select
                      className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs text-primario"
                      value={units.altura}
                      onChange={(e) => cambiarUnidad('altura', e.target.value)}
                    >
                      <option value="cm">cm</option>
                      <option value="pie">pie</option>
                    </select>
                  </div>
                  <input
                    type="number"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    placeholder={units.altura === 'cm' ? '168' : '5.5'}
                    value={obtenerAlturaVisible(profile.altura, units.altura)}
                    onChange={(e) => manejarAlturaInput(e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-primario">Nivel de actividad</span>
                  <select
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                    value={profile.actividad}
                    onChange={(e) => manejarCambioPerfil('actividad', e.target.value)}
                  >
                    <option>Sedentario</option>
                    <option>Moderado</option>
                    <option>Activo</option>
                  </select>
                </label>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <Sparkles className="h-5 w-5 text-secundario" />
                <span>Datos protegidos · Puedes editar luego.</span>
              </div>
              <div className="flex gap-3">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={retrocederPaso}
                    className="rounded-2xl border border-primario/30 px-5 py-2 text-primario"
                  >
                    Volver
                  </button>
                )}
                {currentStep < 2 && (
                  <button
                    type="button"
                    onClick={avanzarPaso}
                    className="rounded-2xl bg-primario px-5 py-2 font-semibold text-white shadow-suave"
                  >
                    Siguiente
                  </button>
                )}
                {currentStep === 2 && (
                  <button
                    type="submit"
                    className="rounded-2xl bg-secundario px-6 py-2 font-semibold text-primario"
                  >
                    Calcular IMC/TDEE
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
      <footer className="mt-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} IG Solutions · Todos los derechos reservados</footer>
      <Toaster position="top-right" />
    </section>
  )

  const renderPlanGenerator = () => (
    <section className="min-h-screen bg-fondo px-6 py-10 text-texto">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="rounded-3xl bg-white p-6 shadow-suave">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primario/60">
            Paso 2 · Creación de plan
          </p>
          <h2 className="mt-3 text-3xl font-bold text-primario">
            Ajusta tus preferencias para generar la rutina y nutrición ideales
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                id: 'imc',
                titulo: 'IMC',
                valor: metrics.imc || '--',
                detalle: metrics.interpretacion || 'Completa el onboarding',
                icon: Activity,
                badge: 'bg-primario/10 text-primario',
              },
              {
                id: 'tdee',
                titulo: 'TDEE estimado',
                valor: metrics.tdee ? `${metrics.tdee} kcal` : '--',
                detalle: 'Gasto calórico diario',
                icon: Flame,
                badge: 'bg-secundario/10 text-secundario',
              },
              {
                id: 'meta',
                titulo: 'Meta calórica',
                valor: metrics.metaCalorica ? `${metrics.metaCalorica} kcal` : '--',
                detalle: 'Para alcanzar tu peso objetivo',
                icon: Apple,
                badge: 'bg-amber-100 text-amber-600',
              },
            ].map(({ id, titulo, valor, detalle, icon, badge }) => {
              const IconComponent = icon
              return (
                <div key={id} className="rounded-2xl bg-gradient-to-b from-white to-fondo p-5 shadow-suave">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${badge}`}>
                      <IconComponent className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primario/60">{titulo}</p>
                      <p className="text-3xl font-bold text-primario">{valor}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-slate-500">{detalle}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-suave">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-100 pb-6">
            <div>
              <p className="text-sm font-medium text-primario/80">Preferencias actuales</p>
              <h3 className="text-2xl font-semibold text-primario">Personaliza tu entorno y estilo de entrenamiento</h3>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-fondo px-4 py-2 text-sm text-primario">
              <Sparkles className="h-4 w-4" /> Plan asistido por IA wellness
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-primario">¿Dónde quieres entrenar?</span>
              <select
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                value={preferences.entorno}
                onChange={(e) => actualizarPreferencias('entorno', e.target.value)}
              >
                {environments.map((env) => (
                  <option key={env}>{env}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-primario">Tipo de entrenamiento preferido</span>
              <select
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-primario"
                value={preferences.entrenamiento}
                onChange={(e) => actualizarPreferencias('entrenamiento', e.target.value)}
              >
                {trainingTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
          </div>

          <button
            onClick={handleGeneratePlan}
            className="mt-6 w-full rounded-2xl bg-primario py-3 text-lg font-semibold text-white shadow-suave transition hover:bg-primario/90"
          >
            Generar mi plan
          </button>
        </div>
      </div>
      <Toaster position="top-right" />
    </section>
  )

  const renderDashboard = () => (
    <div className="min-h-screen bg-fondo text-texto">
      <div className="lg:flex">
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:gap-6 lg:bg-white lg:p-6 lg:shadow-suave">
          <LogoMarca />
          <p className="text-sm text-slate-500">Tu panel de bienestar integral</p>
          <nav className="space-y-2">
            {navLinks.map(({ id, label, icon }) => {
              const IconComponent = icon
              return (
                <button
                  key={id}
                  onClick={() => desplazarseASeccion(id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-2 text-left text-sm font-semibold transition ${
                    activeSection === id ? 'bg-primario text-white' : 'text-primario hover:bg-fondo'
                  }`}
                >
                  <IconComponent className="h-4 w-4" /> {label}
                </button>
              )
            })}
          </nav>
        </aside>

        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-10">
          <section id="inicio" className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-r from-primario to-[#176B87] p-6 text-white shadow-suave">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Bienvenida</p>
              <h1 className="mt-2 text-3xl font-semibold">Hola {profile.nombre || 'Atleta IG'}, listo/a para tu racha #{racha}?</h1>
              <p className="mt-2 max-w-2xl text-white/80">
                Basado en tu IMC {metrics.imc} ({metrics.interpretacion}), asignamos un objetivo calórico diario de {metrics.metaCalorica} kcal.
                Mantén las checklists al día y celebraremos cada logro.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
                  <Flame className="h-4 w-4" /> Racha {racha} días
                </div>
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
                  <Apple className="h-4 w-4" /> Plan nutricional activo
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-3xl bg-white p-5 shadow-suave">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-primario/70">Calorías del día</p>
                    <p className="text-3xl font-semibold text-primario">
                      {resumenDiario.consumidas}/{resumenDiario.meta} kcal
                    </p>
                  </div>
                  <Flame className="h-10 w-10 text-secundario" />
                </div>
                <div className="mt-4 h-3 w-full rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-secundario" style={{ width: `${progresoCalorias}%` }} />
                </div>
                <p className="mt-2 text-xs text-slate-500">Meta cubierta al {progresoCalorias}%</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-suave">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-primario/70">Progreso de peso</p>
                    <p className="text-3xl font-semibold text-primario">
                      {formatearPesoConUnidad(profile.pesoActual, units.peso)}
                    </p>
                  </div>
                  <Scale className="h-10 w-10 text-secundario" />
                </div>
                <div className="mt-4 h-3 w-full rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-primario" style={{ width: `${progresoPeso}%` }} />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Objetivo: {formatearPesoConUnidad(profile.pesoDeseado, units.peso)}
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-suave">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-primario/70">Racha activa</p>
                    <p className="text-3xl font-semibold text-primario">{racha} días</p>
                  </div>
                  <CheckCircle2 className="h-10 w-10 text-secundario" />
                </div>
                <p className="mt-4 text-sm text-slate-600">Completa tus checklists para mantener la racha encendida.</p>
              </div>
            </div>
          </section>

          <section id="comidas" className="mt-10 space-y-6">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primario/60">Nutrición & recetas</p>
              <h2 className="text-2xl font-bold text-primario">Plan del día</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {planNutricion.map((meal) => (
                <div key={meal.id} className="overflow-hidden rounded-3xl bg-white shadow-suave">
                  <div className="relative h-40 w-full">
                    <img
                      src={meal.imagen}
                      alt={`Foto representativa de ${meal.tipo}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-primario">
                      {meal.tipo}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 p-5">
                    <div>
                      <h3 className="text-lg font-semibold text-primario">{meal.platillo}</h3>
                      <p className="mt-2 text-sm text-slate-500">{meal.detalle}</p>
                    </div>
                    <label className="flex items-center gap-2 text-sm text-primario">
                      <input
                        type="checkbox"
                        checked={!!checklistComidas[meal.id]}
                        onChange={() => toggleComida(meal.id)}
                        className="h-5 w-5 rounded border-primario text-primario focus:ring-primario"
                      />
                      Listo
                    </label>
                  </div>
                  <p className="px-5 pb-5 text-sm font-semibold text-secundario">{meal.calorias} kcal</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-suave">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-primario/60">Biblioteca saludable</p>
                  <h3 className="text-xl font-semibold text-primario">Recetas recomendadas</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {filtrosRecetas.map((filtro) => (
                    <button
                      key={filtro}
                      onClick={() => setSelectedFilter(filtro)}
                      className={`rounded-full border px-4 py-1 text-sm ${
                        selectedFilter === filtro
                          ? 'border-primario bg-primario text-white'
                          : 'border-slate-200 text-primario'
                      }`}
                    >
                      {filtro}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2 grid gap-4 md:grid-cols-2">
                  {recetasFiltradas.map((receta) => (
                    <button
                      key={receta.id}
                      onClick={() => setSelectedRecipe(receta)}
                      className={`rounded-2xl border p-4 text-left transition ${
                        selectedRecipe.id === receta.id ? 'border-primario bg-fondo' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <h4 className="text-lg font-semibold text-primario">{receta.titulo}</h4>
                      <p className="mt-1 text-sm text-slate-500">{receta.descripcion}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.25em] text-primario/60">
                        {receta.categoria.join(' · ')}
                      </p>
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl border border-slate-100 bg-fondo p-4">
                  <h4 className="text-lg font-semibold text-primario">{selectedRecipe.titulo}</h4>
                  <p className="mt-1 text-sm text-slate-500">{selectedRecipe.descripcion}</p>
                  <p className="mt-3 text-sm font-semibold text-secundario">
                    {selectedRecipe.calorias} kcal · {selectedRecipe.tiempo}
                  </p>
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primario/60">Ingredientes</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-600">
                      {selectedRecipe.ingredientes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primario/60">Preparación</p>
                    <ol className="mt-2 list-decimal space-y-1 pl-4 text-sm text-slate-600">
                      {selectedRecipe.pasos.map((paso) => (
                        <li key={paso}>{paso}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="ejercicios" className="mt-10 space-y-6">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primario/60">Entrenamiento del día</p>
              <h2 className="text-2xl font-bold text-primario">Rutina {preferences.entrenamiento} · {preferences.entorno}</h2>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-suave">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-primario">Cambiar entorno</span>
                  <select
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                    value={preferences.entorno}
                    onChange={(e) => setPreferences((prev) => ({ ...prev, entorno: e.target.value }))}
                  >
                    {environments.map((env) => (
                      <option key={env}>{env}</option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-primario">Cambiar enfoque</span>
                  <select
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                    value={preferences.entrenamiento}
                    onChange={(e) => setPreferences((prev) => ({ ...prev, entrenamiento: e.target.value }))}
                  >
                    {trainingTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {rutinaDia.map((ejercicio) => (
                  <div key={ejercicio.id} className="overflow-hidden rounded-2xl border border-slate-100">
                    <div className="relative h-36 w-full">
                      <img
                        src={ejercicio.imagen}
                        alt={`Ejercicio de ${ejercicio.enfoque}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute left-4 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">
                        {preferences.entorno}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4 p-4">
                      <div>
                        <h4 className="text-lg font-semibold text-primario">{ejercicio.nombre}</h4>
                        <p className="text-sm text-slate-500">{ejercicio.enfoque}</p>
                        <p className="mt-3 text-sm font-medium text-secundario">
                          {ejercicio.series} series · {ejercicio.repeticiones} · Descanso {ejercicio.descanso}
                        </p>
                      </div>
                      <label className="flex items-center gap-2 text-sm text-primario">
                        <input
                          type="checkbox"
                          checked={!!checklistEjercicios[ejercicio.id]}
                          onChange={() => toggleEjercicio(ejercicio.id)}
                          className="h-5 w-5 rounded border-primario text-primario focus:ring-primario"
                        />
                        Hecho
                      </label>
                    </div>
                  </div>
                ))}
                {!rutinaDia.length && (
                  <p className="rounded-2xl border border-dashed border-primario/30 p-4 text-center text-sm text-primario">
                    Selecciona otra combinación para ver sugerencias.
                  </p>
                )}
              </div>
            </div>
          </section>

          <section id="progreso" className="mt-10 space-y-6">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primario/60">Seguimiento y registro</p>
              <h2 className="text-2xl font-bold text-primario">Actualiza tu evolución</h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 shadow-suave">
                <div className="flex items-center gap-3">
                  <Weight className="h-10 w-10 text-secundario" />
                  <div>
                    <p className="text-sm font-semibold text-primario/70">
                      Registrar peso ({units.peso})
                    </p>
                    <p className="text-sm text-slate-500">
                      Actualiza tus métricas para recalibrar el plan nutricional.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-3">
                  <input
                    type="number"
                    placeholder={`Ingresa peso en ${units.peso}`}
                    value={pesoTemporal}
                    onChange={(e) => setPesoTemporal(e.target.value)}
                    className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-primario"
                  />
                  <button
                    onClick={registrarPeso}
                    className="rounded-2xl bg-primario px-4 py-3 text-sm font-semibold text-white"
                  >
                    Registrar
                  </button>
                </div>
                <div className="mt-4 space-y-2 text-sm text-slate-500">
                  {pesoHistorico.map((registro, idx) => (
                    <p key={`${registro.fecha}-${idx}`}>
                      {registro.fecha}:{' '}
                      <span className="font-semibold text-primario">
                        {formatearPesoConUnidad(registro.peso, units.peso)}
                      </span>
                    </p>
                  ))}
                  {!pesoHistorico.length && <p>Sin registros adicionales.</p>}
                </div>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-suave">
                <div className="flex items-center gap-3">
                  <UtensilsCrossed className="h-10 w-10 text-secundario" />
                  <div>
                    <p className="text-sm font-semibold text-primario/70">Checklist diaria</p>
                    <p className="text-sm text-slate-500">Marca comidas y ejercicios para cerrar tu día.</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-primario/60">Comidas</p>
                    <ul className="mt-2 space-y-2 text-sm text-slate-600">
                      {planNutricion.map((meal) => (
                        <li key={meal.id} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={!!checklistComidas[meal.id]}
                            onChange={() => toggleComida(meal.id)}
                            className="h-4 w-4 rounded border-primario text-primario focus:ring-primario"
                          />
                          {meal.tipo}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-primario/60">Ejercicios</p>
                    <ul className="mt-2 space-y-2 text-sm text-slate-600">
                      {rutinaDia.map((ejercicio) => (
                        <li key={ejercicio.id} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={!!checklistEjercicios[ejercicio.id]}
                            onChange={() => toggleEjercicio(ejercicio.id)}
                            className="h-4 w-4 rounded border-primario text-primario focus:ring-primario"
                          />
                          {ejercicio.nombre}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="perfil" className="mt-10">
            <div className="rounded-3xl bg-white p-6 shadow-suave">
              <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-4">
                <div className="h-12 w-12 rounded-2xl bg-fondo flex items-center justify-center">
                  <User className="h-6 w-6 text-primario" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-primario/60">Perfil metabólico</p>
                  <h3 className="text-2xl font-semibold text-primario">{profile.nombre || 'Usuario IG Fitness'}</h3>
                </div>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl bg-fondo p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-primario/60">Somatotipo</p>
                  <p className="mt-2 text-lg font-semibold text-primario">{profile.complexion}</p>
                </div>
                <div className="rounded-2xl bg-fondo p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-primario/60">Nivel actividad</p>
                  <p className="mt-2 text-lg font-semibold text-primario">{profile.actividad}</p>
                </div>
                <div className="rounded-2xl bg-fondo p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-primario/60">IMC</p>
                  <p className="mt-2 text-lg font-semibold text-primario">{metrics.imc}</p>
                </div>
                <div className="rounded-2xl bg-fondo p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-primario/60">TDEE</p>
                  <p className="mt-2 text-lg font-semibold text-primario">{metrics.tdee} kcal</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                Ajusta tus preferencias cuando quieras desde las secciones de Comidas o Ejercicios para recibir nuevas recomendaciones inteligentes.
              </p>
            </div>
          </section>
        </main>
      </div>

      <nav className="fixed bottom-3 left-0 right-0 z-20 mx-auto flex max-w-md items-center justify-around rounded-2xl border border-white/70 bg-white/90 px-4 py-2 shadow-suave lg:hidden">
        {navLinks.map(({ id, label, icon }) => {
          const IconComponent = icon
          return (
            <button
              key={id}
              onClick={() => desplazarseASeccion(id)}
              className={`flex flex-col items-center text-xs font-semibold ${
                activeSection === id ? 'text-primario' : 'text-slate-400'
              }`}
            >
              <IconComponent className="h-5 w-5" />
              {label}
            </button>
          )
        })}
      </nav>
      <footer className="py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} IG Solutions · Salud y bienestar inteligente</footer>
      <Toaster position="top-right" />
    </div>
  )

  if (fase === 'onboarding') return renderOnboarding()
  if (fase === 'plan') return renderPlanGenerator()
  return renderDashboard()
}

export default App
