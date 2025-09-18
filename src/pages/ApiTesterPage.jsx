import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Play, Plus, Trash, Copy, Save, ChevronDown, ChevronUp } from 'lucide-react';
import { testApiRequest } from '../services/apiService';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { monokai } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { useSelector, useDispatch } from 'react-redux';
import { saveApi, saveTestConfiguration, removeTestConfiguration } from '../redux/apiSlice';

const ApiTesterPage = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialUrl = queryParams.get('url') || '';

  const [url, setUrl] = useState(initialUrl);
  const [method, setMethod] = useState('GET');
  const [headers, setHeaders] = useState([{ key: '', value: '' }]);
  const [body, setBody] = useState('');
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [headerFormat, setHeaderFormat] = useState('form');
  const [requestName, setRequestName] = useState('');
  const [showPresets, setShowPresets] = useState(false);
  const dispatch = useDispatch();
  const testConfigurations = useSelector(state => state.api.testConfigurations);

  const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS', 'HEAD'];

  const addHeader = () => {
    setHeaders([...headers, { key: '', value: '' }]);
  };

  const removeHeader = (index) => {
    const newHeaders = [...headers];
    newHeaders.splice(index, 1);
    setHeaders(newHeaders);
  };

  const updateHeader = (index, field, value) => {
    const newHeaders = [...headers];
    newHeaders[index][field] = value;
    setHeaders(newHeaders);
  };

  const parseJsonHeaders = (jsonStr) => {
    try {
      const jsonObj = JSON.parse(jsonStr);
      const newHeaders = Object.entries(jsonObj).map(([key, value]) => ({
        key,
        value: typeof value === 'string' ? value : JSON.stringify(value),
      }));
      setHeaders(newHeaders);
      return true;
    } catch (error) {
      setError('Invalid JSON format for headers');
      return false;
    }
  };

  const headersToObject = () => {
    const headersObj = {};
    headers.forEach(({ key, value }) => {
      if (key.trim() !== '') {
        headersObj[key] = value;
      }
    });
    return headersObj;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!url.trim()) {
      setError('URL is required');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResponse(null);

    try {
      const headersObj = headersToObject();
      let bodyData = null;
      if (method !== 'GET' && method !== 'HEAD' && body.trim()) {
        try {
          bodyData = body.startsWith('{') ? JSON.parse(body) : body;
        } catch (parseError) {
          setError('Invalid JSON format for request body');
          setIsLoading(false);
          return;
        }
      }

      const result = await testApiRequest(url, method, headersObj, bodyData);

      if (result.error) {
        setError(result.message);
      }

      setResponse(result);
    } catch (error) {
      setError(error.message || 'An unexpected error occurred while testing the API');
    } finally {
      setIsLoading(false);
    }
  };

  const formatResponse = (response) => {
    if (!response) return '';

    try {
      if (typeof response === 'object') {
        return JSON.stringify(response, null, 2);
      }
      return response.toString();
    } catch (error) {
      return response.toString();
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(
      () => {
        const copyBtn = document.getElementById('copyBtn');
        if (copyBtn) {
          const originalText = copyBtn.innerHTML;
          copyBtn.innerHTML = '<span>Copied!</span>';
          setTimeout(() => {
            copyBtn.innerHTML = originalText;
          }, 2000);
        }
      },
      (err) => {
        console.error('Could not copy text: ', err);
      }
    );
  };

  const saveRequest = () => {
    if (!url.trim()) {
      setError('URL is required to save a request');
      return;
    }

    const name = requestName.trim() || `${method} ${url.split('/').pop()}`;

    const requestData = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      url,
      method,
      headers: headers.filter(h => h.key.trim() !== ''),
      body: body.trim() || null,
      savedAt: new Date().toISOString(),
    };

    dispatch(saveApi(requestData));
    setRequestName('');

    const saveBtn = document.getElementById('saveRequestBtn');
    if (saveBtn) {
      const originalText = saveBtn.innerHTML;
      saveBtn.innerHTML = '<span>Saved!</span>';
      setTimeout(() => {
        saveBtn.innerHTML = originalText;
      }, 2000);
    }
  };

  const saveTestConfig = () => {
    if (!url.trim()) {
      setError('URL is required to save a test configuration');
      return;
    }

    const configName = requestName.trim() || `${method} ${url.split('/').pop()}`;
    const configData = {
      id: Math.random().toString(36).substr(2, 9),
      name: configName,
      url,
      method,
      headers: headers.filter(h => h.key.trim() !== ''),
      body: body.trim() || null,
    };

    dispatch(saveTestConfiguration(configData));
    setRequestName('');
  };

  const loadTestConfig = (config) => {
    setUrl(config.url);
    setMethod(config.method);
    setHeaders(config.headers.length > 0 ? config.headers : [{ key: '', value: '' }]);
    setBody(config.body || '');
    setShowPresets(false);
  };

  const deleteTestConfig = (id) => {
    dispatch(removeTestConfiguration(id));
  };

  return (
    <div className="api-tester-page container py-4">
      <h1 className="mb-4">API Tester</h1>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      <div className="row">
        <div className="col-lg-6 mb-4">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Request</h5>
              <div className="d-flex">
                <div className="input-group input-group-sm me-2" style={{ width: '200px' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Request name (optional)"
                    value={requestName}
                    onChange={(e) => setRequestName(e.target.value)}
                  />
                </div>
                <button
                  id="saveRequestBtn"
                  className="btn btn-sm btn-outline-primary d-flex align-items-center me-2"
                  onClick={saveRequest}
                >
                  <Save size={14} className="me-1" />
                  <span>Save API</span>
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                  onClick={saveTestConfig}
                >
                  <Save size={14} className="me-1" />
                  <span>Save Config</span>
                </button>
              </div>
            </div>
            <div className="card-body">
              {testConfigurations.length > 0 && (
                <div className="mb-3">
                  <button
                    className="btn btn-link p-0 d-flex align-items-center"
                    onClick={() => setShowPresets(!showPresets)}
                  >
                    {showPresets ? (
                      <>
                        <ChevronUp size={16} className="me-1" />
                        <span>Hide Saved Configurations</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown size={16} className="me-1" />
                        <span>Show Saved Configurations</span>
                      </>
                    )}
                  </button>
                  {showPresets && (
                    <div className="mt-2">
                      {testConfigurations.map((config) => (
                        <div
                          key={config.id}
                          className="d-flex justify-content-between align-items-center p-2 bg-light rounded mb-2"
                        >
                          <span
                            className="text-primary cursor-pointer"
                            onClick={() => loadTestConfig(config)}
                          >
                            {config.name}
                          </span>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteTestConfig(config.id)}
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <div className="input-group">
                    <select
                      className="form-select flex-grow-0 w-auto"
                      value={method}
                      onChange={(e) => setMethod(e.target.value)}
                    >
                      {methods.map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter API URL (e.g., https://api.example.com/data)"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label className="form-label mb-0">Headers</label>
                    <div className="btn-group btn-group-sm">
                      <button
                        type="button"
                        className={`btn ${headerFormat === 'form' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setHeaderFormat('form')}
                      >
                        Form
                      </button>
                      <button
                        type="button"
                        className={`btn ${headerFormat === 'json' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setHeaderFormat('json')}
                      >
                        JSON
                      </button>
                    </div>
                  </div>

                  {headerFormat === 'form' ? (
                    <div className="headers-form">
                      {headers.map((header, index) => (
                        <div className="input-group mb-2 header-input" key={index}>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Header name"
                            value={header.key}
                            onChange={(e) => updateHeader(index, 'key', e.target.value)}
                          />
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Value"
                            value={header.value}
                            onChange={(e) => updateHeader(index, 'value', e.target.value)}
                          />
                          <button
                            type="button"
                            className="btn btn-outline-danger"
                            onClick={() => removeHeader(index)}
                          >
                            <Trash size={16} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={addHeader}
                      >
                        <Plus size={16} className="me-1" />
                        <span>Add Header</span>
                      </button>
                    </div>
                  ) : (
                    <div className="headers-json">
                      <textarea
                        className="form-control font-monospace"
                        rows="5"
                        placeholder={`{\n  "Content-Type": "application/json",\n  "Authorization": "Bearer YOUR_TOKEN"\n}`}
                        onChange={(e) => parseJsonHeaders(e.target.value)}
                        defaultValue={JSON.stringify(headersToObject(), null, 2)}
                      ></textarea>
                    </div>
                  )}
                </div>

                {method !== 'GET' && method !== 'HEAD' && (
                  <div className="mb-3">
                    <label className="form-label">Request Body</label>
                    <textarea
                      className="form-control font-monospace"
                      rows="5"
                      placeholder={`{\n  "key": "value"\n}`}
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                    ></textarea>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary d-flex align-items-center"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Play size={18} className="me-2" />
                      <span>Send Request</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Response</h5>
              {response && (
                <div className="d-flex align-items-center">
                  <span className="badge bg-secondary me-2">
                    {response.responseTime ? `${response.responseTime}ms` : 'N/A'}
                  </span>
                  <button
                    id="copyBtn"
                    className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                    onClick={() => copyToClipboard(formatResponse(response.data))}
                  >
                    <Copy size={14} className="me-1" />
                    <span>Copy</span>
                  </button>
                </div>
              )}
            </div>
            <div className="card-body">
              {isLoading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Waiting for response...</p>
                </div>
              ) : response ? (
                <div className="response-data">
                  <div className="d-flex mb-3">
                    <div className="me-3">
                      <span className="text-muted">Status:</span>
                      <span className={`ms-2 badge ${response.status >= 200 && response.status < 300 ? 'bg-success' : 'bg-danger'}`}>
                        {response.status} {response.statusText}
                      </span>
                    </div>
                  </div>

                  {response.headers && (
                    <div className="mb-3">
                      <h6 className="mb-2">Headers</h6>
                      <div className="response-headers small bg-light p-2 rounded" style={{ maxHeight: '150px', overflow: 'auto' }}>
                        {Object.entries(response.headers).map(([key, value]) => (
                          <div key={key} className="mb-1">
                            <strong>{key}:</strong> {value}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h6 className="mb-2">Body</h6>
                    <div className="response-body">
                      <SyntaxHighlighter
                        language="json"
                        style={monokai}
                        className="rounded"
                        wrapLines={true}
                        customStyle={{ maxHeight: '400px' }}
                      >
                        {formatResponse(response.data)}
                      </SyntaxHighlighter>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted py-5">
                  <p>Send a request to see the response here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiTesterPage;