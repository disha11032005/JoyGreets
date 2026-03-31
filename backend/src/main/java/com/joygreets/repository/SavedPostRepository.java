package com.joygreets.repository;

import com.joygreets.entity.SavedPost;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SavedPostRepository extends JpaRepository<SavedPost, Integer> {
}
