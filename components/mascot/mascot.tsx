import type { MascotProps } from '@/lib/mascot/types'
import { AVATAR_FILL } from '@/lib/progress/constants'
import { cn } from '@/lib/utils'

/**
 * The quetzal of the course: green back, red belly, two long tail feathers.
 * The body takes the pupil's colour. All motion is CSS and stops for readers
 * who ask for less.
 */
export const Mascot = ({
  mood = 'calme',
  tone = 'jade',
  label,
  className,
}: MascotProps) => (
  <svg
    viewBox='0 0 120 170'
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    className={cn('h-auto w-24', mood === 'bravo' && 'anim-float', className)}
  >
    <g className='anim-sway'>
      <path
        d='M52 104 C44 128 46 150 40 168 C52 152 58 130 60 106 Z'
        className={cn(AVATAR_FILL[tone], 'opacity-80')}
      />
      <path
        d='M62 106 C62 132 70 148 70 166 C78 146 74 124 70 104 Z'
        className={AVATAR_FILL[tone]}
      />
    </g>
    <line
      x1='14'
      y1='112'
      x2='106'
      y2='112'
      strokeWidth='6'
      strokeLinecap='round'
      className='stroke-soil'
    />
    <ellipse cx='60' cy='80' rx='25' ry='31' className={AVATAR_FILL[tone]} />
    <path
      d='M41 88 C44 108 54 113 62 113 C74 113 82 104 84 90 C72 98 54 98 41 88 Z'
      className='fill-ruby'
    />
    <g
      className={cn(
        'origin-[46px_70px] transition-transform duration-300',
        mood === 'bravo' && '-rotate-[38deg]',
      )}
    >
      <path
        d='M46 66 C34 76 34 96 44 104 C52 96 56 80 54 66 Z'
        className='fill-night/35'
      />
      <path
        d='M44 76 C40 84 41 92 45 98'
        fill='none'
        strokeWidth='1.5'
        strokeLinecap='round'
        className='stroke-snow/50'
      />
    </g>
    <path
      d='M56 26 C58 16 64 14 66 22 C70 13 77 14 76 24 C82 18 87 23 82 31 Z'
      className={AVATAR_FILL[tone]}
    />
    <circle cx='68' cy='44' r='21' className={AVATAR_FILL[tone]} />
    <path
      d='M86 42 L100 47 L86 53 Z'
      strokeLinejoin='round'
      strokeWidth='2'
      className='fill-sun stroke-sun'
    />
    {(mood === 'calme' || mood === 'oups') && (
      <g className='anim-blink'>
        <circle cx='74' cy='41' r='6.5' className='fill-snow' />
        <circle cx='75.5' cy='41.5' r='3.4' className='fill-night' />
        <circle cx='76.8' cy='40' r='1.1' className='fill-snow' />
      </g>
    )}
    {(mood === 'content' || mood === 'bravo') && (
      <path
        d='M68 43 Q74 35 80 43'
        fill='none'
        strokeWidth='3'
        strokeLinecap='round'
        className='stroke-night'
      />
    )}
    {mood === 'oups' && (
      <path
        d='M66 31 L80 35'
        fill='none'
        strokeWidth='2.5'
        strokeLinecap='round'
        className='stroke-night/70'
      />
    )}
    {mood === 'bravo' && (
      <g className='anim-pulse-soft fill-sun'>
        <path d='M22 34 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z' />
        <path d='M100 16 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z' />
        <path d='M104 74 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2 Z' />
      </g>
    )}
    <path
      d='M54 110 v6 M66 110 v6'
      strokeWidth='2.5'
      strokeLinecap='round'
      className='stroke-stone'
    />
  </svg>
)
