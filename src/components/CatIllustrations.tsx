import type React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/** Huellita de gato para indicadores de progreso y adornos */
export const PawIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="16" cy="21" rx="6.8" ry="5.4" />
    <circle cx="8.2" cy="14" r="2.8" />
    <circle cx="13.2" cy="10.2" r="2.9" />
    <circle cx="18.9" cy="10.2" r="2.9" />
    <circle cx="23.8" cy="14" r="2.8" />
  </svg>
);

/** Estrellita de 4 puntas estilo scrapbook */
export const SparkleIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2L14.2 9.2L21.5 12L14.2 14.8L12 22L9.8 14.8L2.5 12L9.8 9.2L12 2Z" />
  </svg>
);

/** Lupa minimalista para pistas de zoom y visor ampliado */
export const ZoomIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
    <path d="M11 8.5v5M8.5 11h5" />
  </svg>
);

/** Icono minimalista de descarga */
export const DownloadIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 4v11" />
    <path d="M7.5 10.5L12 15l4.5-4.5" />
    <path d="M5 19h14" />
  </svg>
);

/** Icono de confirmación tras descargar */
export const CheckIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/** Icono minimalista de repetir/voltear */
export const ReplayIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4.5 12a7.5 7.5 0 1 1 2.2 5.3" />
    <path d="M4.5 17.5V12H10" />
  </svg>
);

