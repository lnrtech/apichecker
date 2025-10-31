# API Health Checker

A modern, dark-themed application for testing and monitoring API endpoints. Built with Next.js and Tailwind CSS, this tool allows developers to quickly test API responses, visualize health status, and save common requests for later use.

## Features

- **API Request Testing**: Test any API with support for all HTTP methods
- **Health Monitoring**: Monitor the status of critical API endpoints
- **Custom Headers**: Add and manage request headers
- **Request Body Builder**: JSON editor for request bodies
- **Response Visualization**: Clean display of response data, headers, and status
- **Request Saving**: Save frequent requests for quick access
- **Proxy Mode**: Server-side proxy to avoid CORS issues
- **Modern Dark UI**: Eye-friendly dark theme with blue accents
- **Fully Responsive**: Works on desktop, tablet, and mobile devices

## Technologies Used

- **Next.js**: React framework with API routes
- **TypeScript**: For type-safe code
- **Tailwind CSS**: Utility-first CSS framework
- **Heroicons**: Modern SVG icon system
- **Local Storage**: For saving requests between sessions

## Getting Started

### Prerequisites

- Node.js (14.x or later)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/lnrtech/apichecker.git
cd apichecker
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Testing an API

1. Enter the API URL in the URL field
2. Select the HTTP method (GET, POST, PUT, etc.)
3. Add any required headers
4. For POST/PUT requests, add a JSON request body
5. Click "Send Request"
6. View the response status, headers, and body

### Monitoring API Health

1. Navigate to the Health Demo page
2. View the health status of example APIs
3. Add your own APIs to monitor by modifying the HealthStatus components

### Saving Requests

1. Configure your request (URL, method, headers, body)
2. Click "Save Request"
3. Enter a name for the request
4. Access saved requests from the sidebar

## Deployment

This application can be easily deployed to Vercel, Netlify, or any other platform that supports Next.js.

### Deploy on Vercel

The easiest way to deploy your application is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to GitHub
2. Import the repository to Vercel
3. Vercel will automatically build and deploy your application

## Connect

- **Discord**: [Join our server](https://discord.gg/jF7UCVVcw8)
- **Website**: [sysfail.site](https://lnrtech.dev)

## License

This project is licensed under the MIT License - see the LICENSE file for details. 