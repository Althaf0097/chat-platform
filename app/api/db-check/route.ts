import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const userCount = await prisma.user.count();
        console.log("Database sucessfully connected")
        return NextResponse.json({
            success: true,
            message: "PostgreSQL connection sucessfully",
            totalUser: userCount,
        });
    } catch(error) {
        console.error("Database connection failed: ",error);
        return NextResponse.json({
            success: false,
            message: "Database connection faailed",
        }, { status: 500 });
    }
}