/** Icono minimalista de cerrar */
export const CloseIcon: React.FC<IconProps> = ({ size = 15, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/** Luna creciente minimalista para acentos en notas adhesivas */
export const MoonIcon: React.FC<IconProps> = ({ size = 13, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 14.2A7.5 7.5 0 0 1 9.8 5a7.5 7.5 0 1 0 9.2 9.2Z" />
  </svg>
);

/** Corazón pastel suave estilo doodle */
export const HeartSticker: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 20.6C11.6 20.6 4.2 15.6 3.5 9.8C3.1 6.6 5.4 4.1 8.3 4.1C10 4.1 11.3 5 12 6.3C12.7 5 14 4.1 15.7 4.1C18.6 4.1 20.9 6.6 20.5 9.8C19.8 15.6 12.4 20.6 12 20.6Z" />
  </svg>
);

/** Par de huellitas en diagonal para márgenes del scrapbook */
export const PawTrailSticker: React.FC<IconProps> = ({ size = 34, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <g transform="translate(3, 18) rotate(-24) scale(0.54)">
      <ellipse cx="16" cy="21" rx="6.6" ry="5.2" />
      <circle cx="8.2" cy="14" r="2.7" />
      <circle cx="13.2" cy="10.2" r="2.8" />
      <circle cx="18.9" cy="10.2" r="2.8" />
      <circle cx="23.8" cy="14" r="2.7" />
    </g>
    <g transform="translate(22, 4) rotate(12) scale(0.46)" opacity="0.72">
      <ellipse cx="16" cy="21" rx="6.6" ry="5.2" />
      <circle cx="8.2" cy="14" r="2.7" />
      <circle cx="13.2" cy="10.2" r="2.8" />
      <circle cx="18.9" cy="10.2" r="2.8" />
      <circle cx="23.8" cy="14" r="2.7" />
    </g>
  </svg>
);

/** Carita pequeña de michi gris o carbón con ojitos verde salvia */
export const CatFaceSticker: React.FC<{
  size?: number;
  variant?: 'gray' | 'black';
  className?: string;
}> = ({ size = 34, variant = 'gray', className }) => {
  const fur = variant === 'black' ? '#363946' : '#6E7282';
  const stripe = variant === 'black' ? '#4F5366' : '#404454';
  const innerEar = variant === 'black' ? '#C796A8' : '#DDA9B0';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 46 42"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 19L8.5 5.5L20 12.5Z"
        fill={fur}
        stroke="#D7C8F6"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M12 16L10.6 9.2L17 13Z" fill={innerEar} opacity="0.74" />
      <path
        d="M35 19L37.5 5.5L26 12.5Z"
        fill={fur}
        stroke="#D7C8F6"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M34 16L35.4 9.2L29 13Z" fill={innerEar} opacity="0.74" />
      <ellipse cx="23" cy="24" rx="16.5" ry="13.5" fill={fur} stroke="#D7C8F6" strokeWidth="1.9" />
      <path d="M19 12.5L20 17M23 11.5V17.5M27 12.5L26 17" stroke={stripe} strokeWidth="1.7" strokeLinecap="round" />
      <ellipse cx="23" cy="28" rx="7.2" ry="4.8" fill="#EAE5DF" opacity="0.92" />
      <circle cx="16.5" cy="22.5" r="2.9" fill="#A9CFA8" stroke="#262230" strokeWidth="0.9" />
      <circle cx="16.5" cy="22.5" r="1.5" fill="#231F2D" />
      <circle cx="15.8" cy="21.7" r="0.65" fill="#F4EFE6" />
      <circle cx="29.5" cy="22.5" r="2.9" fill="#A9CFA8" stroke="#262230" strokeWidth="0.9" />
      <circle cx="29.5" cy="22.5" r="1.5" fill="#231F2D" />
      <circle cx="28.8" cy="21.7" r="0.65" fill="#F4EFE6" />
      <ellipse cx="12.5" cy="26.5" rx="2.3" ry="1.3" fill="#FFB5A7" opacity="0.58" />
      <ellipse cx="33.5" cy="26.5" rx="2.3" ry="1.3" fill="#FFB5A7" opacity="0.58" />
      <path d="M21.2 26.2H24.8L23 28Z" fill="#F2B4B0" />
      <path
        d="M20.2 29.2C21.2 30.6 22.4 30.4 23 29.2C23.6 30.4 24.8 30.6 25.8 29.2"
        stroke="#2A2636"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path d="M11 25L4 24M11 27.5L4.5 28.5M35 25L42 24M35 27.5L41.5 28.5" stroke="#EAE5DF" strokeWidth="1.15" strokeLinecap="round" opacity="0.82" />
    </svg>
  );
};

/** Ovillo de estambre pastel con hebra suelta */
export const YarnBallSticker: React.FC<{
  size?: number;
  color?: string;
  accent?: string;
  className?: string;
}> = ({ size = 34, color = '#CDB4FF', accent = '#EAE5DF', className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 44"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Hebra suelta */}
    <path
      d="M31 31C36 33 41 31 43 35C44.5 38 40 40.5 36 39"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Cuerpo del ovillo */}
    <circle cx="22" cy="22" r="14" fill={color} stroke="#282430" strokeWidth="1.8" />
    {/* Líneas curvas del estambre */}
    <path d="M11 16C17 12 27 13 33 19" stroke={accent} strokeOpacity="0.65" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M9 24C16 19 25 20 34 26" stroke="#2C2438" strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M13 32C18 27 23 19 26 9" stroke={accent} strokeOpacity="0.6" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M19 35C24 29 29 21 31 12" stroke="#2C2438" strokeOpacity="0.24" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M15 11C13 18 14 27 20 35" stroke="#2C2438" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** Luna creciente acompañada de dos estrellitas delicadas */
export const CrescentStarSticker: React.FC<{
  size?: number;
  moonColor?: string;
  starColor?: string;
  className?: string;
}> = ({ size = 34, moonColor = '#FCE8A6', starColor = '#CDB4FF', className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M27.5 11C21.5 9.2 15 12.6 13.2 18.6C11.4 24.6 14.8 31 20.8 32.8C25.2 34.1 29.8 32.4 32.5 28.9C28.4 30.1 23.9 28.1 22.1 23.9C20.3 19.6 22.5 14.4 27.5 11Z"
      fill={moonColor}
      opacity="0.94"
    />
    <path
      d="M32 9L33.2 12.8L37 14L33.2 15.2L32 19L30.8 15.2L27 14L30.8 12.8L32 9Z"
      fill={starColor}
    />
    <circle cx="35.5" cy="22.5" r="1.8" fill="#A8E6CF" />
    <circle cx="10.5" cy="11.5" r="1.6" fill="#FFB5A7" opacity="0.85" />
  </svg>
);

/** Mini estampilla postal pastel con huellita o corazón en el centro */
export const PostageStampSticker: React.FC<{
  size?: number;
  bgColor?: string;
  inkColor?: string;
  motif?: 'paw' | 'heart' | 'star';
  className?: string;
}> = ({ size = 38, bgColor = '#F5EFE6', inkColor = '#8E73B8', motif = 'paw', className }) => (
  <svg
    width={size}
    height={Math.round(size * 1.15)}
    viewBox="0 0 42 48"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Borde dentado de estampilla */}
    <path
      d="M4 3H38A2 2 0 0 1 40 5V43A2 2 0 0 1 38 45H4A2 2 0 0 1 2 43V5A2 2 0 0 1 4 3Z"
      fill={bgColor}
      stroke={inkColor}
      strokeWidth="2.4"
      strokeDasharray="3.2 2.4"
      opacity="0.94"
    />
    <rect x="6.5" y="7.5" width="29" height="33" rx="2" fill={inkColor} fillOpacity="0.16" stroke={inkColor} strokeWidth="1" strokeOpacity="0.45" />
    {motif === 'paw' && (
      <g transform="translate(11.5, 13) scale(0.6)" fill={inkColor}>
        <ellipse cx="16" cy="21" rx="6.6" ry="5.2" />
        <circle cx="8.2" cy="14" r="2.7" />
        <circle cx="13.2" cy="10.2" r="2.8" />
        <circle cx="18.9" cy="10.2" r="2.8" />
        <circle cx="23.8" cy="14" r="2.7" />
      </g>
    )}
    {motif === 'heart' && (
      <path
        d="M21 31C20.7 31 14 26.8 13.4 21.8C13 19.1 15 17 17.5 17C19 17 20.2 17.8 21 19C21.8 17.8 23 17 24.5 17C27 17 29 19.1 28.6 21.8C28 26.8 21.3 31 21 31Z"
        fill={inkColor}
      />
    )}
    {motif === 'star' && (
      <path
        d="M21 14L23.2 20.8L30 23L23.2 25.2L21 32L18.8 25.2L12 23L18.8 20.8L21 14Z"
        fill={inkColor}
      />
    )}
    <path d="M12 36H30" stroke={inkColor} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
  </svg>
);

/** Clip pastel minimalista para sujetar notas, fotos o la carta */
export const PaperClipSticker: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 28, color = '#A8E6CF', className }) => (
  <svg
    width={Math.round(size * 0.56)}
    height={size}
    viewBox="0 0 22 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M15 12V28C15 32.1 12.1 35 8.5 35C4.9 35 2 32.1 2 28V9C2 5.4 4.8 2.5 8.5 2.5C12.2 2.5 15 5.4 15 9V25.5C15 27.9 13.1 29.8 10.7 29.8C8.3 29.8 6.4 27.9 6.4 25.5V12.5"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Moñito / listón pastel pequeño */
export const RibbonBowSticker: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 34, color = '#FFB5A7', className }) => (
  <svg
    width={size}
    height={Math.round(size * 0.68)}
    viewBox="0 0 46 31"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Colitas del listón */}
    <path d="M21 16L13 28L18 25L20 29L23 17Z" fill={color} opacity="0.86" stroke="#282430" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M25 16L33 28L28 25L26 29L23 17Z" fill={color} opacity="0.86" stroke="#282430" strokeWidth="1.2" strokeLinejoin="round" />
    {/* Lazos */}
    <path d="M22 14C16 4 4 4 4 12.5C4 20 15 20 22 15.5Z" fill={color} stroke="#282430" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M24 14C30 4 42 4 42 12.5C42 20 31 20 24 15.5Z" fill={color} stroke="#282430" strokeWidth="1.4" strokeLinejoin="round" />
    {/* Nudo central */}
    <rect x="19" y="10.5" width="8" height="8" rx="3.5" fill={color} stroke="#282430" strokeWidth="1.4" />
    <circle cx="22.5" cy="13.5" r="1.2" fill="#F5EFE6" opacity="0.65" />
  </svg>
);

