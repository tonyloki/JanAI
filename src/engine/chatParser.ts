import { Scheme, ChatMessage } from '../types';
import { getAllSchemes } from './eligibility';

interface KeywordMapping {
  keywords: string[];
  schemeIds: string[];
  response: string;
}

const KEYWORD_MAPPINGS: KeywordMapping[] = [
  {
    keywords: ['farmer', 'farm', 'agriculture', 'crop', 'land', 'kisan', 'farming', 'விவசாயி'],
    schemeIds: ['pm-kisan', 'farmer-fertilizer'],
    response: 'Based on your interest in farming, here are the schemes you may qualify for:'
  },
  {
    keywords: ['student', 'study', 'education', 'college', 'school', 'scholarship', 'laptop', 'மாணவர்'],
    schemeIds: ['national-scholarship', 'free-laptop', 'girl-child-education'],
    response: 'Here are education-related schemes that might benefit you:'
  },
  {
    keywords: ['old', 'senior', 'pension', 'elderly', 'retired', 'age', 'மூத்த'],
    schemeIds: ['old-age-pension'],
    response: 'Here are pension schemes for senior citizens:'
  },
  {
    keywords: ['widow', 'widowed', 'spouse', 'husband died', 'விதவை'],
    schemeIds: ['widow-pension'],
    response: 'Here is the pension scheme available for widows:'
  },
  {
    keywords: ['house', 'housing', 'home', 'shelter', 'construction', 'பிஎம்ஏவை', 'வீடு'],
    schemeIds: ['pmay-housing'],
    response: 'Here is the housing scheme you can apply for:'
  },
  {
    keywords: ['girl', 'daughter', 'beti', 'female education', 'women', 'பெண்'],
    schemeIds: ['girl-child-education', 'national-scholarship'],
    response: 'Here are schemes supporting girl child education:'
  },
  {
    keywords: ['fertilizer', 'subsidy', 'urea', 'manure', 'உரம்'],
    schemeIds: ['farmer-fertilizer'],
    response: 'Here is the fertilizer subsidy scheme for farmers:'
  },
  {
    keywords: ['all', 'every', 'list', 'show', 'available', 'what', 'which', 'எல்லா'],
    schemeIds: ['pm-kisan', 'pmay-housing', 'national-scholarship', 'old-age-pension', 'widow-pension', 'free-laptop', 'farmer-fertilizer', 'girl-child-education'],
    response: 'Here are all available government schemes in our database:'
  }
];

const GREETING_KEYWORDS = ['hello', 'hi', 'hey', 'help', 'start', 'vanakkam', 'வணக்கம்'];

const GREETING_RESPONSE = `Hello! 👋 I'm your AI Scheme Assistant. I can help you find government schemes based on your needs.

Try asking me:
• "What schemes are available for farmers?"
• "I am a student looking for scholarships"
• "Show pension schemes for senior citizens"
• "Housing schemes for low-income families"`;

const FALLBACK_RESPONSE = `I'm sorry, I couldn't find specific schemes matching your query. Here are some things you can ask me:

• "What schemes for farmers?"
• "Show me scholarship options"
• "Housing schemes available"
• "Pension for senior citizens"
• "Girl child education schemes"

You can also use the Profile page to get personalized scheme recommendations!`;

export function parseChat(userMessage: string): { response: string; schemes: Scheme[] } {
  const message = userMessage.toLowerCase().trim();
  const allSchemes = getAllSchemes();

  // Check for greetings
  if (GREETING_KEYWORDS.some(keyword => message.includes(keyword)) && message.length < 30) {
    return { response: GREETING_RESPONSE, schemes: [] };
  }

  // Find matching keyword mappings
  let bestMatch: KeywordMapping | null = null;
  let bestMatchCount = 0;

  for (const mapping of KEYWORD_MAPPINGS) {
    const matchCount = mapping.keywords.filter(keyword => message.includes(keyword)).length;
    if (matchCount > bestMatchCount) {
      bestMatchCount = matchCount;
      bestMatch = mapping;
    }
  }

  if (bestMatch && bestMatchCount > 0) {
    const matchedSchemes = allSchemes.filter(s => bestMatch!.schemeIds.includes(s.id));
    return {
      response: bestMatch.response,
      schemes: matchedSchemes
    };
  }

  // Fallback
  return { response: FALLBACK_RESPONSE, schemes: [] };
}

export function createChatMessage(type: 'user' | 'bot', text: string, schemes?: Scheme[]): ChatMessage {
  return {
    id: Date.now().toString() + Math.random().toString(36).substring(2),
    type,
    text,
    timestamp: new Date(),
    schemes
  };
}
