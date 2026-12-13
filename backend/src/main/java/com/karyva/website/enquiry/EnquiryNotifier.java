package com.karyva.website.enquiry;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
public class EnquiryNotifier {

    private static final Logger log = LoggerFactory.getLogger(EnquiryNotifier.class);

    private final ObjectProvider<JavaMailSender> mail;
    private final String to;
    private final String from;

    public EnquiryNotifier(ObjectProvider<JavaMailSender> mail,
                           @Value("${app.mail.to:}") String to,
                           @Value("${app.mail.from:}") String from) {
        this.mail = mail;
        this.to = to;
        this.from = from;
    }

    @Async
    public void notifyTeam(Enquiry e) {
        JavaMailSender sender = mail.getIfAvailable();
        if (sender == null || to.isBlank()) {
            log.warn("Email is not configured. Enquiry {} is saved in the database only.", e.getReference());
            return;
        }
        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo(to);
        if (!from.isBlank()) {
            msg.setFrom(from);
        }
        msg.setReplyTo(e.getEmail());
        msg.setSubject("Website enquiry " + e.getReference());
        msg.setText("Name: %s%nEmail: %s%nCompany: %s%nService: %s%n%n%s"
                .formatted(e.getName(), e.getEmail(), e.getCompany(), e.getService(), e.getMessage()));
        try {
            sender.send(msg);
        } catch (MailException ex) {
            log.error("Could not email enquiry {}. It is saved in the database.", e.getReference(), ex);
        }
    }
}
