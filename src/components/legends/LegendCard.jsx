import { useState } from "react";

const LegendCard = ({ legend }) => {
  const [show, setShow] = useState(false);

  return (
    <div className="col" key={legend.id}>
      <div
        className="card player-card"
        role="button"
        onClick={() => setShow(!show)}
      >
        {!show ? (
          <img src={legend.img} alt={legend.name} className="card-img-top" />
        ) : (
          <>
            <div className="card-header">
              <h5 className="card-title">{legend.name}</h5>
            </div>

            <ul className="mx-auto">
              {legend.statistics.map((item, index) => (
                <li key={index} className="list-unstyled h5 text-start">
                  ⚽ {item}
                </li>
              ))}
            </ul>

            <span>{legend.official_career}</span>
          </>
        )}
      </div>
    </div>
  );
};

export default LegendCard;
