package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.dto.EmbarcacaoRequest;
import com.RiverExpress.Projeto_Final.entities.Embarcacao;
import com.RiverExpress.Projeto_Final.service.EmbarcacaoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/embarcacoes")
@CrossOrigin
@PreAuthorize("hasRole('ADMIN')")
public class EmbarcacaoController {

    private final EmbarcacaoService service;

    public EmbarcacaoController(EmbarcacaoService service) {
        this.service = service;
    }

    @GetMapping("/embarcacoes")
    public List<Embarcacao> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public Embarcacao buscar(@PathVariable UUID id) {
        return service.buscar(id);
    }

    @PostMapping
    public ResponseEntity<Embarcacao> criar(@Valid @RequestBody EmbarcacaoRequest dto) {
        return ResponseEntity.ok(service.criar(dto));
    }

    @PutMapping("/{id}")
    public Embarcacao atualizar(@PathVariable UUID id, @Valid @RequestBody EmbarcacaoRequest dto) {
        return service.atualizar(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
