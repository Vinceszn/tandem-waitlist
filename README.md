# Tandem Waitlist

A React-based waitlist application for the Tandem collaboration platform.

## Features

- Modern React application with responsive design
- Waitlist signup with email validation
- Real-time waitlist count using Supabase
- Responsive design that works on all devices

## Tech Stack

- React
- Supabase (for backend services)
- CSS3 with modern styling techniques

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Vinceszn/tandem_waitlist.git
   ```

2. Navigate to the project directory:
   ```bash
   cd tandem_waitlist
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:
```bash
npm start
```

The application will be available at http://localhost:3000

### Building for Production

To create a production build:
```bash
npm run build
```

## Deployment

This application is configured for deployment on Vercel. Simply connect your GitHub repository to Vercel and it will automatically deploy on every push to the main branch.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is proprietary and confidential.