import { useConcept05 } from '@/concepts/concept05/Concept05Provider'
import { sharesStevenPortfolio } from '@/concepts/concept05/roleJourney/permissions'
import { TooltipProvider } from '@/components/ui/tooltip'
import { HomePortfolioActiveView } from './HomePortfolioViews'
import { DemandOwnerEmptyPortfolio } from './DemandOwnerEmptyState'

export function LayoutAPortfolio() {
  const { projects, filteredProjects, query, region, setQuery, setRegion } = useConcept05()

  const demandEmpty = sharesStevenPortfolio() && projects.length === 0
  if (demandEmpty) {
    return <DemandOwnerEmptyPortfolio />
  }

  const filteredZero = projects.length > 0 && filteredProjects.length === 0

  const clearFilters = () => {
    setQuery('')
    setRegion('全部')
  }

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col">
      <TooltipProvider delayDuration={120} skipDelayDuration={80}>
        <div className="relative flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-[#E4E4E7] bg-white px-3 pt-1.5 pb-0.5">
          {filteredZero ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-10 text-center">
              <p className="text-[13px] font-medium text-[#3F3F46]">没有符合条件的项目</p>
              <p className="text-[12px] text-[#A1A1AA]">
                {[query && `搜索「${query}」`, region !== '全部' && region]
                  .filter(Boolean)
                  .join(' · ') || '请调整筛选条件'}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-1 text-[12px] text-[#52525B] underline-offset-2 hover:underline"
              >
                清除筛选
              </button>
            </div>
          ) : (
            <HomePortfolioActiveView view="lifecycle" />
          )}
        </div>
      </TooltipProvider>
    </section>
  )
}
