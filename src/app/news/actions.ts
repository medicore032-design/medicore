"use server";

import { NewsArticle } from "@/types";
import axios from "axios";
import { formatDistanceToNow } from 'date-fns';

type GNewsApiArticle = {
  title: string;
  description: string;
  url: string;
  image: string | null;
  publishedAt: string;
  source: {
    name: string;
  };
};

type GNewsApiResponse = {
  totalArticles: number;
  articles: GNewsApiArticle[];
};

export async function getNews(): Promise<{ news: NewsArticle[], warning?: string, error?: string }> {
  try {
    // This demo uses a hardcoded API key for GNews.
    // In a real production application, this key should be stored securely in environment variables.
    // Example: process.env.GNEWS_API_KEY
    const apiKey = "49e897ec08420c6859c3f378417caadd";

    if (!apiKey) {
      return { news: [], error: "GNews API key is not configured." };
    }
    
    const url = `https://gnews.io/api/v4/top-headlines?country=in&category=health&max=10&apikey=${apiKey}`;
    
    const response = await axios.get<GNewsApiResponse>(url);

    if (!response.data.articles || response.data.articles.length === 0) {
      return { news: [], warning: "No health news found for India." };
    }
    
    const formattedNews: NewsArticle[] = response.data.articles.map((article) => ({
      id: article.url,
      title: article.title,
      source: article.source.name,
      published_at: formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true }),
      snippet: article.description,
      articleUrl: article.url,
    }));
    
    return { news: formattedNews };

  } catch (error) {
    console.error("Error fetching health news:", error);
    if (axios.isAxiosError(error) && error.response?.data?.errors) {
       return { news: [], error: `Failed to fetch health news: ${error.response.data.errors.join(', ')}` };
    }
    return { news: [], error: "Failed to fetch health news. Please check your network or API key." };
  }
}
