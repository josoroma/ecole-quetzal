import { SceneArrow } from '@/components/experiments/scene-arrow'
import { SceneBalance } from '@/components/experiments/scene-balance'
import { SceneBall } from '@/components/experiments/scene-ball'
import { SceneBalloon } from '@/components/experiments/scene-balloon'
import { SceneBottle } from '@/components/experiments/scene-bottle'
import { SceneBowl } from '@/components/experiments/scene-bowl'
import { SceneBox } from '@/components/experiments/scene-box'
import { SceneBubbles } from '@/components/experiments/scene-bubbles'
import { SceneClock } from '@/components/experiments/scene-clock'
import { SceneCup } from '@/components/experiments/scene-cup'
import { SceneDrop } from '@/components/experiments/scene-drop'
import { SceneFunnel } from '@/components/experiments/scene-funnel'
import { SceneGlass } from '@/components/experiments/scene-glass'
import { SceneHeart } from '@/components/experiments/scene-heart'
import { SceneLabel } from '@/components/experiments/scene-label'
import { SceneRing } from '@/components/experiments/scene-ring'
import { SceneRuler } from '@/components/experiments/scene-ruler'
import { SceneSaucer } from '@/components/experiments/scene-saucer'
import { SceneSpoon } from '@/components/experiments/scene-spoon'
import { SceneSprout } from '@/components/experiments/scene-sprout'
import { SceneStick } from '@/components/experiments/scene-stick'
import { SceneSun } from '@/components/experiments/scene-sun'
import { SceneTorch } from '@/components/experiments/scene-torch'
import { SceneVapour } from '@/components/experiments/scene-vapour'
import { SceneWaves } from '@/components/experiments/scene-waves'
import type { ScenePartViewProps } from '@/lib/experiments/scene/types'

/** Draws one part of an experiment's drawing, whatever its kind. */
export const ScenePartView = ({ part, locale }: ScenePartViewProps) => (
  <>
    {part.kind === 'sun' && <SceneSun part={part} />}
    {part.kind === 'glass' && <SceneGlass part={part} />}
    {part.kind === 'bottle' && <SceneBottle part={part} />}
    {part.kind === 'bowl' && <SceneBowl part={part} />}
    {part.kind === 'saucer' && <SceneSaucer part={part} />}
    {part.kind === 'sprout' && <SceneSprout part={part} />}
    {part.kind === 'ball' && <SceneBall part={part} />}
    {part.kind === 'torch' && <SceneTorch part={part} />}
    {part.kind === 'balloon' && <SceneBalloon part={part} />}
    {part.kind === 'spoon' && <SceneSpoon part={part} />}
    {part.kind === 'drop' && <SceneDrop part={part} />}
    {part.kind === 'vapour' && <SceneVapour part={part} />}
    {part.kind === 'bubbles' && <SceneBubbles part={part} />}
    {part.kind === 'arrow' && <SceneArrow part={part} />}
    {part.kind === 'label' && <SceneLabel part={part} locale={locale} />}
    {part.kind === 'stick' && <SceneStick part={part} />}
    {part.kind === 'heart' && <SceneHeart part={part} />}
    {part.kind === 'clock' && <SceneClock part={part} />}
    {part.kind === 'cup' && <SceneCup part={part} />}
    {part.kind === 'waves' && <SceneWaves part={part} />}
    {part.kind === 'balance' && <SceneBalance part={part} />}
    {part.kind === 'box' && <SceneBox part={part} />}
    {part.kind === 'ring' && <SceneRing part={part} />}
    {part.kind === 'ruler' && <SceneRuler part={part} />}
    {part.kind === 'funnel' && <SceneFunnel part={part} />}
  </>
)
