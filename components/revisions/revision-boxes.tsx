import { FigureFrame } from '@/components/lesson/figure-frame'
import { BOX_DRAWING } from '@/lib/revisions/constants'
import type { RevisionBoxesProps } from '@/lib/revisions/types'

/** The five boxes with a pile of sheets in each, what is due today and when cards come back. */
export const RevisionBoxes = ({ boxes }: RevisionBoxesProps) => (
  <FigureFrame kind={boxes.kind} title={boxes.title} caption={boxes.caption}>
    <svg
      viewBox={boxes.viewBox}
      role='img'
      aria-label={boxes.label}
      className='mx-auto w-full max-w-lg'
    >
      {boxes.items.map((item) => (
        <g key={item.box}>
          {item.sheets.map((sheet) => (
            <rect
              key={sheet.key}
              x={sheet.x}
              y={sheet.y}
              width={BOX_DRAWING.sheetWidth}
              height={BOX_DRAWING.sheetHeight}
              rx={4}
              className={`${item.ink} stroke-foreground/30`}
            />
          ))}
          <rect
            x={item.x}
            y={BOX_DRAWING.trayTop}
            width={BOX_DRAWING.boxWidth}
            height={BOX_DRAWING.trayHeight}
            rx={8}
            className='fill-card stroke-foreground/40'
          />
          <text
            x={item.centre}
            y={BOX_DRAWING.countY}
            textAnchor='middle'
            className='fill-foreground text-[15px] font-semibold'
          >
            {item.count}
          </text>
          <text
            x={item.centre}
            y={BOX_DRAWING.labelY}
            textAnchor='middle'
            className='fill-muted-foreground text-[10px]'
          >
            {item.interval}
          </text>
        </g>
      ))}
    </svg>
    <p className='mt-3 font-medium'>{boxes.dueLine}</p>
    {boxes.nextLine !== '' && (
      <p className='text-sm text-muted-foreground'>{boxes.nextLine}</p>
    )}
  </FigureFrame>
)
