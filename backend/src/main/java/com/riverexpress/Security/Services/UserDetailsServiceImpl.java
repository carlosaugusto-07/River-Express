package com.riverexpress.Security.Services;

import com.riverexpress.Entity.User;
import com.riverexpress.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {
    @Autowired
    UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(username)  // Busca por email
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado com email: " + username));

        return UserDetailsImpl.build(user);
    }
}