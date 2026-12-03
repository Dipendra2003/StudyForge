/**
 * Email Templates for Authentication System
 * 
 * This module provides HTML and plain text email templates for:
 * - Email verification
 * - Password reset
 * - Password changed notification
 * 
 * Requirements: 7.5
 * 
 * All templates include:
 * - HTML version with inline CSS for email client compatibility
 * - Plain text fallback
 * - Branding with application name
 * - Clear call-to-action
 */

interface EmailTemplate {
  html: string;
  text: string;
}

/**
 * Generate email verification template
 * 
 * @param username - The user's username
 * @param verificationLink - Full URL for email verification
 * @param otp - 8-digit OTP code
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getVerificationEmailTemplate(
  username: string,
  verificationLink: string,
  otp: string,
  appUrl: string
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Verify Your Email - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-otp {
        font-size: 24px !important;
        letter-spacing: 4px !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
    @media only screen and (max-width: 480px) {
      .mobile-otp {
        font-size: 20px !important;
        letter-spacing: 2px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">StudyForge</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Welcome, ${username}!</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                Thank you for signing up for StudyForge. To complete your registration and start using your account, please verify your email address.
              </p>
              
              <p class="mobile-text" style="margin: 0 0 30px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                You can verify your email in two ways:
              </p>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${verificationLink}" style="height:48px;v-text-anchor:middle;width:250px;" arcsize="13%" stroke="f" fillcolor="#667eea">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">Verify Email Address</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${verificationLink}" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); min-height: 44px; line-height: 1.5;">
                      Verify Email Address
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <div class="mobile-padding-small" style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #4a4a4a; font-size: 14px; font-weight: 600;">
                  Or enter this verification code:
                </p>
                <p class="mobile-otp" style="margin: 0; color: #1a1a1a; font-size: 32px; font-weight: 700; letter-spacing: 8px; font-family: 'Courier New', monospace; word-break: break-all;">
                  ${otp}
                </p>
              </div>
              
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.6;">
                This verification link and code will expire in <strong>24 hours</strong>.
              </p>
              
              <p style="margin: 0 0 30px; color: #6b7280; font-size: 14px; line-height: 1.6;">
                If you didn't create an account with StudyForge, you can safely ignore this email.
              </p>
              
              <div style="border-top: 1px solid #e5e7eb; margin: 30px 0;"></div>
              
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 12px; line-height: 1.6;">
                If the button doesn't work, copy and paste this link into your browser:
              </p>
              <p style="margin: 0; color: #667eea; font-size: 12px; word-break: break-all; line-height: 1.5;">
                ${verificationLink}
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is an automated message, please do not reply to this email.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
Welcome to StudyForge!

Hi ${username},

Thank you for signing up for StudyForge. To complete your registration and start using your account, please verify your email address.

You can verify your email in two ways:

1. Click this link:
${verificationLink}

2. Or enter this verification code:
${otp}

This verification link and code will expire in 24 hours.

If you didn't create an account with StudyForge, you can safely ignore this email.

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is an automated message, please do not reply to this email.
  `.trim();

  return { html, text };
}

/**
 * Generate password reset email template
 * 
 * @param username - The user's username
 * @param resetLink - Full URL for password reset
 * @param otp - 8-digit OTP code
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getPasswordResetEmailTemplate(
  username: string,
  resetLink: string,
  otp: string,
  appUrl: string
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Reset Your Password - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-otp {
        font-size: 24px !important;
        letter-spacing: 4px !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
    @media only screen and (max-width: 480px) {
      .mobile-otp {
        font-size: 20px !important;
        letter-spacing: 2px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">StudyForge</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Password Reset Request</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                Hi ${username},
              </p>
              
              <p class="mobile-text" style="margin: 0 0 30px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                We received a request to reset your password for your StudyForge account. You can reset your password in two ways:
              </p>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${resetLink}" style="height:48px;v-text-anchor:middle;width:200px;" arcsize="13%" stroke="f" fillcolor="#667eea">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">Reset Password</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${resetLink}" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); min-height: 44px; line-height: 1.5;">
                      Reset Password
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <div class="mobile-padding-small" style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #4a4a4a; font-size: 14px; font-weight: 600;">
                  Or enter this reset code:
                </p>
                <p class="mobile-otp" style="margin: 0; color: #1a1a1a; font-size: 32px; font-weight: 700; letter-spacing: 8px; font-family: 'Courier New', monospace; word-break: break-all;">
                  ${otp}
                </p>
              </div>
              
              <div class="mobile-padding-small" style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #92400e; font-size: 14px; font-weight: 600;">
                  ⚠️ Security Notice
                </p>
                <p style="margin: 0; color: #78350f; font-size: 14px; line-height: 1.6;">
                  This password reset link and code will expire in <strong>1 hour</strong> for your security.
                </p>
              </div>
              
              <p style="margin: 0 0 30px; color: #6b7280; font-size: 14px; line-height: 1.6;">
                If you didn't request a password reset, please ignore this email or contact support if you have concerns about your account security.
              </p>
              
              <div style="border-top: 1px solid #e5e7eb; margin: 30px 0;"></div>
              
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 12px; line-height: 1.6;">
                If the button doesn't work, copy and paste this link into your browser:
              </p>
              <p style="margin: 0; color: #667eea; font-size: 12px; word-break: break-all; line-height: 1.5;">
                ${resetLink}
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is an automated message, please do not reply to this email.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
Password Reset Request

Hi ${username},

We received a request to reset your password for your StudyForge account. You can reset your password in two ways:

1. Click this link:
${resetLink}

2. Or enter this reset code:
${otp}

⚠️ SECURITY NOTICE
This password reset link and code will expire in 1 hour for your security.

If you didn't request a password reset, please ignore this email or contact support if you have concerns about your account security.

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is an automated message, please do not reply to this email.
  `.trim();

  return { html, text };
}

/**
 * Generate password changed notification email template
 * 
 * @param username - The user's username
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getPasswordChangedEmailTemplate(
  username: string,
  appUrl: string
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Password Changed - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-icon {
        width: 48px !important;
        height: 48px !important;
        line-height: 48px !important;
      }
      .mobile-icon span {
        font-size: 24px !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">StudyForge</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Password Successfully Changed</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                Hi ${username},
              </p>
              
              <p class="mobile-text" style="margin: 0 0 30px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                This is a confirmation that the password for your StudyForge account has been successfully changed.
              </p>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center">
                    <div class="mobile-icon" style="display: inline-block; width: 64px; height: 64px; background-color: #10b981; border-radius: 50%; text-align: center; line-height: 64px;">
                      <span style="color: #ffffff; font-size: 32px;">✓</span>
                    </div>
                  </td>
                </tr>
              </table>
              
              <div class="mobile-padding-small" style="background-color: #f0fdf4; border-left: 4px solid #10b981; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #065f46; font-size: 14px; font-weight: 600;">
                  🔒 Your Account is Secure
                </p>
                <p style="margin: 0; color: #047857; font-size: 14px; line-height: 1.6;">
                  All active sessions have been logged out for your security. You'll need to log in again with your new password.
                </p>
              </div>
              
              <div class="mobile-padding-small" style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #92400e; font-size: 14px; font-weight: 600;">
                  ⚠️ Didn't Make This Change?
                </p>
                <p style="margin: 0; color: #78350f; font-size: 14px; line-height: 1.6;">
                  If you didn't change your password, please contact our support team immediately to secure your account.
                </p>
              </div>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${appUrl}/login" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="13%" stroke="f" fillcolor="#667eea">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">Log In to Your Account</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${appUrl}/login" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); min-height: 44px; line-height: 1.5;">
                      Log In to Your Account
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Thank you for keeping your account secure!
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is an automated message, please do not reply to this email.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
Password Successfully Changed

Hi ${username},

This is a confirmation that the password for your StudyForge account has been successfully changed.

🔒 YOUR ACCOUNT IS SECURE
All active sessions have been logged out for your security. You'll need to log in again with your new password.

⚠️ DIDN'T MAKE THIS CHANGE?
If you didn't change your password, please contact our support team immediately to secure your account.

Log in to your account: ${appUrl}/login

Thank you for keeping your account secure!

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is an automated message, please do not reply to this email.
  `.trim();

  return { html, text };
}


/**
 * Generate contact form notification template for admin
 * 
 * @param name - Sender's name
 * @param email - Sender's email
 * @param subject - Message subject
 * @param message - Message content
 * @param userId - User ID if authenticated
 * @returns EmailTemplate with HTML and text versions
 */
