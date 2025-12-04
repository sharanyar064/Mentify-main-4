# Mental Health Chatbot Integration

This document describes the integration of the sample chatbot into the Mentify application.

## Overview

The mental health support chatbot has been successfully integrated into the Mentify application as a new page accessible via the navigation menu.

## Features

- **Compassionate AI Support**: Uses Groq's Llama 3.3 70B model for empathetic mental health conversations
- **Crisis Detection**: Automatically detects crisis keywords and provides immediate support resources
- **Real-time Chat Interface**: Modern, responsive chat interface with message history
- **Professional Disclaimer**: Clear warnings about not replacing professional mental health care

## Files Added/Modified

### New Files
- `app/Chatbot/page.tsx` - Main chatbot page component
- `app/Chatbot/layout.tsx` - Layout for chatbot page with navigation
- `app/api/chatbot/route.ts` - API endpoint for chatbot functionality

### Modified Files
- `package.json` - Added groq-sdk dependency
- `app/Home/layout.tsx` - Added chatbot navigation link
- `app/Contact/layout.tsx` - Added chatbot navigation link
- `app/Imagine/layout.tsx` - Added chatbot navigation link
- `app/Chat/layout.tsx` - Added chatbot navigation link
- `app/Guide-Eval/layout.tsx` - Added chatbot navigation link

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Create a `.env.local` file in the root directory and add:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```
   
   Get your free API key at: https://console.groq.com/

3. **Run the Application**
   ```bash
   npm run dev
   ```

## Usage

1. Navigate to the "Support Bot" link in the navigation menu
2. Start chatting with the mental health support bot
3. The bot provides empathetic responses and coping strategies
4. In case of crisis situations, the bot automatically provides emergency resources

## Navigation

The chatbot is accessible from all pages via the "Support Bot" navigation link, positioned between "Council" and "Blog" in the main navigation menu.

## API Endpoint

The chatbot API endpoint is available at `/api/chatbot` and accepts POST requests with:
- `message`: User's message
- `conversation_history`: Array of previous messages (optional)

## Crisis Support

The bot automatically detects crisis keywords and provides immediate support resources including:
- US: 988 (Suicide & Crisis Lifeline)
- Crisis Text Line: Text HOME to 741741
- International: findahelpline.com

## Disclaimer

This chatbot is designed to provide emotional support and is NOT a replacement for professional mental health care. Users in crisis should contact emergency services or mental health professionals.

