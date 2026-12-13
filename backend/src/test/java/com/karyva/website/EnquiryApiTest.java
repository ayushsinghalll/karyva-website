package com.karyva.website;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:test")
@AutoConfigureMockMvc
class EnquiryApiTest {

    @Autowired
    MockMvc mvc;

    @Test
    void acceptsValidEnquiry() throws Exception {
        mvc.perform(post("/api/enquiries").contentType(MediaType.APPLICATION_JSON).content("""
                        {"name":"Asha","email":"asha@example.com","company":"","service":"Not sure yet",
                         "message":"We need 500 invoices entered.","consent":true,"website":""}"""))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.reference").exists());
    }

    @Test
    void rejectsInvalidEnquiry() throws Exception {
        mvc.perform(post("/api/enquiries").contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isBadRequest());
    }
}
