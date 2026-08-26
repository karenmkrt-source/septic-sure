import { NextResponse } from "next/server";

/**
 * Creates a Razorpay order server-side so the secret key never reaches the
 * browser. This route only activates when RAZORPAY_KEY_ID and
 * RAZORPAY_KEY_SECRET are set in the environment (see .env.example).
 *
 * Razorpay test-mode setup:
 * 1. Sign up at https://dashboard.razorpay.com and switch to Test Mode.
 * 2. Settings -> API Keys -> Generate Test Key. Copy the Key Id and Key Secret.
 * 3. Put them in .env.local as RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET, and the
 *    Key Id again as NEXT_PUBLIC_RAZORPAY_KEY_ID (safe to expose — it is the
 *    public identifier used by the client-side checkout widget).
 * 4. Set paymentMethods.razorpay.enabled to true in src/data/siteContent.ts.
 * 5. Use Razorpay's published test card/UPI credentials to complete a
 *    payment in test mode — no real money moves.
 */
export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json(
      {
        error:
          "Razorpay is not configured on this server. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your environment to enable online payments.",
      },
      { status: 501 }
    );
  }

  let amountInPaise: number;
  try {
    const body = await request.json();
    const amount = Number(body?.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json({ error: "Invalid order amount." }, { status: 400 });
    }
    amountInPaise = Math.round(amount * 100);
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  try {
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: "INR",
        receipt: `septic-sure-${Date.now()}`,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      return NextResponse.json(
        { error: "Razorpay order creation failed.", details: errorBody },
        { status: 502 }
      );
    }

    const order = await response.json();
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json(
      { error: "Could not reach Razorpay. Please try again." },
      { status: 502 }
    );
  }
}
