package com.karyva.website.enquiry;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.Locale;
import java.util.UUID;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryRepository repository;
    private final EnquiryNotifier notifier;

    public EnquiryController(EnquiryRepository repository, EnquiryNotifier notifier) {
        this.repository = repository;
        this.notifier = notifier;
    }

    public record Receipt(String reference) {
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Receipt create(@Valid @RequestBody EnquiryRequest request) {
        String reference = "KV-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase(Locale.ROOT);
        // Honeypot filled: answer normally, but store nothing.
        if (request.website() != null && !request.website().isBlank()) {
            return new Receipt(reference);
        }
        Enquiry saved = repository.save(new Enquiry(reference, request));
        notifier.notifyTeam(saved);
        return new Receipt(saved.getReference());
    }
}
