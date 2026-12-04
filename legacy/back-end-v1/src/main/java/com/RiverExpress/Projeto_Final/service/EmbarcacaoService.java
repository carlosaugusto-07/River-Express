package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.EmbarcacaoRequest;
import com.RiverExpress.Projeto_Final.entities.Embarcacao;
import com.RiverExpress.Projeto_Final.repository.EmbarcacaoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class EmbarcacaoService {

    private final EmbarcacaoRepository repository;

    public EmbarcacaoService(EmbarcacaoRepository repository) {
        this.repository = repository;
    }

    public List<Embarcacao> listar() {
        return repository.findAll();
    }

    public Embarcacao buscar(UUID id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Embarcação não encontrada"));
    }

    public Embarcacao criar(EmbarcacaoRequest dto) {
        repository.findByRegistro(dto.getRegistro()).ifPresent(e -> {
            throw new RuntimeException("Registro já cadastrado");
        });

        Embarcacao emb = Embarcacao.builder()
                .nome(dto.getNome())
                .registro(dto.getRegistro())
                .capacidadeCargaKg(dto.getCapacidadeCargaKg())
                .tipo(dto.getTipo())
                .status(dto.getStatus())
                .build();

        return repository.save(emb);
    }

    public Embarcacao atualizar(UUID id, EmbarcacaoRequest dto) {
        Embarcacao emb = buscar(id);

        emb.setNome(dto.getNome());
        emb.setCapacidadeCargaKg(dto.getCapacidadeCargaKg());
        emb.setTipo(dto.getTipo());
        emb.setStatus(dto.getStatus());

        return repository.save(emb);
    }

    public void deletar(UUID id) {
        repository.deleteById(id);
    }
}
