import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { certificate } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: Request) {
    const session = await auth.api.getSession({
        headers: req.headers
    });

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const userCertificates = await db.query.certificate.findMany({
            where: eq(certificate.userId, session.user.id),
            orderBy: [desc(certificate.createdAt)]
        });

        return NextResponse.json(userCertificates);
    } catch (error) {
        console.error("Failed to fetch certificates:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    const session = await auth.api.getSession({
        headers: req.headers
    });

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { templateId, recipientName, courseName, instructorName, date, config } = body;

        const newCertificate = await db.insert(certificate).values({
            id: uuidv4(),
            userId: session.user.id,
            templateId,
            recipientName,
            courseName,
            instructorName,
            date,
            config: config ? JSON.stringify(config) : null,
            createdAt: new Date(),
            updatedAt: new Date(),
        }).returning();

        return NextResponse.json(newCertificate[0]);
    } catch (error) {
        console.error("Failed to save certificate:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
