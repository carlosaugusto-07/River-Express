// src/main/java/com/riverexpress/Repository/EquipmentRepository.java

package com.riverexpress.Repository;

import com.riverexpress.Entity.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
    // CRUD básico (save, findById, findAll, delete) é herdado
}