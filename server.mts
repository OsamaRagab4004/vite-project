const express = require('express');
import type { Request, Response } from 'express';
const cors = require('cors');
const ytdl = require('ytdl-core');
const ffmpeg = require('fluent-ffmpeg');
const { PassThrough } = require('stream');

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

// Helper to parse time string (HH:MM:SS) to seconds
const parseTimeToSeconds = (time: string): number => {
// ... (rest of the file remains the same)
  const parts = time.split(':').map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0] || 0;
};

app.post('/screenshot', async (req: Request, res: Response) => {
  const { videoId, timestamp } = req.body;

  if (!videoId || typeof timestamp === 'undefined') {
    return res.status(400).send('Missing videoId or timestamp');
  }

  const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const timeInSeconds = parseTimeToSeconds(timestamp);

  try {
    const videoInfo = await ytdl.getInfo(videoUrl);
    const format = ytdl.chooseFormat(videoInfo.formats, { quality: 'highestvideo' });

    if (!format) {
      return res.status(500).send('Could not find a suitable video format.');
    }

    const videoStream = ytdl(videoUrl, { format });
    const passThrough = new PassThrough();
    
    videoStream.pipe(passThrough);
    videoStream.on('error', (err: any) => {
      console.error('ytdl stream error:', err);
      passThrough.end();
    });

    let base64Image: string | null = null;
    const buffers: Buffer[] = [];

    const command = ffmpeg(passThrough)
      .seekInput(timeInSeconds)
      .frames(1)
      .format('image2')
      .on('codecData', (data: any) => {
        console.log('FFmpeg codec data:', data);
      })
      .on('error', (err: any, stdout: any, stderr: any) => {
        console.error('FFmpeg error:', err.message);
        console.error('FFmpeg stdout:', stdout);
        console.error('FFmpeg stderr:', stderr);
        if (!res.headersSent) {
          res.status(500).send('FFmpeg failed to extract frame.');
        }
      })
      .on('end', () => {
        if (buffers.length > 0) {
          const imageBuffer = Buffer.concat(buffers);
          base64Image = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;
          res.json({ screenshot: base64Image });
        } else if (!res.headersSent) {
          res.status(500).send('FFmpeg ended without producing an image.');
        }
      })
      .pipe()
      .on('data', (chunk: Buffer) => {
        buffers.push(chunk);
      });

  } catch (error) {
    console.error('Error fetching video info:', error);
    res.status(500).send('Failed to fetch video information.');
  }
});

app.listen(port, () => {
  console.log(`🚀 Screenshot server listening at http://localhost:${port}`);
});
