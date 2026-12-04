package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.EmbalagemRequest;
import com.RiverExpress.Projeto_Final.entities.Embalagem;
import com.RiverExpress.Projeto_Final.exceptions.ResourceNotFoundException;
import com.RiverExpress.Projeto_Final.repository.EmbalagemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class EmbalagemService {

    private final EmbalagemRepository embalagemRepository;

    public EmbalagemService(EmbalagemRepository embalagemRepository) {
        this.embalagemRepository = embalagemRepository;
    }

    public List<Embalagem> findAll() {
        return embalagemRepository.findAll();
    }

    public Embalagem findById(UUID id) {
        return embalagemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Embalagem", id));
    }

    @Transactional
    public Embalagem create(EmbalagemRequest request) {
        Embalagem e = new Embalagem();
        e.setTipo(request.getTipo());
        e.setVolumeMax(request.getVolumeMax());
        return embalagemRepository.save(e);
    }

    @Transactional
    public Embalagem update(UUID id, EmbalagemRequest request) {
        Embalagem e = findById(id);
        e.setTipo(request.getTipo());
        e.setVolumeMax(request.getVolumeMax());
        return embalagemRepository.save(e);
    }

    @Transactional
    public void delete(UUID id) {
        Embalagem e = findById(id);
        embalagemRepository.delete(e);
    }
}
