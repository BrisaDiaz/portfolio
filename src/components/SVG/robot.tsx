import * as React from 'react';

interface RobotProps extends React.SVGProps<SVGSVGElement> {
  message?: string;
}

const Robot = ({ message = "Hi!, I'm Brisa Díaz", ...props }: RobotProps) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 640 280'
    width='100%'
    height={280}
    role='img'
    aria-label={`Robot de ingeniería de software diciendo: ${message}`}
    {...props}
  >
    <style>
      {`
    .dev-robot {
      --bot-stroke: var(--heading-color);        /* Contorno, brazos, líneas de circuito y ojos */
      --bot-body: var(--border-color);               /* Relleno del cuerpo y cabeza */
      --bot-screen: var(--foreground);             /* Relleno del visor facial */
      --bot-accent: var(--primary-color);            /* Antena, detalles de orejas y acentos */
      --bot-highlight: rgba(255, 255, 255, 0.9);   /* Brillo de ojos y antena */
    }

    [data-theme='dark'] .dev-robot,
    :root[data-theme='dark'] .dev-robot {
      --bot-highlight: rgba(255, 255, 255, 0.85);
    }

    @keyframes bot-blink {
      0%, 90%, 100% { transform: scaleY(1); }
      95% { transform: scaleY(0.1); }
    }

    @keyframes bot-wave {
      0%, 100% { transform: rotate(0deg); }
      20% { transform: rotate(-16deg); }
      40% { transform: rotate(10deg); }
      60% { transform: rotate(-14deg); }
      80% { transform: rotate(6deg); }
    }

    @keyframes bot-pulse {
      0%, 100% { opacity: 0.85; }
      50% { opacity: 1; }
    }

    @keyframes bubble-float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-3px); }
    }

    .dev-robot .eye-group {
      transform-box: fill-box;
      transform-origin: center;
      animation: bot-blink 4.5s infinite;
    }

    .dev-robot .wave-arm {
      transform-origin: 374px 238px;
      animation: bot-wave 2.4s ease-in-out infinite;
    }

    .dev-robot .antenna-bulb {
      animation: bot-pulse 2s ease-in-out infinite;
    }

    .dev-robot .speech-bubble {
      transform-box: fill-box;
      transform-origin: center;
      animation: bubble-float 3.2s ease-in-out infinite;
    }
  `}
    </style>
    <g
      className='dev-robot'
      strokeLinecap='round'
      strokeLinejoin='round'
      transform='translate(0, 60)'
    >
      <g
        fill='none'
        stroke='var(--bot-stroke)'
        strokeWidth={2.5}
      >
        <line
          x1={0}
          y1={196}
          x2={215}
          y2={196}
          strokeWidth={4}
        />
        <path
          d='M10,184 L120,184 L145,172 L185,172'
          opacity={0.55}
        />
        <circle
          cx={190}
          cy={172}
          r={4}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={1.5}
        />
        <path
          d='M60,196 L85,212 L145,212'
          opacity={0.45}
        />
        <circle
          cx={150}
          cy={212}
          r={3.5}
          fill='var(--bot-accent)'
          stroke='none'
        />
      </g>
      <g
        fill='none'
        stroke='var(--bot-stroke)'
        strokeWidth={2.5}
      >
        <line
          x1={425}
          y1={196}
          x2={640}
          y2={196}
          strokeWidth={4}
        />
        <path
          d='M630,184 L520,184 L495,172 L465,172'
          opacity={0.55}
        />
        <circle
          cx={460}
          cy={172}
          r={4}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={1.5}
        />
        <path
          d='M580,196 L555,212 L495,212'
          opacity={0.45}
        />
        <circle
          cx={490}
          cy={212}
          r={3.5}
          fill='var(--bot-accent)'
          stroke='none'
        />
      </g>
      <g>
        <path
          d='M298,66 C298,52 342,52 342,66 Z'
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={4}
        />
        <line
          x1={320}
          y1={54}
          x2={320}
          y2={34}
          stroke='var(--bot-stroke)'
          strokeWidth={4.5}
        />
        <circle
          className='antenna-bulb'
          cx={320}
          cy={22}
          r={13}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={4}
        />
        <circle
          cx={315}
          cy={18}
          r={3.5}
          fill='var(--bot-highlight)'
          opacity={0.85}
        />
      </g>
      <path
        d='M238,100 L226,100 C216,100 216,140 226,140 L238,140 Z'
        fill='var(--bot-accent)'
        stroke='var(--bot-stroke)'
        strokeWidth={4}
      />
      <path
        d='M402,100 L414,100 C424,100 424,140 414,140 L402,140 Z'
        fill='var(--bot-accent)'
        stroke='var(--bot-stroke)'
        strokeWidth={4}
      />
      <rect
        x={298}
        y={158}
        width={44}
        height={16}
        fill='var(--bot-body)'
        stroke='var(--bot-stroke)'
        strokeWidth={4}
      />
      <path
        d='M266,196 L266,178 C266,170 272,166 280,166 L360,166 C368,166 374,170 374,178 L374,196 Z'
        fill='var(--bot-body)'
        stroke='var(--bot-stroke)'
        strokeWidth={4}
      />
      <rect
        x={290}
        y={178}
        width={60}
        height={18}
        rx={6}
        fill='var(--bot-accent)'
        stroke='var(--bot-stroke)'
        strokeWidth={3.5}
      />
      <rect
        x={238}
        y={66}
        width={164}
        height={96}
        rx={28}
        fill='var(--bot-body)'
        stroke='var(--bot-stroke)'
        strokeWidth={4.5}
      />
      <rect
        x={256}
        y={82}
        width={128}
        height={64}
        rx={18}
        fill='var(--bot-screen)'
        stroke='var(--bot-accent)'
        strokeWidth={3.5}
      />
      <g className='eye-group'>
        <circle
          cx={292}
          cy={112}
          r={11}
          fill='var(--bot-stroke)'
        />
        <circle
          cx={288}
          cy={108}
          r={3.2}
          fill='var(--bot-highlight)'
        />
      </g>
      <g className='eye-group'>
        <circle
          cx={348}
          cy={112}
          r={11}
          fill='var(--bot-stroke)'
        />
        <circle
          cx={344}
          cy={108}
          r={3.2}
          fill='var(--bot-highlight)'
        />
      </g>
      <path
        d='M310,126 C313,134 327,134 330,126'
        fill='none'
        stroke='var(--bot-stroke)'
        strokeWidth={4}
      />
      <line
        x1={215}
        y1={196}
        x2={425}
        y2={196}
        stroke='var(--bot-stroke)'
        strokeWidth={4}
      />
      <g>
        <path
          d='M236,196 C236,180 264,180 264,196 L264,204 C264,210 256,212 252,206 L252,196 L248,196 L248,206 C244,212 236,210 236,204 Z'
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={4}
        />
      </g>
      <g className='wave-arm'>
        <path
          d='M374,178 C400,178 418,164 426,138'
          fill='none'
          stroke='var(--bot-stroke)'
          strokeWidth={18}
        />
        <path
          d='M374,178 C400,178 418,164 426,138'
          fill='none'
          stroke='var(--bot-body)'
          strokeWidth={10}
        />
        <line
          x1={396}
          y1={173}
          x2={401}
          y2={181}
          stroke='var(--bot-stroke)'
          strokeWidth={2.5}
        />
        <line
          x1={412}
          y1={160}
          x2={420}
          y2={164}
          stroke='var(--bot-stroke)'
          strokeWidth={2.5}
        />
        <g transform='translate(429, 128) rotate(22)'>
          <path
            d='M-14,-4 A15,15 0 0,0 14,-4 L7,-1 A7,7 0 0,1 -7,-1 Z'
            fill='var(--bot-body)'
            stroke='var(--bot-stroke)'
            strokeWidth={4}
          />
          <rect
            x={-5}
            y={1}
            width={10}
            height={10}
            rx={3}
            fill='var(--bot-body)'
            stroke='var(--bot-stroke)'
            strokeWidth={3.5}
          />
        </g>
      </g>

      {/* Globo de diálogo ubicado arriba a la derecha */}
      <g className='speech-bubble'>
        {/* Burbujas conectoras desde el robot hacia el globo */}
        <circle
          cx={418}
          cy={72}
          r={4.5}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
        <circle
          cx={430}
          cy={54}
          r={7}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
        <circle
          cx={444}
          cy={34}
          r={9.5}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={2.2}
        />

        {/* Sombra sutil desplazada */}
        <rect
          x={452}
          y={-22}
          width={182}
          height={44}
          rx={22}
          fill='var(--bot-accent)'
          opacity={0.35}
        />

        {/* Cápsula principal */}
        <rect
          x={448}
          y={-25}
          width={182}
          height={44}
          rx={22}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={2.2}
        />

        {/* Texto del diálogo */}
        <text
          x={539}
          y={3}
          textAnchor='middle'
          fill='var(--bot-heading, var(--heading-color))'
          fontFamily='system-ui, -apple-system, sans-serif'
          fontSize={16}
          fontWeight={700}
        >
          {message}
        </text>
      </g>
    </g>
  </svg>
);

export default Robot;
