package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.ReportResponse;
import com.RiverExpress.Projeto_Final.entities.Report;
import com.RiverExpress.Projeto_Final.entities.Usuario;
import com.RiverExpress.Projeto_Final.repository.ReportRepository;
import com.RiverExpress.Projeto_Final.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class ReportService {

    private final ReportRepository reportRepository;
    private final UsuarioRepository usuarioRepository;

    public ReportService(ReportRepository reportRepository, UsuarioRepository usuarioRepository) {
        this.reportRepository = reportRepository;
        this.usuarioRepository = usuarioRepository;
    }

    private Usuario getUsuarioByEmail(String email) {
        return usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
    }

    public List<Report> listarTodos() {
        return reportRepository.findAll();
    }

    public List<Report> listarMeus(String userEmail) {
        Usuario u = getUsuarioByEmail(userEmail);
        return reportRepository.findAll().stream()
                .filter(r -> r.getEncomenda() != null && r.getEncomenda().getUsuario() != null
                        && r.getEncomenda().getUsuario().getUsuarioid().equals(u.getUsuarioid()))
                .toList();
    }

    public Report buscar(UUID id) {
        return reportRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Relatório não encontrado"));
    }

    public static ReportResponse toResponse(Report r) {
        return ReportResponse.builder()
                .reportId(r.getId())
                .encomendaId(r.getEncomenda().getEncomendaid())
                .missionId(r.getPedido().getId())
                .distanciaKm(r.getDistanciaKm())
                .tempoMin(r.getTempoMin())
                .bateriaInicialPercent(r.getBateriaInicialPercent())
                .bateriaFinalPercent(r.getBateriaFinalPercent())
                .responsavelConfirmacao(r.getResponsavelConfirmacao())
                .observacoes(r.getObservacoes())
                .generatedAt(r.getGeneratedAt())
                .build();
    }
}
