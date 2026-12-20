import TradingViewWidget from "./TradingViewWidget";

const config = {
  feedMode: "all_symbols",
  colorTheme: "dark",
  isTransparent: true,
  displayMode: "regular",
  width: "100%",
  height: "600",
  locale: "ru",
};

export default function NewsPage() {
  return (
    <>
      <p>Bozor yangiliklari.</p>
      <TradingViewWidget script="embed-widget-timeline.js" config={config} />
    </>
  );
}
