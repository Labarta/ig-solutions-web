export const environments = ['Gimnasio', 'Casa', 'Aire Libre']
export const trainingTypes = ['Pesas', 'Cardio', 'Calistenia', 'Yoga']

export const recipeLibrary = [
  {
    id: 'rec-01',
    titulo: 'Bowl de Quinoa Mediterráneo',
    categoria: ['Alto en Proteína', 'Vegano'],
    descripcion: 'Quinoa tibia con garbanzos tostados, pepino, aceitunas kalamata y aderezo de limón con tahini.',
    calorias: 480,
    tiempo: '20 min',
    imagen: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80',
    ingredientes: ['90 g de quinoa cocida', '80 g de garbanzos al horno', '1/2 pepino en cubos', '30 g de aceitunas', '2 cdas de tahini', 'Limón y hierbas frescas'],
    pasos: [
      'Cocer la quinoa y dejar airear para mantener la textura suelta.',
      'Mezclar con los garbanzos, el pepino y las aceitunas.',
      'Batir tahini, limón y agua hasta lograr un aderezo cremoso y verter sobre el bowl.'
    ],
  },
  {
    id: 'rec-02',
    titulo: 'Poke de Salmón y Mango',
    categoria: ['Alto en Proteína', 'Bajo en Carbohidratos'],
    descripcion: 'Cubos de salmón fresco marinados en tamari con mango, edamame y arroz de coliflor.',
    calorias: 420,
    tiempo: '18 min',
    imagen: 'https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80',
    ingredientes: ['120 g de salmón en cubos', '1 mango pequeño', '1 taza de arroz de coliflor', '1/2 taza de edamame', '2 cdas de tamari', 'Aceite de sésamo'],
    pasos: [
      'Saltear ligeramente el arroz de coliflor y reservar.',
      'Marinar el salmón con tamari, jengibre y aceite de sésamo durante 10 minutos.',
      'Servir con el mango, el edamame y semillas de sésamo encima.'
    ],
  },
  {
    id: 'rec-03',
    titulo: 'Crepes de Avena con Frutos Azules',
    categoria: ['Energético', 'Vegetariano'],
    descripcion: 'Crepes suaves de avena y claras con relleno de ricota ligera y frutos azules frescos.',
    calorias: 360,
    tiempo: '25 min',
    imagen: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
    ingredientes: ['1 taza de avena', '3 claras de huevo', '120 ml de bebida vegetal', '80 g de ricota light', 'Arándanos y moras', 'Canela en polvo'],
    pasos: [
      'Licuar avena, claras y bebida vegetal hasta obtener una mezcla homogénea.',
      'Cocinar los crepes en sartén antiadherente hasta dorar.',
      'Rellenar con ricota, frutos azules y un toque de canela.'
    ],
  },
  {
    id: 'rec-04',
    titulo: 'Tazón Verde Detox',
    categoria: ['Vegano', 'Bajo en Carbohidratos'],
    descripcion: 'Base de kale masajeada con aguacate, tofu horneado y vinagreta de pepino y menta.',
    calorias: 330,
    tiempo: '15 min',
    imagen: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=900&q=80',
    ingredientes: ['2 tazas de kale', '1/2 aguacate', '100 g de tofu firme', 'Pepino rallado', 'Menta fresca', 'Vinagre de arroz'],
    pasos: [
      'Masajear el kale con unas gotas de aceite de oliva hasta ablandarlo.',
      'Hornear el tofu con paprika y sal marina.',
      'Topping con aguacate, pepino, menta y vinagreta ligera.'
    ],
  },
  {
    id: 'rec-05',
    titulo: 'Curry Suave de Garbanzos y Coco',
    categoria: ['Alto en Fibra', 'Vegano'],
    descripcion: 'Estofado cremoso de garbanzos en leche de coco ligero con cúrcuma y espinacas.',
    calorias: 510,
    tiempo: '30 min',
    imagen: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=900&q=80',
    ingredientes: ['1 lata de garbanzos', '200 ml de leche de coco light', '1 taza de espinacas', 'Cúrcuma y comino', '1 tomate picado', 'Arroz integral para acompañar'],
    pasos: [
      'Saltear el tomate con especias hasta formar una pasta aromática.',
      'Agregar garbanzos y leche de coco, cocinar 10 minutos.',
      ' Terminar con espinacas frescas y servir con arroz integral.'
    ],
  },
  {
    id: 'rec-06',
    titulo: 'Wrap de Pollo Mediterráneo',
    categoria: ['Alto en Proteína'],
    descripcion: 'Tortilla integral rellena de pollo a la plancha, hummus, rúcula y vegetales encurtidos.',
    calorias: 430,
    tiempo: '12 min',
    imagen: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80',
    ingredientes: ['1 tortilla integral', '120 g de pollo en tiras', '2 cdas de hummus', 'Rúcula fresca', 'Pimientos encurtidos', 'Yogur griego con limón'],
    pasos: [
      'Dorar el pollo con orégano y limón.',
      'Untar hummus en la tortilla y agregar el pollo y las verduras.',
      'Enrollar y sellar en sartén para dar textura crujiente.'
    ],
  },
]

