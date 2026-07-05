package com.cloudvault.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/api/health")
    public String health() {
        return "CloudVault backend is running";
    }

    @GetMapping("/")
        public String home()
        {
            return " CloudVault HomePage";
        }

}
