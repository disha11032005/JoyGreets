
// package com.joygreets.repository;

// import com.joygreets.entity.Contact;
// import org.springframework.data.jpa.repository.JpaRepository;

// public interface ContactRepository extends JpaRepository<Contact, Integer> {
//     List<Contact> findByUserIdAndIsDeletedFalse(int userId);
// }

package com.joygreets.repository;

import com.joygreets.entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ContactRepository extends JpaRepository<Contact, Integer> {

    // ✅ Get contacts by logged-in user & exclude deleted
    List<Contact> findByUserIdAndIsDeletedFalse(int userId);

}