const workoutImages = {
  Pesas: 'https://images.unsplash.com/photo-1517964603305-11c74e50b2d2?auto=format&fit=crop&w=900&q=80',
  Cardio: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
  Calistenia: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
  Yoga: 'https://images.unsplash.com/photo-1518611012118-6a5b31535e72?auto=format&fit=crop&w=900&q=80',
}

const buildWorkouts = (items, tipo) =>
  items.map((item) => ({ ...item, imagen: workoutImages[tipo] }))

export const workoutCatalog = {
  Gimnasio: {
    Pesas: buildWorkouts(
      [
        { id: 'gym-pesas-1', nombre: 'Sentadilla frontal', series: '4', repeticiones: '8-10', descanso: '75 seg', enfoque: 'Piernas y core' },
        { id: 'gym-pesas-2', nombre: 'Press inclinado con mancuernas', series: '4', repeticiones: '10', descanso: '60 seg', enfoque: 'Pectoral superior' },
        { id: 'gym-pesas-3', nombre: 'Remo con barra', series: '4', repeticiones: '8-12', descanso: '75 seg', enfoque: 'Espalda media' },
        { id: 'gym-pesas-4', nombre: 'Hip thrust', series: '3', repeticiones: '12', descanso: '60 seg', enfoque: 'Glúteos' },
      ],
      'Pesas'
    ),
    Cardio: buildWorkouts(
      [
        { id: 'gym-cardio-1', nombre: 'Sprints en cinta', series: '10', repeticiones: '40" rápido / 20" suave', descanso: 'Según bloque', enfoque: 'HIIT' },
        { id: 'gym-cardio-2', nombre: 'Bike Assault', series: '5', repeticiones: '3 min fuerte / 1 min suave', descanso: '1 min', enfoque: 'Resistencia' },
        { id: 'gym-cardio-3', nombre: 'Remo ergómetro', series: '4', repeticiones: '500 m', descanso: '90 seg', enfoque: 'Capacidad pulmonar' },
      ],
      'Cardio'
    ),
    Calistenia: buildWorkouts(
      [
        { id: 'gym-calis-1', nombre: 'Dominadas asistidas', series: '4', repeticiones: 'AMRAP', descanso: '60 seg', enfoque: 'Espalda y brazos' },
        { id: 'gym-calis-2', nombre: 'Fondos en paralelas', series: '4', repeticiones: '10-12', descanso: '60 seg', enfoque: 'Pecho y tríceps' },
        { id: 'gym-calis-3', nombre: 'Plancha con desplazamiento', series: '3', repeticiones: '45 seg', descanso: '45 seg', enfoque: 'Core' },
      ],
      'Calistenia'
    ),
    Yoga: buildWorkouts(
      [
        { id: 'gym-yoga-1', nombre: 'Vinyasa detox', series: '3', repeticiones: '8 posturas', descanso: 'Respiración', enfoque: 'Movilidad' },
        { id: 'gym-yoga-2', nombre: 'Savasana guiada', series: '1', repeticiones: '10 min', descanso: '-', enfoque: 'Recuperación' },
        { id: 'gym-yoga-3', nombre: 'Trabajo de equilibrio', series: '3', repeticiones: '5 posturas', descanso: '30 seg', enfoque: 'Estabilidad' },
      ],
      'Yoga'
    ),
  },
  Casa: {
    Pesas: buildWorkouts(
      [
        { id: 'home-pesas-1', nombre: 'Sentadilla goblet', series: '4', repeticiones: '12', descanso: '60 seg', enfoque: 'Piernas' },
        { id: 'home-pesas-2', nombre: 'Peso muerto rumano con mancuerna', series: '3', repeticiones: '12', descanso: '60 seg', enfoque: 'Cadena posterior' },
        { id: 'home-pesas-3', nombre: 'Press de hombros unilateral', series: '3', repeticiones: '12', descanso: '45 seg', enfoque: 'Hombros' },
      ],
      'Pesas'
    ),
    Cardio: buildWorkouts(
      [
        { id: 'home-cardio-1', nombre: 'Tabata de jumping jacks y mountain climbers', series: '8', repeticiones: '20" ON / 10" OFF', descanso: 'Según bloque', enfoque: 'HIIT' },
        { id: 'home-cardio-2', nombre: 'Escalera de low impact', series: '5', repeticiones: '1 min cada ejercicio', descanso: '30 seg', enfoque: 'Resistencia' },
        { id: 'home-cardio-3', nombre: 'Shadow boxing', series: '4', repeticiones: '3 min', descanso: '1 min', enfoque: 'Coordinación' },
      ],
      'Cardio'
    ),
    Calistenia: buildWorkouts(
      [
        { id: 'home-calis-1', nombre: 'Push ups tempo 3-1-1', series: '4', repeticiones: '10', descanso: '45 seg', enfoque: 'Pecho' },
        { id: 'home-calis-2', nombre: 'Pistol squat asistida', series: '3', repeticiones: '8 por pierna', descanso: '45 seg', enfoque: 'Piernas' },
        { id: 'home-calis-3', nombre: 'Hollow hold + superman', series: '3', repeticiones: '30 seg cada uno', descanso: '30 seg', enfoque: 'Core' },
      ],
      'Calistenia'
    ),
    Yoga: buildWorkouts(
      [
        { id: 'home-yoga-1', nombre: 'Flow de amanecer', series: '1', repeticiones: '20 min', descanso: '-', enfoque: 'Energía' },
        { id: 'home-yoga-2', nombre: 'Respiración cuadrada', series: '4', repeticiones: '4 ciclos', descanso: 'Respiración', enfoque: 'Gestión del estrés' },
        { id: 'home-yoga-3', nombre: 'Estiramiento restaurativo', series: '1', repeticiones: '15 min', descanso: '-', enfoque: 'Recuperación' },
      ],
      'Yoga'
    ),
  },
  'Aire Libre': {
    Pesas: buildWorkouts(
      [
        { id: 'out-pesas-1', nombre: 'Lunges caminando con mancuerna', series: '4', repeticiones: '20 pasos', descanso: '60 seg', enfoque: 'Piernas' },
        { id: 'out-pesas-2', nombre: 'Press militar con banda', series: '3', repeticiones: '15', descanso: '45 seg', enfoque: 'Hombros' },
        { id: 'out-pesas-3', nombre: 'Remo con banda en poste', series: '3', repeticiones: '15', descanso: '45 seg', enfoque: 'Espalda' },
      ],
      'Pesas'
    ),
    Cardio: buildWorkouts(
      [
        { id: 'out-cardio-1', nombre: 'Fartlek en parque', series: '6', repeticiones: '2 min rápido / 1 min trote', descanso: 'Según bloque', enfoque: 'Resistencia' },
        { id: 'out-cardio-2', nombre: 'Circuito de cuestas', series: '8', repeticiones: '30" subida / bajada caminando', descanso: 'Bajada', enfoque: 'Potencia' },
        { id: 'out-cardio-3', nombre: 'Saltar la cuerda', series: '5', repeticiones: '2 min', descanso: '45 seg', enfoque: 'Coordinación' },
      ],
      'Cardio'
    ),
    Calistenia: buildWorkouts(
      [
        { id: 'out-calis-1', nombre: 'Pull ups en barra de parque', series: '5', repeticiones: 'AMRAP', descanso: '60 seg', enfoque: 'Espalda' },
        { id: 'out-calis-2', nombre: 'Dips en banca', series: '4', repeticiones: '12', descanso: '45 seg', enfoque: 'Tríceps' },
        { id: 'out-calis-3', nombre: 'Sprints cortos + burpees', series: '6', repeticiones: '20 m + 6 burpees', descanso: '60 seg', enfoque: 'Metabólico' },
      ],
      'Calistenia'
    ),
    Yoga: buildWorkouts(
      [
        { id: 'out-yoga-1', nombre: 'Yoga terrenal', series: '1', repeticiones: '25 min', descanso: '-', enfoque: 'Conexión mente-cuerpo' },
        { id: 'out-yoga-2', nombre: 'Saludos al sol', series: '5', repeticiones: '5 ciclos', descanso: 'Respiración', enfoque: 'Movilidad' },
        { id: 'out-yoga-3', nombre: 'Meditación caminando', series: '1', repeticiones: '10 min', descanso: '-', enfoque: 'Mindfulness' },
      ],
      'Yoga'
    ),
  },
}
