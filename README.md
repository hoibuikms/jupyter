# ET Sharing Client

A modern React Next.js application with internationalization support for sharing and collaboration features.

## 🚀 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for modern styling
- **Internationalization (i18n)** support for English and Vietnamese
- **Dark mode** support
- **ESLint** for code quality
- **Modern development tooling**

## 🛠️ Tech Stack

- **Framework**: Next.js 14.2.5
- **Language**: TypeScript ^5
- **Styling**: Tailwind CSS ^3.4.1
- **Internationalization**: next-i18next ^15.4.2
- **Build Tool**: Next.js built-in bundler
- **Linting**: ESLint with Next.js config

## 📦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/hoibuikms/et-sharing-client.git
cd et-sharing-client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌍 Internationalization

This project supports multiple languages:

- **English** (default): `/en` or `/`
- **Vietnamese**: `/vi`

### Adding New Languages

1. Create a new locale folder in `public/locales/[locale]/`
2. Add translation files (e.g., `common.json`)
3. Update `next.config.mjs` to include the new locale
4. Update `next-i18next.config.js` with the new locale

### Adding New Translations

Add translations to the respective JSON files in `public/locales/[locale]/`:

```json
{
  "welcome": "Welcome to ET Sharing",
  "description": "A Next.js application with internationalization support"
}
```

## 📁 Project Structure

```
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/          # Reusable components
│   ├── lib/                 # Utility functions
│   │   └── i18n.ts         # i18n helper functions
│   └── types/              # TypeScript type definitions
├── public/
│   └── locales/            # Translation files
│       ├── en/             # English translations
│       └── vi/             # Vietnamese translations
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── next-i18next.config.js  # i18n configuration
```

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
```

### Tailwind CSS

The project uses Tailwind CSS with a custom configuration. You can modify `tailwind.config.ts` to customize:

- Colors
- Fonts
- Spacing
- Breakpoints
- And more...

## 🌙 Dark Mode

The application includes built-in dark mode support using CSS variables. Dark mode is automatically detected based on user's system preferences.

## 📝 Development Guidelines

### Code Style

- Use TypeScript for all new files
- Follow ESLint rules
- Use Tailwind CSS for styling
- Implement proper error boundaries
- Write meaningful commit messages

### Component Guidelines

- Create reusable components in `src/components/`
- Use TypeScript interfaces for props
- Implement proper error handling
- Follow Next.js App Router patterns

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please open an issue in the GitHub repository.

---

Built with ❤️ using Next.js and TypeScript