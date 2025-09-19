import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { recaptchaToken, ...formData } = await request.json();

  // --- Anti-Spam Check 1: Honeypot ---
  if (formData.company_website) {
    console.log("Honeypot field filled. Blocking submission.");
    return NextResponse.json({ message: "Spam detected" }, { status: 400 });
  }

  // --- Anti-Spam Check 2: reCAPTCHA v3 Verification ---
  const secretKey = process.env.RECAPTCHA_V3_SECRET_KEY;
  // This is the correct verification URL for standard v3
  const verificationUrl = `https://www.google.com/recaptcha/api/siteverify`;

  try {
    const response = await fetch(verificationUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${secretKey}&response=${recaptchaToken}`,
    });
    
    const recaptchaResult = await response.json();

    /**
     * The reCAPTCHA result object looks like this:
     * {
     * "success": true|false,
     * "challenge_ts": "2024-01-01T12:00:00Z",
     * "hostname": "yourdomain.com",
     * "score": 0.9,
     * "action": "quote_form_submit"
     * }
     */

    // Check if verification was successful and the score is above a threshold
    if (!recaptchaResult.success || recaptchaResult.score < 0.5) {
      console.log("reCAPTCHA check failed:", recaptchaResult);
      return NextResponse.json({ message: "reCAPTCHA verification failed." }, { status: 403 });
    }
    
    // --- If all checks pass, proceed with your logic ---
    console.log("reCAPTCHA successful. Processing form data:", formData);
    // TODO: Add your logic to save the data to a database, send emails, etc.

    return NextResponse.json({ message: "Submission successful" }, { status: 200 });

  } catch (error) {
    console.error("reCAPTCHA verification error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}