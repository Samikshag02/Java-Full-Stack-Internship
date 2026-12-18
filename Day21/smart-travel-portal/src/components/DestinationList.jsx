import DestinationCard from "./DestinationCard";

function DestinationList({
  destinations,
  isFavorite,
  onToggleFavorite
}) {

  return (

    <div className="destination-grid">

      {destinations.map((destination) => (

        <DestinationCard

          key={destination.id}

          destination={destination}

          isFavorite={isFavorite(destination.id)}

          onToggleFavorite={onToggleFavorite}

        />

      ))}

    </div>

  );
}

export default DestinationList;