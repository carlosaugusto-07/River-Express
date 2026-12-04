package com.RiverExpress.Projeto_Final.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void enviarEmailRedefinicao(String para, String token) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(para);
        message.setSubject("Redefinição de Senha - RiverExpress");


        String urlRedefinicao = "http://localhost:3000/redefinir-senha?token=" + token;

        String corpoEmail = "Olá,\n\n"
                + "Você solicitou a redefinição de senha para sua conta.\n"
                + "Clique no link abaixo para criar uma nova senha. Este link é válido por 30 minutos.\n\n"
                + urlRedefinicao + "\n\n"
                + "Se você não solicitou esta redefinição, por favor, ignore este email.\n"
                + "Atenciosamente,\n"
                + "Equipe RiverExpress.";

        message.setText(corpoEmail);

        mailSender.send(message);
    }
}
