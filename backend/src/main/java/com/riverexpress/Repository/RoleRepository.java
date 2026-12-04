// src/main/java/com/riverexpress/repository/RoleRepository.java

package com.riverexpress.Repository;

import com.riverexpress.Entity.ERole;
import com.riverexpress.Entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleRepository extends JpaRepository<Role, Integer> {
    Optional<Role> findByName(ERole name);
}