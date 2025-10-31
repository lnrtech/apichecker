"use client";

import { useState, useEffect } from 'react';
import { httpMethods, sampleRequests } from '@/constants';
import Icon from '@/components/ui/Icon';
import ButtonIcon from '@/components/ui/ButtonIcon';

interface RequestData {
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string;
}

interface SavedRequest extends RequestData {
  id: number;
  name: string;
}

interface ResponseData {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: unknown;
  time: number;
  error?: string;
}

const ApiRequestForm = () => {
  const [request, setRequest] = useState<RequestData>({
    url: '',
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: ''
  });
  
  const [headerInputs, setHeaderInputs] = useState<{key: string, value: string}[]>([
    { key: 'Content-Type', value: 'application/json' }
  ]);
  
  const [response, setResponse] = useState<ResponseData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [savedRequests, setSavedRequests] = useState<SavedRequest[]>([]);
  const [useProxy, setUseProxy] = useState(true);

  // Load saved requests from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('savedRequests');
    if (saved) {
      try {
        setSavedRequests(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved requests', e);
        // Use sample requests as fallback
        setSavedRequests(sampleRequests as SavedRequest[]);
      }
    } else {
      // Use sample requests if no saved requests exist
      setSavedRequests(sampleRequests as SavedRequest[]);
    }
  }, []);

  // Update headers object when header inputs change
  useEffect(() => {
    const headersObj: Record<string, string> = {};
    headerInputs.forEach(h => {
      if (h.key.trim() && h.value.trim()) {
        headersObj[h.key.trim()] = h.value.trim();
      }
    });
    setRequest(prev => ({ ...prev, headers: headersObj }));
  }, [headerInputs]);

  const handleHeaderChange = (index: number, field: 'key' | 'value', value: string) => {
    const newHeaders = [...headerInputs];
    newHeaders[index][field] = value;
    setHeaderInputs(newHeaders);
  };

  const addHeaderRow = () => {
    setHeaderInputs([...headerInputs, { key: '', value: '' }]);
  };

  const removeHeaderRow = (index: number) => {
    if (headerInputs.length > 1) {
      const newHeaders = headerInputs.filter((_, i) => i !== index);
      setHeaderInputs(newHeaders);
    }
  };

  const handleRequestChange = (field: keyof RequestData, value: string) => {
    setRequest(prev => ({ ...prev, [field]: value }));
  };

  const loadSavedRequest = (savedRequest: SavedRequest) => {
    setRequest({
      url: savedRequest.url,
      method: savedRequest.method,
      headers: savedRequest.headers,
      body: savedRequest.body
    });
    
    // Update header inputs to match the loaded request
    const headersList = Object.entries(savedRequest.headers || {}).map(([key, value]) => ({
      key,
      value: value
    }));
    
    if (headersList.length === 0) {
      setHeaderInputs([{ key: '', value: '' }]);
    } else {
      setHeaderInputs(headersList);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResponse(null);
    
    const startTime = performance.now();
    
    try {
      let responseData;
      
      if (useProxy) {
        // Use our proxy API route to avoid CORS issues
        const proxyResponse = await fetch('/api/proxy', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(request)
        });
        
        responseData = await proxyResponse.json();
        
        const endTime = performance.now();
        
        if (proxyResponse.ok) {
          setResponse({
            ...responseData,
            time: Math.round(endTime - startTime)
          });
        } else {
          setResponse({
            status: proxyResponse.status,
            statusText: proxyResponse.statusText,
            headers: {},
            data: null,
            time: Math.round(endTime - startTime),
            error: responseData.error || 'Proxy error'
          });
        }
      } else {
        // Direct browser request (may face CORS issues)
        const options: RequestInit = {
          method: request.method,
          headers: request.headers,
        };
        
        if (request.method !== 'GET' && request.method !== 'HEAD' && request.body) {
          options.body = request.body;
        }
        
        const res = await fetch(request.url, options);
        const endTime = performance.now();
        
        // Try to parse as JSON first
        let data;
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          data = await res.json();
        } else {
          data = await res.text();
        }
        
        // Convert headers to object
        const headersObj: Record<string, string> = {};
        res.headers.forEach((value, key) => {
          headersObj[key] = value;
        });
        
        setResponse({
          status: res.status,
          statusText: res.statusText,
          headers: headersObj,
          data,
          time: Math.round(endTime - startTime)
        });
      }
    } catch (error) {
      const endTime = performance.now();
      setResponse({
        status: 0,
        statusText: 'Error',
        headers: {},
        data: null,
        time: Math.round(endTime - startTime),
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const saveCurrentRequest = () => {
    const name = prompt('Enter a name for this request:');
    if (name) {
      const newSavedRequest: SavedRequest = {
        id: Date.now(),
        name,
        ...request
      };
      
      const updatedSavedRequests = [...savedRequests, newSavedRequest];
      setSavedRequests(updatedSavedRequests);
      localStorage.setItem('savedRequests', JSON.stringify(updatedSavedRequests));
    }
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'text-secondary';
    if (status >= 300 && status < 400) return 'text-warning';
    if (status >= 400 || status === 0) return 'text-danger';
    return 'text-primary';
  };

  return (
    <div className="grid md:grid-cols-5 gap-6">
      {/* Saved Requests Sidebar */}
      <div className="md:col-span-1">
        <div className="glass p-4 rounded-xl card-hover sticky top-24">
          <h2 className="text-lg font-bold mb-4 flex items-center">
            <Icon name="BookmarkIcon" className="mr-2" color="text-primary" />
            Saved Requests
          </h2>
          
          {savedRequests.length === 0 ? (
            <div className="text-dark-200 text-sm">No saved requests yet</div>
          ) : (
            <ul className="space-y-2">
              {savedRequests.map((saved) => (
                <li key={saved.id}>
                  <button
                    onClick={() => loadSavedRequest(saved)}
                    className="w-full text-left p-2 rounded hover:bg-dark-500/70 truncate transition-colors"
                  >
                    <span className="font-medium text-dark-100">{saved.name}</span>
                    <span className="block text-xs text-dark-300 truncate">{saved.url}</span>
                    <span className="inline-block px-2 py-1 text-xs rounded bg-dark-500 text-dark-200 mt-1">
                      {saved.method}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      
      {/* Request Form and Response Area */}
      <div className="md:col-span-4">
        <form onSubmit={handleSubmit} className="glass p-6 rounded-xl card-hover mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full md:w-3/4">
              <label htmlFor="url" className="block text-sm font-medium text-dark-100 mb-1">
                URL
              </label>
              <input
                type="url"
                id="url"
                required
                value={request.url}
                onChange={(e) => handleRequestChange('url', e.target.value)}
                placeholder="https://api.example.com/endpoint"
                className="w-full input"
              />
            </div>
            <div className="w-full md:w-1/4">
              <label htmlFor="method" className="block text-sm font-medium text-dark-100 mb-1">
                Method
              </label>
              <select
                id="method"
                value={request.method}
                onChange={(e) => handleRequestChange('method', e.target.value)}
                className="w-full input bg-dark-700 text-dark-50"
              >
                {httpMethods.map(method => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-dark-100">Headers</label>
              <button
                type="button"
                onClick={addHeaderRow}
                className="text-xs bg-dark-500 hover:bg-dark-600 px-2 py-1 rounded transition-colors"
              >
                + Add Header
              </button>
            </div>
            {headerInputs.map((header, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={header.key}
                  onChange={(e) => handleHeaderChange(index, 'key', e.target.value)}
                  placeholder="Header name"
                  className="w-1/3 input"
                />
                <input
                  type="text"
                  value={header.value}
                  onChange={(e) => handleHeaderChange(index, 'value', e.target.value)}
                  placeholder="Value"
                  className="w-2/3 input"
                />
                {headerInputs.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeHeaderRow(index)}
                    className="text-danger hover:text-red-700 transition-colors"
                    title="Remove header"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          
          {(request.method === 'POST' || request.method === 'PUT' || request.method === 'PATCH') && (
            <div className="mb-4">
              <label htmlFor="body" className="block text-sm font-medium text-dark-100 mb-2">
                Request Body
              </label>
              <textarea
                id="body"
                value={request.body}
                onChange={(e) => handleRequestChange('body', e.target.value)}
                rows={5}
                placeholder='{"key": "value"}'
                className="w-full input font-mono text-sm"
              ></textarea>
            </div>
          )}
          
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="useProxy"
              checked={useProxy}
              onChange={(e) => setUseProxy(e.target.checked)}
              className="h-4 w-4 text-primary bg-dark-700 border-dark-400 rounded"
            />
            <label htmlFor="useProxy" className="ml-2 block text-sm text-dark-100">
              Use server proxy (recommended to avoid CORS issues)
            </label>
          </div>
          
          <div className="flex justify-between mt-6">
            <ButtonIcon
              type="submit"
              disabled={isLoading}
              variant="primary"
              icon="PaperAirplaneIcon"
            >
              {isLoading ? 'Sending...' : 'Send Request'}
            </ButtonIcon>
            
            <ButtonIcon
              type="button"
              onClick={saveCurrentRequest}
              variant="outline"
              icon="BookmarkIcon"
            >
              Save Request
            </ButtonIcon>
          </div>
        </form>
        
        {/* Response Area */}
        {response && (
          <div className="glass p-6 rounded-xl card-hover animate-fade-in">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold flex items-center">
                <Icon name="ServerIcon" className="mr-2" color="text-primary" />
                Response
              </h2>
              <div className="flex items-center gap-4">
                <span className="text-dark-200 text-sm">{response.time}ms</span>
                <span className={`text-lg font-bold ${getStatusColor(response.status)}`}>
                  {response.status} {response.statusText}
                </span>
              </div>
            </div>
            
            {response.error ? (
              <div className="p-4 bg-danger/10 border border-danger/20 rounded-lg text-dark-100">
                <p className="font-medium text-danger mb-1">Error</p>
                <p>{response.error}</p>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-dark-100 mb-2">Response Headers</h3>
                  <div className="bg-dark-700/70 p-3 rounded-lg max-h-40 overflow-y-auto text-dark-100">
                    {Object.entries(response.headers).map(([key, value]) => (
                      <div key={key} className="text-sm">
                        <span className="font-medium text-primary">{key}:</span> <span className="text-dark-200">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-dark-100 mb-2">Response Body</h3>
                  <pre className="bg-dark-700/70 p-3 rounded-lg overflow-x-auto text-sm max-h-96 overflow-y-auto text-dark-100 font-mono">
                    {typeof response.data === 'object' && response.data !== null
                      ? JSON.stringify(response.data, null, 2) 
                      : String(response.data)}
                  </pre>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApiRequestForm; 