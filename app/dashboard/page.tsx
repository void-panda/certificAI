"use client";

import { useSession } from "@/lib/auth-client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, FileText, Download, Clock, Star, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  if (!isPending && !session) {
    router.push("/sign-in");
    return null;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, {session?.user.name} 👋</h1>
        <p className="text-muted-foreground">Here's what's happening with your certificates.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Certificates</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Generations</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Current month</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Downloads</CardTitle>
              <Download className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">28</div>
              <p className="text-xs text-muted-foreground">+12% from last week</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Credits Used</CardTitle>
              <Star className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">150 / 200 credits left</p>
            </CardContent>
          </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle>Recent Certificates</CardTitle>
            <CardDescription>You generated 3 certificates this week.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 p-3 rounded-lg border border-border bg-accent/5 hover:bg-accent/10 transition-colors">
                    <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center border border-primary/20">
                        <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <p className="font-medium text-foreground">Cyber Security Workshop</p>
                        <p className="text-sm text-muted-foreground text-xs uppercase">Professional Achievement</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-medium text-foreground">Dec 28, 2025</p>
                        <p className="text-xs text-muted-foreground">ID: #CST-129</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-lg border border-border bg-accent/5 hover:bg-accent/10 transition-colors">
                    <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center border border-primary/20">
                        <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <p className="font-medium text-foreground">Advanced React Bootcamp</p>
                        <p className="text-sm text-muted-foreground text-xs uppercase">Workshop Completion</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-medium text-foreground">Dec 24, 2025</p>
                        <p className="text-xs text-muted-foreground">ID: #RE-442</p>
                    </div>
                </div>
                <Button variant="outline" className="w-full mt-2">View All Certificates</Button>
             </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 bg-card border-border shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Start generating or manage your account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
             <Link href="/templates">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                    <PlusCircle className="w-4 h-4" />
                    Generate New Certificate
                </Button>
             </Link>
             <Link href="/dashboard/certificates">
                <Button variant="secondary" className="w-full gap-2">
                    <FileText className="w-4 h-4" />
                    Manage My Certificates
                </Button>
             </Link>
             <Link href="/dashboard/settings">
                <Button variant="outline" className="w-full gap-2">
                    <Settings className="w-4 h-4" />
                    Organization Settings
                </Button>
             </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
