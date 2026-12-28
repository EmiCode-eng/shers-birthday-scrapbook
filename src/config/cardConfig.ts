export type PastelTone = 'lavender' | 'mint' | 'peach' | 'butter' | 'rose';

export interface PolaroidConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  backMessage: string;
  backSignature: string;
  frameTone: PastelTone;
  tapeTone: PastelTone;
  rotation: number;
  /** Encuadre CSS object-position (ej. '50% 35%' para enfocar la carita) */
  objectPosition?: string;
}

export interface StickyNoteConfig {
  id: string;
  text: string;
  tone: PastelTone;
  rotation: number;
}

export interface CardConfig {
  meta: {
    /** Título de la pestaña del navegador */
    pageTitle: string;
    /** Nombre o apodo de la cumpleañera */
    recipientName: string;
    /** Nombre del michi (se usa como referencia en textos editables) */
    catName: string;
    /** Fecha del cumpleaños para etiquetas y la Nota #1 */
    birthdayDate: string;
  };
  navigation: {
    swipeHint: string;
    prevAriaLabel: string;
    nextAriaLabel: string;
    pageAriaLabels: [string, string, string, string, string];
  };
  cover: {
    badge: string;
    title: string;
    subtitle: string;
    footerNote: string;
  };
  michiCollage: {
    kicker: string;
    title: string;
    tapHint: string;
    flipBackHint: string;
    photos: [PolaroidConfig, PolaroidConfig, PolaroidConfig];
  };
  friendCollage: {
    kicker: string;
    title: string;
    friendPhoto: {
      src: string;
      alt: string;
      caption: string;
      objectPosition?: string;
    };
    catPhoto: {
      src: string;
      alt: string;
      caption: string;
      objectPosition?: string;
    };
    stickyNotes: StickyNoteConfig[];
  };
  positivityJar: {
    kicker: string;
    title: string;
    jarLabel: string;
    noteNumber: string;
    noteDate: string;
    noteText: string;
    saveButtonLabel: string;
    savingLabel: string;
    bridgeMessage: string;
    reopenHint: string;
    modalTitle: string;
    closeModalLabel: string;
    replayLabel: string;
  };
  finalLetter: {
    kicker: string;
    title: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    confettiButtonLabel: string;
    confettiAfterLabel: string;
  };
}

/**
 * ============================================================================
 *  CONFIGURACIÓN CENTRAL DE LA TARJETA DE CUMPLEAÑOS
 *  Edita únicamente este archivo para cambiar nombres, fechas, fotos y textos.
 *  No necesitas tocar ningún otro archivo del proyecto.
 * ============================================================================
 */