/** Globito de diálogo pequeño estilo doodle (texto o corazones SVG) */
export const SpeechDoodleSticker: React.FC<{
  size?: number;
  label?: string;
  bgColor?: string;
  inkColor?: string;
  className?: string;
}> = ({ size = 44, label = 'miau', bgColor = '#F5EFE6', inkColor = '#2C2438', className }) => (
  <svg
    width={size}
    height={Math.round(size * 0.72)}
    viewBox="0 0 56 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 5H42C47.5 5 52 9.2 52 14.5V20.5C52 25.8 47.5 30 42 30H22L13 36L15 30H14C8.5 30 4 25.8 4 20.5V14.5C4 9.2 8.5 5 14 5Z"
      fill={bgColor}
      stroke="#D7C8F6"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <text
      x="28"
      y="21.5"
      textAnchor="middle"
      fill={inkColor}
      fontFamily="Caveat, cursive"
      fontSize="14.5"
      fontWeight="700"
    >
      {label}
    </text>
  </svg>
);

/** Flecha limpia para botones de navegación */
export const ArrowIcon: React.FC<{ direction: 'left' | 'right'; size?: number }> = ({
  direction,
  size = 18,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {direction === 'left' ? (
      <path d="M15 18l-6-6 6-6" />
    ) : (
      <path d="M9 18l6-6-6-6" />
    )}
  </svg>
);

/**
 * Ilustración protagonista de portada:
 * Michi gris atigrado (con rayitas carbón, pechito/patitas crema y ojos verde salvia,
 * bordeado con luz pastel suave para destacar sobre fondo oscuro) asomándose detrás
 * de un pastel de cumpleaños bajo una luna creciente mantequilla.
 */
export const CoverCatMoonCake: React.FC = () => (
  <svg
    viewBox="0 0 280 250"
    fill="none"
    role="img"
    aria-label="Gatito gris atigrado de cumpleaños asomándose detrás de un pastel bajo la luna"
  >
    {/* Halo nocturno cálido */}
    <circle cx="140" cy="126" r="102" fill="url(#coverHalo)" />

    {/* Luna creciente pastel */}
    <g className="svg-float-slow">
      <path
        d="M210 42C195 36 178 44 173 60C168 75 176 92 192 97C203 101 215 97 222 89C212 91 200 86 196 75C192 64 198 50 210 42Z"
        fill="#FCE8A6"
        opacity="0.94"
      />
    </g>

    {/* Estrellitas y destellos */}
    <g className="svg-sparkle-pulse" fill="#CDB4FF">
      <path d="M56 54L58.5 61L65.5 63.5L58.5 66L56 73L53.5 66L46.5 63.5L53.5 61L56 54Z" />
      <circle cx="76" cy="40" r="2.6" fill="#FCE8A6" />
      <circle cx="228" cy="118" r="3" fill="#A8E6CF" />
      <circle cx="44" cy="118" r="2.5" fill="#FFB5A7" />
    </g>
    <path
      d="M232 68L233.8 73L239 74.8L233.8 76.6L232 81.8L230.2 76.6L225 74.8L230.2 73L232 68Z"
      fill="#F4BFD4"
      className="svg-sparkle-pulse"
    />

    {/* Michi gris atigrado asomándose detrás del pastel */}
    <g transform="translate(0, 6)">
      {/* Orejas grises con contorno pastel luminoso */}
      <path
        d="M95 106L84 67C83 63 88 60 92 63L118 87Z"
        fill="#6E7282"
        stroke="#D7C8F6"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M97 97L91 74L109 89Z" fill="#DDA9B0" opacity="0.72" />

      <path
        d="M185 106L196 67C197 63 192 60 188 63L162 87Z"
        fill="#6E7282"
        stroke="#D7C8F6"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M183 97L189 74L171 89Z" fill="#DDA9B0" opacity="0.72" />

      {/* Gorrito de cumpleaños pastel */}
      <path
        d="M126 84L141 44L157 84Z"
        fill="#A8E6CF"
        stroke="#F4EFE6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M132 70L151 64" stroke="#FCE8A6" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M135 58L147 54" stroke="#CDB4FF" strokeWidth="3" strokeLinecap="round" />
      <circle cx="141" cy="41" r="6" fill="#FFB5A7" />

      {/* Cabeza redondita gris pizarra con rim-light pastel */}
      <ellipse
        cx="140"
        cy="120"
        rx="50"
        ry="42"
        fill="#6E7282"
        stroke="#D7C8F6"
        strokeWidth="2.5"
      />

      {/* Sombreado suave superior y mejillas claras */}
      <ellipse cx="140" cy="101" rx="34" ry="18" fill="#7D8294" opacity="0.45" />

      {/* Hocico y barbilla crema suave */}
      <ellipse cx="140" cy="133" rx="22" ry="15" fill="#EAE5DF" />
      <ellipse cx="140" cy="150" rx="28" ry="12" fill="#EAE5DF" opacity="0.96" />

      {/* Rayitas atigradas carbón en la frente (M) y mejillas */}
      <g stroke="#3F4352" strokeWidth="3" strokeLinecap="round">
        <path d="M129 84L132 95" />
        <path d="M140 82V96" />
        <path d="M151 84L148 95" />
        <path d="M97 113L109 115" strokeWidth="2.6" />
        <path d="M96 121L108 122" strokeWidth="2.6" />
        <path d="M183 113L171 115" strokeWidth="2.6" />
        <path d="M184 121L172 122" strokeWidth="2.6" />
      </g>

      {/* Mejillas sonrojadas */}
      <ellipse cx="109" cy="128" rx="8" ry="4.5" fill="#FFB5A7" opacity="0.55" />
      <ellipse cx="171" cy="128" rx="8" ry="4.5" fill="#FFB5A7" opacity="0.55" />

      {/* Ojitos verde salvia con pupila carbón */}
      <circle cx="122" cy="116" r="7.2" fill="#A9CFA8" stroke="#302D3C" strokeWidth="1.6" />
      <circle cx="122" cy="116" r="4.1" fill="#2A2636" />
      <circle cx="120.2" cy="113.8" r="1.9" fill="#F4EFE6" />
      <circle cx="158" cy="116" r="7.2" fill="#A9CFA8" stroke="#302D3C" strokeWidth="1.6" />
      <circle cx="158" cy="116" r="4.1" fill="#2A2636" />
      <circle cx="156.2" cy="113.8" r="1.9" fill="#F4EFE6" />

      {/* Naricita rosada con borde oscuro y boquita :3 */}
      <path d="M136.5 125H143.5L140 129Z" fill="#F2B4B0" stroke="#464A59" strokeWidth="1.2" strokeLinejoin="round" />
      <path
        d="M133 131.5C135 134.5 138.5 134 140 131.2C141.5 134 145 134.5 147 131.5"
        stroke="#2E293A"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bigotitos crema claros */}
      <g stroke="#EAE5DF" strokeWidth="1.7" strokeLinecap="round" opacity="0.88">
        <path d="M114 128L79 124" />
        <path d="M114 133L80 135" />
        <path d="M166 128L201 124" />
        <path d="M166 133L200 135" />
      </g>

      {/* Patitas tipo "calcetines" crema con muñeca gris atigrada */}
      <ellipse cx="106" cy="156" rx="12" ry="8" fill="#EAE5DF" stroke="#D7C8F6" strokeWidth="2.1" />
      <ellipse cx="174" cy="156" rx="12" ry="8" fill="#EAE5DF" stroke="#D7C8F6" strokeWidth="2.1" />
      <path d="M103 156V161M109 156V161" stroke="#6E7282" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M171 156V161M177 156V161" stroke="#6E7282" strokeWidth="1.6" strokeLinecap="round" />
    </g>

    {/* Pastel de cumpleaños pastel */}
    <g transform="translate(0, 6)">
      {/* Plato */}
      <ellipse cx="140" cy="216" rx="74" ry="12" fill="#2A2636" stroke="#D7C8F6" strokeWidth="1.5" strokeOpacity="0.42" />

      {/* Cuerpo del pastel */}
      <rect x="86" y="160" width="108" height="53" rx="12" fill="#F4BFD4" stroke="#F4EFE6" strokeWidth="2" />
      {/* Relleno menta */}
      <rect x="87" y="186" width="106" height="9" fill="#A8E6CF" opacity="0.9" />
      {/* Glaseado crema con ondas */}
      <path
        d="M86 168C86 161 92 158 98 158H182C188 158 194 161 194 168V174C189 179 182 179 177 174C172 180 163 180 158 174C153 180 144 180 140 174C135 180 126 180 121 174C116 180 107 180 102 174C97 179 90 179 86 174V168Z"
        fill="#F5EFE6"
      />
      {/* Chispitas pastel */}
      <circle cx="108" cy="166" r="2.2" fill="#CDB4FF" />
      <circle cx="128" cy="169" r="2.2" fill="#A8E6CF" />
      <circle cx="152" cy="166" r="2.2" fill="#FFB5A7" />
      <circle cx="171" cy="169" r="2.2" fill="#FCE8A6" />

      {/* Velita central */}
      <rect x="135.5" y="132" width="9" height="27" rx="3.5" fill="#A8E6CF" stroke="#F4EFE6" strokeWidth="1.5" />
      <path d="M136 141L144 137M136 149L144 145" stroke="#F4EFE6" strokeWidth="1.6" />
      {/* Flama parpadeante */}
      <g className="svg-flicker">
        <circle cx="140" cy="121" r="12" fill="#FCE8A6" opacity="0.22" />
        <path
          d="M140 111C144.5 117 146 122 144 126.5C142.5 129.5 137.5 129.5 136 126.5C134 122 135.5 117 140 111Z"
          fill="#FCE8A6"
        />
        <path
          d="M140 117C142 120 142.5 123 141.5 125.2C140.8 126.6 139.2 126.6 138.5 125.2C137.5 123 138 120 140 117Z"
          fill="#FFB5A7"
        />
      </g>
    </g>

    <defs>
      <radialGradient
        id="coverHalo"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(140 126) rotate(90) scale(102)"
      >
        <stop stopColor="#D7C8F6" stopOpacity="0.22" />
        <stop offset="0.58" stopColor="#FCE8A6" stopOpacity="0.06" />
        <stop offset="1" stopColor="#201D26" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

/** Michi gris atigrado curioso asomándose sobre un marco (Página 3) */
export const PeekingCatDoodle: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 88 52" fill="none" className={className} aria-hidden="true">
    <path d="M18 32L14 10L33 21Z" fill="#6E7282" stroke="#D7C8F6" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M20 27L18 15L28 21Z" fill="#DDA9B0" opacity="0.72" />
    <path d="M70 32L74 10L55 21Z" fill="#6E7282" stroke="#D7C8F6" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M68 27L70 15L60 21Z" fill="#DDA9B0" opacity="0.72" />
    <path d="M14 44C14 27 27 18 44 18C61 18 74 27 74 44Z" fill="#6E7282" stroke="#D7C8F6" strokeWidth="2.2" />
    {/* Rayitas carbón */}
    <path d="M38 20L40 27M44 19V28M50 20L48 27" stroke="#3F4352" strokeWidth="2.2" strokeLinecap="round" />
    {/* Hocico crema */}
    <ellipse cx="44" cy="40" rx="13" ry="7" fill="#EAE5DF" />
    {/* Ojitos verde salvia */}
    <circle cx="33" cy="33.5" r="4.2" fill="#A9CFA8" stroke="#2D2938" strokeWidth="1.2" />
    <circle cx="33" cy="33.5" r="2.2" fill="#262230" />
    <circle cx="32" cy="32.4" r="1" fill="#F4EFE6" />
    <circle cx="55" cy="33.5" r="4.2" fill="#A9CFA8" stroke="#2D2938" strokeWidth="1.2" />
    <circle cx="55" cy="33.5" r="2.2" fill="#262230" />
    <circle cx="54" cy="32.4" r="1" fill="#F4EFE6" />
    <path d="M41.5 37.5H46.5L44 40Z" fill="#F2B4B0" />
    {/* Patitas blancas */}
    <ellipse cx="22" cy="45" rx="7" ry="4.5" fill="#EAE5DF" stroke="#D7C8F6" strokeWidth="1.8" />
    <ellipse cx="66" cy="45" rx="7" ry="4.5" fill="#EAE5DF" stroke="#D7C8F6" strokeWidth="1.8" />
  </svg>
);

