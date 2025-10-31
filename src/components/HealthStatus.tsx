'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/Icon';
import ButtonIcon from '@/components/ui/ButtonIcon';

type HealthCheckResult = {
  isHealthy: boolean;
  responseTime: number;
  status: number;
  statusText: string;
  message: string;
  lastChecked: string;
};

type HealthStatusProps = {
  endpoint: string;
  name: string;
  healthRoute?: string;
  method?: string;
  headers?: Record<string, string>;
  refreshInterval?: number; // in milliseconds
};

export default function HealthStatus({
  endpoint,
  name,
  healthRoute = '/health',
  method = 'GET',
  headers = {},
  refreshInterval = 60000, // Default refresh every minute
}: HealthStatusProps) {
  const [result, setResult] = useState<HealthCheckResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);

    try {
      const url = `${endpoint}${healthRoute}`;
      
      const response = await fetch('/api/proxy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url,
          method,
          headers,
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to check health');
      }

      // Determine health status - this logic might need adjustment based on your API
      const isHealthy = data.status >= 200 && data.status < 300;
      
      setResult({
        isHealthy,
        responseTime: data.responseTime,
        status: data.status,
        statusText: data.statusText,
        message: typeof data.data === 'string' ? data.data : JSON.stringify(data.data),
        lastChecked: new Date().toLocaleString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      
      setResult({
        isHealthy: false,
        responseTime: 0,
        status: 0,
        statusText: 'Error',
        message: err instanceof Error ? err.message : 'Unknown error occurred',
        lastChecked: new Date().toLocaleString(),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
    
    // Set up interval for periodic checks
    const intervalId = setInterval(checkHealth, refreshInterval);
    
    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, [endpoint, healthRoute, method, refreshInterval]);

  return (
    <div className="glass rounded-xl p-4 mb-4 card-hover">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-medium text-white">{name}</h3>
        <ButtonIcon
          icon="RefreshIcon"
          variant="outline"
          size="sm"
          onClick={checkHealth}
          disabled={loading}
        >
          Refresh
        </ButtonIcon>
      </div>
      
      <div className="text-sm text-dark-200 mb-3 truncate">
        {endpoint}{healthRoute}
      </div>
      
      {loading && !result && (
        <div className="flex items-center text-dark-100">
          <Icon name="ClockIcon" size="sm" animated className="mr-2" />
          Checking health status...
        </div>
      )}
      
      {result && (
        <div className="border-t border-dark-500/50 pt-3">
          <div className="flex items-center mb-3">
            <div className="mr-3">
              {result.isHealthy ? (
                <div className="p-0.5 bg-green-500/10 rounded-full">
                  <Icon name="CheckCircleIcon" size="md" color="text-secondary" />
                </div>
              ) : (
                <div className="p-0.5 bg-red-500/10 rounded-full">
                  <Icon name="XCircleIcon" size="md" color="text-danger" />
                </div>
              )}
            </div>
            <div>
              <div className="font-medium text-white">
                {result.isHealthy ? 'Healthy' : 'Unhealthy'}
              </div>
              <div className="text-sm text-dark-200">
                Status: {result.status} {result.statusText}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm mt-2">
            <div>
              <span className="text-dark-200">Response time:</span> <span className="text-dark-100">{result.responseTime}ms</span>
            </div>
            <div>
              <span className="text-dark-200">Last checked:</span> <span className="text-dark-100">{result.lastChecked}</span>
            </div>
          </div>
          
          {result.message && (
            <div className="mt-2 text-sm text-dark-100 overflow-auto max-h-24 bg-dark-700/70 p-2 rounded-md">
              <pre className="whitespace-pre-wrap font-mono text-xs">{result.message}</pre>
            </div>
          )}
        </div>
      )}
      
      {error && !loading && !result && (
        <div className="mt-2 p-3 bg-danger/10 border border-danger/20 rounded-md">
          <div className="flex items-start">
            <Icon name="ExclamationIcon" color="text-danger" className="mr-2 flex-shrink-0" />
            <div>
              <p className="text-danger font-medium">Error</p>
              <p className="text-sm text-dark-100">{error}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 