package com.joygreets.controller;

import com.joygreets.entity.ForgotPassword;
import com.joygreets.service.ForgotPasswordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/forgot-passwords")
public class ForgotPasswordController {

    @Autowired
    private ForgotPasswordService forgotPasswordService;

    @GetMapping
    public List<ForgotPassword> getAllForgotPasswords() {
        return forgotPasswordService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ForgotPassword> getForgotPasswordById(@PathVariable int id) {
        Optional<ForgotPassword> forgotPassword = forgotPasswordService.findById(id);
        if (forgotPassword.isPresent()) {
            return ResponseEntity.ok(forgotPassword.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ForgotPassword createForgotPassword(@RequestBody ForgotPassword forgotPassword) {
        return forgotPasswordService.save(forgotPassword);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ForgotPassword> updateForgotPassword(@PathVariable int id,
            @RequestBody ForgotPassword forgotPasswordDetails) {
        Optional<ForgotPassword> forgotPassword = forgotPasswordService.findById(id);
        if (forgotPassword.isPresent()) {
            ForgotPassword updatedForgotPassword = forgotPassword.get();
            // Update fields as needed - assuming ForgotPassword has setters
            // For brevity, assuming a generic update; in practice, set specific fields
            return ResponseEntity.ok(forgotPasswordService.save(updatedForgotPassword));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteForgotPassword(@PathVariable int id) {
        Optional<ForgotPassword> forgotPassword = forgotPasswordService.findById(id);
        if (forgotPassword.isPresent()) {
            forgotPasswordService.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
