package com.joygreets.service;

import com.joygreets.entity.Log;
import com.joygreets.repository.LogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LogService {

    @Autowired
    private LogRepository logRepository;

    public List<Log> findAll() {
        return logRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<Log> findById(int id) {
        return logRepository.findById(id);
    }

    public Log save(Log log) {
        return logRepository.save(log);
    }

    public void deleteById(int id) {
        logRepository.deleteById(id);
    }
}