export const cardConfig: CardConfig = {
  meta: {
    pageTitle: '¡Feliz Cumpleaños, Sher! 🐾',
    recipientName: 'Sher',
    catName: 'El Michi',
    birthdayDate: 'Tu día especial',
  },

  navigation: {
    swipeHint: 'Desliza ←',
    prevAriaLabel: 'Página anterior',
    nextAriaLabel: 'Página siguiente',
    pageAriaLabels: [
      'Ir a la página 1: Portada',
      'Ir a la página 2: El Michi',
      'Ir a la página 3: Ella y su cómplice',
      'Ir a la página 4: Nuestro frasco',
      'Ir a la página 5: Carta final',
    ],
  },

  /* -------------------- PÁGINA 1: PORTADA -------------------- */
  cover: {
    badge: 'EDICIÓN ESPECIAL • CUMPLEAÑOS',
    title: '¡Feliz Cumpleaños, Sher!',
    subtitle: 'Un pequeño diario nocturno lleno de ronroneos, recuerdos y cosas bonitas para ti.',
    footerNote: 'Hecho con mucho cariño',
  },

  /* ---------------- PÁGINA 2: COLLAGE DEL MICHI ---------------- */
  michiCollage: {
    kicker: 'PÁGINA 02 • EL JEFE DE LA CASA',
    title: 'Mensajes del Michi',
    tapHint: 'Toca cada foto para voltearla ✨',
    flipBackHint: 'Toca para regresar ↺',
    photos: [
      {
        id: 'michi-1',
        src: './photos/cat_1.webp',
        alt: 'Foto 1 del michi',
        caption: 'Modo supervisor',
        backMessage:
          'Feliz cumple, humana favorita. Hoy prometo no tirarte nada de la mesa… al menos hasta las 3 a. m.',
        backSignature: '— Con ronroneos, tu michi 🐾',
        frameTone: 'lavender',
        tapeTone: 'peach',
        rotation: -4.2,
        objectPosition: '50% 42%',
      },
      {
        id: 'michi-2',
        src: './photos/cat_2.webp',
        alt: 'Foto 2 del michi',
        caption: 'Hora de la siesta',
        backMessage:
          'Mi regalo de cumpleaños es dejarte acariciarme la pancita por exactamente 2.5 segundos. Úsalos sabiamente.',
        backSignature: '— Atte. Su Majestad Peluda 👑',
        frameTone: 'mint',
        tapeTone: 'butter',
        rotation: 3.8,
        objectPosition: '50% 45%',
      },
      {
        id: 'michi-3',
        src: './photos/cat_3.webp',
        alt: 'Foto 3 del michi',
        caption: 'Carita de inocente',
        backMessage:
          'Gracias por las croquetas, los mimos y por ser mi lugar seguro favorito en todo el universo. ¡Miau cumple!',
        backSignature: '— Tu bolita de pelos 💛',
        frameTone: 'peach',
        tapeTone: 'lavender',
        rotation: -2.2,
        objectPosition: '50% 40%',
      },
    ],
  },

  /* ------------- PÁGINA 3: ELLA + SU CÓMPLICE ------------- */
  friendCollage: {
    kicker: 'PÁGINA 03 • DUO IMPARABLE',
    title: 'La cumpleañera y su cómplice',
    friendPhoto: {
      src: './photos/she.webp',
      alt: 'Foto de la cumpleañera',
      caption: 'Brillando como siempre ✨',
      objectPosition: '50% 35%',
    },
    catPhoto: {
      src: './photos/cat_4.webp',
      alt: 'Foto 4 del michi cómplice',
      caption: 'Cómplice oficial 🐾',
      objectPosition: '50% 42%',
    },
    stickyNotes: [
      {
        id: 'note-1',
        text: 'Tu risa siempre mejora cualquier día gris 🌙',
        tone: 'butter',
        rotation: -4.5,
      },
      {
        id: 'note-2',
        text: 'Gracias por las pláticas eternas y las bromas que solo nos dan risa a nosotros 💫',
        tone: 'mint',
        rotation: 3.2,
      },
      {
        id: 'note-3',
        text: 'Nivel de paciencia con el michi: 1000/10 🐱',
        tone: 'peach',
        rotation: -2.5,
      },
    ],
  },

  /* -------- PÁGINA 4: EL FRASCO DE COSAS BUENAS (NOTA #1) -------- */
  positivityJar: {
    kicker: 'PÁGINA 04 • EL COMIENZO',
    title: 'Nuestro frasco',
    jarLabel: 'Cosas buenas',
    noteNumber: 'Nota #1',
    noteDate: 'Hoy • Tu cumpleaños',
    noteText:
      'Por celebrar un año más de tu vida y por todos los momentos bonitos, risas y aventuras que todavía nos faltan por coleccionar juntos.',
    saveButtonLabel: 'Guardar la primera nota',
    savingLabel: 'Guardando nota…',
    bridgeMessage:
      'La primera de muchas. El resto nos toca llenarlo en el de verdad.',
    reopenHint: 'Toca la nota en el frasco para leerla de nuevo ✨',
    modalTitle: 'Nota #1 guardada',
    closeModalLabel: 'Volver al frasco',
    replayLabel: 'Ver animación otra vez',
  },

  /* ------------------ PÁGINA 5: CARTA FINAL ------------------ */
  finalLetter: {
    kicker: 'PÁGINA 05 • PARA TI',
    title: 'Una carta antes de apagar las velitas',
    salutation: 'Querida Sher,',
    paragraphs: [
      'Quería regalarte algo pequeño pero especial, un rincón bonito que pudieras abrir siempre que quieras recordar lo mucho que vales y lo afortunados que somos de tenerte cerca.',
      'Gracias por ser una persona tan auténtica, cálida y luminosa. Cada conversación, cada ocurrencia y hasta los silencios cómodos contigo se sienten como un lugar seguro. Me encanta la forma en la que cuidas a los que quieres —empezando por tu michi— y cómo haces que los momentos sencillos se vuelvan inolvidables.',
      'Para esta nueva vuelta al sol te deseo días tranquilos, sueños cumplidos, cafés ricos, noches estrelladas sin preocupaciones y muchísimas razones nuevas para sonreír. Y claro, que nuestro frasco de cosas buenas se llene rapidísimo de recuerdos increíbles.',
      'Nunca cambies esa esencia tan tuya. Que este cumpleaños sea apenas el prólogo de uno de los capítulos más felices de tu vida.',
    ],
    closing: 'Con todo mi cariño,',
    signature: 'Tu amigo de siempre 🌙🐾',
    confettiButtonLabel: '¡A celebrar! ✨',
    confettiAfterLabel: '¡Otra lluvia de confeti! 🎉',
  },
};
