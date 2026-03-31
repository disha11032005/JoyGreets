
package com.joygreets.service;

import com.joygreets.entity.Contact;
import com.joygreets.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ContactService {

    @Autowired
    private ContactRepository contactRepository;

    public List<Contact> findAll() {
        return contactRepository.findAll();
    }

    public List<Contact> findByUserId(int userId) {
        return contactRepository.findByUserIdAndIsDeletedFalse(userId);
    }

    @SuppressWarnings("null")
    public Optional<Contact> findById(int id) {
        return contactRepository.findById(id);
    }

    public Contact save(Contact contact) {
        return contactRepository.save(contact);
    }

    public void deleteById(int id) {
        contactRepository.deleteById(id);
    }
}
