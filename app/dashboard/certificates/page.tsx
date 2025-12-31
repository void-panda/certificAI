"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, ExternalLink, Search, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";

export default function MyCertificatesPage() {
    const { data: session, isPending } = useSession();
    const [certificates, setCertificates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (!isPending && !session) {
            router.push("/sign-in");
            return;
        }

        const fetchCertificates = async () => {
            try {
                const res = await fetch('/api/certificates');
                if (res.ok) {
                    const data = await res.json();
                    setCertificates(data);
                }
            } catch (error) {
                console.error("Failed to fetch:", error);
            } finally {
                setLoading(false);
            }
        };

        if (session) {
            fetchCertificates();
        }
    }, [session, isPending, router]);

    const filteredCertificates = certificates.filter(c =>
        c.recipientName.toLowerCase().includes(search.toLowerCase()) ||
        c.courseName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">My Certificates</h1>
                    <p className="text-muted-foreground">Manage and download your generated certificates.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search recipient or course..."
                            className="pl-9 bg-background"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <Card className="bg-card border-border shadow-sm overflow-hidden">
                <CardHeader className="p-0"></CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-accent/50">
                            <TableRow>
                                <TableHead className="w-[300px]">Recipient & Course</TableHead>
                                <TableHead>Template</TableHead>
                                <TableHead>Date Issued</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell><div className="h-10 w-full bg-muted animate-pulse rounded" /></TableCell>
                                        <TableCell><div className="h-6 w-24 bg-muted animate-pulse rounded" /></TableCell>
                                        <TableCell><div className="h-6 w-32 bg-muted animate-pulse rounded" /></TableCell>
                                        <TableCell><div className="h-6 w-16 bg-muted animate-pulse rounded" /></TableCell>
                                        <TableCell><div className="h-10 w-10 ml-auto bg-muted animate-pulse rounded" /></TableCell>
                                    </TableRow>
                                ))
                            ) : filteredCertificates.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-64 text-center">
                                        <div className="flex flex-col items-center justify-center text-muted-foreground">
                                            <FileText className="w-12 h-12 mb-4 opacity-20" />
                                            <p className="text-lg font-medium">No certificates found</p>
                                            <p className="text-sm">Try generating one first!</p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredCertificates.map((cert) => (
                                    <TableRow key={cert.id} className="hover:bg-accent/5 transition-colors group">
                                        <TableCell className="py-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-foreground">{cert.recipientName}</span>
                                                <span className="text-sm text-muted-foreground line-clamp-1">{cert.courseName}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="capitalize bg-primary/5 border-primary/10">
                                                {cert.templateId.replace(/-/g, ' ')}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {format(new Date(cert.createdAt), 'MMM d, yyyy')}
                                        </TableCell>
                                        <TableCell>
                                            <Badge className="bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20">
                                                Active
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                                                    <Download className="w-4 h-4" />
                                                </Button>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                            <MoreHorizontal className="w-4 h-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-48">
                                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                        <DropdownMenuItem onClick={() => router.push(`/generate/${cert.templateId}`)}>
                                                            <ExternalLink className="w-4 h-4 mr-2" />
                                                            Use Template
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem className="text-destructive">
                                                            Delete Forever
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
