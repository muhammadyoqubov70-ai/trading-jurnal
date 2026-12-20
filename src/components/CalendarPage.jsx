import TradingViewWidget from "./TradingViewWidget";

const config = {
  colorTheme: "dark",
  isTransparent: true,
  width: "100%",
  height: "600",
  locale: "ru",
  importanceFilter: "-1,0,1",
};

export default function CalendarPage() {
  return (
    <>
      <p>Iqtisodiy kalendar: bozorga ta'sir qiladigan muhim voqealar.</p>
      <TradingViewWidget script="embed-widget-events.js" config={config} />
    </>
  );
}
