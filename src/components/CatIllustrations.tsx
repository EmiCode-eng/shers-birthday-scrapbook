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
 * Gatito pastel con gorrito de fiesta asomándose detrás de un pastel de cumpleaños
 * bajo una luna creciente mantequilla y estrellitas brillantes.
 */
export const CoverCatMoonCake: React.FC = () => (
  <svg viewBox="0 0 280 250" fill="none" role="img" aria-label="Gatito pastel de cumpleaños bajo la luna">
    {/* Halo nocturno suave */}
    <circle cx="140" cy="126" r="102" fill="url(#coverHalo)" />

    {/* Luna creciente pastel */}
    <g className="svg-float-slow">
      <path
        d="M210 42C195 36 178 44 173 60C168 75 176 92 192 97C203 101 215 97 222 89C212 91 200 86 196 75C192 64 198 50 210 42Z"
        fill="#FCE8A6"
        opacity="0.92"
      />
    </g>

    {/* Estrellitas y destellos alrededor */}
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

    {/* Gatito asomándose detrás del pastel */}
    <g transform="translate(0, 6)">
      {/* Orejas */}
      <path
        d="M95 106L85 68C84 64 89 61 92 64L118 87Z"
        fill="#F4EFE6"
        stroke="#CDB4FF"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M97 97L91 74L109 89Z" fill="#FFB5A7" opacity="0.72" />

      <path
        d="M185 106L195 68C196 64 191 61 188 64L162 87Z"
        fill="#F4EFE6"
        stroke="#CDB4FF"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M183 97L189 74L171 89Z" fill="#FFB5A7" opacity="0.72" />

      {/* Gorrito de cumpleaños pastel */}
      <path
        d="M126 84L141 44L157 84Z"
        fill="#CDB4FF"
        stroke="#F4EFE6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M132 70L151 64" stroke="#FCE8A6" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M135 58L147 54" stroke="#A8E6CF" strokeWidth="3" strokeLinecap="round" />
      <circle cx="141" cy="41" r="6" fill="#FFB5A7" />

      {/* Cabeza redondita del gatito */}
      <ellipse
        cx="140"
        cy="120"
        rx="50"
        ry="42"
        fill="#F4EFE6"
        stroke="#CDB4FF"
        strokeWidth="2.5"
      />

      {/* Manchas suaves en la frente */}
      <path d="M131 82V90M140 80V91M149 82V90" stroke="#D5C6F5" strokeWidth="3" strokeLinecap="round" />

      {/* Mejillas sonrojadas */}
      <ellipse cx="109" cy="126" rx="8.5" ry="5" fill="#FFB5A7" opacity="0.62" />
      <ellipse cx="171" cy="126" rx="8.5" ry="5" fill="#FFB5A7" opacity="0.62" />

      {/* Ojitos tiernos felices */}
      <circle cx="122" cy="116" r="5.5" fill="#2C263B" />
      <circle cx="120.4" cy="114.2" r="2" fill="#F4EFE6" />
      <circle cx="158" cy="116" r="5.5" fill="#2C263B" />
      <circle cx="156.4" cy="114.2" r="2" fill="#F4EFE6" />

      {/* Naricita y boca :3 */}
      <path d="M137 123L143 123L140 126.5Z" fill="#FFB5A7" />
      <path
        d="M133 128.5C135 131.5 138.5 131 140 128.2C141.5 131 145 131.5 147 128.5"
        stroke="#2C263B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bigotitos */}
      <g stroke="#9F95B8" strokeWidth="1.8" strokeLinecap="round">
        <path d="M98 121L82 118" />
        <path d="M98 127L81 128" />
        <path d="M182 121L198 118" />
        <path d="M182 127L199 128" />
      </g>

      {/* Patitas apoyadas en el borde del pastel */}
      <ellipse cx="106" cy="156" rx="12" ry="8" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.2" />
      <ellipse cx="174" cy="156" rx="12" ry="8" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.2" />
      <path d="M103 156V161M109 156V161" stroke="#D5C6F5" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M171 156V161M177 156V161" stroke="#D5C6F5" strokeWidth="1.6" strokeLinecap="round" />
    </g>

    {/* Pastel de cumpleaños pastel */}
    <g transform="translate(0, 6)">
      {/* Plato */}
      <ellipse cx="140" cy="216" rx="74" ry="12" fill="#2A253C" stroke="#CDB4FF" strokeWidth="1.5" strokeOpacity="0.45" />

      {/* Cuerpo del pastel */}
      <rect x="86" y="160" width="108" height="53" rx="12" fill="#F4BFD4" stroke="#F4EFE6" strokeWidth="2" />
      {/* Relleno menta */}
      <rect x="87" y="186" width="106" height="9" fill="#A8E6CF" opacity="0.88" />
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
      <radialGradient id="coverHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(140 126) rotate(90) scale(102)">
        <stop stopColor="#CDB4FF" stopOpacity="0.22" />
        <stop offset="0.65" stopColor="#FFB5A7" stopOpacity="0.06" />
        <stop offset="1" stopColor="#1E1B2B" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

/** Gatito curioso asomándose sobre un marco (Página 3) */
export const PeekingCatDoodle: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 88 52" fill="none" className={className} aria-hidden="true">
    <path d="M18 32L14 10L33 21Z" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M20 27L18 15L28 21Z" fill="#FFB5A7" opacity="0.7" />
    <path d="M70 32L74 10L55 21Z" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M68 27L70 15L60 21Z" fill="#FFB5A7" opacity="0.7" />
    <path d="M14 44C14 27 27 18 44 18C61 18 74 27 74 44Z" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.4" />
    <circle cx="33" cy="34" r="3.4" fill="#2C263B" />
    <circle cx="55" cy="34" r="3.4" fill="#2C263B" />
    <circle cx="32" cy="32.8" r="1.2" fill="#F4EFE6" />
    <circle cx="54" cy="32.8" r="1.2" fill="#F4EFE6" />
    <path d="M42 38L46 38L44 40.5Z" fill="#FFB5A7" />
    <ellipse cx="22" cy="45" rx="7" ry="4.5" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2" />
    <ellipse cx="66" cy="45" rx="7" ry="4.5" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2" />
  </svg>
);

