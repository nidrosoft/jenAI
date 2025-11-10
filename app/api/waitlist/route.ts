import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Prepare email content
    const emailContent = `
New Waitlist Signup for JeniferAI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 Name: ${name}
📧 Email: ${email}
📱 Phone: ${phone || 'Not provided'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Submitted: ${new Date().toLocaleString('en-US', { 
  timeZone: 'America/Los_Angeles',
  dateStyle: 'full',
  timeStyle: 'long'
})}
    `.trim();

    // Send email using a service (we'll use a simple mailto approach for now)
    // In production, you'd use SendGrid, Resend, or similar
    
    // For now, we'll log it and return success
    // You can integrate with an email service later
    console.log('Waitlist Signup:', { name, email, phone });
    console.log('Email to send to: nidrosoft@outlook.com');
    console.log(emailContent);

    // Here you would integrate with an email service like:
    // - SendGrid
    // - Resend
    // - Nodemailer with SMTP
    // - AWS SES
    
    // For demonstration, we'll use a webhook approach
    // You can replace this with your preferred email service
    
    try {
      // Example: Using a webhook or email service
      // Uncomment and configure when ready
      /*
      await fetch('YOUR_WEBHOOK_URL', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'nidrosoft@outlook.com',
          subject: 'New JeniferAI Waitlist Signup',
          text: emailContent,
          name,
          email,
          phone
        })
      });
      */
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      // Continue anyway - we don't want to fail the signup
    }

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Successfully joined the waitlist!',
        data: { name, email }
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Waitlist API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
