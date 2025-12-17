import { YachtCard } from '../YachtCard/YachtCard';
import type { Yacht } from '../../types/yacht.types';
import './YachtGrid.css';

interface YachtGridProps {
  yachts: Yacht[];
  limit?: number;
}

export const YachtGrid = ({ yachts, limit }: YachtGridProps) => {
  const displayYachts = limit ? yachts.slice(0, limit) : yachts;

  return (
    <div className="yachts-grid">
      {displayYachts.map((yacht) => (
        <YachtCard key={yacht.id} yacht={yacht} />
      ))}
    </div>
  );
};
