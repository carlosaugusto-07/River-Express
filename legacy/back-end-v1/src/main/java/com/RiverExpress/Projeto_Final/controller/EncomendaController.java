package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.dto.EncomendaRejeitarRequest;
import com.RiverExpress.Projeto_Final.dto.EncomendaRequest;
import com.RiverExpress.Projeto_Final.dto.EncomendaResponse;
import com.RiverExpress.Projeto_Final.entities.Encomenda;
import com.RiverExpress.Projeto_Final.service.EncomendaService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/encomendas")
public class EncomendaController {

    private final EncomendaService encomendaService;

    public EncomendaController(EncomendaService encomendaService) {
        this.encomendaService = encomendaService;
    }

    // Carlos aqui o usuário cria o pedido com base no catálogo (produtos disponíveis)
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public ResponseEntity<EncomendaResponse> criar(@RequestBody EncomendaRequest request,
                                                   Authentication authentication) {
        String email = authentication.getName();
        Encomenda nova = encomendaService.criarEncomenda(request, email);
        return new ResponseEntity<>(toResponse(nova), HttpStatus.CREATED);
    }

    // usuário comum ve só as próprias
    @GetMapping("/mine")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<EncomendaResponse>> minhas(Authentication authentication) {
        String email = authentication.getName();
        List<EncomendaResponse> resp = encomendaService.listarMinhas(email)
                .stream().map(this::toResponse).collect(Collectors.toList());
        return ResponseEntity.ok(resp);
    }

    // adm ve tudo
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<EncomendaResponse>> listarTodas() {
        List<EncomendaResponse> resp = encomendaService.listarTodas()
                .stream().map(this::toResponse).collect(Collectors.toList());
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public ResponseEntity<EncomendaResponse> buscar(@PathVariable UUID id, Authentication authentication) {
        Encomenda e = encomendaService.buscarPorId(id);

        boolean isUser = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_USER"));
        if (isUser) {
            String email = authentication.getName();
            if (!e.getUsuario().getEmail().equalsIgnoreCase(email)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
        }

        return ResponseEntity.ok(toResponse(e));
    }

    // adm aprovação
    @PostMapping("/{id}/aprovar")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EncomendaResponse> aprovar(@PathVariable UUID id) {
        Encomenda e = encomendaService.aprovar(id);
        return ResponseEntity.ok(toResponse(e));
    }

    // adm rejeita
    @PostMapping("/{id}/rejeitar")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EncomendaResponse> rejeitar(@PathVariable UUID id,
                                                      @RequestBody EncomendaRejeitarRequest request) {
        Encomenda e = encomendaService.rejeitar(id, request);
        return ResponseEntity.ok(toResponse(e));
    }

    private EncomendaResponse toResponse(Encomenda e) {
        return EncomendaResponse.builder()
                .encomendaId(e.getEncomendaid())
                .embalagemId(e.getEmbalagemEscolhida().getEmbalagemId())
                .embalagemTipo(e.getEmbalagemEscolhida().getTipo())
                .usuarioId(e.getUsuario().getUsuarioid())
                .usuarioNome(e.getUsuario().getNome())
                .usuarioEmail(e.getUsuario().getEmail())
                .status(e.getStatus())
                .motivoRejeicao(e.getMotivoRejeicao())
                .volumeTotal(e.getVolumeTotal())
                .pesoTotal(e.getPesoTotal())
                .createdAt(e.getCreatedAt())
                .itens(
                        e.getItens().stream().map(item ->
                                EncomendaResponse.ItemResumoResponse.builder()
                                        .produtoId(item.getProduto().getProdutoid())
                                        .produtoNome(item.getProduto().getNome())
                                        .quantidade(item.getQuantidade())
                                        .volumeTotalItem(item.getVolumeTotalItem())
                                        .pesoTotalItem(item.getPesoTotalItem())
                                        .build()
                        ).collect(Collectors.toList())
                )
                .build();
    }
}
