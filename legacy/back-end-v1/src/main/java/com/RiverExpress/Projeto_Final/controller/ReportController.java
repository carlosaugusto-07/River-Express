package com.RiverExpress.Projeto_Final.controller;

import com.RiverExpress.Projeto_Final.dto.ReportResponse;
import com.RiverExpress.Projeto_Final.entities.Report;
import com.RiverExpress.Projeto_Final.service.ReportService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ReportResponse>> listarTodos() {
        List<ReportResponse> resp = reportService.listarTodos().stream()
                .map(ReportService::toResponse)
                .toList();
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/mine")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<ReportResponse>> meus(Authentication authentication) {
        List<ReportResponse> resp = reportService.listarMeus(authentication.getName()).stream()
                .map(ReportService::toResponse)
                .toList();
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public ResponseEntity<ReportResponse> buscar(@PathVariable UUID id, Authentication authentication) {
        Report r = reportService.buscar(id);

        boolean isUser = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_USER"));

        if (isUser) {
            String email = authentication.getName();
            if (!r.getEncomenda().getUsuario().getEmail().equalsIgnoreCase(email)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
        }

        return ResponseEntity.ok(ReportService.toResponse(r));
    }
}
