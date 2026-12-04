package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.entities.PasswordResetToken;
import com.RiverExpress.Projeto_Final.entities.Usuario;
import com.RiverExpress.Projeto_Final.repository.PasswordResetTokenRepository;
import com.RiverExpress.Projeto_Final.repository.UsuarioRepository;
import com.RiverExpress.Projeto_Final.service.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class RecuperacaoSenhaService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    // Solicitar nv senha
    @Transactional
    public void solicitarRedefinicao(String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElse(null);

        if (usuario == null) {
            return;
        }

        String token = UUID.randomUUID().toString();

        long EXPIRATION_TIME_MINUTES = 30;
        LocalDateTime dataExpiracao = LocalDateTime.now().plusMinutes(EXPIRATION_TIME_MINUTES);

        PasswordResetToken resetToken = new PasswordResetToken(token, usuario, dataExpiracao);
        tokenRepository.save(resetToken);

        emailService.enviarEmailRedefinicao(email, token);
    }

    // nv senha
    @Transactional
    public void redefinirSenha(String token, String novaSenha) {

        PasswordResetToken resetToken = tokenRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Token inválido ou não encontrado."));

        if (resetToken.getDataExpiracao().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("O token de redefinição expirou.");
        }

        if (resetToken.isUsado()) {
            throw new RuntimeException("O token de redefinição já foi utilizado.");
        }

        Usuario usuario = resetToken.getUsuario();

        String senhaCriptografada = passwordEncoder.encode(novaSenha);
        usuario.setSenha(senhaCriptografada);

        usuarioRepository.save(usuario);

        resetToken.setUsado(true);
        tokenRepository.save(resetToken);
    }
}