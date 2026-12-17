// Contenido inicial del área de alumnos (se carga una sola vez desde el modo administrador).
export const SEED = {
 "modules": {
  "recomp": {
   "name": "Recomposición corporal",
   "color": "#ff7a1a",
   "icon": "🔄",
   "order": 0,
   "desc": "Qué es ser gordiflaco, cómo ganar músculo y perder grasa a la vez y cómo medir tu progreso."
  },
  "fund": {
   "name": "Fundamentos de fuerza",
   "color": "#f5a524",
   "icon": "🏋️",
   "order": 1,
   "desc": "Principios de sobrecarga, especificidad, fatiga y cómo progresar sin estancarte."
  },
  "auto": {
   "name": "Autorregulación",
   "color": "#5aa9ff",
   "icon": "🎯",
   "order": 2,
   "desc": "RPE, RIR, velocidad y cómo ajustar el entrenamiento a tu día."
  },
  "tec": {
   "name": "Técnica de básicos",
   "color": "#3ecf8e",
   "icon": "📐",
   "order": 3,
   "desc": "Sentadilla, press banca, peso muerto y press militar paso a paso."
  },
  "dolor": {
   "name": "Dolor y entrenamiento",
   "color": "#ff5a5f",
   "icon": "🩺",
   "order": 4,
   "desc": "Qué es el dolor, cómo entrenar con molestias y cuándo derivar."
  },
  "rec": {
   "name": "Recuperación y hábitos",
   "color": "#b18cff",
   "icon": "🌙",
   "order": 5,
   "desc": "Sueño, estrés, gestión de la fatiga y adherencia a largo plazo."
  }
 },
 "lessons": {
  "recomp-1": {
   "module": "recomp",
   "order": 1,
   "title": "¿Qué es ser gordiflaco y por qué te pasa?",
   "minutes": 12,
   "level": "Básico",
   "points": [
    "Poco músculo + grasa abdominal: el perfil gordiflaco",
    "Por qué el cardio y las dietas no lo arreglan",
    "Qué cambia cuando entrenas fuerza"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "recomp-2": {
   "module": "recomp",
   "order": 2,
   "title": "Recomposición corporal: ganar músculo y perder grasa a la vez",
   "minutes": 16,
   "level": "Básico",
   "points": [
    "Qué dice la evidencia sobre la recomposición",
    "Quién responde mejor (spoiler: tú)",
    "Expectativas realistas por mes"
   ],
   "videoUrl": null,
   "isNew": true
  },
  "recomp-3": {
   "module": "recomp",
   "order": 3,
   "title": "Cómo medir tu progreso (más allá de la báscula)",
   "minutes": 10,
   "level": "Básico",
   "points": [
    "Fotos estandarizadas",
    "Perímetro de cintura y brazos",
    "Fuerza en los básicos como indicador"
   ],
   "videoUrl": null,
   "isNew": true
  },
  "recomp-4": {
   "module": "recomp",
   "order": 4,
   "title": "Los hábitos que más mueven la aguja",
   "minutes": 14,
   "level": "Básico",
   "points": [
    "Sueño y recuperación",
    "Pasos diarios y actividad",
    "Pautas generales de proteína (y cuándo ver a un nutricionista)"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "fund-1": {
   "module": "fund",
   "order": 1,
   "title": "Cómo funciona la fuerza: adaptación y sobrecarga",
   "minutes": 14,
   "level": "Básico",
   "points": [
    "Estímulo, fatiga y adaptación",
    "Sobrecarga progresiva bien entendida",
    "Por qué no hay que ir al fallo siempre"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "auto-1": {
   "module": "auto",
   "order": 1,
   "title": "RPE y RIR: entrena según cómo te sientes",
   "minutes": 18,
   "level": "Básico",
   "points": [
    "Escala RPE de Tuchscherer",
    "Relación RPE ↔ repeticiones en reserva",
    "Cómo calibrar tu percepción"
   ],
   "videoUrl": null,
   "isNew": true
  },
  "fund-2": {
   "module": "fund",
   "order": 2,
   "title": "Volumen, intensidad y frecuencia",
   "minutes": 16,
   "level": "Intermedio",
   "points": [
    "Series efectivas por grupo muscular",
    "Relación dosis-respuesta",
    "Cómo repartir el volumen en la semana"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "auto-2": {
   "module": "auto",
   "order": 2,
   "title": "Calcular tus cargas con RPE y e1RM",
   "minutes": 11,
   "level": "Intermedio",
   "points": [
    "Estimar tu 1RM del día",
    "Usar la tabla RPE",
    "Back-off sets"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "tec-1": {
   "module": "tec",
   "order": 1,
   "title": "Sentadilla: setup, bracing y profundidad",
   "minutes": 22,
   "level": "Básico",
   "points": [
    "Posición de barra alta vs baja",
    "Respiración y bracing",
    "Errores frecuentes"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "tec-2": {
   "module": "tec",
   "order": 2,
   "title": "Press militar: el movimiento del oso",
   "minutes": 15,
   "level": "Básico",
   "points": [
    "Trayectoria de la barra",
    "Posición de escápulas y costillas",
    "Progresiones y accesorios"
   ],
   "videoUrl": null,
   "isNew": true
  },
  "tec-3": {
   "module": "tec",
   "order": 3,
   "title": "Peso muerto: bisagra de cadera sin miedo",
   "minutes": 20,
   "level": "Intermedio",
   "points": [
    "Convencional vs sumo",
    "Tensión previa al despegue",
    "Mito: 'el peso muerto es malo para la espalda'"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "dolor-1": {
   "module": "dolor",
   "order": 1,
   "title": "Dolor ≠ daño: lo que dice la ciencia",
   "minutes": 17,
   "level": "Básico",
   "points": [
    "Modelo biopsicosocial del dolor",
    "Sensibilidad vs lesión estructural",
    "Por qué el reposo absoluto rara vez ayuda"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "dolor-2": {
   "module": "dolor",
   "order": 2,
   "title": "Entrenar con dolor de hombro",
   "minutes": 19,
   "level": "Intermedio",
   "points": [
    "Modelo de monitorización del dolor",
    "Modificar en vez de eliminar",
    "Ejercicios clave para el manguito"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "dolor-3": {
   "module": "dolor",
   "order": 3,
   "title": "Codo de tenista y de golfista en el gimnasio",
   "minutes": 15,
   "level": "Intermedio",
   "points": [
    "Tendinopatía: carga, no reposo",
    "Isométricos e isotónicos",
    "Ajustes de agarre"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "rec-1": {
   "module": "rec",
   "order": 1,
   "title": "Sueño y rendimiento",
   "minutes": 12,
   "level": "Básico",
   "points": [
    "Cuánto dormir y por qué",
    "Higiene de sueño práctica",
    "Qué hacer tras una mala noche"
   ],
   "videoUrl": null,
   "isNew": false
  },
  "rec-2": {
   "module": "rec",
   "order": 2,
   "title": "Deloads: cuándo y cómo descargar",
   "minutes": 13,
   "level": "Intermedio",
   "points": [
    "Señales de fatiga acumulada",
    "Deload programado vs reactivo",
    "Cómo volver después"
   ],
   "videoUrl": null,
   "isNew": false
  }
 },
 "resources": {
  "r1": {
   "kind": "PDF",
   "order": 1,
   "title": "Plantilla de seguimiento: fotos y medidas",
   "desc": "Cómo sacar tus fotos y medir cintura, pecho y brazos cada mes.",
   "url": null
  },
  "r2": {
   "kind": "PDF",
   "order": 2,
   "title": "Guía de hábitos para gordiflacos",
   "desc": "Sueño, pasos y pautas generales para acompañar tu entrenamiento.",
   "url": null
  },
  "r3": {
   "kind": "PDF",
   "order": 3,
   "title": "Escala RPE / RIR imprimible",
   "desc": "Para llevar al gimnasio y calibrar tu esfuerzo.",
   "url": null
  },
  "r4": {
   "kind": "XLS",
   "order": 4,
   "title": "Plantilla de registro de entrenamiento",
   "desc": "Registra series, cargas, RPE y notas de dolor.",
   "url": null
  },
  "r5": {
   "kind": "PDF",
   "order": 5,
   "title": "Protocolo de carga para tendinopatías",
   "desc": "Progresión isométricos → isotónicos → pesado-lento.",
   "url": null
  },
  "r6": {
   "kind": "PDF",
   "order": 6,
   "title": "Checklist técnico de los básicos",
   "desc": "Puntos clave de sentadilla, banca, muerto y militar.",
   "url": null
  },
  "r7": {
   "kind": "PDF",
   "order": 7,
   "title": "Guía de calentamiento general",
   "desc": "RAMP: elevar, activar, movilizar y potenciar.",
   "url": null
  }
 },
 "config": {
  "site": {
   "coachTitle": "Tu coach · esta semana",
   "coachMsg": "Esta semana arrancamos con el módulo de recomposición. Mira la clase 0.2 y saca tus fotos y medidas iniciales con la plantilla de seguimiento: así veremos tu cambio aunque la báscula no se mueva. Cualquier molestia al entrenar, revisa la guía de dolor y me escribes."
  }
 }
};
