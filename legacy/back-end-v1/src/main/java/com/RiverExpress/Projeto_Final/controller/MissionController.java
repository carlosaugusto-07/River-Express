package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.dto.*;
import com.RiverExpress.Projeto_Final.entities.Report;
import com.RiverExpress.Projeto_Final.service.MissionService;
import com.RiverExpress.Projeto_Final.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/missions")
public class MissionController {

    private final MissionService missionService;

    public MissionController(MissionService missionService) {
        this.missionService = missionService;
    }

    @GetMapping("/{encomendaId}")
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public ResponseEntity<MissionResponse> get(@PathVariable UUID encomendaId) {
        return ResponseEntity.ok(missionService.getMission(encomendaId));
    }

    // adm atribui embarcação e drone
    @PostMapping("/{encomendaId}/assign")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> assign(@PathVariable UUID encomendaId, @RequestBody MissionAssignRequest req) {
        return ResponseEntity.ok(missionService.assign(encomendaId, req));
    }

    // registro
    @PostMapping("/{encomendaId}/event")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> addEvent(@PathVariable UUID encomendaId, @RequestBody MissionEventRequest req) {
        return ResponseEntity.ok(missionService.addEvent(encomendaId, req));
    }

    // simulação
    @PostMapping("/{encomendaId}/telemetry")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> addTelemetry(@PathVariable UUID encomendaId, @RequestBody TelemetryRequest req) {
        return ResponseEntity.ok(missionService.addTelemetry(encomendaId, req));
    }

    // adm finalizar e gerar relatório
    @PostMapping("/{encomendaId}/complete")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ReportResponse> complete(@PathVariable UUID encomendaId, @RequestBody MissionCompleteRequest req) {
        Report r = missionService.complete(encomendaId, req);
        return ResponseEntity.ok(ReportService.toResponse(r));
    }
}
