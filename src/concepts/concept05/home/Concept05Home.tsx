import { ContextDetailDrawer } from './layoutA/ContextDetailDrawer'
import { LayoutAProvider } from './layoutA/LayoutAContext'
import { LayoutAPortfolio } from './layoutA/LayoutAPortfolio'
import { Concept05Header } from './Concept05Header'
import { Concept05HomeNavProvider } from './Concept05HomeNavContext'

/** Concept 05 home — 列表页签工具栏 + 项目全景. */
export function Concept05Home() {
  return (
    <Concept05HomeNavProvider>
      <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
        <Concept05Header />
        <LayoutAProvider>
          <div className="flex h-full min-h-0 flex-1 flex-col bg-[#F8F9FA] px-8 pt-3 pb-5">
            <LayoutAPortfolio />
          </div>
          <ContextDetailDrawer />
        </LayoutAProvider>
      </div>
    </Concept05HomeNavProvider>
  )
}
