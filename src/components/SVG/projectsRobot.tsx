import * as React from 'react';

const ProjectsRobot = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 640 240'
    width='100%'
    height={240}
    role='img'
    aria-label='Robot minimalista para la sección Projects con iconos de despliegue y desarrollo web'
    {...props}
  >
    <style>
      {`
    .projects-bot {
      --bot-stroke: var(--heading-color);          /* Contorno, ojos y línea base */
      --bot-body: var(--border-color);                 /* Cuerpo, cabeza y tarjetas */
      --bot-screen: var(--foreground);               /* Pantalla facial */
      --bot-accent: var(--primary-color);              /* Antena, orejas, panel y nodos */
      --bot-trace: var(--caption-color);               /* Trazas secundarias del circuito */
      --bot-highlight: rgba(255, 255, 255, 0.9);     /* Brillos de ojos y antena */
    }

    [data-theme='dark'] .projects-bot,
    :root[data-theme='dark'] .projects-bot {
      --bot-highlight: rgba(255, 255, 255, 0.85);
    }

    @keyframes proj-blink {
      0%, 91%, 100% { transform: scaleY(1); }
      95.5% { transform: scaleY(0.1); }
    }

    @keyframes proj-pulse {
      0%, 100% { opacity: 0.78; }
      50% { opacity: 1; }
    }

    @keyframes proj-float-up {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-7px); }
    }

    @keyframes proj-float-down {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(6px); }
    }

    @keyframes proj-rocket {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-5px) rotate(2deg); }
    }

    .projects-bot .eye {
      transform-box: fill-box;
      transform-origin: center;
      animation: proj-blink 4.8s infinite;
    }

    .projects-bot .pulse {
      animation: proj-pulse 2.6s ease-in-out infinite;
    }

    .projects-bot .float-1 { animation: proj-float-up 3.5s ease-in-out infinite; }
    .projects-bot .float-2 { animation: proj-float-down 3.8s ease-in-out infinite 0.4s; }
    .projects-bot .float-3 { animation: proj-float-up 4.1s ease-in-out infinite 0.2s; }
    .projects-bot .float-4 { animation: proj-rocket 3.3s ease-in-out infinite; }
  `}
    </style>
    <g
      className='projects-bot'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <g
        fill='none'
        stroke='var(--bot-trace)'
        strokeWidth={2.5}
      >
        <path d='M22,196 L112,196 L142,178 L182,178' />
        <circle
          className='pulse'
          cx={188}
          cy={178}
          r={5}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
        <path d='M84,210 L108,226 L160,226' />
        <circle
          className='pulse'
          cx={166}
          cy={226}
          r={4.5}
          fill='var(--bot-accent)'
          stroke='none'
        />
      </g>
      <g
        fill='none'
        stroke='var(--bot-trace)'
        strokeWidth={2.5}
      >
        <path d='M618,196 L528,196 L498,178 L458,178' />
        <circle
          className='pulse'
          cx={452}
          cy={178}
          r={5}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
        <path d='M556,210 L532,226 L480,226' />
        <circle
          className='pulse'
          cx={474}
          cy={226}
          r={4.5}
          fill='var(--bot-accent)'
          stroke='none'
        />
      </g>
      <g className='float-1'>
        <rect
          x={52}
          y={72}
          width={66}
          height={46}
          rx={10}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={3.5}
        />
        <line
          x1={52}
          y1={84}
          x2={118}
          y2={84}
          stroke='var(--bot-stroke)'
          strokeWidth={2.5}
        />
        <circle
          cx={62}
          cy={78}
          r={2}
          fill='var(--bot-accent)'
          stroke='none'
        />
        <circle
          cx={68}
          cy={78}
          r={2}
          fill='var(--bot-accent)'
          stroke='none'
        />
        <circle
          cx={74}
          cy={78}
          r={2}
          fill='var(--bot-accent)'
          stroke='none'
        />
        <rect
          x={60}
          y={90}
          width={22}
          height={14}
          rx={3}
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
        <line
          x1={88}
          y1={92}
          x2={110}
          y2={92}
          stroke='var(--bot-accent)'
          strokeWidth={2}
        />
        <line
          x1={88}
          y1={98}
          x2={104}
          y2={98}
          stroke='var(--bot-accent)'
          strokeWidth={2}
        />
        <line
          x1={88}
          y1={104}
          x2={108}
          y2={104}
          stroke='var(--bot-stroke)'
          strokeWidth={1.8}
          opacity={0.6}
        />
      </g>
      <g className='float-2'>
        <rect
          x={126}
          y={126}
          width={60}
          height={42}
          rx={8}
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={3.5}
        />
        <line
          x1={156}
          y1={130}
          x2={156}
          y2={164}
          stroke='var(--bot-stroke)'
          strokeWidth={2}
          strokeDasharray='2 3'
        />
        <rect
          x={132}
          y={134}
          width={20}
          height={10}
          rx={2}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={1.8}
        />
        <rect
          x={132}
          y={148}
          width={20}
          height={10}
          rx={2}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={1.8}
        />
        <rect
          x={162}
          y={136}
          width={20}
          height={12}
          rx={2}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={1.8}
        />
        <path
          d='M174,142 L171,146 L175,145'
          fill='none'
          stroke='var(--bot-highlight)'
          strokeWidth={1.5}
        />
      </g>
      <g className='float-4'>
        <g transform='translate(528, 62)'>
          <circle
            cx={16}
            cy={46}
            r={6}
            fill='var(--bot-body)'
            stroke='var(--bot-stroke)'
            strokeWidth={2.5}
          />
          <circle
            cx={28}
            cy={48}
            r={4.5}
            fill='var(--bot-body)'
            stroke='var(--bot-stroke)'
            strokeWidth={2.5}
          />
          <path
            d='M22,4 C32,10 32,32 30,36 L14,36 C12,32 12,10 22,4 Z'
            fill='var(--bot-screen)'
            stroke='var(--bot-stroke)'
            strokeWidth={3.5}
          />
          <path
            d='M14,26 L6,38 L14,36 Z'
            fill='var(--bot-accent)'
            stroke='var(--bot-stroke)'
            strokeWidth={3}
          />
          <path
            d='M30,26 L38,38 L30,36 Z'
            fill='var(--bot-accent)'
            stroke='var(--bot-stroke)'
            strokeWidth={3}
          />
          <path
            d='M22,36 L22,42'
            stroke='var(--bot-accent)'
            strokeWidth={3}
          />
          <circle
            cx={22}
            cy={18}
            r={4.5}
            fill='var(--bot-accent)'
            stroke='var(--bot-stroke)'
            strokeWidth={2.2}
          />
          <circle
            cx={21}
            cy={16.5}
            r={1.5}
            fill='var(--bot-highlight)'
            opacity={0.8}
          />
        </g>
      </g>
      <g className='float-3'>
        <rect
          x={450}
          y={122}
          width={62}
          height={44}
          rx={10}
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={3.5}
        />
        <line
          x1={462}
          y1={148}
          x2={500}
          y2={148}
          stroke='var(--bot-stroke)'
          strokeWidth={2.2}
        />
        <path
          d='M466,148 C472,148 476,134 488,134 L500,134'
          fill='none'
          stroke='var(--bot-stroke)'
          strokeWidth={2.2}
        />
        <circle
          cx={466}
          cy={148}
          r={3.5}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
        <circle
          cx={484}
          cy={148}
          r={3.5}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
        <circle
          cx={496}
          cy={134}
          r={3.5}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={2}
        />
      </g>
      <g>
        <path
          d='M294,76 C294,60 346,60 346,76 Z'
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={5}
        />
        <line
          x1={320}
          y1={62}
          x2={320}
          y2={38}
          stroke='var(--bot-stroke)'
          strokeWidth={5}
        />
        <circle
          className='pulse'
          cx={320}
          cy={26}
          r={14}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={5}
        />
        <circle
          cx={315}
          cy={21}
          r={3.5}
          fill='var(--bot-highlight)'
          opacity={0.8}
        />
      </g>
      <path
        d='M236,104 L222,104 C210,104 210,148 222,148 L236,148 Z'
        fill='var(--bot-accent)'
        stroke='var(--bot-stroke)'
        strokeWidth={5}
      />
      <path
        d='M404,104 L418,104 C430,104 430,148 418,148 L404,148 Z'
        fill='var(--bot-accent)'
        stroke='var(--bot-stroke)'
        strokeWidth={5}
      />
      <path
        d='M266,210 L266,184 C266,174 274,168 284,168 L356,168 C366,168 374,174 374,184 L374,210 Z'
        fill='var(--bot-body)'
        stroke='var(--bot-stroke)'
        strokeWidth={5}
      />
      <rect
        x={292}
        y={180}
        width={56}
        height={22}
        rx={6}
        fill='var(--bot-accent)'
        stroke='var(--bot-stroke)'
        strokeWidth={4}
      />
      <rect
        x={236}
        y={76}
        width={168}
        height={94}
        rx={28}
        fill='var(--bot-body)'
        stroke='var(--bot-stroke)'
        strokeWidth={5.5}
      />
      <rect
        x={256}
        y={92}
        width={128}
        height={62}
        rx={18}
        fill='var(--bot-screen)'
        stroke='var(--bot-accent)'
        strokeWidth={3.5}
      />
      <g className='eye'>
        <circle
          cx={292}
          cy={120}
          r={11}
          fill='var(--bot-stroke)'
        />
        <circle
          cx={288}
          cy={116}
          r={3.2}
          fill='var(--bot-highlight)'
        />
      </g>
      <g className='eye'>
        <circle
          cx={348}
          cy={120}
          r={11}
          fill='var(--bot-stroke)'
        />
        <circle
          cx={344}
          cy={116}
          r={3.2}
          fill='var(--bot-highlight)'
        />
      </g>
      <path
        d='M308,133 C312,142 328,142 332,133'
        fill='none'
        stroke='var(--bot-stroke)'
        strokeWidth={4.5}
      />
      <line
        x1={16}
        y1={210}
        x2={624}
        y2={210}
        stroke='var(--bot-stroke)'
        strokeWidth={5}
      />
      <g>
        <path
          d='M266,184 C250,188 242,198 240,210'
          fill='none'
          stroke='var(--bot-stroke)'
          strokeWidth={18}
        />
        <path
          d='M266,184 C250,188 242,198 240,210'
          fill='none'
          stroke='var(--bot-body)'
          strokeWidth={10}
        />
        <line
          x1={252}
          y1={184}
          x2={258}
          y2={193}
          stroke='var(--bot-stroke)'
          strokeWidth={2.5}
        />
        <line
          x1={242}
          y1={196}
          x2={250}
          y2={201}
          stroke='var(--bot-stroke)'
          strokeWidth={2.5}
        />
        <path
          d='M226,210 C226,194 254,194 254,210 L254,218 C254,224 246,226 242,220 L242,210 L238,210 L238,220 C234,226 226,224 226,218 Z'
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={4.5}
        />
      </g>
      <g>
        <path
          d='M374,184 C394,188 398,204 374,204 C358,204 346,198 338,192'
          fill='none'
          stroke='var(--bot-stroke)'
          strokeWidth={18}
        />
        <path
          d='M374,184 C394,188 398,204 374,204 C358,204 346,198 338,192'
          fill='none'
          stroke='var(--bot-body)'
          strokeWidth={10}
        />
        <line
          x1={384}
          y1={187}
          x2={379}
          y2={196}
          stroke='var(--bot-stroke)'
          strokeWidth={2.5}
        />
        <line
          x1={364}
          y1={199}
          x2={362}
          y2={208}
          stroke='var(--bot-stroke)'
          strokeWidth={2.5}
        />
        <g transform='translate(322, 178)'>
          <rect
            x={0}
            y={0}
            width={34}
            height={26}
            rx={5}
            fill='var(--bot-screen)'
            stroke='var(--bot-stroke)'
            strokeWidth={3.5}
          />
          <rect
            x={4}
            y={-4}
            width={14}
            height={6}
            rx={2}
            fill='var(--bot-accent)'
            stroke='var(--bot-stroke)'
            strokeWidth={3}
          />
          <line
            x1={6}
            y1={8}
            x2={28}
            y2={8}
            stroke='var(--bot-stroke)'
            strokeWidth={2.2}
          />
          <line
            x1={6}
            y1={14}
            x2={22}
            y2={14}
            stroke='var(--bot-stroke)'
            strokeWidth={2.2}
          />
          <circle
            cx={26}
            cy={18}
            r={2.2}
            fill='var(--bot-accent)'
            stroke='none'
          />
        </g>
        <path
          d='M346,190 C340,184 330,188 332,198 C328,198 326,204 334,206 C342,208 348,200 346,190 Z'
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={4}
        />
      </g>
    </g>
  </svg>
);

export default ProjectsRobot;
