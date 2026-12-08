import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useConcept05 } from '../Concept05Provider'
import {
  canCreateConcept05Project,
  isCentralCommerceRole,
} from '../roleJourney/permissions'
import { CreateProjectDialog } from '../roleJourney/CreateProjectDialog'
import { FlowConfigDialog } from '../roleJourney/FlowConfigDialog'

/** Concept 05 home header — 后台配置 / 发起项目. */
export function Concept05Header() {
  const { projects } = useConcept05()
  const [createOpen, setCreateOpen] = useState(false)
  const [flowOpen, setFlowOpen] = useState(false)
  const canCreate = canCreateConcept05Project()
  const showFlowConfig = isCentralCommerceRole()

  return (
    <header className="shrink-0 border-b border-[#E3E7EA] bg-white px-8">
      <div className="flex h-14 items-center gap-x-4">
        <h1 className="text-[18px] leading-[26px] font-semibold tracking-tight text-[#002D54]">
          项目动态
        </h1>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {showFlowConfig ? (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setFlowOpen(true)}
              className="h-9 shrink-0 rounded-lg border-[#E3E7EA] bg-white px-2.5 text-[13px] font-medium text-[#002D54] hover:bg-[#F4F7F9]"
            >
              后台配置
            </Button>
          ) : null}
          {canCreate ? (
            <Button
              type="button"
              size="lg"
              onClick={() => setCreateOpen(true)}
              className="h-9 shrink-0 rounded-lg bg-[#E20044] px-2.5 text-[13px] font-medium text-white hover:bg-[#C4003A] active:bg-[#A80032]"
            >
              发起项目
            </Button>
          ) : null}
        </div>
      </div>
      <CreateProjectDialog open={createOpen} onOpenChange={setCreateOpen} />
      <FlowConfigDialog open={flowOpen} onOpenChange={setFlowOpen} projects={projects} />
    </header>
  )
}
