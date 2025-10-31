import { Quote, Tag } from '../types';

const BASE_URL = 'https://api.quotable.io';

export const fetchRandomQuote = async (tag?: string, author?: string): Promise<Quote> => {
  const url = new URL(`${BASE_URL}/quotes/random`);
  const params = new URLSearchParams();

  if (tag) {
    params.append('tags', tag);
  }
  if (author) {
    params.append('author', author);
  }

  url.search = params.toString();

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: any[] = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('No quotes found for the selected filter.');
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

export const fetchAllTags = async (): Promise<Tag[]> => {
    try {
        const response = await fetch(`${BASE_URL}/tags`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch tags:", error);
        throw error;
    }
};
