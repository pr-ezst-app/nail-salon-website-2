import json
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


def handler(event: dict, context) -> dict:
    """
    Receives booking request from T&T Nail Salon website and sends email notification to the salon.
    """
    cors_headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, X-User-Id, X-Auth-Token, X-Session-Id",
        "Access-Control-Max-Age": "86400",
    }

    if event.get("httpMethod") == "OPTIONS":
        return {"statusCode": 200, "headers": cors_headers, "body": ""}

    if event.get("httpMethod") != "POST":
        return {"statusCode": 405, "headers": cors_headers, "body": json.dumps({"error": "Method not allowed"})}

    body = json.loads(event.get("body") or "{}")
    name = body.get("name", "").strip()
    phone = body.get("phone", "").strip()
    service = body.get("service", "").strip()
    date = body.get("date", "").strip()
    message = body.get("message", "").strip()

    if not name or not phone or not service or not date:
        return {
            "statusCode": 400,
            "headers": cors_headers,
            "body": json.dumps({"error": "Missing required fields"}),
        }

    salon_email = os.environ.get("SALON_EMAIL", "")
    smtp_password = os.environ.get("SMTP_PASSWORD", "")

    if not salon_email or not smtp_password:
        return {
            "statusCode": 500,
            "headers": cors_headers,
            "body": json.dumps({"error": "Email not configured"}),
        }

    subject = f"💅 New Booking Request — {name} ({service})"

    html_body = f"""
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #fff;">
      <div style="background: linear-gradient(135deg, #e0507c, #c084ab); padding: 32px; text-align: center; border-radius: 12px 12px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: normal;">💅 New Booking Request</h1>
        <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px;">T & T Nail Salon — Guelph, ON</p>
      </div>
      <div style="padding: 32px; border: 1px solid #fce7ed; border-top: none; border-radius: 0 0 12px 12px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #888; font-size: 13px; width: 130px;">Client Name</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #3d1f2e; font-size: 15px; font-weight: bold;">{name}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #888; font-size: 13px;">Phone</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #3d1f2e; font-size: 15px;">{phone}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #888; font-size: 13px;">Service</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #e0507c; font-size: 15px; font-weight: bold;">{service}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #888; font-size: 13px;">Preferred Date</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f3e8ee; color: #3d1f2e; font-size: 15px;">{date}</td>
          </tr>
          {"<tr><td style='padding: 12px 0; color: #888; font-size: 13px;'>Notes</td><td style='padding: 12px 0; color: #3d1f2e; font-size: 15px;'>" + message + "</td></tr>" if message else ""}
        </table>
        <div style="margin-top: 28px; padding: 16px; background: #fce7ed; border-radius: 10px; text-align: center;">
          <p style="margin: 0; color: #e0507c; font-size: 14px;">📞 Call or text <strong>{name}</strong> at <strong>{phone}</strong> to confirm this appointment.</p>
        </div>
      </div>
    </div>
    """

    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = salon_email
    msg["To"] = salon_email
    msg["Reply-To"] = salon_email

    msg.attach(MIMEText(html_body, "html"))

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(salon_email, smtp_password)
        server.sendmail(salon_email, [salon_email], msg.as_string())

    return {
        "statusCode": 200,
        "headers": cors_headers,
        "body": json.dumps({"success": True, "message": "Booking request sent successfully"}),
    }
