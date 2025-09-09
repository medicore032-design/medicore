import { NewsSection } from '@/components/page/news-section';

export default async function NewsPage() {
  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="font-headline text-2xl font-semibold md:text-3xl">
          Health News
        </h1>
        <p className="text-muted-foreground">
          Stay up-to-date with the latest health news from India.
        </p>
        <NewsSection />
      </div>
    </main>
  );
}
