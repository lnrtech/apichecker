import { Metadata } from 'next';
import Link from 'next/link';
import Icon from '../../components/ui/Icon';

export const metadata: Metadata = {
  title: 'About | API Health Checker',
  description: 'Learn about the API Health Checker tool and how to use it',
};

export default function About() {
  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-gradient">About API Health Checker</h1>
        <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent-indigo mx-auto rounded-full mb-6"></div>
      </div>
      
      <div className="space-y-8">
        <section className="glass p-6 rounded-xl card-hover">
          <h2 className="text-xl font-semibold mb-3 flex items-center">
            <Icon name="QuestionMarkCircleIcon" className="mr-2" color="text-primary" />
            What is API Health Checker?
          </h2>
          <p className="text-dark-100">
            API Health Checker is a sleek, browser-based tool that helps developers test their API endpoints
            quickly and easily. It's designed to be a lightweight and modern alternative to more complex API testing
            tools like Postman or Insomnia, perfect for quick checks during development, made by Lunar Software.
          </p>
        </section>
        
        <section className="glass p-6 rounded-xl card-hover">
          <h2 className="text-xl font-semibold mb-3 flex items-center">
            <Icon name="LightningBoltIcon" className="mr-2" color="text-primary" />
            Features
          </h2>
          <ul className="space-y-3">
            {[
              'Support for all common HTTP methods (GET, POST, PUT, DELETE, etc.)',
              'Custom headers and request body',
              'Response status and timing information',
              'Save and reuse API requests',
              'Local storage persistence',
              'Clean, intuitive interface',
              'Dark mode for reduced eye strain',
              'Server-side proxy to avoid CORS issues'
            ].map((feature, index) => (
              <li key={index} className="flex items-start">
                <Icon name="CheckIcon" size="sm" color="text-secondary" className="mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-dark-100">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
        
        <section className="glass p-6 rounded-xl card-hover">
          <h2 className="text-xl font-semibold mb-3 flex items-center">
            <Icon name="BookOpenIcon" className="mr-2" color="text-primary" />
            How to Use
          </h2>
          <ol className="space-y-3">
            {[
              'Enter your API URL in the URL field',
              'Select the HTTP method from the dropdown',
              'Add any required headers (some are pre-populated for common use cases)',
              'For POST, PUT, and PATCH requests, add a request body in JSON format',
              'Click "Send Request" to make the API call',
              'View the response status, headers, and body',
              'Optionally save the request for future use'
            ].map((step, index) => (
              <li key={index} className="flex">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-dark-500 text-primary flex items-center justify-center mr-3">
                  <span className="text-sm font-medium">{index + 1}</span>
                </div>
                <span className="text-dark-100">{step}</span>
              </li>
            ))}
          </ol>
        </section>
        
        <section className="glass p-6 rounded-xl card-hover">
          <h2 className="text-xl font-semibold mb-3 flex items-center">
            <Icon name="ExclamationIcon" className="mr-2" color="text-warning" />
            Limitations
          </h2>
          <p className="text-dark-100">
            Since API Health Checker runs in the browser, it is subject to browser security 
            restrictions, particularly Cross-Origin Resource Sharing (CORS). To help with this,
            we provide a server-side proxy that allows you to make requests to APIs that don't
            permit cross-origin requests from your browser directly.
          </p>
        </section>
        
        <div className="mt-10 pt-6 border-t border-dark-500/50 flex justify-center">
          <Link href="/" className="glass py-2.5 px-5 rounded-md flex items-center hover:bg-dark-500/50 transition-colors">
            <Icon name="ArrowLeftIcon" className="mr-2" />
            <span>Back to API Health Checker</span>
          </Link>
        </div>
      </div>
    </div>
  );
} 