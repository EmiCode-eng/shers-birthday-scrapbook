export type PastelTone = 'lavender' | 'mint' | 'peach' | 'butter' | 'rose';
export type StickyIconKind = 'moon' | 'sparkle' | 'paw';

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
  /** Icono SVG minimalista opcional en la esquina (sin emojis) */
  icon?: StickyIconKind;
}

export interface ScannedAssetConfig {
  src: string;
  alt: string;
  /** Título breve mostrado en la barra superior del visor ampliado */
  lightboxTitle: string;
}

export interface CardConfig {
  meta: {
    /** Título de la pestaña del navegador */
    pageTitle: string;
    /** Nombre o apodo de la cumpleañera */
    recipientName: string;
    /** Nombre del michi (se usa como referencia en textos editables) */
    catName: string;
    /** Fecha del cumpleaños para etiquetas */
    birthdayDate: string;
  };
  navigation: {
    swipeHint: string;
    prevAriaLabel: string;
    nextAriaLabel: string;
    pageAriaLabels: [string, string, string, string, string];
  };
  lightbox: {
    closeLabel: string;
    zoomInLabel: string;
    zoomOutLabel: string;
    resetZoomLabel: string;
    pinchHint: string;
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
    /** Imagen escaneada de la Nota #1 (asset #6 de 7) */
    noteImage: ScannedAssetConfig;
    enlargeHint: string;
    saveButtonLabel: string;
    savingLabel: string;
    bridgeMessage: string;
    reopenHint: string;
    replayLabel: string;
  };
  finalLetter: {
    kicker: string;
    title: string;
    /** Imagen escaneada de la carta en hoja morada clara (asset #7 de 7) */
    letterImage: ScannedAssetConfig;
    enlargeHint: string;
    downloadButtonLabel: string;
    downloadedButtonLabel: string;
    /** Nombre del archivo al descargar */
    downloadFilename: string;
  };
}

const photoUrl = (filename: string) => `${import.meta.env.BASE_URL}photos/${filename}`;

/**
 * ============================================================================
 *  CONFIGURACIÓN CENTRAL DE LA TARJETA DE CUMPLEAÑOS (CERO EMOJIS)
 *  Edita únicamente este archivo para cambiar nombres, fechas, textos, nombre
 *  de descarga y los 7 archivos de imagen (sin tocar ningún otro archivo):
 *
 *   1. public/photos/cat_1.webp  (Michi - Polaroid 1)
 *   2. public/photos/cat_2.webp  (Michi - Polaroid 2)
 *   3. public/photos/cat_3.webp  (Michi - Polaroid 3)
 *   4. public/photos/cat_4.webp  (Michi cómplice - Página 3)
 *   5. public/photos/she.webp    (Cumpleañera - Página 3)
 *   6. public/photos/nota.jpg    (Nota #1 escaneada - Página 4)
 *   7. public/photos/carta.jpg   (Carta en hoja morada clara - Página 5)
 * ============================================================================
 */
