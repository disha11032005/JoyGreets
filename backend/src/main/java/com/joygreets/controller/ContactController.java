package com.joygreets.controller;

import com.joygreets.entity.Contact;
import com.joygreets.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/contacts")
public class ContactController {

    @Autowired
    private ContactService contactService;

    @GetMapping
    public List<Contact> getContactsByUser(@RequestParam int userId) {
        return contactService.findByUserId(userId);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Contact> getContactById(@PathVariable int id) {
        Optional<Contact> contact = contactService.findById(id);
        if (contact.isPresent()) {
            return ResponseEntity.ok(contact.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping(consumes = { "multipart/form-data" })
    public Contact createContact(
            @RequestParam("file") MultipartFile file,
            @RequestParam int userId,
            @RequestParam String name,
            @RequestParam String emailId,
            @RequestParam String mobileNo,
            @RequestParam String birthDate,
            @RequestParam String categoryID,
            @RequestParam String designation,
            @RequestParam String gender,
            @RequestParam String personTag,
            @RequestParam String address) {
        try {

            // 📁 SAVE IMAGE IN FOLDER
            String uploadDir = "uploads/";
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            java.io.File dir = new java.io.File(uploadDir);
            if (!dir.exists())
                dir.mkdirs();

            java.nio.file.Path path = java.nio.file.Paths.get(uploadDir + fileName);
            java.nio.file.Files.write(path, file.getBytes());

            // 📦 SET DATA
            Contact contact = new Contact();
            contact.setName(name);
            contact.setEmailId(emailId);
            contact.setMobileNo(mobileNo);
            contact.setBirthDate(java.time.LocalDate.parse(birthDate).atStartOfDay());
            contact.setCategoryID(categoryID);
            contact.setDesignation(designation);
            contact.setGender(gender);
            contact.setPersonTag(personTag);
            contact.setAddress(address);
            contact.setUserId(userId);

            // 🖼️ SAVE IMAGE PATH
            contact.setImagePath(uploadDir + fileName);

            contact.setCreatedAt(java.time.LocalDateTime.now());
            contact.setUpdatedAt(java.time.LocalDateTime.now());
            contact.setActive(true);
            contact.setDeleted(false);

            return contactService.save(contact);

        } catch (Exception e) {
            throw new RuntimeException("File upload failed");
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Contact> updateContact(@PathVariable int id,
            @RequestBody Contact contactDetails) {

        Optional<Contact> optional = contactService.findById(id);

        if (optional.isPresent()) {
            Contact contact = optional.get();

            contact.setName(contactDetails.getName());
            contact.setEmailId(contactDetails.getEmailId());
            contact.setMobileNo(contactDetails.getMobileNo());
            contact.setBirthDate(contactDetails.getBirthDate());
            contact.setCategoryID(contactDetails.getCategoryID());
            contact.setDesignation(contactDetails.getDesignation());
            contact.setGender(contactDetails.getGender());
            contact.setPersonTag(contactDetails.getPersonTag());
            contact.setAddress(contactDetails.getAddress());
            contact.setImagePath(contactDetails.getImagePath());

            contact.setUpdatedAt(java.time.LocalDateTime.now());

            return ResponseEntity.ok(contactService.save(contact));
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteContact(@PathVariable int id) {

        Optional<Contact> optional = contactService.findById(id);

        if (optional.isPresent()) {
            Contact contact = optional.get();
            contact.setDeleted(true);
            contact.setActive(false);

            contactService.save(contact);
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/image/{filename}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename) throws Exception {

        java.nio.file.Path path = java.nio.file.Paths.get("uploads/" + filename);
        Resource resource = new UrlResource(path.toUri());
        return ResponseEntity.ok().body(resource);
    }

}