/** Michi carbón / negro acurrucado durmiendo en el encabezado de la Carta Final (Página 5) */
export const SleepingCatDoodle: React.FC = () => (
  <svg width="96" height="44" viewBox="0 0 110 50" fill="none" aria-hidden="true">
    {/* Cuerpo carbón con contorno lavanda suave */}
    <path
      d="M22 40C22 25 36 16 56 16C74 16 86 24 88 38C88 41 85 43 81 43H28C24 43 22 42 22 40Z"
      fill="#3A3D4A"
      stroke="#D7C8F6"
      strokeWidth="2"
    />
    {/* Rayitas sutiles en el lomito */}
    <path d="M53 19C55 24 55 28 53 33M63 20C65 25 65 29 63 34M73 23C74 28 74 31 72 35" stroke="#535768" strokeWidth="2.4" strokeLinecap="round" />
    {/* Cabeza descansando */}
    <circle cx="36" cy="31" r="12" fill="#464A59" stroke="#D7C8F6" strokeWidth="2" />
    <path d="M27 23L26 13L35 19Z" fill="#464A59" stroke="#D7C8F6" strokeWidth="2" strokeLinejoin="round" />
    <path d="M39 19L46 13L46 23Z" fill="#464A59" stroke="#D7C8F6" strokeWidth="2" strokeLinejoin="round" />
    {/* Ojitos cerrados */}
    <path d="M30 31C31.5 33 33.5 33 35 31" stroke="#EAE5DF" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M38 31C39.5 33 41.5 33 43 31" stroke="#EAE5DF" strokeWidth="1.7" strokeLinecap="round" />
    <ellipse cx="29" cy="34.5" rx="2.5" ry="1.4" fill="#FFB5A7" opacity="0.62" />
    {/* Colita enrollada con brillo pastel */}
    <path
      d="M84 37C95 36 99 28 92 24C88 22 83 25 84 29"
      stroke="#D7C8F6"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Zzz pastel */}
    <text x="56" y="12" fill="#FCE8A6" fontSize="10" fontFamily="Fredoka, sans-serif" opacity="0.88">
      z
    </text>
    <text x="66" y="9" fill="#A8E6CF" fontSize="8" fontFamily="Fredoka, sans-serif" opacity="0.8">
      z
    </text>
  </svg>
);

