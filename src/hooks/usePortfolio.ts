import portfolioData from '../data/portfolio.json';
import type { PortfolioData } from '../types/portfolio';

/**
 * Typed hook that provides access to all portfolio data.
 * All content is sourced from `src/data/portfolio.json` —
 * no hardcoded profile/experience/project content in components.
 */
export function usePortfolio(): PortfolioData {
  return portfolioData as PortfolioData;
}
