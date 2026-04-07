import HeaderClient from "./Header";
import { getTrendingCoins } from "@/lib/coingecko.actions";

const Header = async () => {
  const trendingCoins = await getTrendingCoins();
  return <HeaderClient initialTrendingCoins={trendingCoins} />;
};

export default Header;
