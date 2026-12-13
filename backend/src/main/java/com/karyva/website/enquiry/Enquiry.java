package com.karyva.website.enquiry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "enquiries")
public class Enquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String reference;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(length = 150)
    private String company;

    @Column(nullable = false, length = 80)
    private String service;

    @Column(nullable = false, length = 3000)
    private String message;

    @Column(nullable = false)
    private Instant createdAt;

    protected Enquiry() {
    }

    public Enquiry(String reference, EnquiryRequest r) {
        this.reference = reference;
        this.name = r.name().strip();
        this.email = r.email().strip();
        this.company = r.company() == null ? "" : r.company().strip();
        this.service = r.service().strip();
        this.message = r.message().strip();
        this.createdAt = Instant.now();
    }

    public String getReference() { return reference; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getCompany() { return company; }
    public String getService() { return service; }
    public String getMessage() { return message; }
}
