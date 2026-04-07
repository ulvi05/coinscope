"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchModal } from "./SearchModal";

const Header = ({
  initialTrendingCoins,
}: {
  initialTrendingCoins: TrendingCoin[];
}) => {
  const pathname = usePathname();

  return (
    <header>
      <div className="main-container inner">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold cursor-pointer"
        >
          <Image src="/logo.svg" alt="CoinScope Logo" width={30} height={30} />

          <span>
            Coin<span className="italic">Scope</span>
          </span>
        </Link>

        <nav>
          <Link
            href="/"
            className={cn("nav-link", {
              "is-active": pathname === "/",
              "is-home": true,
            })}
          >
            Home
          </Link>

          <SearchModal
            key="search-modal"
            initialTrendingCoins={initialTrendingCoins}
          />
          <Link
            href="/coins"
            className={cn("nav-link", { "is-active": pathname === "/coins" })}
          >
            All Coins
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
