import Link from 'next/link';
import { Newspaper, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getNews } from '@/app/news/actions';

interface NewsSectionProps {
  // Optional: The number of news articles to display.
  // If not provided, all articles will be shown.
  limit?: number;
  // Optional: Whether to show a "View all" button.
  // Defaults to false.
  showViewAll?: boolean;
}

export async function NewsSection({ limit, showViewAll = false }: NewsSectionProps) {
  const { news, warning, error } = await getNews();
  const articlesToDisplay = limit ? news.slice(0, limit) : news;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Newspaper className="text-primary" />
          <h2 className="font-headline text-2xl">Latest Health News</h2>
        </div>
        {showViewAll && (
          <Link href="/news" passHref>
            <Button variant="link" className="text-sm">
              View all
            </Button>
          </Link>
        )}
      </div>
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {warning && (
        <Alert>
          <AlertTitle>No News</AlertTitle>
          <AlertDescription>{warning}</AlertDescription>
        </Alert>
      )}
      {!error && !warning && articlesToDisplay.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {articlesToDisplay.map((article) => (
            <Card key={article.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-base">{article.title}</CardTitle>
                <CardDescription>
                  {article.source} &middot; {article.published_at}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {article.snippet}
                </p>
                {
                  !limit && (
                     <Button asChild variant="link" className="px-0 mt-4">
                        <Link href={article.articleUrl} target="_blank" rel="noopener noreferrer">
                        Read More <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                  )
                }
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      {!error && !warning && articlesToDisplay.length === 0 && (
        <div className="border rounded-lg p-4">
          <p className="text-muted-foreground text-center">
            No news available at this time.
          </p>
        </div>
      )}
    </div>
  );
}
