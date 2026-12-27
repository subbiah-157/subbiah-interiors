package com.subbiah.interiors;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class SubbiahInteriorsApplication {
    public static void main(String[] args) {
        SpringApplication.run(SubbiahInteriorsApplication.class, args);
    }
}
