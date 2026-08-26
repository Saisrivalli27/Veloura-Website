package com.veloura.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired(required = false) // Optional for tests without SMTP configured
    private JavaMailSender mailSender;

    @Value("${spring.mail.username:veloura.auth@gmail.com}")
    private String fromEmail;

    public void sendOtpEmail(String toEmail, String otpCode) {
        String subject = "Your Veloura verification code";
        
        String htmlContent = "<html>"
                + "<body style='font-family: Arial, sans-serif; color: #333; max-width: 500px; margin: 0 auto;'>"
                + "<div style='text-align: center; padding: 20px;'>"
                + "<h2 style='color: #cfa45d; letter-spacing: 2px; text-transform: uppercase;'>VELOURA</h2>"
                + "</div>"
                + "<div style='padding: 20px; background-color: #f9f9f9; border-radius: 5px;'>"
                + "<p>Hello,</p>"
                + "<p>Your secure verification code is:</p>"
                + "<h1 style='text-align: center; font-size: 36px; letter-spacing: 5px; color: #111;'>" + otpCode + "</h1>"
                + "<p style='color: #666; font-size: 14px;'>This code will expire in 10 minutes.</p>"
                + "<p style='color: #d9534f; font-weight: bold;'>Never share this code with anyone.</p>"
                + "</div>"
                + "<div style='text-align: center; padding: 20px; font-size: 12px; color: #aaa;'>"
                + "&copy; " + java.time.Year.now().getValue() + " VELOURA. All rights reserved."
                + "</div>"
                + "</body></html>";

        String textContent = "Hello,\n\nYour Veloura verification code is: " + otpCode + "\n\nThis code will expire in 10 minutes.\n\nNever share this code with anyone.\n\n© " + java.time.Year.now().getValue() + " VELOURA";

        if (mailSender != null && !fromEmail.equals("veloura.auth@gmail.com")) {
            try {
                MimeMessage message = mailSender.createMimeMessage();
                MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
                
                helper.setFrom("Veloura <" + fromEmail + ">");
                helper.setTo(toEmail);
                helper.setSubject(subject);
                helper.setText(textContent, htmlContent); // true for HTML
                
                mailSender.send(message);
                logger.info("Sent OTP email to {}", toEmail);
            } catch (MessagingException e) {
                logger.error("Failed to send OTP email to {}", toEmail, e);
                throw new RuntimeException("Failed to send email");
            }
        } else {
            // Fallback for development without SMTP configured
            logger.info("===============================================");
            logger.info("TEST MODE: Sending OTP to: {}", toEmail);
            logger.info("OTP Code: {}", otpCode);
            logger.info("===============================================");
        }
    }
}