/** Gatito acurrucado durmiendo en el encabezado de la Carta Final (Página 5) */
export const SleepingCatDoodle: React.FC = () => (
  <svg width="96" height="44" viewBox="0 0 110 50" fill="none" aria-hidden="true">
    {/* Cuerpo acurrucado */}
    <path
      d="M22 40C22 25 36 16 56 16C74 16 86 24 88 38C88 41 85 43 81 43H28C24 43 22 42 22 40Z"
      fill="#2A253C"
      stroke="#CDB4FF"
      strokeWidth="2"
    />
    {/* Cabeza descansando */}
    <circle cx="36" cy="31" r="12" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2" />
    <path d="M27 23L26 13L35 19Z" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2" strokeLinejoin="round" />
    <path d="M39 19L46 13L46 23Z" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2" strokeLinejoin="round" />
    {/* Ojitos cerrados durmiendo */}
    <path d="M30 31C31.5 33 33.5 33 35 31" stroke="#2C263B" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M38 31C39.5 33 41.5 33 43 31" stroke="#2C263B" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="29" cy="34" rx="2.6" ry="1.5" fill="#FFB5A7" opacity="0.68" />
    {/* Colita enrollada */}
    <path
      d="M84 37C95 36 99 28 92 24C88 22 83 25 84 29"
      stroke="#CDB4FF"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Zzz pastel */}
    <text x="56" y="12" fill="#FCE8A6" fontSize="10" fontFamily="Fredoka, sans-serif" opacity="0.85">
      z
    </text>
    <text x="66" y="9" fill="#A8E6CF" fontSize="8" fontFamily="Fredoka, sans-serif" opacity="0.75">
      z
    </text>
  </svg>
);

/** Papelito doblado (estrellita/sobrecito pastel) que cae al frasco */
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
 * Ilustración interactiva del Frasco de Cosas Buenas + gatito sentado al lado (Página 4)
 */
interface PositivityJarSvgProps {
  label: string;
  isLidOpen: boolean;
  isNoteSettled: boolean;
}

