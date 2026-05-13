import express from 'express';
import cors from 'cors';
import {readFile} from 'fs/promises';
import {cleanCampaignData} from './cleanData.js';
import {calculateRoasIndex, calculatePriorityScore, addCampaignMetrics} from './campaignMetrics.js';

const app = express();
const port = 3000;

let campaignsData;
try {
  campaignsData = JSON.parse(
    await readFile(new URL('./data.json', import.meta.url), 'utf8')
  );
} catch (error) {
  console.error(`Failed to load campaign data: ${error.message}`);
  process.exit(1);
}

app.use(cors({
  origin: 'http://localhost:5173'
}));


const cleanData = cleanCampaignData(campaignsData);
const enhancedData = addCampaignMetrics(cleanData);

app.get('/campaigns', (req, res) => {
  res.send(enhancedData);
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Listening on port ${port}`);
  });
}
