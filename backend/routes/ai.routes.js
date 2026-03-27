const express = require('express');
const router = express.Router();
const openAiService = require('../services/openai.service');
const Brand = require('../models/Brand');
const Content = require('../models/Content');

// Step 1: Generate basic brand
router.post('/generate-brand', async (req, res) => {
  try {
    const { businessName, category, audience } = req.body;
    const identity = await openAiService.generateBrandIdentity(businessName, category, audience);
    res.json(identity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate brand' });
  }
});

// Chained Startup Launch Mode
router.post('/startup-launch', async (req, res) => {
  try {
    const { businessName, category, audience } = req.body;
    
    // Step 1
    const identity = await openAiService.generateBrandIdentity(businessName, category, audience);
    
    // Step 2 & 3 in parallel using identity context
    const [socialPosts, landingPage, score] = await Promise.all([
      openAiService.generateSocialPosts(identity),
      openAiService.generateLandingPage(identity),
      openAiService.evaluateBrand(identity)
    ]);
    
    identity.score = score;
    
    // Save to database
    const newBrand = new Brand({
      name: identity.name,
      category,
      audience,
      tagline: identity.tagline,
      description: identity.description,
      colors: identity.colors,
      fonts: identity.fonts,
      score: score
    });
    
    await newBrand.save();
    
    const socialContent = new Content({
      brandId: newBrand._id,
      type: 'social',
      content: socialPosts
    });
    
    const landingContent = new Content({
      brandId: newBrand._id,
      type: 'landing_page',
      content: landingPage
    });
    
    await Promise.all([socialContent.save(), landingContent.save()]);
    
    res.json({ brand: newBrand, social: socialPosts, landing: landingPage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Startup Launch Failed.' });
  }
});

// Chat Assistant
router.post('/chat', async (req, res) => {
  try {
    const { brandId, userMessage } = req.body;
    const brand = await Brand.findById(brandId);
    if (!brand) return res.status(404).json({ error: 'Brand not found' });
    
    const response = await openAiService.chatBrandAssistant(brand, userMessage);
    
    if (response.chatResponse) {
       // Just a chat message generated
       res.json({ message: response.chatResponse, brandUpdated: false });
    } else {
       // Update brand record
       brand.name = response.name || brand.name;
       brand.tagline = response.tagline || brand.tagline;
       brand.description = response.description || brand.description;
       brand.colors = response.colors || brand.colors;
       brand.fonts = response.fonts || brand.fonts;
       await brand.save();
       
       res.json({ brand, brandUpdated: true });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Chat failed.' });
  }
});

module.exports = router;