export function getContactNotificationTemplate(
  name: string,
  email: string,
  subject: string,
  message: string,
  userId?: number
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>New Contact Form Submission - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 20px !important;
      }
      .mobile-h1 {
        font-size: 22px !important;
        letter-spacing: 0 !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-table {
        padding: 15px !important;
      }
      .mobile-table td {
        display: block !important;
        width: 100% !important;
        padding: 8px 0 !important;
        border-bottom: none !important;
      }
      .mobile-table tr {
        margin-bottom: 10px !important;
        display: block !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 30px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 30px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; letter-spacing: -0.5px; line-height: 1.2;">
                📧 New Contact Message
              </h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <p class="mobile-text" style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
                You have received a new message from the contact form:
              </p>
              
              <table class="mobile-table" style="width: 100%; border-collapse: collapse; margin: 20px 0; background-color: #f9fafb; border-radius: 6px; padding: 20px;">
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; width: 30%;">
                    <strong style="color: #6b7280; font-size: 14px;">From:</strong>
                  </td>
                  <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
                    <span style="color: #111827; font-size: 14px; word-break: break-word;">${name}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; width: 30%;">
                    <strong style="color: #6b7280; font-size: 14px;">Email:</strong>
                  </td>
                  <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
                    <a href="mailto:${email}" style="color: #667eea; font-size: 14px; text-decoration: none; word-break: break-all;">${email}</a>
                  </td>
                </tr>
                ${userId ? `
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; width: 30%;">
                    <strong style="color: #6b7280; font-size: 14px;">User ID:</strong>
                  </td>
                  <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
                    <span style="color: #111827; font-size: 14px;">#${userId}</span>
                  </td>
                </tr>
                ` : ''}
                <tr>
                  <td style="padding: 10px; width: 30%;">
                    <strong style="color: #6b7280; font-size: 14px;">Subject:</strong>
                  </td>
                  <td style="padding: 10px;">
                    <span style="color: #111827; font-size: 14px; word-break: break-word;">${subject}</span>
                  </td>
                </tr>
              </table>
              
              <div class="mobile-padding-small" style="margin: 20px 0; padding: 20px; background-color: #f9fafb; border-left: 4px solid #667eea; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">
                  Message:
                </p>
                <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.6; white-space: pre-wrap; word-break: break-word;">
${message}
                </p>
              </div>
              
              <p style="margin: 20px 0 0; color: #6b7280; font-size: 14px; line-height: 1.6;">
                Please respond to this inquiry at your earliest convenience.
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is an automated notification from your contact form.
              </p>
            </td>
          </tr>
          
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  const text = `
NEW CONTACT FORM SUBMISSION

From: ${name}
Email: ${email}
${userId ? `User ID: #${userId}` : ''}
Subject: ${subject}

MESSAGE:
${message}

---
Please respond to this inquiry at your earliest convenience.

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is an automated notification from your contact form.
  `;

  return { html, text };
}


/**
 * Generate study reminder email template
 * 
 * @param username - The user's username
 * @param planTitle - Study plan title
 * @param taskCount - Number of tasks due
 * @param tasks - Array of task descriptions
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getStudyReminderEmailTemplate(
  username: string,
  planTitle: string,
  taskCount: number,
  tasks: string[],
  appUrl: string
): EmailTemplate {
  const taskList = tasks.map(task => `<li style="margin: 8px 0; color: #4a4a4a; font-size: 14px;">${task}</li>`).join('');
  
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Study Reminder - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">📚 Study Reminder</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Hi ${username}!</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                You have <strong>${taskCount} ${taskCount === 1 ? 'task' : 'tasks'}</strong> due today in your study plan "<strong>${planTitle}</strong>".
              </p>
              
              <div class="mobile-padding-small" style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #4a4a4a; font-size: 14px; font-weight: 600;">
                  Tasks Due Today:
                </p>
                <ul style="margin: 10px 0 0; padding-left: 20px;">
                  ${taskList}
                </ul>
              </div>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${appUrl}/study-plans" style="height:48px;v-text-anchor:middle;width:200px;" arcsize="13%" stroke="f" fillcolor="#667eea">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">View Study Plan</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${appUrl}/study-plans" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); min-height: 44px; line-height: 1.5;">
                      View Study Plan
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Keep up the great work! 💪
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is an automated reminder. You can manage your study plan settings in your dashboard.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
Study Reminder

Hi ${username}!

You have ${taskCount} ${taskCount === 1 ? 'task' : 'tasks'} due today in your study plan "${planTitle}".

TASKS DUE TODAY:
${tasks.map((task, i) => `${i + 1}. ${task}`).join('\n')}

View your study plan: ${appUrl}/study-plans

Keep up the great work! 💪

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is an automated reminder. You can manage your study plan settings in your dashboard.
  `.trim();

  return { html, text };
}

/**
 * Generate email change verification template
 * 
 * @param username - The user's username (optional)
 * @param newEmail - New email address to verify
 * @param verificationLink - Full URL for email change verification
 * @param otp - 8-digit OTP code
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getEmailChangeVerificationTemplate(
  username: string | undefined,
  newEmail: string,
  verificationLink: string,
  otp: string,
  appUrl: string
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Verify Email Change - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-otp {
        font-size: 24px !important;
        letter-spacing: 4px !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
    @media only screen and (max-width: 480px) {
      .mobile-otp {
        font-size: 20px !important;
        letter-spacing: 2px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">StudyForge</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Verify Your New Email</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                ${username ? `Hi ${username},` : 'Hello,'}
              </p>
              
              <p class="mobile-text" style="margin: 0 0 30px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                We received a request to change your email address to <strong>${newEmail}</strong>. To complete this change, please verify your new email address.
              </p>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${verificationLink}" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="13%" stroke="f" fillcolor="#667eea">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">Verify New Email</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${verificationLink}" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); min-height: 44px; line-height: 1.5;">
                      Verify New Email
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <div class="mobile-padding-small" style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #4a4a4a; font-size: 14px; font-weight: 600;">
                  Or enter this verification code:
                </p>
                <p class="mobile-otp" style="margin: 0; color: #1a1a1a; font-size: 32px; font-weight: 700; letter-spacing: 8px; font-family: 'Courier New', monospace; word-break: break-all;">
                  ${otp}
                </p>
              </div>
              
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.6;">
                This verification link and code will expire in <strong>1 hour</strong>.
              </p>
              
              <p style="margin: 0 0 30px; color: #6b7280; font-size: 14px; line-height: 1.6;">
                If you didn't request this email change, please ignore this message and your email address will remain unchanged.
              </p>
              
              <div style="border-top: 1px solid #e5e7eb; margin: 30px 0;"></div>
              
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 12px; line-height: 1.6;">
                If the button doesn't work, copy and paste this link into your browser:
              </p>
              <p style="margin: 0; color: #667eea; font-size: 12px; word-break: break-all; line-height: 1.5;">
                ${verificationLink}
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is an automated message, please do not reply to this email.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
Verify Your New Email

${username ? `Hi ${username},` : 'Hello,'}

We received a request to change your email address to ${newEmail}. To complete this change, please verify your new email address.

You can verify in two ways:

1. Click this link:
${verificationLink}

2. Or enter this verification code:
${otp}

This verification link and code will expire in 1 hour.

If you didn't request this email change, please ignore this message and your email address will remain unchanged.

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is an automated message, please do not reply to this email.
  `.trim();

  return { html, text };
}

/**
 * Generate email changed notification template
 * 
 * @param oldEmail - Previous email address
 * @param username - The user's username
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getEmailChangedNotificationTemplate(
  oldEmail: string,
  username: string,
  appUrl: string
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Email Address Changed - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">StudyForge</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Email Address Changed</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                Hi ${username},
              </p>
              
              <p class="mobile-text" style="margin: 0 0 30px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                This is a notification that the email address for your StudyForge account has been successfully changed from <strong>${oldEmail}</strong> to a new email address.
              </p>
              
              <div class="mobile-padding-small" style="background-color: #f0fdf4; border-left: 4px solid #10b981; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #065f46; font-size: 14px; font-weight: 600;">
                  ✓ Email Successfully Updated
                </p>
                <p style="margin: 0; color: #047857; font-size: 14px; line-height: 1.6;">
                  You will now use your new email address to log in and receive notifications.
                </p>
              </div>
              
              <div class="mobile-padding-small" style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #92400e; font-size: 14px; font-weight: 600;">
                  ⚠️ Didn't Make This Change?
                </p>
                <p style="margin: 0; color: #78350f; font-size: 14px; line-height: 1.6;">
                  If you didn't request this email change, please contact our support team immediately to secure your account.
                </p>
              </div>
              
              <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Thank you for keeping your account information up to date.
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is an automated message sent to your old email address for security purposes.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
Email Address Changed

Hi ${username},

This is a notification that the email address for your StudyForge account has been successfully changed from ${oldEmail} to a new email address.

✓ EMAIL SUCCESSFULLY UPDATED
You will now use your new email address to log in and receive notifications.

⚠️ DIDN'T MAKE THIS CHANGE?
If you didn't request this email change, please contact our support team immediately to secure your account.

Thank you for keeping your account information up to date.

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is an automated message sent to your old email address for security purposes.
  `.trim();

  return { html, text };
}

/**
 * Generate suspicious activity alert template
 * 
 * @param username - The user's username
 * @param alerts - Array of alert objects with severity and description
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getSuspiciousActivityAlertTemplate(
  username: string,
  alerts: Array<{ severity: string; description: string }>,
  appUrl: string
): EmailTemplate {
  const alertList = alerts.map(alert => `
    <li style="margin: 12px 0; padding: 12px; background-color: ${alert.severity === 'high' ? '#fef2f2' : alert.severity === 'medium' ? '#fef3c7' : '#f0f9ff'}; border-left: 4px solid ${alert.severity === 'high' ? '#dc2626' : alert.severity === 'medium' ? '#f59e0b' : '#3b82f6'}; border-radius: 4px;">
      <strong style="color: ${alert.severity === 'high' ? '#7f1d1d' : alert.severity === 'medium' ? '#78350f' : '#1e3a8a'}; font-size: 14px; text-transform: uppercase;">${alert.severity} Priority</strong>
      <p style="margin: 8px 0 0; color: #374151; font-size: 14px; line-height: 1.6;">${alert.description}</p>
    </li>
  `).join('');
  
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Security Alert - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #dc2626; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">🔒 Security Alert</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Suspicious Activity Detected</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                Hi ${username},
              </p>
              
              <p class="mobile-text" style="margin: 0 0 30px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                We've detected suspicious activity on your StudyForge account. Please review the following alerts:
              </p>
              
              <div class="mobile-padding-small" style="background-color: #fef2f2; border-left: 4px solid #dc2626; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 15px; color: #7f1d1d; font-size: 14px; font-weight: 600;">
                  ⚠️ Security Alerts:
                </p>
                <ul style="margin: 0; padding-left: 0; list-style: none;">
                  ${alertList}
                </ul>
              </div>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${appUrl}/account/security" style="height:48px;v-text-anchor:middle;width:220px;" arcsize="13%" stroke="f" fillcolor="#dc2626">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">Review Account Security</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${appUrl}/account/security" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: #dc2626; color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(220, 38, 38, 0.3); min-height: 44px; line-height: 1.5;">
                      Review Account Security
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <div class="mobile-padding-small" style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0 0 10px; color: #4a4a4a; font-size: 14px; font-weight: 600;">
                  Recommended Actions:
                </p>
                <ul style="margin: 10px 0 0; padding-left: 20px; color: #4a4a4a; font-size: 14px; line-height: 1.8;">
                  <li>Change your password immediately</li>
                  <li>Review recent account activity</li>
                  <li>Enable two-factor authentication</li>
                  <li>Check for unauthorized access</li>
                </ul>
              </div>
              
              <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.6;">
                If you don't recognize this activity, please secure your account immediately and contact support.
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                This is a critical security alert. Please take immediate action.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
🔒 SECURITY ALERT - Suspicious Activity Detected

Hi ${username},

We've detected suspicious activity on your StudyForge account. Please review the following alerts:

SECURITY ALERTS:
${alerts.map(alert => `- ${alert.severity.toUpperCase()} Priority: ${alert.description}`).join('\n')}

RECOMMENDED ACTIONS:
- Change your password immediately
- Review recent account activity
- Enable two-factor authentication
- Check for unauthorized access

Review your account security: ${appUrl}/account/security

If you don't recognize this activity, please secure your account immediately and contact support.

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
This is a critical security alert. Please take immediate action.
  `.trim();

  return { html, text };
}

/**
 * Generate admin direct reply template
 * 
 * @param userName - Recipient's name
 * @param adminName - Admin's name
 * @param content - Reply message content
 * @param originalSubject - Original message subject (optional)
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getAdminDirectReplyTemplate(
  userName: string,
  adminName: string,
  content: string,
  originalSubject: string | undefined,
  appUrl: string
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Response from StudyForge Support</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">💬 StudyForge Support</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">Response to Your Inquiry</h2>
              
              <p class="mobile-text" style="margin: 0 0 20px; color: #4a4a4a; font-size: 16px; line-height: 1.6;">
                Hi ${userName},
              </p>
              
              ${originalSubject ? `
              <div class="mobile-padding-small" style="background-color: #f8f9fa; padding: 15px; margin-bottom: 20px; border-radius: 4px;">
                <p style="margin: 0; color: #6b7280; font-size: 12px; font-weight: 600; text-transform: uppercase;">
                  RE: ${originalSubject}
                </p>
              </div>
              ` : ''}
              
              <div class="mobile-padding-small" style="background-color: #ffffff; border: 1px solid #e5e7eb; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${content}</p>
              </div>
              
              <p style="margin: 0 0 20px; color: #4a4a4a; font-size: 14px; line-height: 1.6;">
                Best regards,<br>
                <strong>${adminName}</strong><br>
                StudyForge Support Team
              </p>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${appUrl}/contact" style="height:48px;v-text-anchor:middle;width:200px;" arcsize="13%" stroke="f" fillcolor="#667eea">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">Contact Support</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${appUrl}/contact" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); min-height: 44px; line-height: 1.5;">
                      Contact Support
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <div style="border-top: 1px solid #e5e7eb; margin: 30px 0;"></div>
              
              <p style="margin: 0; color: #6b7280; font-size: 12px; line-height: 1.6; text-align: center;">
                Need more help? Visit our support page or reply to this email.
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                You're receiving this email because you contacted StudyForge support.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
Response from StudyForge Support

Hi ${userName},

${originalSubject ? `RE: ${originalSubject}\n\n` : ''}${content}

Best regards,
${adminName}
StudyForge Support Team

---

Need more help? Visit ${appUrl}/contact or reply to this email.

© ${new Date().getFullYear()} StudyForge. All rights reserved.
You're receiving this email because you contacted StudyForge support.
  `.trim();

  return { html, text };
}

/**
 * Generate broadcast announcement template
 * 
 * @param subject - Announcement subject
 * @param content - Announcement content
 * @param appUrl - Base application URL
 * @returns EmailTemplate with HTML and text versions
 */
export function getBroadcastAnnouncementTemplate(
  subject: string,
  content: string,
  appUrl: string
): EmailTemplate {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${subject} - StudyForge</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
        min-width: 100% !important;
      }
      .mobile-padding {
        padding: 20px !important;
      }
      .mobile-padding-small {
        padding: 15px !important;
      }
      .mobile-header {
        padding: 30px 20px 15px !important;
      }
      .mobile-h1 {
        font-size: 24px !important;
      }
      .mobile-h2 {
        font-size: 20px !important;
      }
      .mobile-text {
        font-size: 14px !important;
      }
      .mobile-button {
        padding: 14px 24px !important;
        font-size: 15px !important;
        display: block !important;
        width: auto !important;
      }
      .mobile-footer {
        padding: 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!--[if mso]>
        <table role="presentation" style="width: 600px;" cellpadding="0" cellspacing="0">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
          <tr>
            <td class="mobile-header" style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px 8px 0 0;">
              <!--[if mso]>
              <table role="presentation" style="width: 100%;" cellpadding="0" cellspacing="0">
              <tr>
              <td style="background-color: #667eea; padding: 40px 40px 20px; text-align: center;">
              <![endif]-->
              <h1 class="mobile-h1" style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 600; line-height: 1.2;">📢 StudyForge Announcement</h1>
              <!--[if mso]>
              </td>
              </tr>
              </table>
              <![endif]-->
            </td>
          </tr>
          
          <tr>
            <td class="mobile-padding" style="padding: 40px;">
              <h2 class="mobile-h2" style="margin: 0 0 20px; color: #1a1a1a; font-size: 24px; font-weight: 600; line-height: 1.3;">${subject}</h2>
              
              <div class="mobile-padding-small" style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${content}</p>
              </div>
              
              <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                <tr>
                  <td align="center" style="padding: 0;">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${appUrl}/dashboard" style="height:48px;v-text-anchor:middle;width:200px;" arcsize="13%" stroke="f" fillcolor="#667eea">
                    <w:anchorlock/>
                    <center style="color:#ffffff;font-family:sans-serif;font-size:16px;font-weight:600;">Go to Dashboard</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${appUrl}/dashboard" class="mobile-button" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); min-height: 44px; line-height: 1.5;">
                      Go to Dashboard
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>
              
              <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Thank you for being part of StudyForge!
              </p>
            </td>
          </tr>
          
          <tr>
            <td class="mobile-footer" style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
              <p style="margin: 0 0 10px; color: #6b7280; font-size: 14px; line-height: 1.5;">
                © ${new Date().getFullYear()} StudyForge. All rights reserved.
              </p>
              <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                You're receiving this announcement as a StudyForge user.
              </p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = `
📢 StudyForge Announcement

${subject}

${content}

Go to your dashboard: ${appUrl}/dashboard

Thank you for being part of StudyForge!

---

© ${new Date().getFullYear()} StudyForge. All rights reserved.
You're receiving this announcement as a StudyForge user.
  `.trim();

  return { html, text };
}
