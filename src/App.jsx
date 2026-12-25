import { platform, series } from "./data/series.js";
import Header from './components/Header.jsx';
import SeriesCard from "./components/SeriesCard.jsx";

function App() {
  return (
    <>
    <Header platform={platform} count={series.length}/>
    
    </>
  )

}

export default App;