/** Silueta pequeña de michi sentado gris/negro para el margen inferior de la Carta Final */
export const MarginCatDoodle: React.FC<{ className?: string }> = ({ className }) => (
  <svg width="42" height="44" viewBox="0 0 48 50" fill="none" className={className} aria-hidden="true">
    {/* Colita curva */}
    <path d="M33 42C41 41 43 31 38 25" stroke="#D7C8F6" strokeWidth="2.8" strokeLinecap="round" />
    {/* Cuerpo sentado carbón */}
    <path
      d="M12 43C12 29 17 22 24 22C31 22 36 29 36 43C36 45 34 46 32 46H16C14 46 12 45 12 43Z"
      fill="#3A3D4A"
      stroke="#D7C8F6"
      strokeWidth="1.9"
    />
    {/* Cabeza y orejas */}
    <path d="M16 14L15 5L22 10Z" fill="#3A3D4A" stroke="#D7C8F6" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M32 14L33 5L26 10Z" fill="#3A3D4A" stroke="#D7C8F6" strokeWidth="1.9" strokeLinejoin="round" />
    <circle cx="24" cy="17" r="9.5" fill="#464A59" stroke="#D7C8F6" strokeWidth="1.9" />
    {/* Ojitos verde salvia */}
    <circle cx="20.5" cy="16.5" r="1.8" fill="#A9CFA8" />
    <circle cx="27.5" cy="16.5" r="1.8" fill="#A9CFA8" />
    {/* Estrellita junto a su cabecita */}
    <circle cx="38" cy="10" r="1.6" fill="#FCE8A6" />
  </svg>
);

