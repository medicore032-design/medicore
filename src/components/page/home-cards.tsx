import Link from 'next/link';
import { ArrowRight, Pill, Search, Biohazard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export function HomeCards() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Pill className="text-primary" />
            <CardTitle>Medicine Search</CardTitle>
          </div>
          <CardDescription>
            Find detailed information about any medicine.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action="/medicines" method="GET">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                name="medicineName"
                placeholder="Search for Paracetamol..."
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="mt-4 w-full" type="submit">
              Go to Medicine Database <ArrowRight className="ml-2" />
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Biohazard className="text-primary" />
            <CardTitle>Disease Info</CardTitle>
          </div>
          <CardDescription>
            Access comprehensive details about diseases.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action="/diseases" method="GET">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                name="diseaseName"
                placeholder="Search for Influenza..."
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="mt-4 w-full" type="submit">
              Explore Disease Library <ArrowRight className="ml-2" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
