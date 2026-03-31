package com.joygreets.controller;

import com.joygreets.entity.Business;
import com.joygreets.service.BusinessService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/businesses")
public class BusinessController {

    @Autowired
    private BusinessService businessService;

    @GetMapping
    public List<Business> getAllBusinesses() {
        return businessService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Business> getBusinessById(@PathVariable int id) {
        Optional<Business> business = businessService.findById(id);
        if (business.isPresent()) {
            return ResponseEntity.ok(business.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public Business createBusiness(@RequestBody Business business) {
        return businessService.save(business);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Business> updateBusiness(@PathVariable int id, @RequestBody Business businessDetails) {
        Optional<Business> business = businessService.findById(id);
        if (business.isPresent()) {
            Business updatedBusiness = business.get();
            // Update fields as needed - assuming Business has setters
            // For brevity, assuming a generic update; in practice, set specific fields
            return ResponseEntity.ok(businessService.save(updatedBusiness));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBusiness(@PathVariable int id) {
        Optional<Business> business = businessService.findById(id);
        if (business.isPresent()) {
            businessService.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
