import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function WelcomeBanner() {
    return (
        <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">
                Welcome to MediCore Hub
              </CardTitle>
              <CardDescription>
                Your central hub for medical information and personalized health
                insights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Search for medicines, learn about diseases, and stay updated with the
                latest health news.
              </p>
            </CardContent>
        </Card>
    )
}
