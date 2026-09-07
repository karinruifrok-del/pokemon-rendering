import { StatRowCss } from '@/features/pokemonDetail/pokemonDetail.styles';

export default function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <StatRowCss>
      <span>{label}</span>
      <span>{value}</span>
    </StatRowCss>
  );
}
