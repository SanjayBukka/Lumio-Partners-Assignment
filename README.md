# AI Craft Mail - Lumio Partners Assignment

## Project Overview

This is an AI-powered email generation and sending application built with love ❤️ for the Lumio Partners assignment. The application allows users to generate personalized emails using AI and send them to multiple recipients.

## Features

- 🤖 AI-powered email content generation
- 📧 Bulk email sending capabilities
- 👥 Recipient management
- 📊 Email history tracking
- 🎨 Beautiful, responsive UI with warm color themes
- ⚡ Real-time email composition and preview

## Getting Started

To run this project locally, follow these steps:

```sh
# Step 1: Clone the repository
git clone https://github.com/SanjayBukka/Lumio-Partners-Assignment.git

# Step 2: Navigate to the project directory
cd Lumio-Partners-Assignment/ai-craft-mail

# Step 3: Install the necessary dependencies
npm install

# Step 4: Configure environment variables (see Configuration section below)
cp .env.example .env
# Edit .env file with your API keys

# Step 5: Start the development server
npm run dev
```

## Configuration

### Required API Keys

1. **Gemini AI API Key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new project or select existing one
   - Generate an API key
   - Add to `.env` file as `VITE_GEMINI_API_KEY`

2. **Gmail App Password**
   - Enable 2-factor authentication on your Gmail account
   - Go to [App Passwords](https://support.google.com/accounts/answer/185833)
   - Generate a new app password for "Mail"
   - Add your Gmail address as `VITE_GMAIL_USER`
   - Add the app password as `VITE_GMAIL_APP_PASSWORD`

### Environment Variables

Create a `.env` file in the project root with:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_GMAIL_USER=your_email@gmail.com
VITE_GMAIL_APP_PASSWORD=your_gmail_app_password_here
```

**Note:** In a production environment, these credentials should be handled server-side for security. This demo uses client-side configuration for simplicity.

## Development

You can edit this code using any preferred IDE. The project uses modern development tools and hot reloading for a smooth development experience.

## Technologies Used

This project is built with modern web technologies:

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library for building interactive interfaces
- **shadcn/ui** - Beautiful and accessible UI components
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **React Hook Form** - Form handling and validation

## Project Structure

```
ai-craft-mail/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── EmailComposer.tsx
│   │   ├── Header.tsx
│   │   └── FeatureCard.tsx
│   ├── pages/              # Page components
│   ├── services/           # API and business logic
│   │   └── emailService.ts
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── public/                 # Static assets
└── ...config files
```

## Assignment Details

This project was created as part of the Lumio Partners technical assessment, demonstrating:

- Modern React development practices
- TypeScript implementation
- Component-based architecture
- Responsive design principles
- AI integration concepts
- Email handling workflows

## Author

Created with ❤️ by Sanjay Bukka for Lumio Partners

## License

This project is part of a technical assessment and is not intended for commercial use.
