package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.dto.AuthRequest;
import com.RiverExpress.Projeto_Final.dto.AuthResponse;
import com.RiverExpress.Projeto_Final.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping
public class LoginController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> authenticateUser(@RequestBody AuthRequest loginRequest) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getEmail(),
                        loginRequest.getSenha()
                )
        );

        String jwt = jwtUtil.generateToken(authentication);

        String role = authentication.getAuthorities().iterator().next().getAuthority();

        return  ResponseEntity.ok(new AuthResponse(jwt, role));
    }
}