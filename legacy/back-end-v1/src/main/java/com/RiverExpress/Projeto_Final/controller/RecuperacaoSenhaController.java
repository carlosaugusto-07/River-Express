package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.service.RecuperacaoSenhaService;
import com.RiverExpress.Projeto_Final.dto.RedefinicaoRequest;
import com.RiverExpress.Projeto_Final.dto.EmailRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/recuperacao-senha")
public class RecuperacaoSenhaController {

    @Autowired
    private RecuperacaoSenhaService recuperacaoSenhaService;

    @PostMapping("/solicitar")
    public ResponseEntity<String> solicitarRedefinicao(@RequestBody EmailRequest emailRequest) {

        recuperacaoSenhaService.solicitarRedefinicao(emailRequest.getEmail());

        return ResponseEntity.ok("Se o email estiver cadastrado, você receberá um link de redefinição.");
    }

    @PostMapping("/redefinir")
    public ResponseEntity<String> redefinirSenha(@RequestBody RedefinicaoRequest redefinicaoRequest) {
        recuperacaoSenhaService.redefinirSenha(
                redefinicaoRequest.getToken(),
                redefinicaoRequest.getNovaSenha()
        );
        return ResponseEntity.ok("Senha redefinida com sucesso.");
    }
}