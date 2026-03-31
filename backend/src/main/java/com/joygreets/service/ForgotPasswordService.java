package com.joygreets.service;

import com.joygreets.entity.ForgotPassword;
import com.joygreets.repository.ForgotPasswordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ForgotPasswordService {

    @Autowired
    private ForgotPasswordRepository forgotPasswordRepository;

    public List<ForgotPassword> findAll() {
        return forgotPasswordRepository.findAll();
    }

    public Optional<ForgotPassword> findById(int id) {
        return forgotPasswordRepository.findById(id);
    }

    public ForgotPassword save(ForgotPassword forgotPassword) {
        return forgotPasswordRepository.save(forgotPassword);
    }

    public void deleteById(int id) {
        forgotPasswordRepository.deleteById(id);
    }
}
