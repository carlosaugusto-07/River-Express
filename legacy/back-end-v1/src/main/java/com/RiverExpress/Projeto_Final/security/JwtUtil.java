package com.RiverExpress.Projeto_Final.security;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.stream.Collectors;

@Component
public class JwtUtil {

    private final String SECRET = "chave";

    @Value("${jwt.expiration.ms}")
    private long jwtExpirationMs;

    public String gerarToken(UserDetails userDetails) {
    return Jwts.builder()
        .setSubject(userDetails.getUsername())
        .setIssuedAt(new Date(System.currentTimeMillis()))
        .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60)) // 1h
        .signWith(SignatureAlgorithm.HS256, SECRET)
        .compact();
}


    public String extrairEmail(String token) {
        return extrairClaims(token).getSubject();
    }

    public Date extrairDataExpiracao(String token) {
        return extrairClaims(token).getExpiration();
    }

    private Claims extrairClaims(String token) {
        try {
            return Jwts.parser()
                    .setSigningKey(SECRET)
                    .parseClaimsJws(token)
                    .getBody();
        } catch (Exception e) {
            return null;
        }
    }

    public boolean isTokenValido(String token, UserDetails userDetails) {
        String email = extrairEmail(token);
        return (email != null
                && email.equals(userDetails.getUsername())
                && !isTokenExpirado(token));
    }

    private boolean isTokenExpirado(String token) {
        Date expirtDate = extrairDataExpiracao(token);
        return expirtDate.before(new Date());
    }

    public String generateToken(Authentication authentication) {

        String nome = authentication.getName();

        String roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining(","));

        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationMs);

        return Jwts.builder()
                .setSubject(nome)
                .claim("roles", roles)
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(SignatureAlgorithm.HS512, SECRET)
                .compact();
    }
}
