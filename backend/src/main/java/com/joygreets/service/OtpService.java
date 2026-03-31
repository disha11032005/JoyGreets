package com.joygreets.service;

import com.joygreets.entity.Otp;
import com.joygreets.repository.OtpRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OtpService {

    @Autowired
    private OtpRepository otpRepository;

    public List<Otp> findAll() {
        return otpRepository.findAll();
    }

    public Optional<Otp> findById(int id) {
        return otpRepository.findById(id);
    }

    public Otp save(Otp otp) {
        return otpRepository.save(otp);
    }

    public void deleteById(int id) {
        otpRepository.deleteById(id);
    }
}
