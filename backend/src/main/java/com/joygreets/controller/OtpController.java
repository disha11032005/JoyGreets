package com.joygreets.controller;

import com.joygreets.entity.Otp;
import com.joygreets.service.OtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/otps")
public class OtpController {

    @Autowired
    private OtpService otpService;

    @GetMapping
    public List<Otp> getAllOtps() {
        return otpService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Otp> getOtpById(@PathVariable int id) {
        Optional<Otp> otp = otpService.findById(id);
        if (otp.isPresent()) {
            return ResponseEntity.ok(otp.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public Otp createOtp(@RequestBody Otp otp) {
        return otpService.save(otp);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Otp> updateOtp(@PathVariable int id, @RequestBody Otp otpDetails) {
        Optional<Otp> otp = otpService.findById(id);
        if (otp.isPresent()) {
            Otp updatedOtp = otp.get();
            // Update fields as needed - assuming Otp has setters
            // For brevity, assuming a generic update; in practice, set specific fields
            return ResponseEntity.ok(otpService.save(updatedOtp));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOtp(@PathVariable int id) {
        Optional<Otp> otp = otpService.findById(id);
        if (otp.isPresent()) {
            otpService.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
