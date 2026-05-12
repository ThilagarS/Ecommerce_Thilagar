package com.shopnest.backend.controller;

import com.shopnest.backend.model.ContactMessage;
import com.shopnest.backend.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
public class ContactController {
    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @PostMapping
    public ResponseEntity<?> saveMessage(@RequestBody ContactMessage message) {
        contactMessageRepository.save(message);
        return ResponseEntity.ok("Message sent successfully");
    }
}
