# Smart Email Generator

A very simple web app that generates ready-to-send emails using AI.

## Features

- Choose tone: `formal` or `casual`
- Choose purpose: `job application` or `follow-up`
- Add your custom details/context
- Generate a complete email with subject line

## Tech Stack

- Node.js
- Express
- HTML/CSS/JavaScript
- OpenRouter API (LLM backend)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=openai/gpt-4o-mini
PORT=3000
```

3. Start server:

```bash
npm start
```

4. Open app in browser:

`http://localhost:3000`

## Usage

1. Select tone
2. Select purpose
3. Enter your message details
4. Click **Generate Email**

## Notes

- Do not commit your real `.env` file.
- If your key is exposed, revoke and regenerate it from your provider dashboard.
