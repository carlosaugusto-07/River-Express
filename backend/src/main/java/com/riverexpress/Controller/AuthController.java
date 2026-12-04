package com.riverexpress.Controller;

import com.riverexpress.Entity.User;
import com.riverexpress.Payload.Request.LoginRequest;
import com.riverexpress.Payload.Response.JwtResponse;
import com.riverexpress.Repository.UserRepository;
import com.riverexpress.Security.Jwt.JwtUtils;
import com.riverexpress.Security.Services.UserDetailsImpl;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    JwtUtils jwtUtils;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        String accessToken = jwtUtils.generateJwtToken(authentication);
        String refreshToken = accessToken; // Ajuste se tiver RefreshTokenService

        logger.info("Token gerado com subject (deve ser email): {}", jwtUtils.getUserNameFromJwtToken(accessToken));

        User userEntity = userRepository.findByEmail(userDetails.getEmail())
                .orElseThrow(() -> new RuntimeException("Erro: Usuário não encontrado no DB."));

        String userName = userEntity.getName();

        String principalRole = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .findFirst()
                .orElse("VISITANTE");

        return ResponseEntity.ok(new JwtResponse(
                accessToken,
                refreshToken,
                userDetails.getEmail(),
                userName,
                principalRole
        ));
    }
}