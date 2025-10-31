'use client';

import HealthStatus from '../../components/HealthStatus';
import Icon from '../../components/ui/Icon';

export default function HealthDemoPage() {
  return (
    <div className="container mx-auto px-4 py-6 animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-block mb-3 px-4 py-1.5 rounded-full bg-dark-600/80 border border-dark-500 text-primary text-sm">
          <span className="flex items-center">
            <Icon name="ChartBarIcon" size="xs" className="mr-1.5" />
            Live monitoring
          </span>
        </div>
        <h1 className="text-3xl font-bold mb-4 text-gradient">API Health Status Dashboard</h1>
        <p className="text-dark-100 max-w-2xl mx-auto">
          Monitor the health and response times of your critical APIs in real-time.
          <span className="block mt-2 text-dark-200 text-sm">All endpoints refresh automatically every minute.</span>
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <HealthStatus
          name="GitHub API"
          endpoint="https://api.github.com"
          healthRoute="/"
        />
        
        <HealthStatus
          name="JSONPlaceholder API"
          endpoint="https://jsonplaceholder.typicode.com"
          healthRoute="/todos/1"
        />
        
        <HealthStatus
          name="Random Dog API"
          endpoint="https://dog.ceo"
          healthRoute="/api/breeds/image/random"
        />
        
        <HealthStatus
          name="Non-existent API"
          endpoint="https://api.nonexistent-service.com"
          healthRoute="/health"
        />
      </div>
    </div>
  );
} 