import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, Plus, Search, Settings, X } from '@/icons/lucide'
import { cn } from '@/lib/utils'
import { useConcept05 } from '../Concept05Provider'
import {
  canCreateConcept05Project,
  isCentralCommerceRole,
} from '../roleJourney/permissions'
import { CreateProjectDialog } from '../roleJourney/CreateProjectDialog'
import { FlowConfigDialog } from '../roleJourney/FlowConfigDialog'

/** 品红左右分栏操作按钮. */
function MagentaActionButton({
  label,
  icon,
  onClick,
}: {
  label: string
  icon: ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-9 shrink-0 overflow-hidden rounded-sm text-[13px] font-medium text-white shadow-none"
    >
      <span className="inline-flex items-center bg-[#E20044] px-3 hover:bg-[#C4003A]">{label}</span>
      <span className="inline-flex w-9 items-center justify-center bg-[#F06A8F] hover:bg-[#E85A82]">
        {icon}
      </span>
    </button>
  )
}

function RefreshIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M11 7a4 4 0 1 1-1.2-2.8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M11 2.5V5H8.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

/** Concept 05 home：顶栏页签（图3）+ 项目动态标题（图2字号）+ 工具栏. */
export function Concept05Header() {
  const navigate = useNavigate()
  const { projects, query, setQuery } = useConcept05()
  const [createOpen, setCreateOpen] = useState(false)
  const [flowOpen, setFlowOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [draft, setDraft] = useState(query)
  const canCreate = canCreateConcept05Project()
  const showFlowConfig = isCentralCommerceRole()

  useEffect(() => {
    setDraft(query)
  }, [query])

  const applySearch = () => setQuery(draft.trim())

  return (
    <header className="shrink-0 bg-white">
      {/* 图3：首页 / 全流程管理 + 更多操作（白底、Ant 蓝） */}
      <div className="flex items-center gap-3 border-b border-[#E8ECF0] bg-white px-5 py-3">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="shrink-0 rounded-[2px] border border-[#D9D9D9] bg-white px-5 py-2 text-[16px] leading-[24px] text-[rgba(0,0,0,0.85)] hover:text-[#1890FF]"
          >
            首页
          </button>
          <div
            className={cn(
              'relative flex shrink-0 items-center gap-2.5 rounded-[2px] border border-[#1890FF] bg-white px-5 py-2',
              'text-[16px] leading-[24px] text-[#1890FF]',
            )}
          >
            <span>全流程管理</span>
            <button
              type="button"
              aria-label="关闭全流程管理"
              onClick={() => navigate('/')}
              className="inline-flex size-5 items-center justify-center rounded-sm text-[#1890FF] hover:bg-[#E6F7FF]"
            >
              <X size={15} aria-hidden />
            </button>
          </div>
        </div>
        <div className="relative flex shrink-0 items-center gap-2 pr-1">
          <button
            type="button"
            aria-label="刷新"
            onClick={() => window.location.reload()}
            className="inline-flex size-9 items-center justify-center rounded text-[rgba(0,0,0,0.45)] hover:bg-[#F5F5F5] hover:text-[rgba(0,0,0,0.85)]"
          >
            <RefreshIcon />
          </button>
          <button
            type="button"
            onClick={() => setMoreOpen((open) => !open)}
            className="inline-flex items-center gap-1 rounded px-2 py-1.5 text-[16px] text-[rgba(0,0,0,0.65)] hover:bg-[#F5F5F5] hover:text-[rgba(0,0,0,0.85)]"
          >
            更多操作
            <ChevronDown size={16} aria-hidden />
          </button>
          {moreOpen ? (
            <div className="absolute top-full right-0 z-20 mt-1 min-w-[140px] rounded-md border border-[#E4E4E7] bg-white py-1 shadow-md">
              <button
                type="button"
                className="block w-full px-3 py-1.5 text-left text-[13px] text-[#314155] hover:bg-[#F4F7F9]"
                onClick={() => {
                  setMoreOpen(false)
                  window.location.reload()
                }}
              >
                刷新页面
              </button>
              <button
                type="button"
                className="block w-full px-3 py-1.5 text-left text-[13px] text-[#314155] hover:bg-[#F4F7F9]"
                onClick={() => {
                  setMoreOpen(false)
                  navigate('/')
                }}
              >
                返回首页
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* 项目动态：对齐图2「产品准入」蓝字 + 蓝下划线，字号加大 */}
      <div className="border-b border-[#E8ECF0] bg-white px-8">
        <div className="flex items-end">
          <div className="-mb-px border-b-[3px] border-[#1890FF] px-1 pb-2.5 pt-3.5 text-[18px] leading-[26px] font-medium tracking-tight text-[#1890FF]">
            项目动态
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-8 py-3">
        {canCreate ? (
          <MagentaActionButton
            label="发起项目"
            icon={<Plus size={15} aria-hidden stroke="white" />}
            onClick={() => setCreateOpen(true)}
          />
        ) : null}
        {showFlowConfig ? (
          <MagentaActionButton
            label="后台配置"
            icon={<Settings size={15} aria-hidden stroke="white" />}
            onClick={() => setFlowOpen(true)}
          />
        ) : null}

        <div className="ml-auto flex items-center">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') applySearch()
            }}
            placeholder="搜索项目…"
            aria-label="搜索项目"
            className="h-9 w-[240px] rounded-l-sm border border-r-0 border-[#D9D9D9] bg-white px-3 text-[13px] text-[#262626] outline-none placeholder:text-[#BFBFBF] focus:border-[#E20044]"
          />
          <button
            type="button"
            aria-label="搜索"
            onClick={applySearch}
            className="inline-flex size-9 items-center justify-center rounded-r-sm bg-[#E20044] text-white hover:bg-[#C4003A]"
          >
            <Search size={16} aria-hidden stroke="white" />
          </button>
        </div>
      </div>

      <CreateProjectDialog open={createOpen} onOpenChange={setCreateOpen} />
      <FlowConfigDialog open={flowOpen} onOpenChange={setFlowOpen} projects={projects} />
    </header>
  )
}
