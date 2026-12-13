package com.karyva.website.web;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/** Allows 5 enquiries per IP address in 10 minutes. In memory, so for a single server. */
@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private static final int LIMIT = 5;
    private static final long WINDOW_MS = 10 * 60 * 1000;

    private record Window(long start, int count) {
    }

    private final Map<String, Window> hits = new ConcurrentHashMap<>();

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !("POST".equals(request.getMethod()) && request.getRequestURI().startsWith("/api/"));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        long now = System.currentTimeMillis();
        hits.values().removeIf(w -> now - w.start() > WINDOW_MS);
        Window window = hits.merge(request.getRemoteAddr(), new Window(now, 1),
                (old, fresh) -> new Window(old.start(), old.count() + 1));
        if (window.count() > LIMIT) {
            response.sendError(429);
            return;
        }
        chain.doFilter(request, response);
    }
}
