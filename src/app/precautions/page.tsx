import {
  getGeneralHealthTopics,
  getIndiaSpecificPrecautions,
} from "./actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield, Droplets } from "lucide-react";

export default async function PrecautionsPage() {
  const { topics, error: apiError } = await getGeneralHealthTopics();
  const { precautions, error: staticError } = await getIndiaSpecificPrecautions();

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
            <h1 className="font-headline text-2xl font-semibold md:text-3xl">
                Health Precautions
            </h1>
            <p className="text-muted-foreground">
                General and India-specific health advice to keep you safe.
            </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>India-Specific Precautions</CardTitle>
            <CardDescription>
              Key safety measures for travelers and residents in India.
              Source: CDC Travel Advisory &amp; general guidelines.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {staticError && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{staticError}</AlertDescription>
              </Alert>
            )}
            {precautions && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-primary" />
                    Water and Food Safety
                  </h3>
                  <ul className="list-disc list-inside text-muted-foreground mt-2">
                    {precautions.water_and_food.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    General Safety
                  </h3>
                   <ul className="list-disc list-inside text-muted-foreground mt-2">
                    {precautions.general_safety.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>General Health Advice</CardTitle>
            <CardDescription>
              General health and wellness topics. Source: MyHealthfinder (USA)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {apiError && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{apiError}</AlertDescription>
              </Alert>
            )}
            {topics && topics.length > 0 && (
              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {topics.map((topic) => (
                  <li key={topic.Id}>
                    <a
                      href={topic.URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-primary"
                    >
                      {topic.Title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {topics?.length === 0 && !apiError && (
                <p className="text-muted-foreground">No general health topics available at the moment.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
