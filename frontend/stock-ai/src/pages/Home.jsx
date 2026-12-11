
import PageHeader from "../components/overview/PageHeader.jsx";
import TickerStrip from "../components/overview/TickerStrip.jsx";
import StatCards from "../components/overview/StatCards.jsx";
import NepseChart from "../components/overview/NepseChart.jsx";
import GainersLosers from "../components/overview/GainersLosers.jsx";
import MarketBreadth from "../components/overview/MarketBreadth.jsx";
import Heatmap from "../components/overview/Heatmap.jsx";
import SectorPerformance from "../components/overview/SectorPerformance.jsx";
import LatestNews from "../components/overview/LatestNews.jsx";
import IpoUpdates from "../components/overview/IpoUpdates.jsx";
import TrendingStocks from "../components/overview/TrendingStocks.jsx";
import AIAssistant from "../components/AIAssistant.jsx";

export default function Home() {
  return (
    <>
      <PageHeader />
      <TickerStrip />
      <StatCards />

      <section className="chart-row">
        <NepseChart />
        <div className="side-col">
          <GainersLosers />
          <MarketBreadth />
        </div>
      </section>

      <section className="grid-2">
        <Heatmap />
        <SectorPerformance />
      </section>

      <section className="grid-2">
        <LatestNews />
        <IpoUpdates />
      </section>

      <TrendingStocks />

      <AIAssistant />
    </>
  );
}
