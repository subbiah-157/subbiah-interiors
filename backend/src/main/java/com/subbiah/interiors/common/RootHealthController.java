package com.subbiah.interiors.common;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RootHealthController {

    @GetMapping("/")
    public Map<String, String> root() {
        return Map.of(
            "status", "UP",
            "service", "subbiah-interiors-api",
            "message", "Subbiah Interiors backend is running"
        );
    }
}
