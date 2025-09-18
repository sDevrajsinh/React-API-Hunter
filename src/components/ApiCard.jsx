import React from 'react';
import { ExternalLink, Key, Shield, BookmarkPlus, BookmarkCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { saveApi, removeApi, addBrowsedApi } from '../redux/apiSlice';

const ApiCard = ({ api }) => {
  const dispatch = useDispatch();
  const savedApis = useSelector(state => state.api.savedApis);
  const isSaved = savedApis.some(savedApi => savedApi.API === api.API);

  const handleSaveToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSaved) {
      const apiToRemove = savedApis.find(savedApi => savedApi.API === api.API);
      if (apiToRemove) dispatch(removeApi(apiToRemove.id));
    } else {
      dispatch(saveApi({ ...api, id: Math.random().toString(36).substr(2, 9) }));
    }
  };

  const handleClick = () => {
    dispatch(addBrowsedApi(api));
  };

  return (
    <div className="api-card card h-100" onClick={handleClick}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <small className="text-muted">{api.Source}</small>
          <button
            className="btn btn-sm text-primary bg-transparent border-0"
            onClick={handleSaveToggle}
            title={isSaved ? 'Remove from saved APIs' : 'Save this API'}
          >
            {isSaved ? (
              <BookmarkCheck size={18} color="#0d6efd" />
            ) : (
              <BookmarkPlus size={18} />
            )}
          </button>
        </div>

        <h5 className="card-title mb-1">{api.API}</h5>
        <p className="card-text text-muted small mb-3">{api.Description}</p>

        <div className="api-meta mb-3">
          <div className="d-flex gap-2 mb-2 flex-wrap">
            {api.Auth && api.Auth !== 'None' && (
              <span className="badge bg-light text-dark d-flex align-items-center">
                <Key size={12} className="me-1" /> {api.Auth}
              </span>
            )}
            <span className="badge bg-light text-dark d-flex align-items-center">
              <Shield size={12} className="me-1" /> {api.HTTPS ? 'HTTPS' : 'HTTP'}
            </span>
            {api.Cors && api.Cors !== 'unknown' && (
              <span className="badge bg-light text-dark">
                CORS: {api.Cors}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="card-footer bg-transparent border-top-0">
        <div className="d-flex justify-content-between">
          <a
            href={api.Link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-secondary d-flex align-items-center"
          >
            <span>Docs</span>
            <ExternalLink size={14} className="ms-1" />
          </a>
          <Link
            to={`/tester?url=${encodeURIComponent(api.Link)}`}
            className="btn btn-sm btn-primary"
          >
            Test API
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ApiCard;