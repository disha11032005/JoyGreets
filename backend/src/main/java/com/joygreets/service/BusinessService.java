package com.joygreets.service;

import com.joygreets.entity.Business;
import com.joygreets.repository.BusinessRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BusinessService {

    @Autowired
    private BusinessRepository businessRepository;

    public List<Business> findAll() {
        return businessRepository.findAll();
    }

    public Optional<Business> findById(int id) {
        return businessRepository.findById(id);
    }

    public Business save(Business business) {
        return businessRepository.save(business);
    }

    public void deleteById(int id) {
        businessRepository.deleteById(id);
    }
}
