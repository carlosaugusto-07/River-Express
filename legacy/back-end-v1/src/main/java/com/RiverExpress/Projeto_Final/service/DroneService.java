package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.DroneRequest;
import com.RiverExpress.Projeto_Final.entities.Drone;
import com.RiverExpress.Projeto_Final.repository.DroneRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class DroneService {

    private final DroneRepository repository;

    public DroneService(DroneRepository repository) {
        this.repository = repository;
    }

    public List<Drone> listar() {
        return repository.findAll();
    }

    public Drone buscar(UUID id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Drone não encontrado"));
    }

    public Drone criar(DroneRequest dto) {
        repository.findByNumeroSerie(dto.getNumeroSerie()).ifPresent(d -> {
            throw new RuntimeException("Número de série já cadastrado");
        });

        Drone drone = Drone.builder()
                .modelo(dto.getModelo())
                .numeroSerie(dto.getNumeroSerie())
                .capacidadeMaxKg(dto.getCapacidadeMaxKg())
                .velocidadeMaxKmh(dto.getVelocidadeMaxKmh())
                .autonomiaKm(dto.getAutonomiaKm())
                .pesoKg(dto.getPesoKg())
                .bateriaAtualPercent(dto.getBateriaAtualPercent() != null ? dto.getBateriaAtualPercent() : 100.0)
                .status(dto.getStatus())
                .updatedAt(Instant.now())
                .build();

        return repository.save(drone);
    }

    public Drone atualizar(UUID id, DroneRequest dto) {
        Drone drone = buscar(id);

        drone.setModelo(dto.getModelo());
        drone.setCapacidadeMaxKg(dto.getCapacidadeMaxKg());
        drone.setVelocidadeMaxKmh(dto.getVelocidadeMaxKmh());
        drone.setAutonomiaKm(dto.getAutonomiaKm());
        drone.setPesoKg(dto.getPesoKg());
        if (dto.getBateriaAtualPercent() != null) drone.setBateriaAtualPercent(dto.getBateriaAtualPercent());
        drone.setStatus(dto.getStatus());
        drone.setUpdatedAt(Instant.now());

        return repository.save(drone);
    }

    public void deletar(UUID id) {
        repository.deleteById(id);
    }
}
