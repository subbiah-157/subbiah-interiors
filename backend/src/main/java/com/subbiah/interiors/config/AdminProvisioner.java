package com.subbiah.interiors.config;

import com.subbiah.interiors.auth.AdminEntity;
import com.subbiah.interiors.auth.AdminRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminProvisioner implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final AppProperties appProperties;

    public AdminProvisioner(
        AdminRepository adminRepository,
        PasswordEncoder passwordEncoder,
        AppProperties appProperties
    ) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.appProperties = appProperties;
    }

    @Override
    public void run(String... args) {
        if (adminRepository.count() == 0) {
            AdminEntity admin = new AdminEntity();
            admin.setEmail(appProperties.admin().initialEmail().trim().toLowerCase());
            admin.setPasswordHash(passwordEncoder.encode(appProperties.admin().initialPassword()));
            admin.setFullName(appProperties.admin().initialName());
            admin.setActive(true);
            adminRepository.save(admin);
        }
    }
}
