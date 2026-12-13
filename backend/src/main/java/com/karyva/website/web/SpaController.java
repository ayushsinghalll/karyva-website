package com.karyva.website.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/** Lets Angular pages open directly or after a refresh. Add new routes here too. */
@Controller
public class SpaController {

    @GetMapping({"/services", "/industries", "/how-we-work", "/about", "/contact", "/privacy"})
    public String forward() {
        return "forward:/index.html";
    }
}
