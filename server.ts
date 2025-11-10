import express, { Request, Response } from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

/**
 * YouTube Screenshot API Endpoint using ScreenshotAPI.net
 * This endpoint acts as a secure proxy to capture YouTube video screenshots
 * bypassing bot detection issues.
 */
app.post('/screenshot', async (req: Request, res: Response) => {
  try {
    const { videoId, timestamp } = req.body;

    // Validate required parameters
    if (!videoId || typeof timestamp === 'undefined') {
      return res.status(400).json({ 
        error: 'Missing required parameters: videoId and timestamp are required' 
      });
    }

    // Validate API key
    const apiKey = process.env.SCREENSHOT_API_KEY;
    if (!apiKey) {
      console.error('SCREENSHOT_API_KEY not found in environment variables');
      return res.status(500).json({ 
        error: 'Server configuration error' 
      });
    }

    // Construct YouTube URL with timestamp
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}&t=${timestamp}s`;
    
    // ScreenshotAPI.net parameters for optimal YouTube capture
    const screenshotParams = {
      url: youtubeUrl,
      token: apiKey,
      width: 1280,
      height: 720,
      output: 'image',
      file_type: 'png',
      wait_for_event: 'load',
      delay: 3000, // Wait 3 seconds for video to load
      element_to_wait_for: '#movie_player', // Wait for YouTube video player
      full_page: false,
      fresh: true, // Bypass cache for latest content
      lazy_load: true,
      destroy_screenshot: true
    };

    console.log(`Capturing screenshot for video: ${videoId} at ${timestamp}s`);

    // Call ScreenshotAPI.net
    const screenshotResponse = await axios.get('https://shot.screenshotapi.net/screenshot', {
      params: screenshotParams,
      responseType: 'arraybuffer',
      timeout: 30000 // 30 second timeout
    });

    // Set appropriate headers and stream the image back
    res.set({
      'Content-Type': 'image/png',
      'Content-Length': screenshotResponse.data.length,
      'Cache-Control': 'no-cache'
    });

    res.send(screenshotResponse.data);

  } catch (error: any) {
    console.error('Screenshot API Error:', error.message);
    
    // Handle specific error cases
    if (error.response?.status === 401) {
      return res.status(401).json({ 
        error: 'Invalid API key. Please check your ScreenshotAPI.net credentials.' 
      });
    }
    
    if (error.response?.status === 429) {
      return res.status(429).json({ 
        error: 'API rate limit exceeded. Please try again later.' 
      });
    }
    
    if (error.code === 'ENOTFOUND' || error.code === 'TIMEOUT') {
      return res.status(503).json({ 
        error: 'Screenshot service temporarily unavailable. Please try again.' 
      });
    }

    return res.status(500).json({ 
      error: 'Failed to capture screenshot. Please try again.' 
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log('Available endpoints:');
  console.log('  POST /screenshot - YouTube screenshot via ScreenshotAPI.net');
});