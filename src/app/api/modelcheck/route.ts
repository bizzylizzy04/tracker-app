import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Habit from "@/models/Habit";
import Entry from "@/models/Entry";

export async function GET() {
  try {
    await dbConnect();

    const [habits, entries] = await Promise.all([
      Habit.countDocuments(),
      Entry.countDocuments(),
    ]);

    return NextResponse.json({ habits, entries });
  } catch (err: unknown) {
    // Narrow the type safely
    if (err instanceof Error) {
      return NextResponse.json(
        { ok: false, error: err.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: false, error: "Unknown error" },
      { status: 500 }
    );
  }
}
