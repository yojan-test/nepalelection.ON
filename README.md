# Nepal Election 2082 Live by Manuja Shrestha

Live election results for the Federal Parliament Election 2082. Data sourced from Kantipur Election Portal.

![Live](https://img.shields.io/badge/status-live-green)
![Auto Refresh](https://img.shields.io/badge/auto--refresh-30s-blue)

## Features

- **Real-time Results**: Live election data updated every 30 seconds
- **Party-wise Standings**: Complete national results with wins and leads
- **Province Breakdown**: Results by all 7 provinces
- **Key Races**: Track important constituency battles
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + Cheerio (web scraping)
- **Data Source**: [Kantipur Election Portal](https://election.ekantipur.com)

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/election` | Fetch live election data |
| `GET /api/health` | Check server health |

## Local Development

```bash
# Install dependencies
npm install

# Run frontend dev server
npm run dev

# Run backend server (separate terminal)
npm run server

# Build for production
npm run build
```

## Deployment

### Render (Recommended)
1. Push code to GitHub
2. Connect repo on [render.com](https://render.com)
3. Set start command: `node server.js`
4. Deploy!

### Railway
```bash
npm install -g @railway/cli
railway login
railway up
```

## Environment Variables

Create `.env` file:
```
PORT=3001
NODE_ENV=production
```

## License

MIT

---

Made with ❤️ for democracy
