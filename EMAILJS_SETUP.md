# EmailJS Setup Instructions for Contact Form

## Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account

## Step 2: Add Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail recommended)
4. Follow the prompts to connect your email

## Step 3: Create Email Template
1. Go to "Email Templates" in the dashboard
2. Click "Create New Template"
3. Use these template variables:
   - `{{user_name}}` - Sender's name
   - `{{user_email}}` - Sender's email
   - `{{message}}` - The message content

### Example Template:

**Subject:** New Message from {{user_name}}

**Body:**
```
Hello Preeti,

You have received a new message from your portfolio contact form.

From: {{user_name}}
Email: {{user_email}}

Message:
{{message}}

---
Sent via Portfolio Contact Form
```

## Step 4: Get Your Credentials
1. Service ID: Found in "Email Services" section
2. Template ID: Found in "Email Templates" section  
3. Public Key: Found in "Account" > "General"

## Step 5: Update Contact.tsx
Replace the placeholder values in `src/app/components/Contact.tsx`:

```typescript
const serviceId = "YOUR_SERVICE_ID_HERE";
const templateId = "YOUR_TEMPLATE_ID_HERE";
const publicKey = "YOUR_PUBLIC_KEY_HERE";
```

## Step 6: Test Your Form
1. Fill out the contact form on your portfolio
2. Check your email for the message
3. Verify the sender can see a success message

## Optional: Environment Variables
For better security, you can use environment variables:

1. Create `.env.local` file in the project root
2. Add:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

3. Update Contact.tsx to use:
```typescript
const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;
```

## Troubleshooting
- **Emails not sending**: Check your EmailJS dashboard for error logs
- **"Forbidden" error**: Verify your public key is correct
- **Template not found**: Ensure template ID matches exactly
- **Service error**: Reconnect your email service in EmailJS dashboard
