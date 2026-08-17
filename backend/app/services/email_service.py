import logging
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import Optional

from backend.app.core.config import settings

logger = logging.getLogger("email_service")
logging.basicConfig(level=logging.INFO)


class EmailService:
    """
    Service responsible for dispatching responsive, branded emails (welcome emails, notifications).
    Supports production SMTP (STARTTLS, SSL, Auth) and an automatic dev/mock mode for local development.
    """

    @staticmethod
    def get_welcome_email_html(recipient_name: str, frontend_url: str) -> str:
        """
        Renders a responsive, modern HTML welcome email with sleek Indigo/Slate styling,
        feature spotlight cards, and a direct onboarding CTA.
        """
        name = recipient_name.strip() if recipient_name else "there"
        dashboard_url = f"{frontend_url.rstrip('/')}/dashboard"
        onboarding_url = f"{frontend_url.rstrip('/')}/onboarding"

        return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to AI Career Intelligence</title>
  <style>
    /* Client-specific resets */
    body, table, td, a {{ -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }}
    table, td {{ mso-table-lspace: 0pt; mso-table-rspace: 0pt; }}
    img {{ -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }}
    body {{ margin: 0; padding: 0; width: 100% !important; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f3f4f6; }}
    a {{ color: #6366f1; text-decoration: none; }}
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #0b0f19;">
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #0b0f19; padding: 30px 10px;">
    <tr>
      <td align="center">
        <!-- Main Email Container -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #111827; border: 1px solid #1f2937; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);">
          
          <!-- Header with Gradient Accent -->
          <tr>
            <td style="padding: 36px 32px 24px 32px; background: linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%); text-align: center; border-bottom: 1px solid #3730a3;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="margin-bottom: 16px;">
                <tr>
                  <td style="background-color: #4f46e5; width: 44px; height: 44px; border-radius: 12px; text-align: center; vertical-align: middle; font-size: 22px; font-weight: bold; color: #ffffff;">
                    ⚡
                  </td>
                </tr>
              </table>
              <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">
                AI Career Intelligence
              </h1>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #c7d2fe; font-weight: 500; text-transform: uppercase; letter-spacing: 1px;">
                Precision Career Acceleration
              </p>
            </td>
          </tr>

          <!-- Welcome Body -->
          <tr>
            <td style="padding: 32px 32px 20px 32px;">
              <h2 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 700; color: #f9fafb;">
                Welcome aboard, {name}! 🎉
              </h2>
              <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #9ca3af;">
                We are thrilled to welcome you to the <strong style="color: #e5e7eb;">AI Career Intelligence Platform</strong>. Your account has been successfully created and you're all set to supercharge your career path with deep AI insights.
              </p>

              <!-- Feature Highlights Box -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #1a2234; border: 1px solid #2d3748; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <p style="margin: 0 0 12px 0; font-size: 12px; font-weight: 700; color: #818cf8; text-transform: uppercase; letter-spacing: 0.8px;">
                      What You Can Do Right Now
                    </p>

                    <!-- Feature 1 -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 10px;">
                      <tr>
                        <td width="28" valign="top" style="font-size: 16px;">📄</td>
                        <td style="font-size: 13px; color: #e2e8f0; line-height: 1.4;">
                          <strong style="color: #ffffff;">AI Resume Parser:</strong> Upload your PDF or DOCX resume to instantly extract technical & soft skills and calculate ATS score.
                        </td>
                      </tr>
                    </table>

                    <!-- Feature 2 -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 10px;">
                      <tr>
                        <td width="28" valign="top" style="font-size: 16px;">🎯</td>
                        <td style="font-size: 13px; color: #e2e8f0; line-height: 1.4;">
                          <strong style="color: #ffffff;">Job Matching & Gap Radar:</strong> Compare your profile against target roles and receive customized optimization advice.
                        </td>
                      </tr>
                    </table>

                    <!-- Feature 3 -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 10px;">
                      <tr>
                        <td width="28" valign="top" style="font-size: 16px;">🗺️</td>
                        <td style="font-size: 13px; color: #e2e8f0; line-height: 1.4;">
                          <strong style="color: #ffffff;">Personalized Career Roadmap:</strong> Get structured 3-month to 1-year milestone plans with curated resources.
                        </td>
                      </tr>
                    </table>

                    <!-- Feature 4 -->
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%;">
                      <tr>
                        <td width="28" valign="top" style="font-size: 16px;">🎙️</td>
                        <td style="font-size: 13px; color: #e2e8f0; line-height: 1.4;">
                          <strong style="color: #ffffff;">AI Mock Interviewer:</strong> Practice real-world behavioral and technical interview questions with instant AI feedback.
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

              <!-- Call to Action Button -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="text-align: center; margin: 28px 0;">
                <tr>
                  <td align="center">
                    <a href="{onboarding_url}" target="_blank" style="display: inline-block; background-color: #4f46e5; color: #ffffff; font-weight: 700; font-size: 14px; padding: 14px 32px; border-radius: 10px; text-decoration: none; box-shadow: 0 4px 14px 0 rgba(79, 70, 229, 0.4); text-align: center;">
                      Get Started &rarr; Complete Profile
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 20px 0 0 0; font-size: 13px; line-height: 1.5; color: #6b7280; text-align: center;">
                Direct dashboard access: <a href="{dashboard_url}" style="color: #818cf8; text-decoration: underline;">{dashboard_url}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 20px 32px; background-color: #0d131f; border-top: 1px solid #1f2937; text-align: center;">
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #6b7280;">
                &copy; 2026 {settings.PROJECT_NAME}. All rights reserved.
              </p>
              <p style="margin: 0; font-size: 11px; color: #4b5563;">
                You received this email because you created an account on the AI Career Intelligence Platform.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
"""

    @staticmethod
    def get_welcome_email_text(recipient_name: str, frontend_url: str) -> str:
        """
        Plain-text fallback version of the welcome email.
        """
        name = recipient_name.strip() if recipient_name else "there"
        dashboard_url = f"{frontend_url.rstrip('/')}/dashboard"
        onboarding_url = f"{frontend_url.rstrip('/')}/onboarding"

        return f"""Welcome to AI Career Intelligence, {name}!

Thank you for signing up. Your account is now active.

Here is what you can do with your new account:
1. Upload & Parse Resume: Instant skill extraction and ATS optimization scoring.
2. Job Description Matcher: Compare your skillset against target roles and discover gaps.
3. Dynamic Career Roadmap: Step-by-step milestones tailored to your career trajectory.
4. AI Mock Interviewer: Practice tailored interview questions and receive actionable feedback.

Get started right away by completing your onboarding:
{onboarding_url}

Or visit your dashboard:
{dashboard_url}

Best regards,
The {settings.PROJECT_NAME} Team
"""

    @classmethod
    def send_welcome_email(cls, recipient_email: str, recipient_name: Optional[str] = None) -> bool:
        """
        Dispatches the welcome email to the recipient.
        Executes via SMTP if configured, or gracefully outputs to server log in dev/mock mode.
        Safe against unhandled exceptions.
        """
        if not settings.EMAIL_ENABLED:
            logger.info(f"Email notifications disabled (EMAIL_ENABLED=False). Skipping welcome email to {recipient_email}")
            return True

        name = recipient_name or recipient_email.split("@")[0]
        subject = f"Welcome to {settings.PROJECT_NAME} - Your AI Career Copilot"
        html_content = cls.get_welcome_email_html(recipient_name=name, frontend_url=settings.FRONTEND_URL)
        text_content = cls.get_welcome_email_text(recipient_name=name, frontend_url=settings.FRONTEND_URL)

        # Check if SMTP configuration is provided
        if not settings.SMTP_HOST or not settings.SMTP_HOST.strip():
            logger.info(
                f"\n=======================================================\n"
                f"[EMAIL SERVICE - DEV/MOCK MODE]\n"
                f"To: {name} <{recipient_email}>\n"
                f"From: {settings.EMAILS_FROM_NAME} <{settings.EMAILS_FROM_EMAIL}>\n"
                f"Subject: {subject}\n"
                f"Status: Simulating successful email delivery (SMTP_HOST not set)\n"
                f"CTA Link: {settings.FRONTEND_URL}/onboarding\n"
                f"=======================================================\n"
            )
            return True

        # Production SMTP Sending
        try:
            msg = MIMEMultipart("alternative")
            msg["Subject"] = subject
            msg["From"] = f"{settings.EMAILS_FROM_NAME} <{settings.EMAILS_FROM_EMAIL}>"
            msg["To"] = recipient_email

            part1 = MIMEText(text_content, "plain", "utf-8")
            part2 = MIMEText(html_content, "html", "utf-8")
            msg.attach(part1)
            msg.attach(part2)

            if settings.SMTP_SSL:
                server = smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15)
            else:
                server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15)
                if settings.SMTP_TLS:
                    server.starttls()

            if settings.SMTP_USER and settings.SMTP_PASSWORD:
                server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)

            server.sendmail(settings.EMAILS_FROM_EMAIL, [recipient_email], msg.as_string())
            server.quit()
            logger.info(f"Successfully sent welcome email to {recipient_email} via SMTP ({settings.SMTP_HOST}:{settings.SMTP_PORT})")
            return True
        except Exception as e:
            logger.error(f"Failed to send welcome email to {recipient_email} via SMTP: {str(e)}")
            # Return False but do not raise, ensuring background task safety
            return False
