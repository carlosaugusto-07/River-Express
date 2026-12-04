package com.riverexpress.Security.Services;

import com.riverexpress.Payload.Request.UserRequest;
import com.riverexpress.Payload.Response.UserResponse;
import com.riverexpress.Entity.Address;
import com.riverexpress.Entity.ERole;
import com.riverexpress.Entity.User;
import com.riverexpress.Repository.RoleRepository;
import com.riverexpress.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder encoder;

    @Transactional
    public UserResponse createUser(UserRequest userRequest) {

        if (userRepository.existsByEmail(userRequest.getEmail())) {
            throw new RuntimeException("Erro: O e-mail já está em uso!");
        }

        User user = new User(
                userRequest.getName(),
                userRequest.getEmail(),
                encoder.encode(userRequest.getPassword())
        );

        Address address = new Address(
                userRequest.getAddress().getCep(),
                userRequest.getAddress().getStreet(),
                userRequest.getAddress().getNumber(),
                userRequest.getAddress().getComplement(),
                userRequest.getAddress().getNeighborhood(),
                userRequest.getAddress().getCity(),
                userRequest.getAddress().getState()
        );
        user.setAddress(address);
        address.setUser(user);

        String strRole = userRequest.getRole().toUpperCase();
        ERole roleName;

        try {
            roleName = ERole.valueOf("ROLE_" + strRole);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Erro: Role inválida fornecida: " + strRole);
        }

        user.setRole(roleName, roleRepository);

        User savedUser = userRepository.save(user);

        return new UserResponse(savedUser);
    }
}