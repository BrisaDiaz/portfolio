import * as React from 'react';

const StackRobot = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 640 240'
    width='100%'
    height={240}
    role='img'
    aria-label='Robot minimalista para la sección Tech Stack con iconos de tecnologías web'
    {...props}
  >
    <style>
      {`
    .stack-bot {
      --bot-stroke: var(--heading-color);          /* Contorno, ojos y línea base */
      --bot-body: var(--border-color);                 /* Cuerpo, cabeza y tarjetas */
      --bot-screen: var(--foreground);               /* Pantalla facial */
      --bot-accent: var(--primary-color);              /* Antena, orejas, panel y nodos */
      --bot-trace: var(--caption-color);               /* Trazas secundarias del circuito */
      --bot-highlight: rgba(255, 255, 255, 0.9);     /* Brillos de ojos y antena */
    }

    [data-theme='dark'] .stack-bot,
    :root[data-theme='dark'] .stack-bot {
      --bot-highlight: rgba(255, 255, 255, 0.85);
    }

    @keyframes stack-blink {
      0%, 91%, 100% { transform: scaleY(1); }
      95.5% { transform: scaleY(0.1); }
    }

    @keyframes stack-pulse {
      0%, 100% { opacity: 0.78; }
      50% { opacity: 1; }
    }

    @keyframes stack-float-a {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }

    @keyframes stack-float-b {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(5px); }
    }

    @keyframes stack-cursor {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0.15; }
    }

    .stack-bot .eye {
      transform-box: fill-box;
      transform-origin: center;
      animation: stack-blink 4.8s infinite;
    }

    .stack-bot .pulse {
      animation: stack-pulse 2.6s ease-in-out infinite;
    }

    .stack-bot .float-1 { animation: stack-float-a 3.4s ease-in-out infinite; }
    .stack-bot .float-2 { animation: stack-float-b 3.9s ease-in-out infinite; }
    .stack-bot .float-3 { animation: stack-float-a 4.2s ease-in-out infinite 0.5s; }
    .stack-bot .float-4 { animation: stack-float-b 3.6s ease-in-out infinite 0.3s; }
    .stack-bot .cursor  { animation: stack-cursor 1.1s infinite; }
  `}
    </style>
    <g
      className='stack-bot'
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
          x={64}
          y={66}
          width={64}
          height={44}
          rx={12}
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={3.5}
        />
        <path
          d='M84,81 L76,88 L84,95 M108,81 L116,88 L108,95 M99,78 L93,98'
          fill='none'
          stroke='var(--bot-accent)'
          strokeWidth={3.2}
        />
      </g>
      <g className='float-2'>
        <rect
          x={130}
          y={122}
          width={58}
          height={40}
          rx={10}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={3.5}
        />
        <path
          d='M144,135 L153,142 L144,149'
          fill='none'
          stroke='var(--bot-stroke)'
          strokeWidth={3}
        />
        <line
          className='cursor'
          x1={158}
          y1={149}
          x2={172}
          y2={149}
          stroke='var(--bot-accent)'
          strokeWidth={3.5}
        />
      </g>
      <g className='float-3'>
        <rect
          x={512}
          y={66}
          width={64}
          height={44}
          rx={12}
          fill='var(--bot-body)'
          stroke='var(--bot-stroke)'
          strokeWidth={3.5}
        />
        <text
          x={544}
          y={95}
          textAnchor='middle'
          fill='var(--bot-accent)'
          fontFamily='ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
          fontSize={22}
          fontWeight={800}
        >
          {'{ }'}
        </text>
      </g>
      <g className='float-4'>
        <rect
          x={452}
          y={122}
          width={58}
          height={40}
          rx={10}
          fill='var(--bot-screen)'
          stroke='var(--bot-stroke)'
          strokeWidth={3.5}
        />
        <ellipse
          cx={481}
          cy={133}
          rx={14}
          ry={4.5}
          fill='var(--bot-accent)'
          stroke='var(--bot-stroke)'
          strokeWidth={2.2}
        />
        <path
          d='M467,133 L467,142 A14,4.5 0 0,0 495,142 L495,133'
          fill='none'
          stroke='var(--bot-stroke)'
          strokeWidth={2.2}
        />
        <path
          d='M467,142 L467,151 A14,4.5 0 0,0 495,151 L495,142'
          fill='none'
          stroke='var(--bot-stroke)'
          strokeWidth={2.2}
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
      <path
        d='M226,210 C226,194 254,194 254,210 L254,218 C254,224 246,226 242,220 L242,210 L238,210 L238,220 C234,226 226,224 226,218 Z'
        fill='var(--bot-body)'
        stroke='var(--bot-stroke)'
        strokeWidth={4.5}
      />
      <path
        d='M386,210 C386,194 414,194 414,210 L414,218 C414,224 406,226 402,220 L402,210 L398,210 L398,220 C394,226 386,224 386,218 Z'
        fill='var(--bot-body)'
        stroke='var(--bot-stroke)'
        strokeWidth={4.5}
      />
    </g>
  </svg>
);

export default StackRobot;