export const PositivityJarSvg: React.FC<PositivityJarSvgProps> = ({
  label,
  isLidOpen,
  isNoteSettled,
}) => (
  <svg viewBox="0 0 290 232" fill="none" role="img" aria-label={`Frasco de vidrio con etiqueta ${label}`}>
    <defs>
      <radialGradient id="jarNoteGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FCE8A6" stopOpacity="0.82" />
        <stop offset="48%" stopColor="#CDB4FF" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#CDB4FF" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="glassFill" x1="60" y1="62" x2="195" y2="215" gradientUnits="userSpaceOnUse">
        <stop stopColor="#CDB4FF" stopOpacity="0.16" />
        <stop offset="0.5" stopColor="#F4EFE6" stopOpacity="0.06" />
        <stop offset="1" stopColor="#A8E6CF" stopOpacity="0.14" />
      </linearGradient>
    </defs>

    {/* Sombra suave bajo el frasco y el gatito */}
    <ellipse cx="128" cy="217" rx="76" ry="9" fill="#0F0C18" opacity="0.6" />
    <ellipse cx="228" cy="216" rx="34" ry="7" fill="#0F0C18" opacity="0.52" />

    {/* Fondo interior del frasco de vidrio */}
    <path
      d="M84 62H172V74C185 81 194 94 194 112V194C194 207 183 216 170 216H86C73 216 62 207 62 194V112C62 94 71 81 84 74V62Z"
      fill="url(#glassFill)"
      stroke="#CDB4FF"
      strokeOpacity="0.55"
      strokeWidth="2.4"
    />

    {/* Resplandor pastel suave cuando la Nota #1 ya descansó dentro */}
    <g className={`jar-glow-halo ${isNoteSettled ? 'is-glowing' : ''}`} style={{ transformOrigin: '128px 186px' }}>
      <circle cx="128" cy="184" r="46" fill="url(#jarNoteGlow)" />
    </g>

    {/* Nota doblada descansando en el fondo del frasco */}
    <g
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
        fillOpacity="0.93"
        stroke="#CDB4FF"
        strokeWidth="1.5"
      />
      <rect x="4" y="4" width="86" height="32" rx="5" stroke="#FFB5A7" strokeOpacity="0.65" strokeDasharray="3 3" />
      <text
        x="47"
        y="25"
        textAnchor="middle"
        fill="#2C263B"
        fontFamily="Caveat, cursive"
        fontSize="17"
        fontWeight="700"
      >
        {label}
      </text>
    </g>

    {/* Cuello del frasco + cordoncito pastel */}
    <rect x="81" y="57" width="94" height="11" rx="5" fill="#2A253C" stroke="#CDB4FF" strokeOpacity="0.65" strokeWidth="2" />
    <path d="M84 74H172" stroke="#FFB5A7" strokeWidth="3.2" strokeLinecap="round" />
    {/* Moñito pequeño en el cuello */}
    <path d="M128 74L120 82M128 74L136 82" stroke="#FFB5A7" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="128" cy="74" r="3.4" fill="#FCE8A6" />

    {/* Reflejos especulares del vidrio (capa frontal) */}
    <path d="M74 108V190" stroke="#F4EFE6" strokeOpacity="0.34" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M74 96V100" stroke="#F4EFE6" strokeOpacity="0.4" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M182 114V162" stroke="#CDB4FF" strokeOpacity="0.24" strokeWidth="3" strokeLinecap="round" />

    {/* Tapa de corcho (se levanta e inclina durante la animación) */}
    <g className={`jar-cork-group ${isLidOpen ? 'is-open' : ''}`}>
      <path
        d="M93 36C93 32.5 96 30 99.5 30H156.5C160 30 163 32.5 163 36L159 58H97L93 36Z"
        fill="#D6A884"
        stroke="#F4EFE6"
        strokeOpacity="0.45"
        strokeWidth="1.8"
      />
      {/* Textura sutil de corcho */}
      <circle cx="109" cy="42" r="1.8" fill="#B58563" />
      <circle cx="126" cy="48" r="1.5" fill="#B58563" />
      <circle cx="144" cy="40" r="2" fill="#B58563" />
      <circle cx="137" cy="51" r="1.4" fill="#B58563" />
      <path d="M98 35H158" stroke="#E9C7AA" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
    </g>

    {/* Gatito curioso sentado al lado derecho del frasco */}
    <g transform="translate(194, 134)">
      {/* Colita curva */}
      <path
        d="M54 74C69 72 74 56 66 47"
        stroke="#CDB4FF"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Cuerpo sentado */}
      <path
        d="M14 78C14 54 24 41 36 41C48 41 58 54 58 78C58 81 55 83 52 83H20C17 83 14 81 14 78Z"
        fill="#F4EFE6"
        stroke="#CDB4FF"
        strokeWidth="2.2"
      />
      {/* Pechito pastel */}
      <ellipse cx="36" cy="64" rx="11" ry="13" fill="#EDE6FA" />
      {/* Orejas */}
      <path d="M18 26L15 8L30 17Z" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M20 22L18 12L26 17Z" fill="#FFB5A7" opacity="0.72" />
      <path d="M54 26L57 8L42 17Z" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M52 22L54 12L46 17Z" fill="#FFB5A7" opacity="0.72" />
      {/* Cabeza mirando hacia el frasco */}
      <circle cx="36" cy="31" r="19" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="2.2" />
      {/* Ojitos tiernos mirando a la izquierda */}
      <circle cx="28" cy="29" r="3" fill="#2C263B" />
      <circle cx="27" cy="28" r="1.1" fill="#F4EFE6" />
      <circle cx="42" cy="29" r="3" fill="#2C263B" />
      <circle cx="41" cy="28" r="1.1" fill="#F4EFE6" />
      {/* Mejillas y naricita */}
      <ellipse cx="23" cy="34" rx="3.4" ry="2" fill="#FFB5A7" opacity="0.65" />
      <ellipse cx="47" cy="34" rx="3.4" ry="2" fill="#FFB5A7" opacity="0.65" />
      <path d="M33 33.5L37 33.5L35 35.8Z" fill="#FFB5A7" />
      {/* Patitas juntas adelante */}
      <ellipse cx="29" cy="81" rx="6" ry="3.8" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="1.8" />
      <ellipse cx="43" cy="81" rx="6" ry="3.8" fill="#F4EFE6" stroke="#CDB4FF" strokeWidth="1.8" />
    </g>
  </svg>
);
