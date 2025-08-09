#  VibeStrings - Online Guitar Shop

A modern, responsive React application for browsing and exploring guitar brands and models. Built with TypeScript, GraphQL, and internationalization support.

##  Features

- **Multi-language Support** - English, Macedonian, and Albanian
- **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- **Modern UI/UX** - Clean, intuitive design with smooth animations
- **Advanced Filtering** - Search and filter guitar models by type
- **GraphQL Integration** - Efficient data fetching from API
- **Brand Showcase** - Explore different guitar brands
- **Detailed Specifications** - Comprehensive guitar information
- **Musician Profiles** - See which artists play specific models

##  Quick Start

### Prerequisites

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd OnlineGuitarShop
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

##  Project Structure

```
src/
├── components/          # React components
│   ├── HeroPage.tsx     # Landing page hero section
│   ├── BrandsSection.tsx # Guitar brands display
│   ├── WhyVibeStrings.tsx # Features showcase
│   ├── BrowseBuySection.tsx # App promotion
│   ├── ModelsPage.tsx   # Guitar models listing
│   ├── GuitarDetailsPage.tsx # Individual guitar details
│   ├── Footer.tsx       # Footer with navigation
│   └── Header.tsx       # Header component
├── i18n/               # Internationalization
│   └── LanguageContext.tsx # Language context and translations
├── assets/             # Static assets
│   ├── icons/          # SVG icons
│   ├── images/         # Images and backgrounds
│   ├── logos/          # Brand logos
│   └── badges/         # App store badges
└── App.tsx             # Main application component
```

## 🌐 Available Languages

- **English** (en) - Default language
- **Македонски** (mk) - Macedonian
- **Shqip** (al) - Albanian

Language can be changed using the dropdown in the footer.

## 🛠️ Available Scripts

### Development

```bash
# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build

# Eject from Create React App (one-way operation)
npm run eject
```

### Production

```bash
# Build the app for production
npm run build

# Serve the production build locally
npx serve -s build
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_GRAPHQL_URL=https://graphql-api-brown.vercel.app/api/graphql
```

### API Configuration

The app uses a GraphQL API for data fetching. The API endpoint is configured in `src/App.tsx`:

```typescript
const client = new ApolloClient({
  uri: 'https://graphql-api-brown.vercel.app/api/graphql',
  cache: new InMemoryCache(),
});
```

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- **1200px** - Large tablets and small desktops
- **900px** - Tablets
- **600px** - Mobile devices
- **400px** - Small mobile devices

##  Customization

### Fonts

The app uses custom fonts:
- **Playwrite Australia QLD** - For brand names (imported from Google Fonts)
- **Satoshi** - Primary font family
- **Material Icons** - For icons

### Colors

Primary color scheme:
- **Primary Orange**: `#ff6a00`
- **Text Dark**: `#222`
- **Text Light**: `#888`
- **Background**: `#fff`
- **Dark Background**: `#121212`

## 🔍 Key Features Explained

### Home Page
- **Hero Section**: Brand introduction with call-to-action
- **Brands Section**: Grid display of available guitar brands
- **Features Section**: Key benefits of using VibeStrings
- **App Promotion**: Mobile app download section

### Brand Models Page
- **Filtering**: Search by name and filter by type
- **Pagination**: Navigate through large model collections
- **Responsive Grid**: Adapts to different screen sizes

### Guitar Details Page
- **Specifications Tab**: Technical details and specifications
- **Musicians Tab**: Artists who play the specific model
- **Image Gallery**: High-quality guitar images

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag the `build` folder to Netlify dashboard

## 🐛 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   ```bash
   # Kill the process using port 3000
   lsof -ti:3000 | xargs kill -9
   ```

2. **Node modules issues**
   ```bash
   # Clear npm cache and reinstall
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **GraphQL API not responding**
   - Check internet connection
   - Verify API endpoint is accessible
   - Check browser console for errors

##  Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request





**Built with  using React, TypeScript, and GraphQL**
