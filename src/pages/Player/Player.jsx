import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';

const Player = () => {
  const { id } = useParams();
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${process.env.REACT_APP_TMDB_KEY}`
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          setApiData(res.results[0]);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="Back" onClick={() => navigate(-1)} />

      {loading ? (
        <p>Loading trailer...</p>
      ) : apiData ? (
        <>
          <div className="video-container">
            <iframe
              src={`https://www.youtube.com/embed/${apiData.key}`}
              title={apiData.name || 'Trailer'}
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
          <div className="player-info">
            <p>{apiData.published_at ? apiData.published_at.slice(0, 10) : ""}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>
          </div>
        </>
      ) : (
        <p>No trailer available</p>
      )}
    </div>
  );
};

export default Player;