export const cardConfig: CardConfig = {
  meta: {
    pageTitle: 'Feliz cumpleaños, Sherling',
    recipientName: 'Sherling',
    catName: 'El Michi',
    birthdayDate: '28 de diciembre',
  },

  navigation: {
    swipeHint: 'Desliza',
    prevAriaLabel: 'Página anterior',
    nextAriaLabel: 'Página siguiente',
    pageAriaLabels: [
      'Ir a la página 1: Portada',
      'Ir a la página 2: Cartitas del Michi',
      'Ir a la página 3: Sher y su cómplice',
      'Ir a la página 4: Nuestro frasco',
      'Ir a la página 5: Carta final',
    ],
  },

  lightbox: {
    closeLabel: 'Cerrar',
    zoomInLabel: 'Acercar',
    zoomOutLabel: 'Alejar',
    resetZoomLabel: 'Restablecer zoom',
    pinchHint: 'Pellizca o toca dos veces para acercar',
  },

  /* -------------------- PÁGINA 1: PORTADA -------------------- */
  cover: {
    badge: 'EDICIÓN ESPECIAL • TU DÍA',
    title: '¡Feliz Cumpleaños, Sher!',
    subtitle:
      'Un rinconcito nocturno lleno de ronroneos, recuerdos bonitos y todo mi cariño para celebrar contigo.',
    footerNote: 'Hecho con mucho cariño para ti',
  },

  /* ---------------- PÁGINA 2: COLLAGE DEL MICHI ---------------- */
  michiCollage: {
    kicker: 'PÁGINA 02 • PATITAS Y RONRONEOS',
    title: 'Cartitas del Michi',
    tapHint: 'Toca cada foto para descubrir su mensaje',
    flipBackHint: 'Toca para volver',
    photos: [
      {
        id: 'michi-1',
        src: photoUrl('cat_1.webp'),
        alt: 'Foto 1 del michi gris',
        caption: 'Supervisor oficial',
        backMessage:
          'Feliz cumple, humana favorita. Hoy prometo no tirar nada de la mesa… hasta que caiga la noche.',
        backSignature: '— Con ronroneos, tu michi',
        frameTone: 'lavender',
        tapeTone: 'mint',
        rotation: -4.2,
        objectPosition: '50% 42%',
      },
      {
        id: 'michi-2',
        src: photoUrl('cat_2.webp'),
        alt: 'Foto 2 del michi gris',
        caption: 'Siesta real',
        backMessage:
          'Como regalo de cumple, hoy te dejo acariciarme la pancita tres segundos completos. Eres la única autorizada.',
        backSignature: '— Atte. Su Majestad Peluda',
        frameTone: 'mint',
        tapeTone: 'butter',
        rotation: 3.8,
        objectPosition: '50% 45%',
      },
      {
        id: 'michi-3',
        src: photoUrl('cat_3.webp'),
        alt: 'Foto 3 del michi gris',
        caption: 'Carita tierna',
        backMessage:
          'Gracias por los mimos, la paciencia y por ser mi persona segura en todo el universo. Que siempre seas muy feliz.',
        backSignature: '— Tu bolita de pelos',
        frameTone: 'peach',
        tapeTone: 'lavender',
        rotation: -2.2,
        objectPosition: '50% 40%',
      },
    ],
  },

  /* ------------- PÁGINA 3: ELLA + SU CÓMPLICE ------------- */
  friendCollage: {
    kicker: 'PÁGINA 03 • DÚO FAVORITO',
    title: 'La cumpleañera y su cómplice',
    friendPhoto: {
      src: photoUrl('she.webp'),
      alt: 'Foto de la cumpleañera Sherling',
      caption: 'Siempre radiante',
      objectPosition: '50% 35%',
    },
    catPhoto: {
      src: photoUrl('cat_4.webp'),
      alt: 'Foto 4 del michi cómplice',
      caption: 'Fiel cómplice',
      objectPosition: '50% 42%',
    },
    stickyNotes: [
      {
        id: 'note-1',
        text: 'Tu sonrisa tiene el don de iluminar hasta el día más nublado.',
        tone: 'butter',
        rotation: -4.5,
        icon: 'moon',
      },
      {
        id: 'note-2',
        text: 'Gracias por las pláticas eternas y las bromas que solo nos dan risa a nosotras.',
        tone: 'mint',
        rotation: 3.2,
        icon: 'sparkle',
      },
      {
        id: 'note-3',
        text: 'Paciencia infinita con el michi y un corazón enorme: eres maravillosa.',
        tone: 'peach',
        rotation: -2.5,
        icon: 'paw',
      },
    ],
  },

  /* -------- PÁGINA 4: EL FRASCO DE GRATITUD (NOTA #1) -------- */
  positivityJar: {
    kicker: 'PÁGINA 04 • NUESTRO COMIENZO',
    title: 'Nuestro frasco',
    jarLabel: 'Gratitud',
    noteNumber: 'Nota #1',
    noteDate: '28 de diciembre • Tu día',
    noteImage: {
      src: photoUrl('nota.jpg'),
      alt: 'Nota número uno escrita a mano en papel amarillo para inaugurar nuestro frasco',
      lightboxTitle: 'Nota #1 • Nuestro frasco',
    },
    enlargeHint: 'Toca la nota para leerla de cerca',
    saveButtonLabel: 'Guardar nuestra primera nota',
    savingLabel: 'Guardando con cariño…',
    bridgeMessage:
      'La primera de muchísimas. Qué ilusión empezar a llenar el de verdad juntas, amiga.',
    reopenHint: 'Toca el frasco cuando quieras releerla',
    replayLabel: 'Volver a ver el momento',
  },

  /* -------- PÁGINA 5: CARTA FINAL (HOJA MORADA ESCANEADA) -------- */
  finalLetter: {
    kicker: 'PÁGINA 05 • CON TODO MI CARIÑO',
    title: 'Una carta para ti',
    letterImage: {
      src: photoUrl('carta.jpg'),
      alt: 'Carta de cumpleaños escrita a mano por Emily en hoja morada clara para Sherling',
      lightboxTitle: 'Para mi mejor amiga • Sher',
    },
    enlargeHint: 'Toca la carta para leerla de cerca',
    downloadButtonLabel: 'Descargar carta',
    downloadedButtonLabel: 'Carta descargada',
    downloadFilename: 'carta-cumpleanos-sherling.jpg',
  },
};
