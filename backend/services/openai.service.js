const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateBrandIdentity = async (businessName, category, audience) => {
  const prompt = `You are an expert brand strategist. Generate a core brand identity for:
  - Business Name: ${businessName}
  - Category: ${category}
  - Target Audience: ${audience}
  
  Please provide a JSON output containing:
  - "name": Suggested brand name (could vary slightly or stay the same)
  - "tagline": A catchy tagline
  - "description": A short core brand description
  - "colors": an object with hex codes for "primary", "secondary", "accent", "background", "text"
  - "fonts": an object with Google Font names for "heading", "body"
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: 'You are a brand expert. Always strictly output raw JSON without markdown formatting.' }, { role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });

  return JSON.parse(response.choices[0].message.content);
};

const generateSocialPosts = async (brandData) => {
  const prompt = `Based on the following brand identity, generate 3 engaging social media posts.
  Brand Data: ${JSON.stringify(brandData)}
  
  Provide a JSON output containing:
  "posts": an array of objects with "platform" (e.g., Instagram, Twitter), "content", and "hashtags".`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: 'You handle social media. Output JSON.' }, { role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });

  return JSON.parse(response.choices[0].message.content);
};

const generateLandingPage = async (brandData) => {
  const prompt = `Based on this brand data: ${JSON.stringify(brandData)}
  Generate text content for a simple landing page. 
  Output a JSON with: "heroHeadline", "heroSubheadline", "aboutText", "services" (array of 3 strings), "ctaText".`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: 'You write landing pages. Output JSON.' }, { role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices[0].message.content);
}

const chatBrandAssistant = async (brandData, userMessage) => {
  const prompt = `You are a brand refining assistant. 
  Current Brand Data: ${JSON.stringify(brandData)}
  
  User says: "${userMessage}"
  
  Refine the core brand identity details appropriately. Provide a fully updated JSON representing the NEW modified Brand Identity (name, tagline, description, colors object, fonts object).
  If the user asks for new content (like social posts), output a JSON with a "chatResponse" property instead with your reply.
  `;
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'system', content: 'You are a helpful AI brand designer. Output strictly JSON.' }, { role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices[0].message.content);
};

// Brand Score System
const evaluateBrand = async (brandData) => {
  const prompt = `Evaluate this brand identity on consistency, clarity, and completeness out of 100.
  Brand Data: ${JSON.stringify(brandData)}
  
  Output JSON:
  - "consistency": Number (0-100)
  - "clarity": Number (0-100)
  - "completeness": Number (0-100)
  - "suggestions": Array of strings (improvements)
  - "total": Number (average)
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: 'You are a strict brand judge. Output JSON.' }, { role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  return JSON.parse(response.choices[0].message.content);
}

module.exports = {
  generateBrandIdentity,
  generateSocialPosts,
  generateLandingPage,
  chatBrandAssistant,
  evaluateBrand
};
