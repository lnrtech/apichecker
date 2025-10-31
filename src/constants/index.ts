export const httpMethods = [
  'GET',
  'POST',
  'PUT',
  'DELETE',
  'PATCH',
  'HEAD',
  'OPTIONS'
];

export const sampleRequests = [
  {
    id: 1,
    name: 'Get Users',
    url: 'https://jsonplaceholder.typicode.com/users',
    method: 'GET',
    headers: {},
    body: ''
  },
  {
    id: 2,
    name: 'Create Post',
    url: 'https://jsonplaceholder.typicode.com/posts',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: '{\n  "title": "Sample Post",\n  "body": "This is a sample post body",\n  "userId": 1\n}'
  },
  {
    id: 3,
    name: 'Get Weather',
    url: 'https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY',
    method: 'GET',
    headers: {},
    body: ''
  }
];

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Health Demo', path: '/health-demo' }
]; 