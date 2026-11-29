/* ==========================================================================
   Amarumi: la misión de las emociones
   Videojuego 2D Top-Down artesanal (Chía, Cundinamarca)
   ========================================================================== */

'use strict';

/**
 * CONFIGURACIÓN EDITABLE DEL PROYECTO
 * Modifica estos valores según el estado de la tienda y enlaces de Amarumi.
 */
const CONFIG = {
  CODIGO_DESCUENTO: 'AMARUMI10',
  PORCENTAJE: 10,
  DIAS_VIGENCIA: 15,
  URL_TIENDA: 'https://amarumiconamor.42web.io/wp/',
  TIENDA_ABIERTA: false,
  REDES_SOCIALES: [
    // Ejemplo: { nombre: 'Instagram', url: 'https://instagram.com/amarumi' }
  ],
  URL_ENCUESTA: ''
};

/**
 * Paleta oficial de Amarumi (espejo de las variables CSS)
 */
const PALETA = {
  verdeSalvia: '#A8B5A2',
  terracotaSuave: '#C9826B',
  verdeOliva: '#585E3E',
  salmonSuave: '#DA8D73',
  terracota: '#C86E53',
  crema: '#FAF5EC',
  doradoCalido: '#D9B26F',
  grisCalido: '#4A4542',
  beigeClaro: '#F8F1E8',
  rosadoEmpolvado: '#D9A6A6'
};

/**
 * Opciones del minijuego de personalización
 */
const OPCIONES_MINIJUEGO = {
  aromas: [
    { id: 'lavanda', nombre: 'Vela Lavanda & Miel', tipo: 'vela' },
    { id: 'vainilla', nombre: 'Vela Vainilla Canela', tipo: 'kit' },
    { id: 'eucalipto', nombre: 'Kit Aroma Sabana', tipo: 'kit' },
    { id: 'amigurumi', nombre: 'Amigurumi Tejido', tipo: 'amigurumi' }
  ],
  colores: [
    { id: 'terracota', nombre: 'Terracota', hex: '#C9826B' },
    { id: 'salvia', nombre: 'Salvia', hex: '#A8B5A2' },
    { id: 'rosado', nombre: 'Rosado', hex: '#D9A6A6' },
    { id: 'crema', nombre: 'Crema', hex: '#FAF5EC' }
  ],
  mensajes: [
    '“Gracias por iluminar mis días”',
    '“Hecho a mano pensando en ti”',
    '“Detalles que encienden emociones”',
    '“Un abrazo tejido con cariño”'
  ],
  empaques: [
    { id: 'kraft', nombre: 'Caja artesanal y cabuya', color: '#D9B26F' },
    { id: 'lino', nombre: 'Bolsita de lino y lazo', color: '#A8B5A2' },
    { id: 'floral', nombre: 'Caja crema con flor seca', color: '#D9A6A6' }
  ]
};

/**
 * Estructura de datos de los 6 niveles (una ocasión por nivel)
 * Permite agregar o editar ocasiones manteniendo la misma lógica.
 */
const NIVELES = [
  {
    id: 1,
    ocasion: 'Cumpleaños',
    npc: {
      nombre: 'Laura',
      rol: 'Amiga de Sofía',
      colorRopa: PALETA.salmonSuave,
      colorCabello: PALETA.grisCalido,
      posTile: { x: 21, y: 6 }
    },
    historia: 'Laura quiere sorprender a su mejor amiga Sofía con un detalle único.',
    dialogoInicio: [
      '¡Hola! Qué alegría verte por Chía. Hoy cumple años mi amiga Sofía.',
      'No quiero darle algo cualquiera de vitrina… quiero un detalle hecho con el corazón.',
      '¿Me ayudas a reunir los materiales y armar su regalo en el taller?'
    ],
    dialogoEntrega: [
      '¡Ay, qué hermosura! Huele delicioso y ese tejido está lleno de ternura.',
      '¡Sofía se va a emocionar muchísimo! Gracias por encender este momento.'
    ],
    materiales: [
      { tipo: 'cera', nombre: 'Cera de soya', posTile: { x: 5, y: 15 } },
      { tipo: 'mecha', nombre: 'Mecha de algodón', posTile: { x: 10, y: 6 } },
      { tipo: 'lana', nombre: 'Lana suave', posTile: { x: 18, y: 15 } }
    ],
    tiempo: 135,
    obstaculos: 1,
    npcsExtra: 0,
    productoBase: { nombre: 'Kit Cumpleaños Sofía', tipo: 'kit' },
    musicaTema: 'marimba',
    recompensaChispas: 25
  },
  {
    id: 2,
    ocasion: 'Amor',
    npc: {
      nombre: 'Sebastián y Valeria',
      rol: 'Pareja de aniversario',
      colorRopa: PALETA.rosadoEmpolvado,
      colorCabello: PALETA.verdeOliva,
      posTile: { x: 21, y: 14 }
    },
    historia: 'Una pareja celebra su aniversario en el parque sabanero.',
    dialogoInicio: [
      '¡Buenas tardes! Hoy cumplimos un año más caminando juntos por Chía.',
      'Buscamos algo romántico que represente nuestra historia, con luz de vela y calma.',
      'Reúne los materiales y personalízalo con tus manos, por favor.'
    ],
    dialogoEntrega: [
      '¡Qué detalle tan delicado! Mira esa luz cálida y el mensaje tan lindo.',
      'Nos hiciste sentir muy especiales en nuestro aniversario. ¡Mil gracias!'
    ],
    materiales: [
      { tipo: 'cera', nombre: 'Cera aromática', posTile: { x: 4, y: 7 } },
      { tipo: 'aroma', nombre: 'Esencia de rosas', posTile: { x: 15, y: 5 } },
      { tipo: 'lana', nombre: 'Hilo rosado', posTile: { x: 20, y: 9 } },
      { tipo: 'mecha', nombre: 'Mecha trenzada', posTile: { x: 8, y: 16 } }
    ],
    tiempo: 125,
    obstaculos: 2,
    npcsExtra: 1,
    productoBase: { nombre: 'Vela Romance Sabanero', tipo: 'vela' },
    musicaTema: 'piano',
    recompensaChispas: 30
  },
  {
    id: 3,
    ocasion: 'Celebraciones',
    npc: {
      nombre: 'Andrés',
      rol: 'Recién graduado',
      colorRopa: PALETA.verdeOliva,
      colorCabello: PALETA.grisCalido,
      posTile: { x: 5, y: 5 }
    },
    historia: 'Andrés se acaba de graduar y quiere celebrar su logro con algo memorable.',
    dialogoInicio: [
      '¡Qué más! ¡Por fin me gradué! Estoy feliz y un poquito nostálgico.',
      'Quiero un recuerdo artesanal que simbolice todo el esfuerzo de estos años.',
      '¡Vamos por esos materiales antes de que caiga la noche!'
    ],
    dialogoEntrega: [
      '¡Uff, qué nivel! Esto sí tiene alma y dedicación, nada que ver con una caja genérica.',
      '¡Lo voy a guardar en mi escritorio para siempre! Muchas gracias.'
    ],
    materiales: [
      { tipo: 'lana', nombre: 'Lana dorada', posTile: { x: 21, y: 5 } },
      { tipo: 'cera', nombre: 'Cera natural', posTile: { x: 19, y: 15 } },
      { tipo: 'aroma', nombre: 'Aroma cítrico', posTile: { x: 12, y: 16 } },
      { tipo: 'mecha', nombre: 'Mecha ecológica', posTile: { x: 4, y: 14 } }
    ],
    tiempo: 115,
    obstaculos: 2,
    npcsExtra: 1,
    productoBase: { nombre: 'Amigurumi Logro Dorado', tipo: 'amigurumi' },
    musicaTema: 'celebracion',
    recompensaChispas: 35
  },
  {
    id: 4,
    ocasion: 'Baby shower',
    npc: {
      nombre: 'Mariana',
      rol: 'Futura mamá',
      colorRopa: PALETA.crema,
      colorCabello: PALETA.terracotaSuave,
      posTile: { x: 21, y: 8 }
    },
    historia: 'Mariana espera a su bebé y sueña con un detalle tierno para su bienvenida.',
    dialogoInicio: [
      '¡Hola, qué lindo verte! Ya falta poquito para recibir a mi bebé.',
      'Quiero un detalle suavecito, con aroma dulce y un amigurumi tejido con amor.',
      'Ten cuidado con las cajas genéricas que andan rodando por el camino.'
    ],
    dialogoEntrega: [
      '¡Ay, me derrito de ternura! Se siente tan suave y huele a hogar.',
      'Mi bebé va a crecer rodeado de detalles así de bonitos. ¡Gracias!'
    ],
    materiales: [
      { tipo: 'lana', nombre: 'Lana hipoalergénica', posTile: { x: 4, y: 6 } },
      { tipo: 'aroma', nombre: 'Esencia de manzanilla', posTile: { x: 14, y: 16 } },
      { tipo: 'cera', nombre: 'Cera pura', posTile: { x: 20, y: 16 } },
      { tipo: 'mecha', nombre: 'Mecha suave', posTile: { x: 7, y: 15 } }
    ],
    tiempo: 110,
    obstaculos: 3,
    npcsExtra: 2,
    productoBase: { nombre: 'Kit Dulce Espera', tipo: 'kit' },
    musicaTema: 'cuna',
    recompensaChispas: 40
  },
  {
    id: 5,
    ocasion: 'Bodas',
    npc: {
      nombre: 'Camila y Julián',
      rol: 'Novios',
      colorRopa: PALETA.doradoCalido,
      colorCabello: PALETA.grisCalido,
      posTile: { x: 4, y: 15 }
    },
    historia: 'Una pareja prepara los recordatorios artesanales para los invitados de su boda.',
    dialogoInicio: [
      '¡Hola! Nos casamos este fin de semana aquí en la sabana.',
      'Queremos que cada invitado se lleve un pedacito de nuestra alegría hecho a mano.',
      '¿Nos ayudas a armar la muestra perfecta en el taller de Amarumi?'
    ],
    dialogoEntrega: [
      '¡Es exactamente lo que soñábamos! Elegante, cálido y súper cercano.',
      'Nuestros invitados van a amar este recuerdo. ¡Gracias de corazón!'
    ],
    materiales: [
      { tipo: 'cera', nombre: 'Cera de abeja', posTile: { x: 21, y: 5 } },
      { tipo: 'aroma', nombre: 'Aroma jazmín', posTile: { x: 16, y: 6 } },
      { tipo: 'mecha', nombre: 'Mecha fina', posTile: { x: 21, y: 15 } },
      { tipo: 'lana', nombre: 'Hilo marfil', posTile: { x: 9, y: 5 } }
    ],
    tiempo: 100,
    obstaculos: 3,
    npcsExtra: 2,
    productoBase: { nombre: 'Vela Recuerdo de Boda', tipo: 'vela' },
    musicaTema: 'boda',
    recompensaChispas: 45
  },
  {
    id: 6,
    ocasion: 'Navidad',
    npc: {
      nombre: 'Familia Ospina',
      rol: 'Familia reunida',
      colorRopa: PALETA.terracota,
      colorCabello: PALETA.grisCalido,
      posTile: { x: 20, y: 14 }
    },
    historia: 'Una familia reunida en Chía busca encender la calidez de la Navidad.',
    dialogoInicio: [
      '¡Feliz noche! Estamos toda la familia reunida esperando el detalle central.',
      'Queremos algo que ilumine la mesa y nos recuerde el valor de estar juntos.',
      '¡Corre por los materiales, que la hora dorada ya casi termina!'
    ],
    dialogoEntrega: [
      '¡Qué maravilla! Esta vela y este tejido llenaron la sala de pura magia.',
      '¡Gracias por encender emociones en todo el pueblo de Chía!'
    ],
    materiales: [
      { tipo: 'cera', nombre: 'Cera festiva', posTile: { x: 4, y: 5 } },
      { tipo: 'aroma', nombre: 'Canela y naranja', posTile: { x: 11, y: 5 } },
      { tipo: 'lana', nombre: 'Lana navideña', posTile: { x: 21, y: 6 } },
      { tipo: 'mecha', nombre: 'Mecha dorada', posTile: { x: 15, y: 16 } }
    ],
    tiempo: 95,
    obstaculos: 4,
    npcsExtra: 3,
    productoBase: { nombre: 'Kit Luz de Navidad', tipo: 'kit' },
    musicaTema: 'navidad',
    recompensaChispas: 50
  }
];

const FRASES_VECINOS = [
  '“Qué tarde tan bonita se puso hoy en Chía.”',
  '“Nada supera un regalo pensado con cariño.”',
  '“Ese olor a vela artesanal se siente desde la plaza.”',
  '“Las cajas genéricas no tienen historia, ¡tú llevas emociones!”'
];

/* ==========================================================================
   Generador de ilustraciones SVG artesanales (sin imágenes externas)
   ========================================================================== */
class ArtSVG {
  static personaje(tipo, colorRopa = PALETA.terracotaSuave, colorCabello = PALETA.grisCalido) {
    const esCamila = tipo === 'camila';
    const ropa = esCamila ? PALETA.terracotaSuave : PALETA.verdeOliva;
    const bufanda = esCamila ? PALETA.doradoCalido : PALETA.salmonSuave;
    const pelo = esCamila ? PALETA.grisCalido : '#5e4b41';
    const r = tipo === 'npc' ? colorRopa : ropa;
    const c = tipo === 'npc' ? colorCabello : pelo;

    return `
      <svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true">
        <circle cx="40" cy="40" r="36" fill="${PALETA.crema}" stroke="${PALETA.doradoCalido}" stroke-width="2"/>
        <!-- Cuerpo -->
        <path d="M22 68 C22 50, 58 50, 58 68 Z" fill="${r}"/>
        <!-- Bufanda/delantal -->
        <ellipse cx="40" cy="52" rx="14" ry="5" fill="${bufanda}"/>
        <!-- Cabello trasero -->
        ${esCamila ? `<circle cx="40" cy="34" r="17" fill="${c}"/>` : ''}
        <!-- Cabeza -->
        <circle cx="40" cy="34" r="14" fill="#F3D8C7"/>
        <!-- Cabello frontal -->
        <path d="M26 32 C26 19, 54 19, 54 32 C49 26, 31 26, 26 32 Z" fill="${c}"/>
        <!-- Ojos tiernos -->
        <circle cx="35" cy="35" r="2" fill="${PALETA.grisCalido}"/>
        <circle cx="45" cy="35" r="2" fill="${PALETA.grisCalido}"/>
        <!-- Rubor -->
        <ellipse cx="31" cy="39" rx="2.6" ry="1.5" fill="${PALETA.rosadoEmpolvado}" opacity="0.85"/>
        <ellipse cx="49" cy="39" rx="2.6" ry="1.5" fill="${PALETA.rosadoEmpolvado}" opacity="0.85"/>
        <!-- Sonrisa -->
        <path d="M37 40 Q40 43 43 40" fill="none" stroke="${PALETA.grisCalido}" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    `;
  }

