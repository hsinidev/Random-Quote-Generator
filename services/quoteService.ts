
import { Quote } from '../types';

const API_URL = 'https://api.quotable.io/quotes/random';

export const fetchRandomQuote = async (): Promise<Quote> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: any[] = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Invalid API response format');
    }

    const firstQuote = data[0];
    if (!firstQuote.content || !firstQuote.author) {
        throw new Error('API response is missing required fields');
    }

    return {
      content: firstQuote.content,
      author: firstQuote.author,
    };
  } catch (error) {
    console.error("Failed to fetch random quote:", error);
    throw error;
  }
};
