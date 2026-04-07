import Image from "next/image";
import { CommandItem } from "./ui/command";
import { cn, formatPercentage } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

export const SearchItem = ({
  coin,
  onSelect,
  isActiveName,
  change: externalChange, // ✅ yeni prop
}: SearchItemProps & { change?: number | null }) => {
  // Trending coin için kendi datasından al, search coin için dışarıdan gelen prop'u kullan
  const change =
    externalChange !== undefined
      ? externalChange
      : ((coin as TrendingCoin["item"]).data?.price_change_percentage_24h.usd ??
        null);

  return (
    <CommandItem
      value={coin.id}
      onSelect={() => onSelect(coin.id)}
      className="search-item [&>svg.lucide-check]:hidden"
    >
      <div className="coin-info">
        <Image src={coin.thumb} alt={coin.name} width={40} height={40} />
        <div>
          <p className={cn("font-bold", isActiveName && "text-white")}>
            {coin.name}
          </p>
          <p className="coin-symbol">{coin.symbol}</p>
        </div>
      </div>

      {/* ✅ null ise hiç gösterme */}
      {change !== null && (
        <div
          className={cn("coin-change", {
            "text-green-500": change > 0,
            "text-red-500": change < 0,
          })}
        >
          {change > 0 ? (
            <TrendingUp size={14} className="text-green-500" />
          ) : (
            <TrendingDown size={14} className="text-red-500" />
          )}
          <span>{formatPercentage(Math.abs(change))}</span>
        </div>
      )}
    </CommandItem>
  );
};