  static producto(tipo = 'kit', colorHex = PALETA.terracotaSuave, empaqueColor = PALETA.doradoCalido) {
    const vela = `
      <!-- Vela artesanal -->
      <rect x="28" y="42" width="26" height="34" rx="6" fill="${PALETA.crema}" stroke="${PALETA.doradoCalido}" stroke-width="2"/>
      <rect x="28" y="42" width="26" height="8" rx="4" fill="${PALETA.beigeClaro}"/>
      <line x1="41" y1="34" x2="41" y2="42" stroke="${PALETA.grisCalido}" stroke-width="2" stroke-linecap="round"/>
      <path d="M41 21 C41 21, 35 28, 35 32 C35 35.5, 37.6 38, 41 38 C44.4 38, 47 35.5, 47 32 C47 28, 41 21, 41 21 Z" fill="${PALETA.doradoCalido}" stroke="${PALETA.terracota}" stroke-width="1.2"/>
      <ellipse cx="41" cy="33" rx="2.2" ry="3.2" fill="${PALETA.crema}"/>
    `;

    const amigurumi = `
      <!-- Amigurumi tejido -->
      <circle cx="66" cy="52" r="10" fill="${colorHex}" stroke="${PALETA.grisCalido}" stroke-width="1.5"/>
      <circle cx="60" cy="43" r="4" fill="${colorHex}" stroke="${PALETA.grisCalido}" stroke-width="1.4"/>
      <circle cx="72" cy="43" r="4" fill="${colorHex}" stroke="${PALETA.grisCalido}" stroke-width="1.4"/>
      <ellipse cx="66" cy="67" rx="11" ry="10" fill="${colorHex}" stroke="${PALETA.grisCalido}" stroke-width="1.5"/>
      <circle cx="63" cy="52" r="1.4" fill="${PALETA.grisCalido}"/>
      <circle cx="69" cy="52" r="1.4" fill="${PALETA.grisCalido}"/>
      <path d="M64 55 Q66 57 68 55" fill="none" stroke="${PALETA.grisCalido}" stroke-width="1.2" stroke-linecap="round"/>
      <!-- Puntadas decorativas -->
      <path d="M60 66 L64 66 M68 66 L72 66" stroke="${PALETA.crema}" stroke-width="1.5" stroke-dasharray="2 2" stroke-linecap="round"/>
    `;

    let contenido = '';
    if (tipo === 'vela') {
      contenido = `<g transform="translate(9, 0)">${vela}</g>`;
    } else if (tipo === 'amigurumi') {
      contenido = `<g transform="translate(-16, -2)">${amigurumi}</g>`;
    } else {
      contenido = `${vela}${amigurumi}`;
    }

    return `
      <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
        <!-- Base de empaque artesanal -->
        <rect x="14" y="72" width="72" height="16" rx="6" fill="${empaqueColor}" opacity="0.45" stroke="${PALETA.verdeOliva}" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="50" cy="48" r="36" fill="${PALETA.doradoCalido}" opacity="0.12"/>
        ${contenido}
        <!-- Etiqueta corazón -->
        <path d="M50 84 C50 84, 44 80, 44 77 C44 75.5, 45.5 74.5, 47 74.5 C48.2 74.5, 49.4 75.3, 50 76.2 C50.6 75.3, 51.8 74.5, 53 74.5 C54.5 74.5, 56 75.5, 56 77 C56 80, 50 84, 50 84 Z" fill="${PALETA.terracota}"/>
      </svg>
    `;
  }
}

/* ==========================================================================
   Gestor de Audio con Web Audio API (música lo-fi acústica y efectos)
   ========================================================================== */
/* ==========================================================================
   Gestor de Audio con Web Audio API (jazz instrumental cálido con saxofón)
   ========================================================================== */
class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.reverbSend = null;
    this.sfxGain = null;
    this.started = false;
    this.muted = localStorage.getItem('amarumi_muted') === 'true';
    this.volume = parseFloat(localStorage.getItem('amarumi_volume') || '0.65');
    this.currentTheme = 'marimba';
    this.stepIndex = 0;
    this.barIndex = 0;
    this.loopTimer = null;
  }

  init() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();

    // Cámara de eco cálida tipo club acústico para el saxofón y el piano
    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.28;
    const delayNode = this.ctx.createDelay();
    delayNode.delayTime.value = 0.26;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.24;
    const dampFilter = this.ctx.createBiquadFilter();
    dampFilter.type = 'lowpass';
    dampFilter.frequency.value = 1750;

    this.reverbSend.connect(delayNode);
    delayNode.connect(dampFilter);
    dampFilter.connect(feedback);
    feedback.connect(delayNode);
    dampFilter.connect(this.musicGain);

    this.musicGain.gain.value = 0.45;
    this.sfxGain.gain.value = 0.72;

    this.musicGain.connect(this.masterGain);
    this.sfxGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this.applyVolume();
    this.started = true;
    this.startMusicLoop();
  }

  applyVolume() {
    if (!this.masterGain || !this.ctx) return;
    const target = this.muted ? 0 : this.volume;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    localStorage.setItem('amarumi_volume', String(this.volume));
    this.applyVolume();
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('amarumi_muted', String(this.muted));
    this.applyVolume();
    return this.muted;
  }

  setTheme(tema) {
    this.currentTheme = tema || 'marimba';
  }

  startMusicLoop() {
    if (this.loopTimer) clearInterval(this.loopTimer);
    // ~84 BPM en corcheas de jazz suave (con ligero swing en pasos impares)
    const stepMs = 355;
    this.loopTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running' || this.muted) return;
      const swingDelay = (this.stepIndex % 2 === 1) ? 0.032 : 0;
      this.playJazzStep(this.stepIndex, this.barIndex, swingDelay);
      this.stepIndex = (this.stepIndex + 1) % 16;
      if (this.stepIndex === 0) {
        this.barIndex = (this.barIndex + 1) % 4;
      }
    }, stepMs);
  }

  /**
   * Sintetiza una nota cálida de saxofón tenor/alto con caña, filtro expresivo y vibrato
   */
  playSaxophoneNote(freq, duration = 0.65, gainVal = 0.14, delay = 0) {
    if (!this.ctx || this.muted || !freq) return;
    const now = this.ctx.currentTime + delay;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq * 0.992, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.045);
    osc2.frequency.setValueAtTime(freq, now);

    // Vibrato sutil de saxofonista
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 5.2;
    lfoGain.gain.setValueAtTime(0.5, now);
    lfoGain.gain.linearRampToValueAtTime(4.8, now + Math.min(0.25, duration * 0.5));
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    lfoGain.connect(osc2.frequency);

    // Filtro resonante cálido que imita la embocadura del saxofón
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 2.4;
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(1700, now + 0.09);
    filter.frequency.exponentialRampToValueAtTime(860, now + duration);

    const amp = this.ctx.createGain();
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gainVal, now + 0.055);
    amp.gain.setValueAtTime(gainVal * 0.86, now + Math.max(0.08, duration * 0.7));
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const subMix = this.ctx.createGain();
    subMix.gain.value = 0.55;

    osc1.connect(subMix);
    osc2.connect(filter);
    subMix.connect(filter);
    filter.connect(amp);
    amp.connect(this.musicGain);
    if (this.reverbSend) amp.connect(this.reverbSend);

    osc1.start(now);
    osc2.start(now);
    lfo.start(now);
    osc1.stop(now + duration + 0.04);
    osc2.stop(now + duration + 0.04);
    lfo.stop(now + duration + 0.04);
  }

  /**
   * Acorde de piano eléctrico cálido (Rhodes) o campana/pad según ocasión
   */
  playTone(freq, duration, type = 'sine', gainVal = 0.15, dest = 'music', delay = 0) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(dest === 'sfx' ? this.sfxGain : this.musicGain);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playSoftBrush(delay = 0, accent = false) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime + delay;
    const dur = accent ? 0.08 : 0.05;
    const bufferSize = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = accent ? 4200 : 2800;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.045 : 0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(now);
  }

  playJazzStep(step, bar, delay = 0) {
    // Progresión jazz ii - V - I - VI7 en Fa mayor (Gm9 - C13 - Fmaj9 - Dm9)
    const progresion = [
      { bass: [98.0, 116.54, 146.83, 130.81], chord: [196.0, 233.08, 293.66, 349.23, 440.0] }, // Gm9
      { bass: [130.81, 146.83, 164.81, 174.61], chord: [196.0, 233.08, 293.66, 329.63, 440.0] }, // C13
      { bass: [87.31, 110.0, 130.81, 164.81], chord: [174.61, 220.0, 261.63, 329.63, 392.0] },   // Fmaj9
      { bass: [146.83, 130.81, 110.0, 103.83], chord: [174.61, 220.0, 261.63, 329.63, 392.0] }  // Dm9 / A7alt
    ];
    const compas = progresion[Math.floor(step / 4)];
    const beatInBar = step % 4;

    // Contrabajo caminante (walking bass)
    const bassFreq = compas.bass[beatInBar];
    this.playTone(bassFreq, 0.42, 'triangle', 0.13, 'music', delay);

    // Piano Rhodes con síncopa jazz suave
    if (beatInBar === 0 || beatInBar === 2) {
      const pianoType = this.currentTheme === 'boda' ? 'triangle' : 'sine';
      compas.chord.forEach((f, idx) => {
        this.playTone(f, 0.72, pianoType, 0.038, 'music', delay + idx * 0.015);
      });
    }

    // Escobillas de batería jazz (swing)
    this.playSoftBrush(delay, beatInBar === 1 || beatInBar === 3);

    // Frases instrumentales de saxofón adaptadas a cada ocasión
    const frasesSax = {
      0: [587.33, null, 659.25, 698.46, 659.25, null, 523.25, null, 440.0, 523.25, 587.33, null, 523.25, null, null, null],
      1: [698.46, null, 659.25, 587.33, 523.25, null, 440.0, null, 466.16, 523.25, 587.33, 659.25, 523.25, null, null, null],
      2: [523.25, 587.33, 659.25, null, 783.99, null, 698.46, 659.25, 587.33, null, 523.25, 440.0, 440.0, null, null, null],
      3: [440.0, null, 523.25, 587.33, 659.25, null, 587.33, 523.25, 466.16, null, 440.0, 392.0, 349.23, null, null, null]
    };

    const frase = frasesSax[bar % 4];
    const saxFreq = frase[step];
    if (saxFreq) {
      const dur = frase[(step + 1) % 16] ? 0.36 : 0.78;
      this.playSaxophoneNote(saxFreq, dur, 0.125, delay);
    }

    // Detalles temáticos sutiles por ocasión (campanitas en Navidad, arpa en Baby shower)
    if (this.currentTheme === 'navidad' && step % 4 === 0) {
      this.playTone(compas.chord[3] * 2, 0.45, 'sine', 0.035, 'music', delay + 0.05);
    } else if (this.currentTheme === 'cuna' && step % 4 === 2) {
      this.playTone(compas.chord[2] * 2, 0.55, 'sine', 0.035, 'music', delay);
    }
  }

  playChispa() {
    this.playTone(783.99, 0.14, 'sine', 0.22, 'sfx');
    this.playTone(1046.5, 0.22, 'sine', 0.18, 'sfx', 0.07);
  }

  playMaterial() {
    this.playTone(523.25, 0.14, 'triangle', 0.22, 'sfx');
    this.playTone(659.25, 0.2, 'triangle', 0.2, 'sfx', 0.08);
  }

  playMissionComplete() {
    [523.25, 659.25, 783.99].forEach((n, i) => {
      this.playTone(n, 0.25, 'triangle', 0.2, 'sfx', i * 0.09);
    });
  }

  playDeliver() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playTone(n, 0.32, 'sine', 0.22, 'sfx', i * 0.1);
    });
  }

  playBump() {
    this.playTone(190, 0.18, 'triangle', 0.24, 'sfx');
    this.playTone(145, 0.22, 'sine', 0.2, 'sfx', 0.06);
  }

  playUnlock() {
    [440, 554.37, 659.25, 880].forEach((n, i) => {
      this.playTone(n, 0.35, 'triangle', 0.2, 'sfx', i * 0.11);
    });
  }

  playClick() {
    this.playTone(620, 0.07, 'sine', 0.12, 'sfx');
  }
}

/* ==========================================================================
   Mapa por baldosas del pueblo sabanero de Chía (26 x 20)
   0: Pasto, 1: Camino, 2: Plaza, 3: Casita, 4: Tienda Amarumi,
   5: Taller de armado, 6: Jardinera/Flores, 7: Farola, 8: Montaña lejana
   ========================================================================== */
