import { ScenePartView } from '@/components/experiments/scene-part-view'
import {
  GROUND_Y,
  SCENE_BOX,
  SCENE_VIEWBOX,
} from '@/lib/experiments/scene/constants'
import type { ExperimentSceneProps } from '@/lib/experiments/scene/types'
import { buildSceneView } from '@/lib/experiments/scene/utils'

/** The set-up or the result of an experiment, drawn from its scene data. */
export const ExperimentScene = ({
  scene,
  phase,
  locale,
}: ExperimentSceneProps) => {
  const view = buildSceneView(scene, phase, locale)

  return (
    <svg
      viewBox={SCENE_VIEWBOX}
      role='img'
      aria-label={view.description}
      className='mx-auto h-auto w-full max-w-xl'
    >
      {view.ground === 'table' && (
        <rect
          x={6}
          y={GROUND_Y}
          width={308}
          height={6}
          rx={3}
          className='fill-soil/35'
        />
      )}
      {view.ground === 'sol' && (
        <>
          <rect
            x={0}
            y={GROUND_Y}
            width={SCENE_BOX.width}
            height={28}
            className='fill-leaf/10'
          />
          <line
            x1={0}
            y1={GROUND_Y}
            x2={SCENE_BOX.width}
            y2={GROUND_Y}
            strokeWidth={1.5}
            className='stroke-soil/60'
          />
        </>
      )}
      {view.parts.map((item) => (
        <ScenePartView key={item.key} part={item.part} locale={locale} />
      ))}
    </svg>
  )
}
