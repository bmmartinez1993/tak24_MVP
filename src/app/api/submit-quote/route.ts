import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { recaptchaToken, ...formData } = await request.json();

  // --- Anti-Spam Check 1: Honeypot ---
  if (formData.company_website) {
    console.log("Honeypot field filled. Blocking submission.");
    return NextResponse.json({ message: "Spam detected" }, { status: 400 });
  }

  // --- Anti-Spam Check 2: reCAPTCHA Enterprise Assessment ---
  const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID;
  const apiKey = process.env.GOOGLE_CLOUD_API_KEY;
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  
  const assessmentUrl = `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${apiKey}`;

  // This is the JSON body you mentioned
  const assessmentRequest = {
    event: {
      token: recaptchaToken,
      siteKey: siteKey,
      expectedAction: "QUOTE_SUBMIT", // This should match the action from the frontend
    },
  };

  try {
    const assessmentResponse = await fetch(assessmentUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(assessmentRequest),
    });

    const assessmentResult = await assessmentResponse.json();
    
    // Check if the assessment was successful and if the score is high enough
    if (!assessmentResult.tokenProperties?.valid || assessmentResult.riskAnalysis?.score < 0.7) {
      console.log("reCAPTCHA assessment failed. Score:", assessmentResult.riskAnalysis?.score);
      return NextResponse.json({ message: "reCAPTCHA verification failed." }, { status: 403 });
    }

    // --- If all checks pass, proceed with your logic ---
    console.log("reCAPTCHA successful. Processing form data:", formData);
    // TODO: Add your logic to save the data to a database, send emails, etc.

    return NextResponse.json({ message: "Submission successful" }, { status: 200 });

  } catch (error) {
    console.error("Error creating reCAPTCHA assessment:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}