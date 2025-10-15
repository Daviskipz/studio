import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MapComponent } from "./map-component";
import { Truck } from "lucide-react";

export default function TrackingPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="h-[calc(100vh-12rem)]">
          <MapComponent />
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Request Progress</CardTitle>
            <CardDescription>
              Your waste collection is on its way.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-1">
                <p className="text-sm font-medium">Status</p>
                <p className="text-sm text-muted-foreground">En Route</p>
              </div>
              <Progress value={66} />
            </div>
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <div className="bg-muted rounded-full p-2">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                        <p className="font-medium">Estimated Arrival</p>
                        <p className="text-2xl font-bold">10-15 minutes</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                     <div className="bg-muted rounded-full p-2">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                        <p className="font-medium">Driver</p>
                        <p className="text-muted-foreground">John A.</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                     <div className="bg-muted rounded-full p-2">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                        <p className="font-medium">Vehicle</p>
                        <p className="text-muted-foreground">Truck #EC-102</p>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
