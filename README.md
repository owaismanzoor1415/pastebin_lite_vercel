# PasteBin Lite

A lightweight, serverless-compatible pastebin application built with Next.js and Upstash Redis.

![PasteBin Lite](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Redis](https://img.shields.io/badge/Upstash-Redis-red?logo=redis)

## 🚀 Features

- **Create Pastes**: Share text snippets instantly with unique URLs
- **Time-based Expiry (TTL)**: Set automatic expiration for pastes
- **View Limits**: Limit the number of times a paste can be viewed
- **Serverless Compatible**: Works perfectly on Vercel Edge Runtime
- **Modern UI**: Beautiful, responsive design with glassmorphism effects
- **XSS Protection**: Content is rendered safely without script execution

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Persistence**: Upstash Redis
- **Deployment**: Vercel Edge Runtime

## 📖 How to Run Locally

### Prerequisites

- Node.js 18+
- npm or yarn
- An Upstash Redis database (free tier available at [upstash.com](https://upstash.com))

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/past_bin.git
   cd paste_bin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   UPSTASH_REDIS_REST_URL=your-upstash-redis-url
   UPSTASH_REDIS_REST_TOKEN=your-upstash-redis-token
   ```
   
   You can get these values from your [Upstash Console](https://console.upstash.com).

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### For Testing with Deterministic Time

Set the `TEST_MODE=1` environment variable to enable time manipulation via the `x-test-now-ms` header:

```bash
TEST_MODE=1 npm run dev
```

## 🗄 Persistence Layer

**Upstash Redis** is used as the persistence layer for this application.

### Why Upstash Redis?

1. **Serverless Compatible**: Upstash Redis uses a REST API, making it perfect for serverless environments like Vercel Edge Runtime where TCP connections aren't available.

2. **No Cold Start Overhead**: Unlike traditional Redis connections, each request is independent, avoiding connection management complexity.

3. **Free Tier Available**: Upstash offers a generous free tier (10,000 requests per day).

4. **Global Replication**: Data can be replicated across regions for low-latency access.

5. **Automatic Scaling**: Handles traffic spikes without configuration.

### Data Storage Format

Pastes are stored with the key format `paste:{id}` and contain:

```typescript
{
  content: string;      // The paste content
  createdAt: number;    // Creation timestamp (ms)
  expiresAt: number;    // Expiration timestamp (ms) or null
  maxViews: number;     // Maximum view count or null
  viewCount: number;    // Current view count
}
```

## 📐 Design Decisions

### 1. Edge Runtime

All API routes use Vercel's Edge Runtime for:
- Lower latency (runs closer to users)
- Better cold start performance
- Global deployment

### 2. Atomic View Counting

View counts are incremented atomically before returning content to prevent race conditions that could allow extra views.

### 3. Eager Deletion

Expired pastes are deleted immediately upon access rather than using background cleanup. This:
- Reduces storage costs
- Ensures immediate unavailability
- Works well with serverless (no background workers needed)

### 4. nanoid for IDs

Using `nanoid` for generating paste IDs provides:
- 10-character URL-safe IDs
- Cryptographically secure randomness
- Very low collision probability

### 5. TEST_MODE Support

The application supports deterministic testing via:
- `TEST_MODE=1` environment variable
- `x-test-now-ms` request header for time manipulation

This allows automated tests to verify TTL behavior without waiting for real time to pass.

## 📡 API Reference

### Health Check

```
GET /api/healthz
```

Returns:
```json
{ "ok": true }
```

### Create Paste

```
POST /api/pastes
Content-Type: application/json

{
  "content": "Hello, World!",
  "ttl_seconds": 3600,
  "max_views": 10
}
```

Returns:
```json
{
  "id": "abc123xyz",
  "url": "https://your-app.vercel.app/p/abc123xyz"
}
```

### Get Paste (API)

```
GET /api/pastes/:id
```

Returns:
```json
{
  "content": "Hello, World!",
  "remaining_views": 9,
  "expires_at": "2026-01-29T00:00:00.000Z"
}
```

### View Paste (HTML)

```
GET /p/:id
```

Returns HTML page with the paste content.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Connect your repository to Vercel

3. Add environment variables in Vercel dashboard:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
   - `TEST_MODE=1` (optional, for testing)

4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 📝 License

MIT License - feel free to use this project for any purpose.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
