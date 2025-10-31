import { Metadata } from 'next';
import ApiRequestForm from '../components/ApiRequestForm';
import Icon from '../components/ui/Icon';

export const metadata: Metadata = {
  title: 'API Health Checker | Test Your APIs',
  description: 'A simple tool to check the health and response of your APIs',
};

export default function Home() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-block mb-3 px-4 py-1.5 rounded-full bg-dark-600/80 border border-dark-500 text-primary text-sm">
          <span className="flex items-center">
            <Icon name="LightningBoltIcon" size="xs" className="mr-1.5" />
            Simple yet powerful API testing
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-indigo to-accent-blue">
          API Health Checker
        </h1>
        <p className="text-dark-100 max-w-2xl mx-auto text-lg">
          Test your API endpoints, visualize responses, and save requests for later.
          <span className="block mt-2 text-dark-200 text-base">A modern browser-based alternative to Postman or Insomnia.</span>
        </p>
      </div>
      
      {/* Features section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <FeatureCard 
          icon="LightningBoltIcon" 
          title="Fast & Easy" 
          description="Quick API testing without any installations or complicated setups"
        />
        <FeatureCard 
          icon="CloudIcon" 
          title="Save Requests" 
          description="Store your API requests locally to reuse them anytime"
        />
        <FeatureCard 
          icon="ShieldCheckIcon" 
          title="Secure" 
          description="All requests run through our proxy to avoid CORS issues" 
        />
      </div>
      
      <ApiRequestForm />
      
      <div className="glass p-4 rounded-lg text-sm text-dark-100 mt-8">
        <div className="flex items-start">
          <div className="mr-3 mt-1">
            <Icon name="InformationCircleIcon" color="text-primary" />
          </div>
          <div>
            <p className="font-medium mb-1">Note about CORS</p>
            <p className="text-dark-200">
              This tool makes requests from your browser, which might trigger CORS restrictions on some APIs.
              We use a server-side proxy by default to help avoid these issues.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="glass card-hover p-5 rounded-xl">
      <div className="w-12 h-12 mb-4 rounded-lg bg-gradient-to-br from-primary/20 to-accent-indigo/20 flex items-center justify-center">
        <Icon name={icon} color="text-primary" size="md" />
      </div>
      <h3 className="text-lg font-semibold mb-2 text-white">{title}</h3>
      <p className="text-dark-200">{description}</p>
    </div>
  );
} 