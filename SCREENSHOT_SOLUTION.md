# YouTube Screenshot Capture Solution

This project provides a complete solution for capturing YouTube video screenshots that bypasses bot detection using a third-party API service.

## 🔧 Recommended Service: ScreenshotAPI.net

We use **ScreenshotAPI.net** as our primary screenshot service because:
- ✅ Excellent bot detection evasion
- ✅ Reliable YouTube video capture
- ✅ High-quality screenshots (up to 1280x720)
- ✅ Configurable delays and element waiting
- ✅ Reasonable pricing and free tier

## 🚀 Setup Instructions

### 1. Get ScreenshotAPI.net API Key

1. Visit [https://screenshotapi.net/](https://screenshotapi.net/)
2. Sign up for a free account
3. Copy your API token from the dashboard

### 2. Configure Environment Variables

Create or update your `.env` file:

```env
# ScreenshotAPI.net API Key
SCREENSHOT_API_KEY=your_api_key_here

# Server configuration
PORT=4000
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
# Backend: npm run server
# Frontend: npm run dev:client
```

## 📡 Backend API

### POST `/screenshot`

Captures a YouTube video screenshot at a specific timestamp.

**Request:**
```json
{
  "videoId": "dQw4w9WgXcQ",
  "timestamp": 90
}
```

**Response:**
- Success: PNG image data (binary)
- Error: JSON with error message

**Example Usage:**
```javascript
const response = await fetch('http://localhost:4000/screenshot', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    videoId: 'dQw4w9WgXcQ',
    timestamp: 90
  })
});

if (response.ok) {
  const imageBlob = await response.blob();
  // Use the image blob as needed
}
```

## 🎨 Frontend Components

### 1. YouTube Block Editor Integration

The YouTube component in the block editor (`/src/components/extensions/Youtube.tsx`) includes:
- ▶️ YouTube video embedding
- 💬 Timestamped comments
- 📸 **Screenshot capture button** in the comments section
- 🖼️ Screenshot preview and attachment to comments

**Features:**
- Real-time timestamp tracking
- One-click screenshot capture
- Visual feedback during capture
- Fallback methods if API fails

### 2. Standalone Screenshot Component

A dedicated test component (`/src/components/ScreenshotCapture.tsx`) for testing:
- 🎯 Direct video ID/URL input
- ⏰ Timestamp input (supports various formats)
- 📥 Download captured screenshots
- 🚨 Comprehensive error handling

## 🔄 How It Works

### Primary Method: ScreenshotAPI.net
1. User clicks screenshot button in YouTube component
2. Frontend sends videoId and timestamp to backend
3. Backend calls ScreenshotAPI.net with optimized parameters:
   - URL: `https://www.youtube.com/watch?v={videoId}&t={timestamp}s`
   - Wait for `#movie_player` element (YouTube video player)
   - 3-second delay for video loading
   - 1280x720 resolution
   - Fresh capture (no cache)
4. Backend streams the image back to frontend
5. Frontend displays the screenshot in the comment

### Fallback Methods
If the API fails:
1. **YouTube Thumbnails**: Uses YouTube's thumbnail API with timestamp overlay
2. **Manual Screen Capture**: Prompts user to select screen/window to capture

## 🛠️ Configuration Options

The screenshot capture can be customized via backend parameters:

```typescript
const screenshotParams = {
  url: youtubeUrl,
  token: apiKey,
  width: 1280,           // Screenshot width
  height: 720,           // Screenshot height
  delay: 3000,           // Wait time in milliseconds
  element_to_wait_for: '#movie_player', // YouTube player selector
  fresh: true,           // Bypass cache
  lazy_load: true,       // Handle lazy-loaded content
  destroy_screenshot: true // Clean up after capture
};
```

## 🚨 Error Handling

The solution includes comprehensive error handling:

### Backend Errors:
- **401**: Invalid API key
- **429**: Rate limit exceeded
- **400**: Missing parameters
- **500**: Server/API errors

### Frontend Errors:
- Network connectivity issues
- Invalid video IDs
- Malformed timestamps
- Service unavailable scenarios

## 📁 Project Structure

```
src/
├── components/
│   ├── BlockEditor.tsx          # Main editor component
│   ├── ScreenshotCapture.tsx    # Standalone test component
│   └── extensions/
│       └── Youtube.tsx          # YouTube block with screenshot
├── App.tsx                      # Main app with navigation
└── main.tsx                     # Entry point

server.ts                        # Express backend with API
.env                            # Environment configuration
```

## 🔗 API Documentation

### ScreenshotAPI.net Integration

- **Endpoint**: `https://shot.screenshotapi.net/screenshot`
- **Method**: GET (with query parameters)
- **Authentication**: Token-based
- **Rate Limits**: Varies by plan
- **Documentation**: [https://screenshotapi.net/documentation](https://screenshotapi.net/documentation)

### Key Parameters Used:
- `url`: Target YouTube URL with timestamp
- `token`: API authentication token
- `width`/`height`: Screenshot dimensions
- `wait_for_event`: Wait for page load
- `element_to_wait_for`: CSS selector to wait for
- `delay`: Additional wait time
- `fresh`: Bypass caching

## 🧪 Testing

### Test the Screenshot Feature:

1. **In Block Editor**:
   - Add a YouTube video block
   - Click "Show Comments"
   - Click the camera (📸) button
   - Add comment with screenshot

2. **In Standalone Component**:
   - Switch to "Screenshot Test" tab
   - Enter video ID: `dQw4w9WgXcQ`
   - Enter timestamp: `30`
   - Click "Capture Screenshot"

### Sample Test Data:
```
Video ID: dQw4w9WgXcQ (Rick Astley - Never Gonna Give You Up)
Timestamps: 30, 1:30, 2:45
Expected: High-quality screenshots at specified times
```

## 💡 Tips for Best Results

1. **API Key**: Keep your API key secure and don't commit it to version control
2. **Rate Limits**: Be mindful of API rate limits in production
3. **Caching**: Consider implementing client-side caching for repeated requests
4. **Error Handling**: Always provide fallback options for better UX
5. **Timestamps**: Support multiple timestamp formats (seconds, MM:SS, HH:MM:SS)

## 📞 Support

If you encounter issues:

1. Check your API key is valid and has sufficient credits
2. Verify the video ID is correct (11 characters)
3. Ensure the server is running on port 4000
4. Check browser console for detailed error messages
5. Try the fallback methods if the primary API fails

## 🚀 Production Deployment

For production deployment:

1. Set up proper environment variable management
2. Implement request rate limiting
3. Add API key validation and rotation
4. Consider image caching strategies
5. Monitor API usage and costs
6. Add proper logging and monitoring

This solution provides a robust, production-ready system for capturing YouTube screenshots while handling bot detection challenges effectively.