class TileMap {
  constructor() {
    this.tileSize = 48;
    this.cols = 26;
    this.rows = 20;

    // Diseño limpio y acogedor del pueblo
    const layout = [
      '88888888888888888888888888',
      '88888888888888888888888888',
      '00033000070000007000330000',
      '00033000000044400000330000',
      '06011111111111111111110600',
      '00010006000011100060010000',
      '00010000000011100000010033',
      '03310070022222222070010033',
      '03311111122255222111110000',
      '00010000022222222000010600',
      '06010000022222222000010000',
      '00010070022222222070010033',
      '00011111111111111111110033',
      '03310006000011100060010000',
      '03310000000011100000010000',
      '00011111111111111111110600',
      '06000070000000000070000000',
      '00033000600000006000330000',
      '00033000000000000000330000',
      '88888888888888888888888888'
    ];

    this.grid = layout.map((row) => row.split('').map((ch) => parseInt(ch, 10)));
    this.farolas = [];
    this.tiendaPos = { x: 13 * this.tileSize, y: 4 * this.tileSize };
    this.tallerPos = { x: 12.5 * this.tileSize, y: 8.5 * this.tileSize };

    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        if (this.grid[y][x] === 7) {
          this.farolas.push({
            x: (x + 0.5) * this.tileSize,
            y: (y + 0.5) * this.tileSize
          });
        }
      }
    }
  }

  get width() {
    return this.cols * this.tileSize;
  }

  get height() {
    return this.rows * this.tileSize;
  }

  isSolid(tx, ty) {
    if (!Number.isFinite(tx) || !Number.isFinite(ty)) return true;
    if (tx < 0 || ty < 0 || tx >= this.cols || ty >= this.rows) return true;
    const row = this.grid[ty];
    if (!row) return true;
    const t = row[tx];
    return t === 3 || t === 4 || t === 5 || t === 6 || t === 7 || t === 8;
  }

  tileCenter(tx, ty) {
    return {
      x: (tx + 0.5) * this.tileSize,
      y: (ty + 0.5) * this.tileSize
    };
  }

  drawSkyAndMountains3D(ctx, viewW, viewH, focusX) {
    // Cielo realista de hora dorada en la sabana
    const grad = ctx.createLinearGradient(0, 0, 0, viewH * 0.45);
    grad.addColorStop(0, PALETA.crema);
    grad.addColorStop(0.45, PALETA.rosadoEmpolvado);
    grad.addColorStop(1, PALETA.salmonSuave);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, viewW, viewH);

    // Sol cálido con halo atmosférico
    const sunX = viewW * 0.78 - focusX * 0.04;
    const sunY = viewH * 0.14;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 115);
    sunGlow.addColorStop(0, 'rgba(250, 245, 236, 0.95)');
    sunGlow.addColorStop(0.32, 'rgba(217, 178, 111, 0.5)');
    sunGlow.addColorStop(1, 'rgba(218, 141, 115, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 115, 0, Math.PI * 2);
    ctx.fill();

    // Nubes suaves de atardecer
    ctx.fillStyle = 'rgba(250, 245, 236, 0.45)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 290 - focusX * 0.03) % (viewW + 240) + viewW + 240) % (viewW + 240) - 120;
      const cy = viewH * (0.09 + (i % 2) * 0.05);
      ctx.beginPath();
      ctx.ellipse(cx, cy, 46, 12, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 28, cy + 3, 32, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Tres cordilleras lejanas de Chía con neblina atmosférica
    const layers = [
      { y: viewH * 0.22, par: 0.04, amp: 32, col: 'rgba(168, 181, 162, 0.5)' },
      { y: viewH * 0.25, par: 0.07, amp: 26, col: 'rgba(88, 94, 62, 0.34)' },
      { y: viewH * 0.28, par: 0.10, amp: 18, col: 'rgba(88, 94, 62, 0.56)' }
    ];
    for (const lay of layers) {
      const pxShift = -(focusX * lay.par) % 240;
      ctx.fillStyle = lay.col;
      ctx.beginPath();
      ctx.moveTo(0, lay.y + 90);
      for (let x = -240; x <= viewW + 240; x += 120) {
        ctx.lineTo(x + pxShift + 60, lay.y - lay.amp - ((Math.abs(x) / 120) % 2) * 18);
        ctx.lineTo(x + pxShift + 120, lay.y + 12);
      }
      ctx.lineTo(viewW, lay.y + 90);
      ctx.closePath();
      ctx.fill();
    }
  }

  drawGround3D(ctx, proj) {
    const ts = this.tileSize;
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const t = this.grid[y][x];
        const x0 = x * ts;
        const y0 = y * ts;
        const p00 = proj(x0, y0, 0);
        const p10 = proj(x0 + ts, y0, 0);
        const p11 = proj(x0 + ts, y0 + ts, 0);
        const p01 = proj(x0, y0 + ts, 0);

        if (t === 1) {
          ctx.fillStyle = '#e7dccb';
        } else if (t === 2) {
          ctx.fillStyle = PALETA.crema;
        } else if (t === 8) {
          ctx.fillStyle = PALETA.verdeOliva;
        } else {
          ctx.fillStyle = (x + y) % 2 === 0 ? PALETA.verdeSalvia : '#9eb097';
        }

        ctx.beginPath();
        ctx.moveTo(p00.x, p00.y);
        ctx.lineTo(p10.x, p10.y);
        ctx.lineTo(p11.x, p11.y);
        ctx.lineTo(p01.x, p01.y);
        ctx.closePath();
        ctx.fill();

        if (t === 1) {
          // Adoquines escalonados realistas
          const stones = [
            { ox: 0.28, oy: 0.3, rx: 9, ry: 5, col: PALETA.beigeClaro },
            { ox: 0.72, oy: 0.32, rx: 8, ry: 4.5, col: '#efe6d8' },
            { ox: 0.5, oy: 0.72, rx: 10, ry: 5, col: PALETA.beigeClaro }
          ];
          for (const st of stones) {
            const pc = proj(x0 + ts * st.ox, y0 + ts * st.oy, 0);
            ctx.fillStyle = st.col;
            ctx.beginPath();
            ctx.ellipse(pc.x, pc.y, st.rx * pc.scale, st.ry * pc.scale, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (t === 2) {
          // Baldosas de piedra en la plaza
          ctx.strokeStyle = 'rgba(201, 130, 107, 0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (t === 0 && (x * 7 + y * 13) % 5 === 0) {
          // Briznas sutiles de pasto natural
          const pg = proj(x0 + ts * 0.45, y0 + ts * 0.55, 0);
          ctx.strokeStyle = 'rgba(88, 94, 62, 0.35)';
          ctx.lineWidth = 1.2 * pg.scale;
          ctx.beginPath();
          ctx.moveTo(pg.x, pg.y);
          ctx.lineTo(pg.x - 2 * pg.scale, pg.y - 5 * pg.scale);
          ctx.moveTo(pg.x + 2 * pg.scale, pg.y);
          ctx.lineTo(pg.x + 4 * pg.scale, pg.y - 4 * pg.scale);
          ctx.stroke();
        }
      }
    }
  }

  drawBox3D(ctx, proj, wx, wy, w, d, h, colFront, colTop, colSide) {
    const fbl = proj(wx, wy + d, 0);
    const fbr = proj(wx + w, wy + d, 0);
    const ftl = proj(wx, wy + d, h);
    const ftr = proj(wx + w, wy + d, h);
    const btl = proj(wx, wy, h);
    const btr = proj(wx + w, wy, h);
    const bbr = proj(wx + w, wy, 0);

    // Techo / cara superior
    ctx.fillStyle = colTop;
    ctx.beginPath();
    ctx.moveTo(btl.x, btl.y);
    ctx.lineTo(btr.x, btr.y);
    ctx.lineTo(ftr.x, ftr.y);
    ctx.lineTo(ftl.x, ftl.y);
    ctx.closePath();
    ctx.fill();

    // Pared lateral derecha
    ctx.fillStyle = colSide;
    ctx.beginPath();
    ctx.moveTo(ftr.x, ftr.y);
    ctx.lineTo(btr.x, btr.y);
    ctx.lineTo(bbr.x, bbr.y);
    ctx.lineTo(fbr.x, fbr.y);
    ctx.closePath();
    ctx.fill();

    // Pared frontal
    ctx.fillStyle = colFront;
    ctx.beginPath();
    ctx.moveTo(ftl.x, ftl.y);
    ctx.lineTo(ftr.x, ftr.y);
    ctx.lineTo(fbr.x, fbr.y);
    ctx.lineTo(fbl.x, fbl.y);
    ctx.closePath();
    ctx.fill();
  }

  collectObjects3D(ctx, proj, timeSec, renderQueue) {
    const ts = this.tileSize;
    const flicker = 0.92 + Math.sin(timeSec * 3.5) * 0.08;

    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const t = this.grid[y][x];
        const wx = x * ts;
        const wy = y * ts;

        if (t === 3) {
          // Casa sabanera realista con zócalo de piedra, puerta de madera y tejas
          renderQueue.push({
            sortY: wy + ts,
            draw: () => {
              const roofCol = (x + y) % 2 === 0 ? PALETA.terracotaSuave : PALETA.salmonSuave;
              // Sombra en el suelo
              const ps = proj(wx + ts * 0.5, wy + ts + 2, 0);
              ctx.fillStyle = 'rgba(74, 69, 66, 0.18)';
              ctx.beginPath();
              ctx.ellipse(ps.x, ps.y, 24 * ps.scale, 8 * ps.scale, 0, 0, Math.PI * 2);
              ctx.fill();

              this.drawBox3D(ctx, proj, wx + 4, wy + 6, ts - 8, ts - 10, 28, PALETA.crema, roofCol, '#e7dccb');
              // Zócalo inferior de piedra/terracota
              this.drawBox3D(ctx, proj, wx + 4, wy + ts - 4.5, ts - 8, 1, 6, PALETA.terracotaSuave, PALETA.terracotaSuave, PALETA.terracotaSuave);

              // Techo de tejas de barro con alero
              const l0 = proj(wx + 1, wy + ts - 1, 28);
              const r0 = proj(wx + ts - 1, wy + ts - 1, 28);
              const l1 = proj(wx + 1, wy + 3, 28);
              const r1 = proj(wx + ts - 1, wy + 3, 28);
              const peakL = proj(wx + 4, wy + ts * 0.5, 45);
              const peakR = proj(wx + ts - 4, wy + ts * 0.5, 45);

              ctx.fillStyle = roofCol;
              ctx.beginPath();
              ctx.moveTo(l0.x, l0.y);
              ctx.lineTo(r0.x, r0.y);
              ctx.lineTo(peakR.x, peakR.y);
              ctx.lineTo(peakL.x, peakL.y);
              ctx.closePath();
              ctx.fill();

              // Líneas de teja
              ctx.strokeStyle = 'rgba(74, 69, 66, 0.16)';
              ctx.lineWidth = 1;
              for (let k = 1; k <= 3; k++) {
                const frac = k / 4;
                ctx.beginPath();
                ctx.moveTo(l0.x + (peakL.x - l0.x) * frac, l0.y + (peakL.y - l0.y) * frac);
                ctx.lineTo(r0.x + (peakR.x - r0.x) * frac, r0.y + (peakR.y - r0.y) * frac);
                ctx.stroke();
              }

              ctx.fillStyle = PALETA.terracota;
              ctx.beginPath();
              ctx.moveTo(l1.x, l1.y);
              ctx.lineTo(r1.x, r1.y);
              ctx.lineTo(peakR.x, peakR.y);
              ctx.lineTo(peakL.x, peakL.y);
              ctx.closePath();
              ctx.fill();

              // Puerta de madera y ventana con marco
              const d0 = proj(wx + 10, wy + ts - 4, 15);
              const d1 = proj(wx + 19, wy + ts - 4, 15);
              const d2 = proj(wx + 19, wy + ts - 4, 0);
              const d3 = proj(wx + 10, wy + ts - 4, 0);
              ctx.fillStyle = '#6f5547';
              ctx.beginPath();
              ctx.moveTo(d0.x, d0.y);
              ctx.lineTo(d1.x, d1.y);
              ctx.lineTo(d2.x, d2.y);
              ctx.lineTo(d3.x, d3.y);
              ctx.closePath();
              ctx.fill();

              const w0 = proj(wx + 24, wy + ts - 4, 19);
              const w1 = proj(wx + 36, wy + ts - 4, 19);
              const w2 = proj(wx + 36, wy + ts - 4, 9);
              const w3 = proj(wx + 24, wy + ts - 4, 9);
              ctx.fillStyle = PALETA.doradoCalido;
              ctx.strokeStyle = PALETA.verdeOliva;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(w0.x, w0.y);
              ctx.lineTo(w1.x, w1.y);
              ctx.lineTo(w2.x, w2.y);
              ctx.lineTo(w3.x, w3.y);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
          });
        } else if (t === 6) {
          // Árbol / jardinera frondosa realista
          renderQueue.push({
            sortY: wy + ts,
            draw: () => {
              this.drawBox3D(ctx, proj, wx + 8, wy + 12, ts - 16, ts - 20, 10, PALETA.terracotaSuave, '#6e5244', '#b4715b');
              const trunkB = proj(wx + ts * 0.5, wy + ts * 0.5, 10);
              const trunkT = proj(wx + ts * 0.5, wy + ts * 0.5, 26);
              const s = trunkT.scale;
              ctx.strokeStyle = '#6e5244';
              ctx.lineWidth = 5 * s;
              ctx.beginPath();
              ctx.moveTo(trunkB.x, trunkB.y);
              ctx.lineTo(trunkT.x, trunkT.y);
              ctx.stroke();

              // Copa frondosa en capas
              ctx.fillStyle = PALETA.verdeOliva;
              ctx.beginPath();
              ctx.arc(trunkT.x - 5 * s, trunkT.y - 3 * s, 11 * s, 0, Math.PI * 2);
              ctx.arc(trunkT.x + 6 * s, trunkT.y - 2 * s, 10 * s, 0, Math.PI * 2);
              ctx.arc(trunkT.x, trunkT.y - 10 * s, 11 * s, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = PALETA.verdeSalvia;
              ctx.beginPath();
              ctx.arc(trunkT.x - 2 * s, trunkT.y - 11 * s, 7 * s, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = PALETA.rosadoEmpolvado;
              ctx.beginPath();
              ctx.arc(trunkT.x - 6 * s, trunkT.y - 6 * s, 2.3 * s, 0, Math.PI * 2);
              ctx.arc(trunkT.x + 5 * s, trunkT.y - 8 * s, 2.3 * s, 0, Math.PI * 2);
              ctx.fill();
            }
          });
        } else if (t === 7) {
          // Farola colonial realista con foco cálido y reflejo en el suelo
          renderQueue.push({
            sortY: wy + ts * 0.7,
            draw: () => {
              const base = proj(wx + ts * 0.5, wy + ts * 0.5, 0);
              const top = proj(wx + ts * 0.5, wy + ts * 0.5, 44);
              const s = top.scale;

              // Reflejo cálido en el adoquín
              const floorGlow = ctx.createRadialGradient(base.x, base.y, 2 * s, base.x, base.y, 34 * flicker * s);
              floorGlow.addColorStop(0, 'rgba(217, 178, 111, 0.24)');
              floorGlow.addColorStop(1, 'rgba(217, 178, 111, 0)');
              ctx.fillStyle = floorGlow;
              ctx.beginPath();
              ctx.ellipse(base.x, base.y, 34 * flicker * s, 20 * flicker * s, 0, 0, Math.PI * 2);
              ctx.fill();

              ctx.strokeStyle = PALETA.grisCalido;
              ctx.lineWidth = 4 * s;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(base.x, base.y);
              ctx.lineTo(top.x, top.y);
              ctx.stroke();

              // Base de hierro forjado
              ctx.fillStyle = PALETA.grisCalido;
              ctx.beginPath();
              ctx.ellipse(base.x, base.y, 6 * s, 3 * s, 0, 0, Math.PI * 2);
              ctx.fill();

              const glow = ctx.createRadialGradient(top.x, top.y, 3 * s, top.x, top.y, 70 * flicker * s);
              glow.addColorStop(0, 'rgba(217, 178, 111, 0.42)');
              glow.addColorStop(1, 'rgba(217, 178, 111, 0)');
              ctx.fillStyle = glow;
              ctx.beginPath();
              ctx.arc(top.x, top.y, 70 * flicker * s, 0, Math.PI * 2);
              ctx.fill();

              // Farol hexagonal de vidrio y sombrerete
              ctx.fillStyle = PALETA.doradoCalido;
              ctx.beginPath();
              ctx.roundRect(top.x - 5.5 * s, top.y - 5 * s, 11 * s, 11 * s, 3 * s);
              ctx.fill();
              ctx.fillStyle = PALETA.crema;
              ctx.beginPath();
              ctx.arc(top.x, top.y, 3.5 * s, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = PALETA.grisCalido;
              ctx.beginPath();
              ctx.moveTo(top.x - 7 * s, top.y - 5 * s);
              ctx.lineTo(top.x, top.y - 10 * s);
              ctx.lineTo(top.x + 7 * s, top.y - 5 * s);
              ctx.closePath();
              ctx.fill();
            }
          });
        }
      }
    }

    // Tienda Amarumi 3D realista (vitrina, puerta de madera y toldo artesanal)
    renderQueue.push({
      sortY: 4 * ts,
      draw: () => {
        const tx = 12 * ts;
        const ty = 3 * ts;
        this.drawBox3D(ctx, proj, tx + 4, ty + 4, ts * 3 - 8, ts - 6, 38, PALETA.crema, PALETA.terracotaSuave, '#e7dccb');
        // Vitrina iluminada y puerta
        const v0 = proj(tx + 12, ty + ts - 2, 18);
        const v1 = proj(tx + ts * 1.6, ty + ts - 2, 18);
        const v2 = proj(tx + ts * 1.6, ty + ts - 2, 5);
        const v3 = proj(tx + 12, ty + ts - 2, 5);
        ctx.fillStyle = 'rgba(217, 178, 111, 0.55)';
        ctx.strokeStyle = '#6f5547';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(v0.x, v0.y);
        ctx.lineTo(v1.x, v1.y);
        ctx.lineTo(v2.x, v2.y);
        ctx.lineTo(v3.x, v3.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const p0 = proj(tx + ts * 1.85, ty + ts - 2, 20);
        const p1 = proj(tx + ts * 2.45, ty + ts - 2, 20);
        const p2 = proj(tx + ts * 2.45, ty + ts - 2, 0);
        const p3 = proj(tx + ts * 1.85, ty + ts - 2, 0);
        ctx.fillStyle = '#6f5547';
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.closePath();
        ctx.fill();

        // Toldo 3D sobresaliente
        this.drawBox3D(ctx, proj, tx, ty + ts - 12, ts * 3, 18, 29, PALETA.terracota, PALETA.salmonSuave, '#b15c43');
        const pSign = proj(tx + ts * 1.5, ty + ts - 4, 22);
        ctx.fillStyle = PALETA.crema;
        ctx.font = `700 ${Math.max(9, Math.round(11 * pSign.scale))}px Comfortaa, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIENDA AMARUMI', pSign.x, pSign.y);
      }
    });

    // Taller Amarumi 3D realista (mesa de madera con patas, vela y cesta)
    renderQueue.push({
      sortY: 9 * ts,
      draw: () => {
        const mx = 12 * ts;
        const my = 8 * ts;
        // Patas de madera
        for (const lx of [mx + 10, mx + ts * 2 - 14]) {
          const lb = proj(lx, my + ts - 6, 0);
          const lt = proj(lx, my + ts - 6, 12);
          ctx.strokeStyle = '#6f5547';
          ctx.lineWidth = 4 * lt.scale;
          ctx.beginPath();
          ctx.moveTo(lb.x, lb.y);
          ctx.lineTo(lt.x, lt.y);
          ctx.stroke();
        }
        this.drawBox3D(ctx, proj, mx + 6, my + 8, ts * 2 - 12, ts - 12, 16, '#8c6954', PALETA.beigeClaro, '#6f5547');
        const pCandle = proj(mx + 28, my + 24, 22);
        const pYarn = proj(mx + 62, my + 24, 20);
        const pLbl = proj(mx + ts, my + ts + 6, 6);
        const s = pCandle.scale;

        ctx.fillStyle = PALETA.crema;
        ctx.fillRect(pCandle.x - 5 * s, pCandle.y - 6 * s, 10 * s, 12 * s);
        ctx.fillStyle = PALETA.doradoCalido;
        ctx.beginPath();
        ctx.arc(pCandle.x, pCandle.y - 9 * s, 3.8 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = PALETA.rosadoEmpolvado;
        ctx.beginPath();
        ctx.arc(pYarn.x, pYarn.y, 7.5 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = PALETA.verdeOliva;
        ctx.font = `700 ${Math.max(9, Math.round(11 * pLbl.scale))}px Nunito, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('Taller Amarumi', pLbl.x, pLbl.y);
      }
    });
  }
}

/* ==========================================================================
   Entidades del mundo
   ========================================================================== */
/**
 * Dibuja una persona con proporciones naturales y detalles realistas en perspectiva 3D
 */
function drawRealisticPerson(ctx, sx, sy, s, opts) {
  const {
    ropa = PALETA.terracotaSuave,
    bufanda = PALETA.doradoCalido,
    pelo = PALETA.grisCalido,
    pantalon = '#4f4a46',
    walkPhase = 0,
    esCabelloLargo = false,
    llevaDetalle = false
  } = opts;

  const stride = Math.sin(walkPhase) * 4.5 * s;
  const bob = Math.abs(Math.sin(walkPhase)) * 1.8 * s;
  const armSwing = Math.sin(walkPhase) * 3.5 * s;

  // Sombra de contacto realista
  ctx.fillStyle = 'rgba(74, 69, 66, 0.28)';
  ctx.beginPath();
  ctx.ellipse(sx, sy + 2 * s, 13 * s, 5.5 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Piernas y zapatos con paso alternado
  ctx.lineCap = 'round';
  // Pierna izquierda
  ctx.strokeStyle = pantalon;
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.moveTo(sx - 4 * s, sy - 14 * s - bob);
  ctx.lineTo(sx - 4.5 * s, sy - 2 * s + stride * 0.45);
  ctx.stroke();
  ctx.fillStyle = PALETA.grisCalido;
  ctx.beginPath();
  ctx.ellipse(sx - 4.5 * s, sy - 0.5 * s + stride * 0.45, 3.6 * s, 2.1 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pierna derecha
  ctx.strokeStyle = pantalon;
  ctx.beginPath();
  ctx.moveTo(sx + 4 * s, sy - 14 * s - bob);
  ctx.lineTo(sx + 4.5 * s, sy - 2 * s - stride * 0.45);
  ctx.stroke();
  ctx.fillStyle = PALETA.grisCalido;
  ctx.beginPath();
  ctx.ellipse(sx + 4.5 * s, sy - 0.5 * s - stride * 0.45, 3.6 * s, 2.1 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Brazo izquierdo
  ctx.strokeStyle = ropa;
  ctx.lineWidth = 4.2 * s;
  ctx.beginPath();
  ctx.moveTo(sx - 9.5 * s, sy - 27 * s - bob);
  ctx.lineTo(sx - 12 * s, sy - 16 * s - bob - armSwing);
  ctx.stroke();
  ctx.fillStyle = '#F0D0BD';
  ctx.beginPath();
  ctx.arc(sx - 12 * s, sy - 15 * s - bob - armSwing, 2.2 * s, 0, Math.PI * 2);
  ctx.fill();

  // Torso proporcionado (hombros + cintura)
  ctx.fillStyle = ropa;
  ctx.beginPath();
  ctx.moveTo(sx - 10 * s, sy - 29 * s - bob);
  ctx.quadraticCurveTo(sx, sy - 31 * s - bob, sx + 10 * s, sy - 29 * s - bob);
  ctx.lineTo(sx + 8.5 * s, sy - 13 * s - bob);
  ctx.quadraticCurveTo(sx, sy - 11.5 * s - bob, sx - 8.5 * s, sy - 13 * s - bob);
  ctx.closePath();
  ctx.fill();

  // Sombra lateral para volumen 3D
  ctx.fillStyle = 'rgba(74, 69, 66, 0.14)';
  ctx.beginPath();
  ctx.moveTo(sx + 2 * s, sy - 29.5 * s - bob);
  ctx.lineTo(sx + 10 * s, sy - 29 * s - bob);
  ctx.lineTo(sx + 8.5 * s, sy - 13 * s - bob);
  ctx.lineTo(sx + 1.5 * s, sy - 12 * s - bob);
  ctx.closePath();
  ctx.fill();

  // Delantal / pañoleta artesanal
  ctx.fillStyle = bufanda;
  ctx.beginPath();
  ctx.roundRect(sx - 6 * s, sy - 27 * s - bob, 12 * s, 11 * s, 3 * s);
  ctx.fill();
  ctx.fillStyle = PALETA.crema;
  ctx.fillRect(sx - 3 * s, sy - 29 * s - bob, 6 * s, 2.2 * s);

  // Brazo derecho
  ctx.strokeStyle = ropa;
  ctx.lineWidth = 4.2 * s;
  ctx.beginPath();
  ctx.moveTo(sx + 9.5 * s, sy - 27 * s - bob);
  ctx.lineTo(sx + 12 * s, sy - 16 * s - bob + armSwing);
  ctx.stroke();
  ctx.fillStyle = '#F0D0BD';
  ctx.beginPath();
  ctx.arc(sx + 12 * s, sy - 15 * s - bob + armSwing, 2.2 * s, 0, Math.PI * 2);
  ctx.fill();

  // Cuello
  ctx.fillStyle = '#E5C0AA';
  ctx.fillRect(sx - 2.6 * s, sy - 33 * s - bob, 5.2 * s, 4 * s);

  // Cabello trasero (si es largo)
  if (esCabelloLargo) {
    ctx.fillStyle = pelo;
    ctx.beginPath();
    ctx.ellipse(sx, sy - 36 * s - bob, 9.5 * s, 10.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cabeza ovalada realista
  ctx.fillStyle = '#F3D8C7';
  ctx.beginPath();
  ctx.ellipse(sx, sy - 39 * s - bob, 8.2 * s, 9.4 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cabello frontal con volumen natural
  ctx.fillStyle = pelo;
  ctx.beginPath();
  ctx.arc(sx, sy - 41.5 * s - bob, 8.5 * s, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(sx + 4 * s, sy - 45 * s - bob, sx - 2 * s, sy - 43.5 * s - bob);
  ctx.closePath();
  ctx.fill();

  // Cejas
  ctx.strokeStyle = pelo;
  ctx.lineWidth = 1.1 * s;
  ctx.beginPath();
  ctx.moveTo(sx - 4.5 * s, sy - 41 * s - bob);
  ctx.lineTo(sx - 1.8 * s, sy - 41.3 * s - bob);
  ctx.moveTo(sx + 1.8 * s, sy - 41.3 * s - bob);
  ctx.lineTo(sx + 4.5 * s, sy - 41 * s - bob);
  ctx.stroke();

  // Ojos detallados (esclerótica + iris + brillo)
  for (const ex of [-3 * s, 3 * s]) {
    ctx.fillStyle = PALETA.crema;
    ctx.beginPath();
    ctx.ellipse(sx + ex, sy - 38.8 * s - bob, 1.8 * s, 1.3 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETA.grisCalido;
    ctx.beginPath();
    ctx.arc(sx + ex, sy - 38.8 * s - bob, 1.1 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(sx + ex - 0.4 * s, sy - 39.2 * s - bob, 0.4 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sombra sutil de nariz y sonrisa cálida
  ctx.strokeStyle = '#C9826B';
  ctx.lineWidth = 1 * s;
  ctx.beginPath();
  ctx.moveTo(sx, sy - 38 * s - bob);
  ctx.lineTo(sx + 0.5 * s, sy - 36.2 * s - bob);
  ctx.stroke();

  ctx.strokeStyle = PALETA.grisCalido;
  ctx.lineWidth = 1.1 * s;
  ctx.beginPath();
  ctx.arc(sx, sy - 34.8 * s - bob, 2.4 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Bolsa/caja artesanal en la mano derecha cuando lleva el detalle
  if (llevaDetalle) {
    const bx = sx + 12.5 * s;
    const by = sy - 14 * s - bob + armSwing;
    ctx.fillStyle = PALETA.crema;
    ctx.strokeStyle = PALETA.doradoCalido;
    ctx.lineWidth = 1.6 * s;
    ctx.beginPath();
    ctx.roundRect(bx - 5.5 * s, by, 11 * s, 12 * s, 2.5 * s);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETA.terracota;
    ctx.fillRect(bx - 1 * s, by, 2 * s, 12 * s);
  }
}

class Player {
  constructor(x, y, tipoChar = 'camila') {
    this.x = x;
    this.y = y;
    this.radius = 15;
    this.baseSpeed = 175;
    this.tipoChar = tipoChar;
    this.dirX = 0;
    this.dirY = 1;
    this.walkPhase = 0;
    this.invulnTimer = 0;

    // Mejoras comprables en Tienda Amarumi
    this.upgrades = {
      velocidad: 0, // 0..2
      mochila: 0,   // 0..2
      iman: 0       // 0..2
    };
  }

  get speed() {
    return this.baseSpeed + this.upgrades.velocidad * 32;
  }

  get magnetRadius() {
    return 28 + this.upgrades.iman * 48;
  }

  update(dt, inputX, inputY, map) {
    if (this.invulnTimer > 0) this.invulnTimer -= dt;

    const mag = Math.hypot(inputX, inputY);
    if (mag > 0.05) {
      const nx = inputX / Math.max(1, mag);
      const ny = inputY / Math.max(1, mag);
      this.dirX = nx;
      this.dirY = ny;
      this.walkPhase += dt * 10;

      const stepX = nx * this.speed * dt;
      const stepY = ny * this.speed * dt;

      if (!this.collides(this.x + stepX, this.y, map)) {
        this.x += stepX;
      }
      if (!this.collides(this.x, this.y + stepY, map)) {
        this.y += stepY;
      }
    } else {
      this.walkPhase = 0;
    }
  }

  collides(nx, ny, map) {
    if (!map) return true;
    const r = this.radius - 2;
    const pts = [
      { x: nx - r, y: ny - r },
      { x: nx + r, y: ny - r },
      { x: nx - r, y: ny + r },
      { x: nx + r, y: ny + r }
    ];
    for (const p of pts) {
      const tx = Math.floor(p.x / map.tileSize);
      const ty = Math.floor(p.y / map.tileSize);
      if (map.isSolid(tx, ty)) return true;
    }
    return false;
  }

  draw(ctx, llevaDetalle, proj = null) {
    const esCamila = this.tipoChar === 'camila';
    const pBase = proj ? proj(this.x, this.y, 0) : { x: this.x, y: this.y, scale: 1 };

    ctx.save();
    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 12) % 2 === 0) {
      ctx.globalAlpha = 0.55;
    }

    drawRealisticPerson(ctx, pBase.x, pBase.y, pBase.scale, {
      ropa: esCamila ? PALETA.terracotaSuave : PALETA.verdeOliva,
      bufanda: esCamila ? PALETA.doradoCalido : PALETA.salmonSuave,
      pelo: esCamila ? PALETA.grisCalido : '#5e4b41',
      pantalon: '#4f4a46',
      walkPhase: this.walkPhase,
      esCabelloLargo: esCamila,
      llevaDetalle
    });

    ctx.restore();
  }
}

class GenericGiftObstacle {
  constructor(x, y, vx, vy) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.radius = 15;
    this.angle = 0;
  }

  update(dt, map) {
    if (!map) return;
    this.angle += dt * 4;
    const nx = this.x + this.vx * dt;
    const ny = this.y + this.vy * dt;

    const tx = Math.floor(nx / map.tileSize);
    const ty = Math.floor(this.y / map.tileSize);
    if (map.isSolid(tx, ty)) {
      this.vx *= -1;
    } else {
      this.x = nx;
    }

    const tx2 = Math.floor(this.x / map.tileSize);
    const ty2 = Math.floor(ny / map.tileSize);
    if (map.isSolid(tx2, ty2)) {
      this.vy *= -1;
    } else {
      this.y = ny;
    }
  }

  draw(ctx, proj = null) {
    const p = proj ? proj(this.x, this.y, 4 + Math.abs(Math.sin(this.angle)) * 4) : { x: this.x, y: this.y, scale: 1 };
    const pGround = proj ? proj(this.x, this.y, 0) : { x: this.x, y: this.y, scale: 1 };
    const s = p.scale;

    ctx.save();
    // Sombra en el suelo
    ctx.fillStyle = 'rgba(74, 69, 66, 0.22)';
    ctx.beginPath();
    ctx.ellipse(pGround.x, pGround.y + 2 * s, 15 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cubo 3D de regalo genérico rodando
    ctx.translate(p.x, p.y - 12 * s);
    ctx.rotate(Math.sin(this.angle) * 0.22);

    const w = 24 * s;
    const h = 20 * s;
    const d = 9 * s;

    // Cara frontal
    ctx.fillStyle = '#c8c1b8';
    ctx.strokeStyle = PALETA.grisCalido;
    ctx.lineWidth = 1.4 * s;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeRect(-w / 2, -h / 2, w, h);

    // Cara superior 3D
    ctx.fillStyle = '#ded8cf';
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(-w / 2 + d * 0.6, -h / 2 - d);
    ctx.lineTo(w / 2 + d * 0.6, -h / 2 - d);
    ctx.lineTo(w / 2, -h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cara lateral derecha 3D
    ctx.fillStyle = '#b4aca2';
    ctx.beginPath();
    ctx.moveTo(w / 2, -h / 2);
    ctx.lineTo(w / 2 + d * 0.6, -h / 2 - d);
    ctx.lineTo(w / 2 + d * 0.6, h / 2 - d);
    ctx.lineTo(w / 2, h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cinta cruzada simple
    ctx.fillStyle = PALETA.verdeSalvia;
    ctx.fillRect(-3 * s, -h / 2, 6 * s, h);
    ctx.restore();
  }
}

/* ==========================================================================
   Controlador Principal del Juego y Máquina de Estados
   ========================================================================== */
class AmarumiGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.minimapCanvas = document.getElementById('minimap-canvas');
    this.minimapCtx = this.minimapCanvas ? this.minimapCanvas.getContext('2d') : null;

    this.audio = new AudioManager();
    this.map = new TileMap();
    this.selectedChar = 'camila';
    const initialPos = this.map.tileCenter(12, 10);
    this.player = new Player(initialPos.x, initialPos.y, this.selectedChar);

    // Estado general
    this.state = 'MENU'; // MENU, HOW_TO_PLAY, PLAYING, MINIGAME, SHOP, PAUSED, LEVEL_END, COLLECTION, GAME_END
    this.previousState = 'MENU';
    this.currentLevelIdx = 0;
    this.missionPhase = 1; // 1: recolectar, 2: armar en taller, 3: entregar al NPC
    this.timer = NIVELES[0].tiempo;
    this.score = 0;
    this.runId = null;
    this.playerName = localStorage.getItem('amarumi_player_name') || '';
    this.records = JSON.parse(localStorage.getItem('amarumi_records') || '[]');
    this.chispas = parseInt(localStorage.getItem('amarumi_chispas') || '0', 10);
    this.unlockedProducts = JSON.parse(localStorage.getItem('amarumi_unlocked') || '[]');
    this.savedUpgrades = JSON.parse(localStorage.getItem('amarumi_upgrades') || '{"velocidad":0,"mochila":0,"iman":0}');
    this.player.upgrades = { ...this.savedUpgrades };

    // Entidades del nivel actual (inicializadas antes del primer cuadro)
    this.npcPos = this.map.tileCenter(NIVELES[0].npc.posTile.x, NIVELES[0].npc.posTile.y);
    this.sparkles = [];
    this.materials = [];
    this.obstacles = [];
    this.extraNpcs = [];
    this.floatingTexts = [];
    this.craftedDetail = null;
    this.idealKit = JSON.parse(localStorage.getItem('amarumi_ideal_kit') || 'null');

    // Diálogo activo
    this.dialogueQueue = [];
    this.dialogueSpeaker = '';
    this.dialogueAvatarHtml = '';
    this.dialogueCallback = null;
    this.dialogueActive = false;

    // Controles
    this.keys = {};
    this.isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    this.joystickVec = { x: 0, y: 0 };
    this.nearInteractable = null;

    // Selección en minijuego
    this.minigameSelection = {
      aroma: OPCIONES_MINIJUEGO.aromas[0],
      color: OPCIONES_MINIJUEGO.colores[0],
      mensaje: OPCIONES_MINIJUEGO.mensajes[0],
      empaque: OPCIONES_MINIJUEGO.empaques[0]
    };

    // Bucle
    this.lastTime = 0;
    this.elapsedSec = 0;
    this.camX = 0;
    this.camY = 0;
    this.viewW = 800;
    this.viewH = 600;
    this.toastTimeout = null;

    this.initUI();
    this.bindEvents();
    this.resizeCanvas();
    this.renderCharacterPreviews();
    this.renderCollectionGrid();
    this.updateHUD();

    requestAnimationFrame((ts) => this.loop(ts));
  }

  /* ------------------------------------------------------------------------
     Inicialización de UI y eventos
     ------------------------------------------------------------------------ */
  initUI() {
    const volSlider = document.getElementById('volume-slider');
    volSlider.value = Math.round(this.audio.volume * 100);
    const nameInput = document.getElementById('player-name-input');
    if (nameInput) nameInput.value = this.playerName;
    this.renderTopRecordBanner();
    this.updateMuteIcons();
  }

  renderCharacterPreviews() {
    document.getElementById('preview-camila').innerHTML = ArtSVG.personaje('camila');
    document.getElementById('preview-mateo').innerHTML = ArtSVG.personaje('mateo');
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resizeCanvas());

    // Desbloquear audio al primer toque o clic
    const unlockAudio = () => {
      this.audio.init();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('keydown', unlockAudio);

    // Teclado global
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    // Selector de personaje
    document.querySelectorAll('.char-card').forEach((card) => {
      card.addEventListener('click', () => {
        this.audio.playClick();
        document.querySelectorAll('.char-card').forEach((c) => {
          c.classList.remove('selected');
          c.setAttribute('aria-pressed', 'false');
        });
        card.classList.add('selected');
        card.setAttribute('aria-pressed', 'true');
        this.selectedChar = card.dataset.char || 'camila';
        const pos = this.map.tileCenter(12, 10);
        this.player = new Player(pos.x, pos.y, this.selectedChar);
        this.player.upgrades = { ...this.savedUpgrades };
      });
    });

    // Botones Menú
    document.getElementById('btn-play').addEventListener('click', () => {
      this.audio.playClick();
      if (!localStorage.getItem('amarumi_seen_howto')) {
        this.previousState = 'START_GAME';
        this.showScreen('HOW_TO_PLAY');
      } else {
        this.startNewGame();
      }
    });

    document.getElementById('btn-howto').addEventListener('click', () => {
      this.audio.playClick();
      this.previousState = 'MENU';
      this.showScreen('HOW_TO_PLAY');
    });

    document.getElementById('btn-howto-ok').addEventListener('click', () => {
      this.audio.playClick();
      localStorage.setItem('amarumi_seen_howto', 'true');
      if (this.previousState === 'START_GAME') {
        this.startNewGame();
      } else {
        this.showScreen(this.previousState);
      }
    });

    document.getElementById('btn-collection').addEventListener('click', () => {
      this.audio.playClick();
      this.renderCollectionGrid();
      this.showScreen('COLLECTION');
    });

    document.getElementById('btn-collection-close').addEventListener('click', () => {
      this.audio.playClick();
      this.showScreen('MENU');
    });

    document.getElementById('btn-records').addEventListener('click', () => {
      this.audio.playClick();
      this.renderRecordsScreen();
      this.showScreen('RECORDS');
    });

    document.getElementById('btn-records-close').addEventListener('click', () => {
      this.audio.playClick();
      this.showScreen('MENU');
    });

    const nameInput = document.getElementById('player-name-input');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        this.playerName = e.target.value.slice(0, 18);
        localStorage.setItem('amarumi_player_name', this.playerName);
      });
    }

    document.getElementById('btn-exit').addEventListener('click', () => this.exitGame());
    document.getElementById('btn-pause-exit').addEventListener('click', () => this.exitGame());
    document.getElementById('btn-exit-back').addEventListener('click', () => {
      this.audio.playClick();
      this.showScreen('MENU');
    });

    // HUD acciones
    document.getElementById('btn-pause').addEventListener('click', () => this.togglePause());
    document.getElementById('btn-mute').addEventListener('click', () => this.toggleMute());

    // Diálogo táctil / clic
    document.getElementById('dialogue-box').addEventListener('click', () => {
      this.advanceDialogue();
    });

    // Pausa
    document.getElementById('volume-slider').addEventListener('input', (e) => {
      this.audio.setVolume(parseInt(e.target.value, 10) / 100);
    });
    document.getElementById('btn-resume').addEventListener('click', () => {
      this.audio.playClick();
      this.showScreen('PLAYING');
    });
    document.getElementById('btn-restart-level').addEventListener('click', () => {
      this.audio.playClick();
      this.loadLevel(this.currentLevelIdx);
      this.showScreen('PLAYING');
    });
    document.getElementById('btn-pause-howto').addEventListener('click', () => {
      this.audio.playClick();
      this.previousState = 'PAUSED';
      this.showScreen('HOW_TO_PLAY');
    });
    document.getElementById('btn-back-menu').addEventListener('click', () => {
      this.audio.playClick();
      this.showScreen('MENU');
    });

    // Tienda
    document.getElementById('btn-shop-close').addEventListener('click', () => {
      this.audio.playClick();
      this.showScreen('PLAYING');
    });

    // Minijuego confirmar
    document.getElementById('btn-craft-confirm').addEventListener('click', () => {
      this.confirmCraft();
    });

    // Fin de nivel
    document.getElementById('btn-next-level').addEventListener('click', () => {
      this.audio.playClick();
      if (this.currentLevelIdx + 1 < NIVELES.length) {
        this.loadLevel(this.currentLevelIdx + 1);
        this.showScreen('PLAYING');
      } else {
        this.showGameEnd();
      }
    });

    // Fin del juego
    document.getElementById('btn-copy-code').addEventListener('click', () => this.copyDiscountCode());
    document.getElementById('btn-play-again').addEventListener('click', () => {
      this.audio.playClick();
      this.startNewGame();
    });

    // Controles táctiles
    this.setupTouchControls();
  }

  setupTouchControls() {
    const zone = document.getElementById('joystick-zone');
    const knob = document.getElementById('joystick-knob');
    let activePointerId = null;
    const maxDist = 36;

    const resetKnob = () => {
      activePointerId = null;
      this.joystickVec.x = 0;
      this.joystickVec.y = 0;
      knob.style.transform = 'translate(0px, 0px)';
    };

    const updateKnob = (clientX, clientY) => {
      const rect = zone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joystickVec.x = dx / maxDist;
      this.joystickVec.y = dy / maxDist;
    };

    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.isTouchDevice = true;
      activePointerId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      updateKnob(e.clientX, e.clientY);
    });

    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activePointerId) return;
      e.preventDefault();
      updateKnob(e.clientX, e.clientY);
    });

    zone.addEventListener('pointerup', (e) => {
      if (e.pointerId === activePointerId) resetKnob();
    });
    zone.addEventListener('pointercancel', resetKnob);

    document.getElementById('btn-interact').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.isTouchDevice = true;
      if (this.dialogueActive) {
        this.advanceDialogue();
      } else if (this.state === 'PLAYING') {
        this.tryInteract();
      }
    });
  }

  handleKeyDown(e) {
    // Permitir escribir con normalidad en el campo de nombre sin activar atajos del juego
    const active = document.activeElement;
    if (active && active.tagName === 'INPUT' && active.type !== 'range') {
      if (e.code === 'Escape' || e.code === 'Enter') {
        active.blur();
      }
      return;
    }

    this.keys[e.code] = true;

    if (e.code === 'KeyM') {
      this.toggleMute();
      return;
    }

    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (this.state === 'PLAYING' || this.state === 'PAUSED') {
        this.togglePause();
        return;
      }
    }

    // Si hay un diálogo activo
    if (this.dialogueActive) {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        this.advanceDialogue();
      }
      return;
    }

    // Interacción en el mapa
    if (this.state === 'PLAYING') {
      if (e.code === 'KeyE' || e.code === 'Space') {
        e.preventDefault();
        this.tryInteract();
      }
      return;
    }

    // Navegación completa con teclado en pantallas/menús
    if (this.state !== 'PLAYING') {
      this.handleOverlayKeyboard(e);
    }
  }

  handleOverlayKeyboard(e) {
    const activeScreen = document.querySelector('.overlay-screen:not(.hidden)');
    if (!activeScreen) return;
    const items = Array.from(activeScreen.querySelectorAll('.nav-item:not(.hidden):not(:disabled)'));
    if (items.length === 0) return;

    const currentIdx = items.indexOf(document.activeElement);
    if (e.code === 'ArrowDown' || e.code === 'ArrowRight') {
      e.preventDefault();
      const next = items[(currentIdx + 1) % items.length];
      next.focus();
    } else if (e.code === 'ArrowUp' || e.code === 'ArrowLeft') {
      e.preventDefault();
      const prev = items[(currentIdx - 1 + items.length) % items.length];
      prev.focus();
    } else if (e.code === 'Enter' || e.code === 'Space') {
      if (document.activeElement && activeScreen.contains(document.activeElement)) {
        if (document.activeElement.tagName !== 'INPUT') {
          e.preventDefault();
          document.activeElement.click();
        }
      } else {
        e.preventDefault();
        items[0].focus();
      }
    }
  }

  /* ------------------------------------------------------------------------
     Gestión de pantallas y estados
     ------------------------------------------------------------------------ */
  showScreen(newState) {
    this.state = newState;

    const mapScreens = {
      MENU: 'screen-menu',
      HOW_TO_PLAY: 'screen-howto',
      MINIGAME: 'screen-minigame',
      SHOP: 'screen-shop',
      PAUSED: 'screen-pause',
      LEVEL_END: 'screen-level-end',
      COLLECTION: 'screen-collection',
      RECORDS: 'screen-records',
      GAME_END: 'screen-game-end',
      EXIT: 'screen-exit'
    };

    Object.values(mapScreens).forEach((id) => {
      document.getElementById(id).classList.add('hidden');
    });

    if (mapScreens[newState]) {
      const el = document.getElementById(mapScreens[newState]);
      el.classList.remove('hidden');
      const firstNav = el.querySelector('.nav-item:not(.hidden)');
      if (firstNav) setTimeout(() => firstNav.focus(), 40);
    }

    const hud = document.getElementById('hud');
    const touch = document.getElementById('touch-controls');
    if (newState === 'PLAYING') {
      hud.classList.remove('hidden');
      if (this.isTouchDevice || window.innerWidth <= 900) {
        touch.classList.remove('hidden');
      } else {
        touch.classList.add('hidden');
      }
    } else {
      hud.classList.add('hidden');
      touch.classList.add('hidden');
    }
  }

  togglePause() {
    if (this.state === 'PLAYING') {
      this.audio.playClick();
      this.showScreen('PAUSED');
    } else if (this.state === 'PAUSED') {
      this.audio.playClick();
      this.showScreen('PLAYING');
    }
  }

  toggleMute() {
    this.audio.toggleMute();
    this.updateMuteIcons();
  }

  exitGame() {
    this.audio.playClick();
    try {
      window.close();
    } catch (e) {
      // Algunos navegadores bloquean window.close() si no se abrió por script
    }
    this.showScreen('EXIT');
  }

  updateMuteIcons() {
    const on = document.getElementById('icon-sound-on');
    const off = document.getElementById('icon-sound-off');
    if (this.audio.muted) {
      on.classList.add('hidden');
      off.classList.remove('hidden');
    } else {
      on.classList.remove('hidden');
      off.classList.add('hidden');
    }
  }

  /* ------------------------------------------------------------------------
     Inicio de partida y carga de niveles
     ------------------------------------------------------------------------ */
  startNewGame() {
    this.score = 0;
    this.runId = Date.now();
    const nameInput = document.getElementById('player-name-input');
    const rawName = nameInput ? nameInput.value.trim() : this.playerName.trim();
    this.playerName = rawName || 'Jugador/a';
    localStorage.setItem('amarumi_player_name', rawName);
    this.currentLevelIdx = 0;
    const startPos = this.map.tileCenter(12, 10);
    this.player = new Player(startPos.x, startPos.y, this.selectedChar || 'camila');
    this.player.upgrades = { ...this.savedUpgrades };
    this.loadLevel(0);
    this.showScreen('PLAYING');
  }

  loadLevel(idx) {
    const nivel = NIVELES[idx];
    if (!nivel) return;
    this.currentLevelIdx = idx;
    this.missionPhase = 1;
    this.craftedDetail = null;
    this.timer = nivel.tiempo;
    this.audio.setTheme(nivel.musicaTema);

    // Posición inicial del jugador frente a la plaza y del NPC principal
    const startPos = this.map.tileCenter(12, 10);
    if (!this.player) {
      this.player = new Player(startPos.x, startPos.y, this.selectedChar || 'camila');
      this.player.upgrades = { ...this.savedUpgrades };
    } else {
      this.player.x = startPos.x;
      this.player.y = startPos.y;
    }
    this.npcPos = this.map.tileCenter(nivel.npc.posTile.x, nivel.npc.posTile.y);

    // Materiales por el pueblo
    this.materials = nivel.materiales.map((m) => {
      const p = this.map.tileCenter(m.posTile.x, m.posTile.y);
      return {
        ...m,
        x: p.x,
        y: p.y,
        collected: false
      };
    });

    // Chispas doradas repartidas por los caminos
    this.sparkles = [];
    const posiblesChispas = [
      { x: 5, y: 4 }, { x: 9, y: 4 }, { x: 16, y: 4 }, { x: 20, y: 4 },
      { x: 3, y: 8 }, { x: 7, y: 8 }, { x: 18, y: 8 }, { x: 21, y: 12 },
      { x: 6, y: 12 }, { x: 15, y: 12 }, { x: 9, y: 15 }, { x: 17, y: 15 }
    ];
    posiblesChispas.forEach((tile) => {
      const p = this.map.tileCenter(tile.x, tile.y);
      this.sparkles.push({ x: p.x, y: p.y, collected: false });
    });

    // Obstáculos sin violencia: cajas de regalos genéricos rodando
    this.obstacles = [];
    const carriles = [
      { x: 6, y: 4, vx: 82, vy: 0 },
      { x: 18, y: 12, vx: -90, vy: 0 },
      { x: 12, y: 15, vx: 95, vy: 0 },
      { x: 3, y: 10, vx: 0, vy: 85 }
    ];
    for (let i = 0; i < nivel.obstaculos; i++) {
      const c = carriles[i % carriles.length];
      const p = this.map.tileCenter(c.x, c.y);
      this.obstacles.push(new GenericGiftObstacle(p.x, p.y, c.vx, c.vy));
    }

    // Vecinos extra en niveles avanzados
    this.extraNpcs = [];
    const posVecinos = [
      { x: 9, y: 9 },
      { x: 16, y: 10 },
      { x: 10, y: 11 }
    ];
    for (let i = 0; i < nivel.npcsExtra; i++) {
      const p = this.map.tileCenter(posVecinos[i].x, posVecinos[i].y);
      this.extraNpcs.push({
        x: p.x,
        y: p.y,
        nombre: `Vecino ${i + 1}`,
        frase: FRASES_VECINOS[i % FRASES_VECINOS.length],
        color: i % 2 === 0 ? PALETA.verdeSalvia : PALETA.doradoCalido
      });
    }

    this.updateHUD();

    // Diálogo inicial de la ocasión
    this.openDialogue(
      `${nivel.npc.nombre} (${nivel.ocasion})`,
      nivel.dialogoInicio,
      ArtSVG.personaje('npc', nivel.npc.colorRopa, nivel.npc.colorCabello)
    );
  }

  /* ------------------------------------------------------------------------
     Sistema de Diálogos
     ------------------------------------------------------------------------ */
  openDialogue(speaker, lines, avatarHtml, callback = null) {
    this.dialogueSpeaker = speaker;
    this.dialogueQueue = [...lines];
    this.dialogueAvatarHtml = avatarHtml;
    this.dialogueCallback = callback;
    this.dialogueActive = true;
    this.renderDialogueStep();
  }

  renderDialogueStep() {
    const box = document.getElementById('dialogue-box');
    if (this.dialogueQueue.length === 0) {
      box.classList.add('hidden');
      this.dialogueActive = false;
      if (this.dialogueCallback) {
        const cb = this.dialogueCallback;
        this.dialogueCallback = null;
        cb();
      }
      return;
    }

    document.getElementById('dialogue-speaker').textContent = this.dialogueSpeaker;
    document.getElementById('dialogue-text').textContent = this.dialogueQueue[0];
    document.getElementById('dialogue-avatar').innerHTML = this.dialogueAvatarHtml;
    document.getElementById('dialogue-hint').textContent = this.isTouchDevice
      ? 'Toca esta ventana para continuar'
      : 'Presiona Espacio o Enter para continuar';
    box.classList.remove('hidden');
  }

  advanceDialogue() {
    if (!this.dialogueActive) return;
    this.audio.playClick();
    this.dialogueQueue.shift();
    this.renderDialogueStep();
  }

  /* ------------------------------------------------------------------------
     Interacción contextual en el mundo
     ------------------------------------------------------------------------ */
  findNearInteractable() {
    if (!this.player || !this.map) return null;
    const p = this.player;
    const dist = (x, y) => Math.hypot(p.x - x, p.y - y);

    // 1. Materiales (Misión 1)
    if (this.missionPhase === 1 && Array.isArray(this.materials)) {
      for (const m of this.materials) {
        if (m && !m.collected && dist(m.x, m.y) < 46) {
          return { type: 'material', item: m, x: m.x, y: m.y, label: m.nombre };
        }
      }
    }

    // 2. Taller Amarumi (Misión 2)
    if (this.map.tallerPos && dist(this.map.tallerPos.x, this.map.tallerPos.y) < 62) {
      return {
        type: 'taller',
        x: this.map.tallerPos.x,
        y: this.map.tallerPos.y - 10,
        label: 'Taller Amarumi'
      };
    }

    // 3. Tienda Amarumi
    if (this.map.tiendaPos && dist(this.map.tiendaPos.x, this.map.tiendaPos.y + 24) < 62) {
      return {
        type: 'tienda',
        x: this.map.tiendaPos.x,
        y: this.map.tiendaPos.y + 10,
        label: 'Tienda Amarumi'
      };
    }

    // 4. NPC principal de la ocasión
    const nivel = NIVELES[this.currentLevelIdx];
    if (nivel && nivel.npc && this.npcPos && dist(this.npcPos.x, this.npcPos.y) < 56) {
      return {
        type: 'npc',
        x: this.npcPos.x,
        y: this.npcPos.y,
        label: nivel.npc.nombre
      };
    }

    // 5. Vecinos extra
    if (Array.isArray(this.extraNpcs)) {
      for (const v of this.extraNpcs) {
        if (v && dist(v.x, v.y) < 48) {
          return { type: 'vecino', item: v, x: v.x, y: v.y, label: 'Saludar' };
        }
      }
    }

    return null;
  }

  tryInteract() {
    const target = this.findNearInteractable();
    if (!target) return;

    if (target.type === 'material') {
      target.item.collected = true;
      this.audio.playMaterial();
      const collectedCount = this.materials.filter((m) => m.collected).length;
      const bonus = this.player.upgrades.mochila * 2;
      if (bonus > 0) {
        this.addChispas(bonus);
      }
      this.floatingTexts.push({
        x: target.x,
        y: target.y - 16,
        text: `+ ${target.item.nombre}`,
        color: PALETA.verdeOliva,
        life: 1.3
      });

      if (collectedCount === this.materials.length) {
        this.missionPhase = 2;
        this.audio.playMissionComplete();
        this.floatingTexts.push({
          x: this.player.x,
          y: this.player.y - 32,
          text: '¡Materiales listos! Ve al Taller',
          color: PALETA.terracota,
          life: 2.0
        });
      }
      this.updateHUD();
    } else if (target.type === 'taller') {
      if (this.missionPhase === 1) {
        this.openDialogue(
          'Taller Amarumi',
          ['Aún te faltan materiales por el pueblo. ¡Reúnelos todos para personalizar el detalle!'],
          ArtSVG.producto('kit')
        );
      } else if (this.missionPhase === 2) {
        this.openMinigame();
      } else if (this.craftedDetail) {
        this.openDialogue(
          'Taller Amarumi',
          ['Tu detalle ya está listo y empacado. ¡Entrégalo antes de que se acabe el tiempo!'],
          ArtSVG.producto(this.craftedDetail.tipo, this.craftedDetail.colorHex, this.craftedDetail.empaqueColor)
        );
      }
    } else if (target.type === 'tienda') {
      this.openShop();
    } else if (target.type === 'npc') {
      const nivel = NIVELES[this.currentLevelIdx];
      if (this.missionPhase === 3 && this.craftedDetail) {
        this.deliverDetail();
      } else {
        this.openDialogue(
          nivel.npc.nombre,
          [nivel.dialogoInicio[nivel.dialogoInicio.length - 1]],
          ArtSVG.personaje('npc', nivel.npc.colorRopa, nivel.npc.colorCabello)
        );
      }
    } else if (target.type === 'vecino') {
      this.openDialogue(
        target.item.nombre,
        [target.item.frase],
        ArtSVG.personaje('npc', target.item.color, PALETA.grisCalido)
      );
    }
  }

  /* ------------------------------------------------------------------------
     Minijuego de Personalización (Misión 2)
     ------------------------------------------------------------------------ */
  openMinigame() {
    this.audio.playClick();
    const nivel = NIVELES[this.currentLevelIdx];
    document.getElementById('minigame-occasion-tag').textContent = `Ocasión: ${nivel.ocasion}`;

    this.renderMinigamePills('opt-aroma', OPCIONES_MINIJUEGO.aromas, 'aroma', (o) => o.nombre);
    this.renderMinigamePills('opt-color', OPCIONES_MINIJUEGO.colores, 'color', (o) => o.nombre, true);
    this.renderMinigamePills('opt-mensaje', OPCIONES_MINIJUEGO.mensajes, 'mensaje', (o) => o);
    this.renderMinigamePills('opt-empaque', OPCIONES_MINIJUEGO.empaques, 'empaque', (o) => o.nombre);

    this.updateMinigamePreview();
    this.showScreen('MINIGAME');
  }

  renderMinigamePills(containerId, list, key, labelFn, hasColorDot = false) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    list.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn nav-item';
      if (this.minigameSelection[key] === item) btn.classList.add('selected');

      if (hasColorDot) {
        const dot = document.createElement('span');
        dot.className = 'color-dot';
        dot.style.backgroundColor = item.hex;
        btn.appendChild(dot);
      }
      btn.appendChild(document.createTextNode(labelFn(item)));

      btn.addEventListener('click', () => {
        this.audio.playClick();
        this.minigameSelection[key] = item;
        container.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.updateMinigamePreview();
      });
      container.appendChild(btn);
    });
  }

  updateMinigamePreview() {
    const sel = this.minigameSelection;
    const nivel = NIVELES[this.currentLevelIdx];
    const tipo = sel.aroma.tipo;
    document.getElementById('minigame-art').innerHTML = ArtSVG.producto(
      tipo,
      sel.color.hex,
      sel.empaque.color
    );
    document.getElementById('minigame-product-name').textContent =
      `${nivel.productoBase.nombre} • ${sel.aroma.nombre}`;
    document.getElementById('minigame-card-preview').textContent = sel.mensaje;
  }

  confirmCraft() {
    const sel = this.minigameSelection;
    const nivel = NIVELES[this.currentLevelIdx];
    this.craftedDetail = {
      nombre: `${nivel.productoBase.nombre}`,
      subtitulo: `${sel.aroma.nombre} • ${sel.color.nombre}`,
      tipo: sel.aroma.tipo,
      colorHex: sel.color.hex,
      empaqueColor: sel.empaque.color,
      mensaje: sel.mensaje
    };

    // Guardamos el último armado como referencia para el "kit ideal" final
    this.idealKit = { ...this.craftedDetail };
    localStorage.setItem('amarumi_ideal_kit', JSON.stringify(this.idealKit));

    this.missionPhase = 3;
    this.audio.playMissionComplete();
    this.updateHUD();
    this.showScreen('PLAYING');
  }

  /* ------------------------------------------------------------------------
     Entrega del detalle (Misión 3) y Colección
     ------------------------------------------------------------------------ */
  deliverDetail() {
    const nivel = NIVELES[this.currentLevelIdx];
    this.audio.playDeliver();

    // Desbloquear en colección
    if (!this.unlockedProducts.includes(nivel.id)) {
      this.unlockedProducts.push(nivel.id);
      localStorage.setItem('amarumi_unlocked', JSON.stringify(this.unlockedProducts));
    }

    // Ventana flotante no bloqueante con ilustración y nombre
    this.showDeliveryToast(this.craftedDetail);

    this.openDialogue(
      nivel.npc.nombre,
      nivel.dialogoEntrega,
      ArtSVG.personaje('npc', nivel.npc.colorRopa, nivel.npc.colorCabello),
      () => this.completeLevel()
    );
  }

  showDeliveryToast(detail) {
    const toast = document.getElementById('delivery-toast');
    document.getElementById('delivery-toast-art').innerHTML = ArtSVG.producto(
      detail.tipo,
      detail.colorHex,
      detail.empaqueColor
    );
    document.getElementById('delivery-toast-name').textContent = detail.nombre;
    document.getElementById('delivery-toast-desc').textContent = detail.subtitulo;
    toast.classList.remove('hidden');

    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 4500);
  }

  completeLevel() {
    const nivel = NIVELES[this.currentLevelIdx];
    const ratio = this.timer / nivel.tiempo;
    const stars = ratio >= 0.48 ? 3 : ratio >= 0.22 ? 2 : 1;
    const earnedChispas = nivel.recompensaChispas + stars * 5;
    const levelScore = Math.round(this.timer * 10 + stars * 150);

    this.score += levelScore;
    this.addChispas(earnedChispas);
    this.saveCurrentRecord(nivel.id);

    document.getElementById('level-end-occasion').textContent = `Ocasión: ${nivel.ocasion}`;
    document.getElementById('level-end-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('level-end-message').textContent = nivel.historia;
    document.getElementById('level-end-score').textContent = levelScore;
    document.getElementById('level-end-chispas').textContent = `+${earnedChispas}`;

    // Insignia al completar el nivel 3
    const badgeEl = document.getElementById('level-end-badge');
    if (nivel.id === 3) {
      badgeEl.classList.remove('hidden');
      this.audio.playUnlock();
    } else {
      badgeEl.classList.add('hidden');
    }

    const nextBtn = document.getElementById('btn-next-level');
    nextBtn.textContent = this.currentLevelIdx + 1 < NIVELES.length
      ? 'Siguiente ocasión'
      : 'Ver mi premio final';

    this.showScreen('LEVEL_END');
  }

  /* ------------------------------------------------------------------------
     Tienda Amarumi (mejoras con chispas)
     ------------------------------------------------------------------------ */
  openShop() {
    this.audio.playClick();
    this.renderShop();
    this.showScreen('SHOP');
  }

  renderShop() {
    document.getElementById('shop-chispas').textContent = this.chispas;
    const container = document.getElementById('shop-items');
    container.innerHTML = '';

    const items = [
      {
        key: 'velocidad',
        icon: '👟',
        nombre: 'Zapatos veloces',
        desc: 'Camina más rápido por Chía.',
        costos: [20, 40]
      },
      {
        key: 'mochila',
        icon: '🎒',
        nombre: 'Mochila más grande',
        desc: 'Gana chispas extra al recoger materiales.',
        costos: [25, 45]
      },
      {
        key: 'iman',
        icon: '✨',
        nombre: 'Imán de chispas',
        desc: 'Atrae chispas doradas desde más lejos.',
        costos: [25, 50]
      }
    ];

    items.forEach((it) => {
      const lvl = this.player.upgrades[it.key];
      const maxed = lvl >= it.costos.length;
      const cost = maxed ? 0 : it.costos[lvl];

      const card = document.createElement('div');
      card.className = 'shop-card';
      card.innerHTML = `
        <div class="shop-card-icon">${it.icon}</div>
        <h3>${it.nombre} (Nv.${lvl}/2)</h3>
        <p>${it.desc}</p>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-small nav-item';
      if (maxed) {
        btn.textContent = 'Máximo';
        btn.disabled = true;
      } else {
        btn.textContent = `Mejorar (${cost} 🔥)`;
        btn.disabled = this.chispas < cost;
        btn.addEventListener('click', () => {
          if (this.chispas >= cost) {
            this.addChispas(-cost);
            this.player.upgrades[it.key]++;
            localStorage.setItem('amarumi_upgrades', JSON.stringify(this.player.upgrades));
            this.audio.playUnlock();
            this.renderShop();
          }
        });
      }
      card.appendChild(btn);
      container.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Colección de detalles y Pantalla Final con Premio
     ------------------------------------------------------------------------ */
  renderCollectionGrid() {
    const grid = document.getElementById('collection-grid');
    grid.innerHTML = '';
    NIVELES.forEach((niv) => {
      const unlocked = this.unlockedProducts.includes(niv.id);
      const card = document.createElement('div');
      card.className = `collection-card ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="collection-art">
          ${unlocked ? ArtSVG.producto(niv.productoBase.tipo) : '<span style="font-size:1.8rem">🔒</span>'}
        </div>
        <h4>${unlocked ? niv.productoBase.nombre : niv.ocasion}</h4>
        <p>${unlocked ? niv.ocasion : 'Por descubrir'}</p>
      `;
      grid.appendChild(card);
    });
  }

  saveCurrentRecord(levelNum = 6) {
    if (!this.runId) this.runId = Date.now();
    const nombre = (this.playerName || 'Jugador/a').trim() || 'Jugador/a';
    const existingIdx = this.records.findIndex((r) => r.id === this.runId);
    const entry = {
      id: this.runId,
      nombre,
      puntaje: this.score,
      nivel: levelNum
    };
    if (existingIdx >= 0) {
      this.records[existingIdx] = entry;
    } else {
      this.records.push(entry);
    }
    this.records.sort((a, b) => b.puntaje - a.puntaje);
    this.records = this.records.slice(0, 5);
    localStorage.setItem('amarumi_records', JSON.stringify(this.records));
    this.renderTopRecordBanner();
  }

  renderTopRecordBanner() {
    const pill = document.getElementById('menu-top-record');
    if (!pill) return;
    if (Array.isArray(this.records) && this.records.length > 0) {
      const top = this.records[0];
      pill.textContent = `🏆 1.er lugar: ${top.nombre} — ${top.puntaje} pts`;
      pill.classList.remove('hidden');
    } else {
      pill.classList.add('hidden');
    }
  }

  renderRecordsScreen() {
    const list = document.getElementById('records-list');
    if (!list) return;
    list.innerHTML = '';
    if (!Array.isArray(this.records) || this.records.length === 0) {
      const li = document.createElement('li');
      li.className = 'record-item';
      li.textContent = 'Aún no hay récords registrados. ¡Sé el primero en ocupar el 1.er lugar!';
      list.appendChild(li);
      return;
    }
    const medallas = ['🥇', '🥈', '🥉', '4.', '5.'];
    this.records.forEach((r, idx) => {
      const li = document.createElement('li');
      li.className = `record-item ${idx === 0 ? 'first-place' : ''}`;
      const rankSpan = document.createElement('span');
      rankSpan.className = 'record-rank';
      rankSpan.textContent = medallas[idx] || `${idx + 1}.`;

      const nameSpan = document.createElement('span');
      nameSpan.className = 'record-name';
      nameSpan.textContent = `${r.nombre} (Nv.${r.nivel || 1}/6)`;

      const scoreSpan = document.createElement('span');
      scoreSpan.className = 'record-score';
      scoreSpan.textContent = `${r.puntaje} pts`;

      li.appendChild(rankSpan);
      li.appendChild(nameSpan);
      li.appendChild(scoreSpan);
      list.appendChild(li);
    });
  }

  showGameEnd() {
    this.audio.playUnlock();
    this.saveCurrentRecord(NIVELES.length);

    const recordEl = document.getElementById('game-end-record');
    if (recordEl) {
      const top = this.records[0];
      const esPrimero = top && top.id === this.runId;
      recordEl.textContent = esPrimero
        ? `🏆 ¡Nuevo récord! ${this.playerName}, ocupas el 1.er lugar con ${this.score} pts`
        : `Puntaje final de ${this.playerName}: ${this.score} pts • 1.er lugar: ${top ? `${top.nombre} (${top.puntaje} pts)` : '-'}`;
    }

    // Kit ideal del jugador
    const kit = this.idealKit || {
      nombre: 'Kit Emociones Amarumi',
      subtitulo: 'Vela Lavanda & Amigurumi tejido',
      tipo: 'kit',
      colorHex: PALETA.terracotaSuave,
      empaqueColor: PALETA.doradoCalido
    };
    document.getElementById('ideal-kit-art').innerHTML = ArtSVG.producto(
      kit.tipo,
      kit.colorHex,
      kit.empaqueColor
    );
    document.getElementById('ideal-kit-title').textContent = kit.nombre;
    document.getElementById('ideal-kit-desc').textContent = kit.subtitulo;

    // Premio y vigencia de 15 días en localStorage
    document.getElementById('reward-percent').textContent = `${CONFIG.PORCENTAJE}%`;
    document.getElementById('reward-code').textContent = CONFIG.CODIGO_DESCUENTO;

    let expiryStr = localStorage.getItem('amarumi_discount_expiry');
    if (!expiryStr) {
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + CONFIG.DIAS_VIGENCIA);
      const dd = String(expiryDate.getDate()).padStart(2, '0');
      const mm = String(expiryDate.getMonth() + 1).padStart(2, '0');
      const yyyy = expiryDate.getFullYear();
      expiryStr = `${dd}/${mm}/${yyyy}`;
      localStorage.setItem('amarumi_discount_expiry', expiryStr);
    }
    document.getElementById('reward-validity').textContent = `Válido hasta: ${expiryStr}`;

    const storeBtn = document.getElementById('btn-visit-store');
    storeBtn.href = CONFIG.URL_TIENDA;
    const storeNote = document.getElementById('reward-store-note');
    if (CONFIG.TIENDA_ABIERTA) {
      storeBtn.textContent = 'Usar mi código';
      storeNote.textContent = '¡La tienda está abierta! Aplica tu cupón al finalizar tu pedido.';
    } else {
      storeBtn.textContent = 'Conocer Amarumi';
      storeNote.textContent = 'Guarda tu código: podrás usarlo cuando abra la tienda';
    }

    // Encuesta opcional
    const surveyBtn = document.getElementById('btn-survey');
    if (CONFIG.URL_ENCUESTA && CONFIG.URL_ENCUESTA.trim() !== '') {
      surveyBtn.href = CONFIG.URL_ENCUESTA;
      surveyBtn.classList.remove('hidden');
    } else {
      surveyBtn.classList.add('hidden');
    }

    // Redes sociales opcionales
    const socialRow = document.getElementById('social-links-row');
    socialRow.innerHTML = '';
    if (Array.isArray(CONFIG.REDES_SOCIALES) && CONFIG.REDES_SOCIALES.length > 0) {
      socialRow.classList.remove('hidden');
      CONFIG.REDES_SOCIALES.forEach((red) => {
        const a = document.createElement('a');
        a.href = red.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'btn btn-small nav-item';
        a.textContent = red.nombre;
        socialRow.appendChild(a);
      });
    } else {
      socialRow.classList.add('hidden');
    }

    this.showScreen('GAME_END');
  }

  copyDiscountCode() {
    const code = CONFIG.CODIGO_DESCUENTO;
    const fb = document.getElementById('copy-feedback');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        fb.textContent = '¡Código copiado con éxito!';
      }).catch(() => {
        fb.textContent = `Tu código es: ${code}`;
      });
    } else {
      fb.textContent = `Tu código es: ${code}`;
    }
    this.audio.playClick();
  }

  /* ------------------------------------------------------------------------
     Actualización del juego (Loop, colisiones, HUD y Minimapa)
     ------------------------------------------------------------------------ */
  addChispas(amount) {
    this.chispas = Math.max(0, this.chispas + amount);
    localStorage.setItem('amarumi_chispas', String(this.chispas));
    this.updateHUD();
  }

  updateHUD() {
    const nivel = NIVELES[this.currentLevelIdx];
    if (!nivel) return;
    document.getElementById('hud-chispas').textContent = this.chispas;
    document.getElementById('hud-level').textContent = `Nivel ${nivel.id}/${NIVELES.length}`;
    document.getElementById('hud-occasion').textContent = nivel.ocasion;

    const mats = Array.isArray(this.materials) ? this.materials : [];
    const collected = mats.filter((m) => m && m.collected).length;
    let mText = '';
    if (this.missionPhase === 1) {
      mText = `Misión 1: Recolecta materiales (${collected}/${mats.length})`;
    } else if (this.missionPhase === 2) {
      mText = 'Misión 2: Ve al Taller Amarumi a armar el detalle';
    } else {
      mText = `Misión 3: Entrega el detalle a ${nivel.npc.nombre}`;
    }
    document.getElementById('hud-mission-text').textContent = mText;

    const mins = Math.floor(Math.max(0, this.timer) / 60);
    const secs = Math.floor(Math.max(0, this.timer) % 60);
    document.getElementById('hud-timer').textContent =
      `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const timerPill = document.getElementById('hud-timer-pill');
    if (this.timer <= 20) {
      timerPill.classList.add('urgent');
    } else {
      timerPill.classList.remove('urgent');
    }
  }

  resizeCanvas() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.viewW = window.innerWidth;
    this.viewH = window.innerHeight;
    this.canvas.width = Math.floor(this.viewW * dpr);
    this.canvas.height = Math.floor(this.viewH * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  showErrorBox(err) {
    let box = document.getElementById('amarumi-error-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'amarumi-error-box';
      box.style.cssText =
        'position:fixed;bottom:14px;left:14px;right:14px;max-width:520px;z-index:9999;' +
        'background:#FAF5EC;color:#4A4542;border:2px solid #C86E53;border-radius:14px;' +
        'padding:12px 16px;font-family:Nunito,sans-serif;font-size:13px;' +
        'box-shadow:0 8px 24px rgba(74,69,66,0.25);';
      document.body.appendChild(box);
    }
    const msg = err && err.message ? err.message : String(err);
    box.textContent = `Aviso técnico en el juego: ${msg}`;
  }

  loop(timestamp) {
    try {
      const dt = Math.min(0.05, (timestamp - this.lastTime) / 1000 || 0.016);
      this.lastTime = timestamp;
      this.elapsedSec += dt;

      if (this.state === 'PLAYING' && !this.dialogueActive) {
        this.updatePlaying(dt);
      }
      this.render();
    } catch (err) {
      console.error('Error en el ciclo principal:', err);
      this.showErrorBox(err);
    } finally {
      requestAnimationFrame((ts) => this.loop(ts));
    }
  }

  updatePlaying(dt) {
    // Entrada de movimiento (teclado + joystick táctil)
    let ix = this.joystickVec.x;
    let iy = this.joystickVec.y;
    if (this.keys['ArrowLeft'] || this.keys['KeyA']) ix -= 1;
    if (this.keys['ArrowRight'] || this.keys['KeyD']) ix += 1;
    if (this.keys['ArrowUp'] || this.keys['KeyW']) iy -= 1;
    if (this.keys['ArrowDown'] || this.keys['KeyS']) iy += 1;

    this.player.update(dt, ix, iy, this.map);

    // Temporizador
    const prevSec = Math.ceil(this.timer);
    this.timer -= dt;
    if (Math.ceil(this.timer) !== prevSec) {
      this.updateHUD();
    }
    if (this.timer <= 0) {
      this.timer = 0;
      this.audio.playBump();
      this.openDialogue(
        '¡Se acabó el tiempo!',
        ['Las cajas genéricas nos retrasaron un poco, ¡pero podemos intentarlo de nuevo con más calma!'],
        ArtSVG.personaje(this.player.tipoChar),
        () => this.loadLevel(this.currentLevelIdx)
      );
      return;
    }

    // Chispas doradas (recolección automática + imán)
    for (const sp of this.sparkles) {
      if (sp.collected) continue;
      const d = Math.hypot(this.player.x - sp.x, this.player.y - sp.y);
      if (d < this.player.magnetRadius) {
        sp.x += (this.player.x - sp.x) * Math.min(1, dt * 8);
        sp.y += (this.player.y - sp.y) * Math.min(1, dt * 8);
      }
      if (d < 22) {
        sp.collected = true;
        this.addChispas(3);
        this.audio.playChispa();
        this.floatingTexts.push({
          x: sp.x,
          y: sp.y - 10,
          text: '+3 Chispa',
          color: PALETA.doradoCalido,
          life: 0.9
        });
      }
    }

    // Obstáculos (cajas de regalos genéricos)
    for (const obs of this.obstacles) {
      obs.update(dt, this.map);
      if (this.player.invulnTimer <= 0) {
        const d = Math.hypot(this.player.x - obs.x, this.player.y - obs.y);
        if (d < this.player.radius + obs.radius) {
          this.player.invulnTimer = 1.4;
          this.timer = Math.max(1, this.timer - 4);
          this.audio.playBump();
          this.floatingTexts.push({
            x: this.player.x,
            y: this.player.y - 24,
            text: '-4s ¡Regalo genérico!',
            color: PALETA.terracota,
            life: 1.4
          });
          this.updateHUD();
        }
      }
    }

    // Textos flotantes
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      this.floatingTexts[i].y -= dt * 22;
      this.floatingTexts[i].life -= dt;
      if (this.floatingTexts[i].life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }

    // Objeto interactuable cercano
    this.nearInteractable = this.findNearInteractable();
    const interactBtn = document.getElementById('btn-interact');
    if (this.nearInteractable) {
      interactBtn.classList.add('active-near');
    } else {
      interactBtn.classList.remove('active-near');
    }
  }

  project3D(wx, wy, wz = 0, focusX = 0, focusY = 0) {
    const dx = wx - focusX;
    const dy = wy - focusY;
    const denom = Math.max(0.55, 1 - dy * 0.00052);
    const scale = Math.min(1.45, Math.max(0.62, 1 / denom));
    return {
      x: this.viewW * 0.5 + dx * scale,
      y: this.viewH * 0.56 + dy * 0.76 * scale - wz * scale,
      scale
    };
  }

  render() {
    if (!this.ctx || !this.map) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.viewW, this.viewH);

    // Foco de cámara 3D centrado suavemente en el jugador
    const focusX = this.player && typeof this.player.x === 'number' ? this.player.x : this.map.width / 2;
    const focusY = this.player && typeof this.player.y === 'number' ? this.player.y : this.map.height / 2;
    this.camX = focusX - this.viewW / 2;
    this.camY = focusY - this.viewH / 2;

    const proj = (wx, wy, wz = 0) => this.project3D(wx, wy, wz, focusX, focusY);

    // 1. Cielo de hora dorada y montañas lejanas en 3D
    this.map.drawSkyAndMountains3D(ctx, this.viewW, this.viewH, focusX);

    // 2. Suelo del pueblo en perspectiva 3D
    this.map.drawGround3D(ctx, proj);

    // 3. Cola de renderizado 3D ordenada por profundidad (de atrás hacia adelante)
    const renderQueue = [];
    this.map.collectObjects3D(ctx, proj, this.elapsedSec, renderQueue);

    // Chispas doradas 3D
    if (Array.isArray(this.sparkles)) {
      for (const sp of this.sparkles) {
        if (!sp || sp.collected) continue;
        renderQueue.push({
          sortY: sp.y,
          draw: () => {
            const bob = Math.sin(this.elapsedSec * 4 + sp.x) * 4;
            const pg = proj(sp.x, sp.y, 0);
            const p = proj(sp.x, sp.y, 12 + bob);
            const s = p.scale;

            ctx.fillStyle = 'rgba(217, 178, 111, 0.28)';
            ctx.beginPath();
            ctx.ellipse(pg.x, pg.y, 8 * s, 4 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = PALETA.doradoCalido;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y - 11 * s);
            ctx.quadraticCurveTo(p.x + 8 * s, p.y, p.x, p.y + 8 * s);
            ctx.quadraticCurveTo(p.x - 8 * s, p.y, p.x, p.y - 11 * s);
            ctx.fill();
            ctx.fillStyle = PALETA.crema;
            ctx.beginPath();
            ctx.arc(p.x, p.y + 2 * s, 2.5 * s, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }
    }

    // Materiales 3D (Misión 1)
    if (Array.isArray(this.materials)) {
      for (const m of this.materials) {
        if (!m || m.collected) continue;
        renderQueue.push({
          sortY: m.y,
          draw: () => {
            const bob = Math.sin(this.elapsedSec * 3 + m.x) * 4;
            const pg = proj(m.x, m.y, 0);
            const p = proj(m.x, m.y, 16 + bob);
            const s = p.scale;

            ctx.fillStyle = 'rgba(74, 69, 66, 0.2)';
            ctx.beginPath();
            ctx.ellipse(pg.x, pg.y, 12 * s, 5 * s, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = PALETA.crema;
            ctx.strokeStyle = PALETA.terracota;
            ctx.lineWidth = 2 * s;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 14 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            const iconos = { cera: '🕯️', mecha: '🧵', aroma: '🌿', lana: '🧶' };
            ctx.font = `${Math.max(12, Math.round(16 * s))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(iconos[m.tipo] || '✨', p.x, p.y + 1 * s);
          }
        });
      }
    }

    // Vecinos extra 3D
    if (Array.isArray(this.extraNpcs)) {
      for (const v of this.extraNpcs) {
        if (!v) continue;
        renderQueue.push({
          sortY: v.y,
          draw: () => this.drawNPC(ctx, v.x, v.y, v.color, PALETA.grisCalido, '', proj)
        });
      }
    }

    // NPC principal de la ocasión 3D
    const nivel = NIVELES[this.currentLevelIdx];
    if (nivel && nivel.npc && this.npcPos && typeof this.npcPos.x === 'number' && typeof this.npcPos.y === 'number') {
      renderQueue.push({
        sortY: this.npcPos.y,
        draw: () =>
          this.drawNPC(
            ctx,
            this.npcPos.x,
            this.npcPos.y,
            nivel.npc.colorRopa,
            nivel.npc.colorCabello,
            this.missionPhase === 3 ? '!' : '',
            proj
          )
      });
    }

    // Obstáculos 3D (cajas de regalos genéricos)
    if (Array.isArray(this.obstacles)) {
      for (const obs of this.obstacles) {
        if (obs && typeof obs.draw === 'function') {
          renderQueue.push({
            sortY: obs.y,
            draw: () => obs.draw(ctx, proj)
          });
        }
      }
    }

    // Jugador 3D (ordenado por profundidad junto con los demás objetos del mundo)
    if (this.player && typeof this.player.draw === 'function') {
      renderQueue.push({
        sortY: this.player.y,
        draw: () => this.player.draw(ctx, this.missionPhase === 3, proj)
      });
    }

    renderQueue.sort((a, b) => a.sortY - b.sortY);
    for (const item of renderQueue) {
      item.draw();
    }

    // Letrero contextual 3D sobre objeto interactuable
    if (this.state === 'PLAYING' && this.nearInteractable && !this.dialogueActive) {
      const promptText = this.isTouchDevice ? 'Toca Interactuar' : 'Presiona E';
      const pPrompt = proj(this.nearInteractable.x, this.nearInteractable.y, 46);
      const px = pPrompt.x;
      const py = pPrompt.y;

      ctx.font = '700 12px Nunito, sans-serif';
      const w = ctx.measureText(promptText).width + 18;
      ctx.fillStyle = PALETA.crema;
      ctx.strokeStyle = PALETA.doradoCalido;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(px - w / 2, py - 12, w, 24, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = PALETA.verdeOliva;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(promptText, px, py);
    }

    // Textos flotantes 3D
    if (Array.isArray(this.floatingTexts)) {
      for (const ft of this.floatingTexts) {
        if (!ft) continue;
        const pFt = proj(ft.x, ft.y, 38);
        ctx.font = '700 13px Comfortaa, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, pFt.x, pFt.y);
      }
    }

    // Tinte suave de hora dorada sobre la escena
    ctx.fillStyle = 'rgba(218, 141, 115, 0.08)';
    ctx.fillRect(0, 0, this.viewW, this.viewH);

    if (this.state === 'PLAYING') {
      this.renderMinimap();
    }
  }

  drawNPC(ctx, x, y, colorRopa, colorCabello, badge, proj = null) {
    const p = proj ? proj(x, y, 0) : { x, y, scale: 1 };
    const s = p.scale;
    const sx = p.x;
    const sy = p.y;

    drawRealisticPerson(ctx, sx, sy, s, {
      ropa: colorRopa,
      bufanda: PALETA.crema,
      pelo: colorCabello,
      pantalon: PALETA.verdeOliva,
      walkPhase: 0,
      esCabelloLargo: colorRopa !== PALETA.verdeOliva,
      llevaDetalle: false
    });

    if (badge) {
      const bob = Math.sin(this.elapsedSec * 5) * 3 * s;
      ctx.fillStyle = PALETA.terracota;
      ctx.beginPath();
      ctx.arc(sx, sy - 58 * s + bob, 9.5 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETA.crema;
      ctx.font = `700 ${Math.max(10, Math.round(12 * s))}px Comfortaa, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badge, sx, sy - 58 * s + bob);
    }
  }

  renderMinimap() {
    if (!this.minimapCanvas || !this.minimapCtx || !this.map) return;
    const mctx = this.minimapCtx;
    const mw = this.minimapCanvas.width;
    const mh = this.minimapCanvas.height;
    const sx = mw / this.map.width;
    const sy = mh / this.map.height;

    mctx.clearRect(0, 0, mw, mh);
    mctx.fillStyle = PALETA.verdeSalvia;
    mctx.fillRect(0, 0, mw, mh);

    // Caminos y plaza simplificados
    const ts = this.map.tileSize;
    for (let y = 0; y < this.map.rows; y++) {
      for (let x = 0; x < this.map.cols; x++) {
        const t = this.map.grid[y][x];
        if (t === 1 || t === 2) {
          mctx.fillStyle = PALETA.crema;
          mctx.fillRect(x * ts * sx, y * ts * sy, ts * sx + 0.5, ts * sy + 0.5);
        } else if (t === 4 || t === 5) {
          mctx.fillStyle = PALETA.terracotaSuave;
          mctx.fillRect(x * ts * sx, y * ts * sy, ts * sx + 0.5, ts * sy + 0.5);
        }
      }
    }

    // Materiales pendientes
    if (this.missionPhase === 1 && Array.isArray(this.materials)) {
      mctx.fillStyle = PALETA.doradoCalido;
      for (const m of this.materials) {
        if (m && !m.collected) {
          mctx.beginPath();
          mctx.arc(m.x * sx, m.y * sy, 2.5, 0, Math.PI * 2);
          mctx.fill();
        }
      }
    }

    // NPC objetivo
    if (this.npcPos && typeof this.npcPos.x === 'number' && typeof this.npcPos.y === 'number') {
      mctx.fillStyle = PALETA.terracota;
      mctx.beginPath();
      mctx.arc(this.npcPos.x * sx, this.npcPos.y * sy, 3.2, 0, Math.PI * 2);
      mctx.fill();
    }

    // Jugador
    if (this.player && typeof this.player.x === 'number' && typeof this.player.y === 'number') {
      mctx.fillStyle = PALETA.verdeOliva;
      mctx.beginPath();
      mctx.arc(this.player.x * sx, this.player.y * sy, 3.2, 0, Math.PI * 2);
      mctx.fill();
    }
  }
}

// Iniciar cuando el DOM esté listo
window.addEventListener('DOMContentLoaded', () => {
  window.amarumiGame = new AmarumiGame();
});
