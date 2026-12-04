package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.dto.DroneRequest;
import com.RiverExpress.Projeto_Final.entities.Drone;
import com.RiverExpress.Projeto_Final.service.DroneService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/drones")
@CrossOrigin
@PreAuthorize("hasRole('ADMIN')")
public class DroneController {

    private final DroneService service;

    public DroneController(DroneService service) {
        this.service = service;
    }

    @GetMapping
    public List<Drone> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public Drone buscar(@PathVariable UUID id) {
        return service.buscar(id);
    }

    @PostMapping
    public ResponseEntity<Drone> criar(@Valid @RequestBody DroneRequest dto) {
        return ResponseEntity.ok(service.criar(dto));
    }

    @PutMapping("/{id}")
    public Drone atualizar(@PathVariable UUID id, @Valid @RequestBody DroneRequest dto) {
        return service.atualizar(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable UUID id) {
        service.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