/** Papelito doblado (sobrecito pastel) que cae al frasco */
export const FoldedNoteSvg: React.FC = () => (
  <svg viewBox="0 0 48 34" fill="none" aria-hidden="true">
    <rect
      x="3"
      y="4"
      width="42"
      height="26"
      rx="5"
      fill="#FCE8A6"
      stroke="#E6C978"
      strokeWidth="1.8"
    />
    <path d="M5 7L24 19L43 7" stroke="#CDB4FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="24" cy="18" r="3.4" fill="#FFB5A7" />
  </svg>
);

/**
 * Ilustración interactiva del Frasco de Cosas Buenas + michi gris atigrado
 * con colita anillada y pupilas/párpados con clipPath para seguimiento ocular 60fps
 */
interface PositivityJarSvgProps {
  label: string;
  isLidOpen: boolean;
  isNoteSettled: boolean;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  leftPupilRef?: React.RefObject<SVGGElement | null>;
  rightPupilRef?: React.RefObject<SVGGElement | null>;
  leftLidRef?: React.RefObject<SVGRectElement | null>;
  rightLidRef?: React.RefObject<SVGRectElement | null>;
  settledNoteRef?: React.RefObject<SVGGElement | null>;
}

export const PositivityJarSvg: React.FC<PositivityJarSvgProps> = ({
  label,
  isLidOpen,
  isNoteSettled,
  svgRef,
  leftPupilRef,
  rightPupilRef,
  leftLidRef,
  rightLidRef,
  settledNoteRef,
}) => (
  <svg
    ref={svgRef}
    viewBox="0 0 296 232"
    fill="none"
    role="img"
    aria-label={`Frasco de vidrio con etiqueta ${label} y michi gris sentado al lado observando la nota`}
  >
    <defs>
      <radialGradient id="jarNoteGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FCE8A6" stopOpacity="0.86" />
        <stop offset="46%" stopColor="#A8E6CF" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#CDB4FF" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="glassFill" x1="60" y1="62" x2="195" y2="215" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A8E6CF" stopOpacity="0.14" />
        <stop offset="0.5" stopColor="#F4EFE6" stopOpacity="0.06" />
        <stop offset="1" stopColor="#CDB4FF" stopOpacity="0.16" />
      </linearGradient>

      {/* Clip paths para que los iris/pupilas y párpados jamás se salgan de la cuenca */}
      <clipPath id="jarCatLeftEyeClip">
        <ellipse cx="27" cy="29" rx="4.7" ry="4.4" />
      </clipPath>
      <clipPath id="jarCatRightEyeClip">
        <ellipse cx="40.5" cy="29" rx="4.7" ry="4.4" />
      </clipPath>
    </defs>

    {/* Sombra suave bajo el frasco y el michi */}
    <ellipse cx="128" cy="217" rx="76" ry="9" fill="#0D0B12" opacity="0.62" />
    <ellipse cx="230" cy="216" rx="35" ry="7" fill="#0D0B12" opacity="0.56" />

    {/* Fondo interior del frasco de vidrio */}
    <path
      d="M84 62H172V74C185 81 194 94 194 112V194C194 207 183 216 170 216H86C73 216 62 207 62 194V112C62 94 71 81 84 74V62Z"
      fill="url(#glassFill)"
      stroke="#D7C8F6"
      strokeOpacity="0.58"
      strokeWidth="2.4"
    />

    {/* Resplandor pastel suave cuando la Nota #1 descansa dentro */}
    <g
      className={`jar-glow-halo ${isNoteSettled ? 'is-glowing' : ''}`}
      style={{ transformOrigin: '128px 186px' }}
    >
      <circle cx="128" cy="184" r="46" fill="url(#jarNoteGlow)" />
    </g>

    {/* Nota doblada descansando en el fondo del frasco */}
    <g
      ref={settledNoteRef}
      className={`jar-settled-note ${isNoteSettled ? 'is-visible' : ''}`}
      transform="translate(106, 174) rotate(-9)"
    >
      <rect x="0" y="0" width="42" height="25" rx="4.5" fill="#FCE8A6" stroke="#E5C878" strokeWidth="1.6" />
      <path d="M2 3L21 14L40 3" stroke="#CDB4FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21" cy="14" r="3" fill="#FFB5A7" />
      {/* Destellitos junto a la nota */}
      <circle cx="-6" cy="4" r="2" fill="#FCE8A6" />
      <circle cx="48" cy="12" r="2.2" fill="#A8E6CF" />
    </g>

    {/* Etiqueta central del frasco */}
    <g transform="translate(81, 118)">
      <rect
        x="0"
        y="0"
        width="94"
        height="40"
        rx="8"
        fill="#F5EFE6"
        fillOpacity="0.94"
        stroke="#A8E6CF"
        strokeWidth="1.6"
      />
      <rect x="4" y="4" width="86" height="32" rx="5" stroke="#FFB5A7" strokeOpacity="0.65" strokeDasharray="3 3" />
      <text
        x="47"
        y="25"
        textAnchor="middle"
        fill="#2C2438"
        fontFamily="Caveat, cursive"
        fontSize="17"
        fontWeight="700"
      >
        {label}
      </text>
    </g>

    {/* Cuello del frasco + cordoncito pastel */}
    <rect x="81" y="57" width="94" height="11" rx="5" fill="#2A2636" stroke="#D7C8F6" strokeOpacity="0.65" strokeWidth="2" />
    <path d="M84 74H172" stroke="#FFB5A7" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M128 74L120 82M128 74L136 82" stroke="#FFB5A7" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="128" cy="74" r="3.4" fill="#FCE8A6" />

    {/* Reflejos especulares del vidrio (capa frontal) */}
    <path d="M74 108V190" stroke="#F4EFE6" strokeOpacity="0.34" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M74 96V100" stroke="#F4EFE6" strokeOpacity="0.4" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M182 114V162" stroke="#A8E6CF" strokeOpacity="0.24" strokeWidth="3" strokeLinecap="round" />

    {/* Tapa de corcho */}
    <g className={`jar-cork-group ${isLidOpen ? 'is-open' : ''}`}>
      <path
        d="M93 36C93 32.5 96 30 99.5 30H156.5C160 30 163 32.5 163 36L159 58H97L93 36Z"
        fill="#D6A884"
        stroke="#F4EFE6"
        strokeOpacity="0.45"
        strokeWidth="1.8"
      />
      <circle cx="109" cy="42" r="1.8" fill="#B58563" />
      <circle cx="126" cy="48" r="1.5" fill="#B58563" />
      <circle cx="144" cy="40" r="2" fill="#B58563" />
      <circle cx="137" cy="51" r="1.4" fill="#B58563" />
      <path d="M98 35H158" stroke="#E9C7AA" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
    </g>

    {/* Michi gris atigrado con colita anillada sentado al lado derecho */}
    <g transform="translate(194, 134)">
      {/* Colita anillada carbón con halo pastel sutil */}
      <path
        d="M54 74C70 72 75 56 67 46"
        stroke="#D7C8F6"
        strokeWidth="7.4"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M54 74C70 72 75 56 67 46"
        stroke="#464A59"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <path
        d="M61 70L65 65M66 60L70 56M68 51L70 49"
        stroke="#8B90A3"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Cuerpo sentado gris */}
      <path
        d="M14 78C14 54 24 41 36 41C48 41 58 54 58 78C58 81 55 83 52 83H20C17 83 14 81 14 78Z"
        fill="#6E7282"
        stroke="#D7C8F6"
        strokeWidth="2.2"
      />
      {/* Rayitas en costados */}
      <path d="M19 60L25 61M18 68L24 68M53 60L47 61M54 68L48 68" stroke="#3F4352" strokeWidth="2.2" strokeLinecap="round" />
      {/* Pechito crema */}
      <ellipse cx="36" cy="63" rx="11" ry="13.5" fill="#EAE5DF" />

      {/* Orejas grises */}
      <path d="M18 26L15 8L30 17Z" fill="#6E7282" stroke="#D7C8F6" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M20 22L18 12L26 17Z" fill="#DDA9B0" opacity="0.72" />
      <path d="M54 26L57 8L42 17Z" fill="#6E7282" stroke="#D7C8F6" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M52 22L54 12L46 17Z" fill="#DDA9B0" opacity="0.72" />

      {/* Cabeza mirando hacia el frasco */}
      <circle cx="36" cy="31" r="19" fill="#6E7282" stroke="#D7C8F6" strokeWidth="2.2" />
      <path d="M31 15L32.5 21M36 14V22M41 15L39.5 21" stroke="#3F4352" strokeWidth="2.1" strokeLinecap="round" />
      {/* Hocico crema */}
      <ellipse cx="33" cy="37" rx="9" ry="6" fill="#EAE5DF" />
      {/* Ojitos verde salvia con seguimiento ocular contenido por clipPath y parpadeo */}
      {/* Ojo izquierdo */}
      <ellipse cx="27" cy="29" rx="4.7" ry="4.4" fill="#ECE8E1" />
      <g clipPath="url(#jarCatLeftEyeClip)">
        <g ref={leftPupilRef} transform="translate(-1.0, -1.4)">
          <circle cx="27" cy="29" r="3.45" fill="#95C597" />
          <circle cx="27" cy="29" r="2.05" fill="#231F2D" />
          <circle cx="26.1" cy="27.8" r="0.9" fill="#F4EFE6" />
        </g>
        <rect
          ref={leftLidRef}
          x="21.5"
          y="24"
          width="11"
          height="10.2"
          fill="#6E7282"
          style={{ transformBox: 'view-box', transformOrigin: '27px 24px', transform: 'scaleY(0)' }}
        />
      </g>
      <ellipse cx="27" cy="29" rx="4.7" ry="4.4" stroke="#2D2938" strokeWidth="1.25" fill="none" />

      {/* Ojo derecho */}
      <ellipse cx="40.5" cy="29" rx="4.7" ry="4.4" fill="#ECE8E1" />
      <g clipPath="url(#jarCatRightEyeClip)">
        <g ref={rightPupilRef} transform="translate(-1.0, -1.4)">
          <circle cx="40.5" cy="29" r="3.45" fill="#95C597" />
          <circle cx="40.5" cy="29" r="2.05" fill="#231F2D" />
          <circle cx="39.6" cy="27.8" r="0.9" fill="#F4EFE6" />
        </g>
        <rect
          ref={rightLidRef}
          x="35"
          y="24"
          width="11"
          height="10.2"
          fill="#6E7282"
          style={{ transformBox: 'view-box', transformOrigin: '40.5px 24px', transform: 'scaleY(0)' }}
        />
      </g>
      <ellipse cx="40.5" cy="29" rx="4.7" ry="4.4" stroke="#2D2938" strokeWidth="1.25" fill="none" />
      {/* Mejillas y naricita */}
      <ellipse cx="22" cy="34.5" rx="3.1" ry="1.8" fill="#FFB5A7" opacity="0.58" />
      <ellipse cx="45.5" cy="34.5" rx="3.1" ry="1.8" fill="#FFB5A7" opacity="0.58" />
      <path d="M31 33.8H35L33 36Z" fill="#F2B4B0" />
      {/* Patitas crema */}
      <ellipse cx="29" cy="81" rx="6" ry="3.8" fill="#EAE5DF" stroke="#D7C8F6" strokeWidth="1.8" />
      <ellipse cx="43" cy="81" rx="6" ry="3.8" fill="#EAE5DF" stroke="#D7C8F6" strokeWidth="1.8" />
    </g>
  </svg>
);
