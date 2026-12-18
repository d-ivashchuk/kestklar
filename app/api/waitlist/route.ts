import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, source } = await req.json();
    const signupSource =
      source === "e1kv-guide-top" || source === "e1kv-guide-bottom" ? source : "waitlist";

    if (typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const loopsApiKey = process.env.LOOPS_API_KEY;

    if (!loopsApiKey) {
      // Never count a simulated signup as a production conversion.
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json({ error: "Waitlist unavailable" }, { status: 503 });
      }
      console.log("LOOPS_API_KEY not set; simulated signup");
      return NextResponse.json({ success: true });
    }

    // Check if already signed up
    const findRes = await fetch(`https://app.loops.so/api/v1/contacts/find?email=${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${loopsApiKey}` },
    });
    if (findRes.ok) {
      const found = await findRes.json();
      if (Array.isArray(found) && found.length > 0) {
        return NextResponse.json({ error: "already_subscribed" }, { status: 409 });
      }
    }

    const res = await fetch("https://app.loops.so/api/v1/contacts/create", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${loopsApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        source: signupSource,
        subscribed: true,
        userGroup: "waitlist",
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Loops error:", error);
      return NextResponse.json(
        { error: "Failed to add to waitlist" },
        { status: 500 }
      );
    }

    // Send welcome transactional email
    await fetch("https://app.loops.so/api/v1/transactional", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${loopsApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        transactionalId: "cmoqa4dje3ni50i0g5jl7xzhe",
        email,
      }),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
