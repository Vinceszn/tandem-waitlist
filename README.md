# Tandem Waitlist Website

A standalone waitlist website for Tandem - a collaboration platform for developers.

## About

This is a static website built with HTML, CSS, and JavaScript that serves as a waitlist page for the Tandem platform. It showcases the product's value proposition, features, and allows users to join the waitlist.

## Features

- Responsive design that works on all device sizes
- Interactive waitlist signup form with validation
- Animated elements for visual appeal
- Smooth scrolling navigation
- Modern UI with the Tandem brand colors
- Functional email submission with Supabase backend
- Real-time waitlist counter updates

## Getting Started

### Prerequisites

- A modern web browser
- Node.js (optional, for local development server)

### Running the Website

#### Method 1: Direct Browser Access
1. Open `index.html` directly in your browser

#### Method 2: Using a Local Server
1. Install Node.js if you haven't already
2. Install serve globally: `npm install -g serve`
3. Navigate to the project directory
4. Run: `serve -p 3000`
5. Open your browser to `http://localhost:3000`

#### Method 3: Using Python (if available)
1. Navigate to the project directory
2. Run: `python -m http.server 8000`
3. Open your browser to `http://localhost:8000`

## Supabase Integration

This website uses Supabase for backend functionality:

1. Email submissions are stored in a Supabase database
2. The waitlist counter is updated in real-time from Supabase

To make the website fully functional, you need to:

1. Set up a Supabase project (see `SUPABASE_SETUP.md` for detailed instructions)
2. Update the Supabase credentials in `js/supabase.js`

### Development Mode

The website works in two modes:
- **Simulation Mode**: When Supabase is not configured, the website simulates functionality
- **Production Mode**: When Supabase is properly configured, real data is stored

## Project Structure

```
waitlist-website/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Stylesheet
├── js/
│   ├── script.js       # JavaScript functionality
│   └── supabase.js     # Supabase configuration
├── assets/
│   ├── favicon.ico     # Website favicon
│   └── tandem-dashboard.png  # Dashboard screenshot
├── SUPABASE_SETUP.md   # Supabase setup instructions
└── README.md           # This file
```

## Customization

To customize the website:

1. Update the content in `index.html`
2. Modify styles in `css/style.css`
3. Add functionality in `js/script.js`
4. Configure Supabase credentials in `js/supabase.js`

## Deployment

This is a static website that can be deployed to any static hosting service.

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

Supported platforms include:
- Vercel (recommended)
- Netlify
- GitHub Pages
- AWS S3
- Firebase Hosting

## Built With

- HTML5
- CSS3
- JavaScript (ES6+)
- Google Fonts (Be Vietnam Pro)
- Supabase (for backend functionality)

## Authors

- Tandem Team

## License

This project is proprietary to Tandem.