import EpisodeItem from "./EpisodeItem.jsx";

function SeasonList({ seasons }) {
  const hasSeasons = seasons.length > 0;

  return (
    <div className="season-list">
      {!hasSeasons && <p className="empty">לסדרה הזאת עוד אין פרקים</p>}
      {hasSeasons &&
        seasons.map((season) => (
          <div className="season" key={season.number}>
            <h3 className="season__title">
              עונה {season.number} · {season.episodes.length} פרקים
            </h3>
            <ul className="episode-list">
              {season.episodes.map((episode) => (
                <EpisodeItem
                  key={episode.id ?? `${season.number}-${episode.title}`}
                  title={episode.title}
                  rating={episode.rating}
                  duration={episode.duration}
                />
              ))}
            </ul>
          </div>
        ))}
    </div>
  );
}

export default SeasonList;
