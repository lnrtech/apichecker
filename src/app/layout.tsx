import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';
import Link from 'next/link';
import Icon from '../components/ui/Icon';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'API Health Checker',
  description: 'A simple tool to check the health and response of your APIs',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen`}>
        <div className="fixed inset-0 bg-gradient-to-br from-dark-600 via-dark-700 to-dark-900 z-[-1]">
          {/* Animated gradient pattern for background texture */}
          <div className="absolute inset-0 opacity-30" 
               style={{ 
                 backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(59, 130, 246, 0.15) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(79, 70, 229, 0.1) 2%, transparent 0%)', 
                 backgroundSize: '100px 100px' 
               }}>
          </div>
        </div>
        
        <header className="border-b border-dark-500/50 backdrop-blur-sm bg-dark-600/60 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <Link href="/" className="flex-shrink-0 flex items-center group">
                  <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-accent-indigo flex items-center justify-center mr-3 shadow-sm group-hover:shadow-glow transition-shadow duration-300">
                    <Icon name="ServerIcon" size="sm" color="text-dark-800" />
                  </div>
                  <span className="text-xl font-bold text-gradient">API Health Checker</span>
                </Link>
              </div>
              
              <nav className="flex space-x-1">
                <NavLink href="/" label="Home" icon="HomeIcon" />
                <NavLink href="/health-demo" label="Health Demo" icon="ChartBarIcon" />
                <NavLink href="/about" label="About" icon="InformationCircleIcon" />
                <a 
                  href="https://discord.gg/jF7UCVVcw8" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="relative px-3 py-2 rounded-md text-sm font-medium text-dark-100 hover:text-white group"
                >
                  <span className="absolute inset-0 rounded-md bg-dark-500 group-hover:bg-accent-indigo/60 transition-colors duration-200"></span>
                  <span className="relative flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.39-.444.885-.608 1.28a18.565 18.565 0 0 0-5.487 0 12.846 12.846 0 0 0-.617-1.28.077.077 0 0 0-.079-.036c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026c.462-.62.874-1.275 1.226-1.963.021-.04.001-.088-.041-.104a13.229 13.229 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z" />
                    </svg>
                    Discord
                  </span>
                </a>
              </nav>
            </div>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
        
        <footer className="mt-12 py-8 border-t border-dark-500/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <Link href="/" className="flex items-center mb-2">
                  <span className="text-lg font-medium text-gradient">API Health Checker</span>
                </Link>
                <p className="text-sm text-dark-200">
                  A modern tool to monitor and test your API endpoints
                </p>
              </div>
              
              <div className="text-center md:text-right">
                <p className="text-sm text-dark-300">
                  © {new Date().getFullYear()} • Made with <span className="text-primary">♥</span> by <a href="https://github.com/lnrtech" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Daniel</a>
                </p>
                <div className="mt-2 flex space-x-4 justify-center md:justify-end">
                  <FooterLink href="https://github.com/lnrtech" label="GitHub" icon="CodeIcon" />
                  <FooterLink href="https://discord.gg/jF7UCVVcw8" label="Discord" customIcon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.39-.444.885-.608 1.28a18.565 18.565 0 0 0-5.487 0 12.846 12.846 0 0 0-.617-1.28.077.077 0 0 0-.079-.036c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026c.462-.62.874-1.275 1.226-1.963.021-.04.001-.088-.041-.104a13.229 13.229 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z" />
                    </svg>
                  } />
                  <FooterLink href="/about" label="About" icon="InformationCircleIcon" />
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

// Navigation link component
function NavLink({ href, label, icon }: { href: string; label: string; icon: any }) {
  return (
    <Link 
      href={href} 
      className="relative px-3 py-2 rounded-md text-sm font-medium text-dark-100 hover:text-white group"
    >
      <span className="absolute inset-0 rounded-md bg-dark-500 group-hover:bg-dark-400 transition-colors duration-200"></span>
      <span className="relative flex items-center">
        <Icon name={icon} size="sm" className="mr-1.5" />
        {label}
      </span>
    </Link>
  );
}

// Footer link component
function FooterLink({ href, label, icon, customIcon }: { href: string; label: string; icon?: any; customIcon?: React.ReactNode }) {
  return (
    <a 
      href={href} 
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="inline-flex items-center text-dark-200 hover:text-primary transition-colors"
    >
      {customIcon || <Icon name={icon} size="xs" className="mr-1" />}
      <span className="text-xs">{label}</span>
    </a>
  );
} 