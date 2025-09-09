import { WelcomeBanner } from '@/components/page/welcome-banner';
import { HomeCards } from '@/components/page/home-cards';
import { NewsSection } from '@/components/page/news-section';

export default async function Home() {
  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto grid gap-6">
        <WelcomeBanner />
        <HomeCards />
        <NewsSection limit={3} showViewAll={true} />
      </div>
    </main>
  );
}
