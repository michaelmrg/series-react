import { platform, series } from "./data/series.js";
import Header from './components/Header.jsx';
import SeriesCard from "./components/SeriesCard.jsx";

function App() {
  return (
    <>
    <Header platform={platform} count={series.length}/>
    <SeriesCard
      title="Haifa Night"
      genre="Drama"
      startYear={2019}
      creator={series[0].creator.name}
      ended={true}
      nextYear={null}
       seasons={series[0].seasons}
    />
    </>
  )

}

export default App;