package com.karyva.website.enquiry;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** "website" is a hidden honeypot field. People leave it empty; many bots fill it. */
public record EnquiryRequest(
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email @Size(max = 150) String email,
        @Size(max = 150) String company,
        @NotBlank @Size(max = 80) String service,
        @NotBlank @Size(min = 20, max = 3000) String message,
        @AssertTrue boolean consent,
        @Size(max = 200) String website) {
}
