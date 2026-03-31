package com.joygreets.service;

import com.joygreets.entity.SuperAdmin;
import com.joygreets.repository.SuperAdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SuperAdminService {

    @Autowired
    private SuperAdminRepository superAdminRepository;

    public List<SuperAdmin> findAll() {
        return superAdminRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<SuperAdmin> findById(int id) {
        return superAdminRepository.findById(id);
    }

    public SuperAdmin save(SuperAdmin superAdmin) {
        return superAdminRepository.save(superAdmin);
    }

    public void deleteById(int id) {
        superAdminRepository.deleteById(id);
    }
}
