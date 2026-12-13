'use client'

import Link from 'next/link'

import { ExperimentChecklist } from '@/components/experiments/experiment-checklist'
import { ExperimentNote } from '@/components/experiments/experiment-note'
import { ExperimentScene } from '@/components/experiments/experiment-scene'
import { ExperimentStage } from '@/components/experiments/experiment-stage'
import { ExperimentTable } from '@/components/experiments/experiment-table'
import { Callout } from '@/components/lesson/callout'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { RichText } from '@/components/lesson/rich-text'
import { Mascot } from '@/components/mascot/mascot'
import { Button, buttonVariants } from '@/components/ui/button'
import { useExperimentFlow } from '@/hooks/use-experiment-flow'
import type { ExperimentFlowProps } from '@/lib/experiments/types'

/**
 * The scientific approach, step by step: predict, do, observe, read the
 * explanation, then write what to keep. Each step opens after the one before.
 */
export const ExperimentFlow = ({
  experiment,
  labPath,
}: ExperimentFlowProps) => {
  const flow = useExperimentFlow(experiment, labPath)

  return (
    <div className='flex flex-col gap-6'>
      <FigureFrame
        kind={flow.text.drawing}
        title={flow.text.sceneBefore}
        subject='sciences'
        caption={flow.captions.before}
      >
        <div className='px-3 pb-4'>
          <ExperimentScene
            scene={experiment.scene}
            phase='avant'
            locale={flow.locale}
          />
        </div>
      </FigureFrame>

      <ExperimentStage stage={flow.stages.predict}>
        <p className='text-[1.05rem] leading-7 font-medium'>
          {flow.predictPrompt}
        </p>
        <p className='text-sm leading-6 text-muted-foreground'>
          {flow.text.predictHint}
        </p>
        <ExperimentNote note={flow.prediction} />
      </ExperimentStage>

      <ExperimentStage stage={flow.stages.plan}>
        <ExperimentChecklist title={flow.text.material} items={flow.material} />
        <Callout tone='attention' title={flow.text.safety}>
          <p>{flow.safety}</p>
          {flow.adultLine && <p className='font-semibold'>{flow.adultLine}</p>}
        </Callout>
        <ExperimentChecklist
          title={flow.text.steps}
          items={flow.steps}
          counter={flow.stepsCounter}
        />
      </ExperimentStage>

      <ExperimentStage stage={flow.stages.observe}>
        <p className='text-[1.05rem] leading-7 font-medium'>
          {flow.observePrompt}
        </p>
        {flow.table && (
          <>
            <ExperimentTable table={flow.table} caption={flow.text.table} />
            <Button
              variant='outline'
              size='lg'
              className='self-start'
              onClick={flow.onUseTable}
            >
              {flow.text.useTable}
            </Button>
          </>
        )}
        <ExperimentNote note={flow.observation} />
        {!flow.isExplained && (
          <Button
            size='lg'
            className='self-start'
            disabled={!flow.canReveal}
            onClick={flow.onReveal}
          >
            {flow.text.reveal}
          </Button>
        )}
      </ExperimentStage>

      <ExperimentStage stage={flow.stages.explain}>
        <figure className='rounded-3xl border border-sciences/25 bg-sciences/5 px-5 py-4'>
          <figcaption className='font-mono text-[11px] tracking-widest text-sciences uppercase'>
            {flow.text.myPrediction}
          </figcaption>
          <blockquote className='mt-1.5 text-[1rem] leading-7 whitespace-pre-line'>
            {flow.prediction.value}
          </blockquote>
          <p className='mt-2 text-sm leading-6 text-muted-foreground'>
            {flow.text.compare}
          </p>
        </figure>
        <FigureFrame
          kind={flow.text.drawing}
          title={flow.text.sceneAfter}
          subject='sciences'
          caption={flow.captions.after}
        >
          <div className='px-3 pb-4'>
            <ExperimentScene
              scene={experiment.scene}
              phase='apres'
              locale={flow.locale}
            />
          </div>
        </FigureFrame>
        <RichText text={flow.explanation} />
        <Callout tone='attention' title={flow.text.misconception}>
          <RichText text={flow.misconception} />
        </Callout>
      </ExperimentStage>

      <ExperimentStage stage={flow.stages.retain}>
        <p className='text-sm leading-6 text-muted-foreground'>
          {flow.text.retainHint}
        </p>
        <ExperimentNote note={flow.conclusion} />
        {flow.isDone ? (
          <div className='flex items-center gap-4 rounded-3xl bg-good/8 px-5 py-4 ring-1 ring-good/25'>
            <Mascot mood='bravo' className='size-16 shrink-0' />
            <div>
              <p className='font-heading text-lg font-semibold text-good'>
                {flow.text.doneTitle}
              </p>
              <p className='text-sm leading-6 text-foreground/80'>
                {flow.text.doneText}
              </p>
            </div>
          </div>
        ) : (
          <Button
            size='lg'
            className='self-start'
            disabled={!flow.canFinish}
            onClick={flow.onFinish}
          >
            {flow.text.finish}
          </Button>
        )}
        <Callout tone='idee' title={flow.text.further}>
          <p>{flow.further}</p>
        </Callout>
        {flow.lab && (
          <Link
            href={flow.lab.href}
            className={buttonVariants({
              variant: 'outline',
              size: 'lg',
              className: 'self-start',
            })}
          >
            {flow.text.lab} · {flow.lab.name}
          </Link>
        )}
      </ExperimentStage>
    </div>
  )
}
