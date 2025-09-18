import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Trash, Edit, Save, X } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { removeApi, updateApi } from '../redux/apiSlice';

const SavedApisPage = () => {
  const dispatch = useDispatch();
  const savedApis = useSelector(state => state.api.savedApis);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingApiId, setEditingApiId] = useState(null);
  const [editedApiName, setEditedApiName] = useState('');

  const filteredApis = savedApis.filter(api =>
    (api.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     api.API?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     api.url?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const startEditing = (api) => {
    setEditingApiId(api.id);
    setEditedApiName(api.name || api.API || '');
  };

  const saveApiName = (api) => {
    dispatch(updateApi({ id: api.id, updates: { name: editedApiName } }));
    setEditingApiId(null);
  };

  const cancelEditing = () => {
    setEditingApiId(null);
    setEditedApiName('');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className="saved-apis-page container py-4">
      <h1 className="mb-4">Saved APIs</h1>

      <div className="row mb-4">
        <div className="col-md-6">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search saved APIs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => setSearchTerm('')}
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredApis.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Name</th>
                <th>URL</th>
                <th>Method</th>
                <th>Saved Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApis.map((api) => (
                <tr key={api.id}>
                  <td>
                    {editingApiId === api.id ? (
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={editedApiName}
                          onChange={(e) => setEditedApiName(e.target.value)}
                          autoFocus
                        />
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => saveApiName(api)}
                        >
                          <Save size={16} />
                        </button>
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={cancelEditing}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div className="d-flex align-items-center">
                        <span>{api.name || api.API || 'Unnamed API'}</span>
                        <button
                          className="btn btn-sm btn-link p-0 ms-2"
                          onClick={() => startEditing(api)}
                        >
                          <Edit size={14} />
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="text-truncate" style={{ maxWidth: '200px' }}>
                    {api.url || api.Link || 'N/A'}
                  </td>
                  <td>
                    {api.method ? (
                      <span className={`badge method-badge ${api.method.toLowerCase()}`}>
                        {api.method}
                      </span>
                    ) : (
                      <span className="badge bg-secondary">API</span>
                    )}
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <Clock size={14} className="me-1 text-muted" />
                      <small>{api.savedAt ? formatDate(api.savedAt) : 'Unknown'}</small>
                    </div>
                  </td>
                  <td>
                    <div className="d-flex">
                      {api.url ? (
                        <Link
                          to={`/tester?url=${encodeURIComponent(api.url)}`}
                          className="btn btn-sm btn-primary me-2"
                        >
                          Test
                        </Link>
                      ) : api.Link ? (
                        <Link
                          to={`/tester?url=${encodeURIComponent(api.Link)}`}
                          className="btn btn-sm btn-primary me-2"
                        >
                          Test
                        </Link>
                      ) : null}
                      {(api.url || api.Link) && (
                        <a
                          href={api.url || api.Link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline-secondary me-2"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => dispatch(removeApi(api.id))}
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-5">
          {searchTerm ? (
            <div>
              <p>No saved APIs match your search.</p>
              <button
                className="btn btn-outline-primary"
                onClick={() => setSearchTerm('')}
              >
                Clear search
              </button>
            </div>
          ) : (
            <div>
              <p className="mb-3">You don't have any saved APIs yet.</p>
              <p>Find and test APIs, then save them for easy access later.</p>
              <div className="mt-3">
                <Link to="/search" className="btn btn-primary me-3">
                  Search APIs
                </Link>
                <Link to="/tester" className="btn btn-outline-primary">
                  Test an API
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SavedApisPage;