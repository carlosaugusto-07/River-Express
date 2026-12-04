package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.dto.AuthRequest;
import com.RiverExpress.Projeto_Final.dto.AuthResponse;
import com.RiverExpress.Projeto_Final.security.JwtUtil;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authManager;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        try {
            Authentication auth = authManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getSenha()
                    )
            );

            var user = (org.springframework.security.core.userdetails.UserDetails) auth.getPrincipal();

            String token = jwtUtil.gerarToken(user);
            String role = user.getAuthorities()
                    .iterator()
                    .next()
                    .getAuthority();

            return ResponseEntity.ok(new AuthResponse(token, role));

        } catch (Exception e) {
            return ResponseEntity.status(401).build();
        }
    }
}
