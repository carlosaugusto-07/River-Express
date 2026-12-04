package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.*;
import com.RiverExpress.Projeto_Final.entities.*;
import com.RiverExpress.Projeto_Final.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class MissionService {

    private final MissionRepository missionRepository;
    private final MissionEventRepository eventRepository;
    private final TelemetryRepository telemetryRepository;
    private final EncomendaRepository encomendaRepository;
    private final DroneRepository droneRepository;
    private final EmbarcacaoRepository embarcacaoRepository;
    private final ReportRepository reportRepository;

    public MissionService(
            MissionRepository missionRepository,
            MissionEventRepository eventRepository,
            TelemetryRepository telemetryRepository,
            EncomendaRepository encomendaRepository,
            DroneRepository droneRepository,
            EmbarcacaoRepository embarcacaoRepository,
            ReportRepository reportRepository
    ) {
        this.missionRepository = missionRepository;
        this.eventRepository = eventRepository;
        this.telemetryRepository = telemetryRepository;
        this.encomendaRepository = encomendaRepository;
        this.droneRepository = droneRepository;
        this.embarcacaoRepository = embarcacaoRepository;
        this.reportRepository = reportRepository;
    }

    private Pedido getOrCreateMission(UUID encomendaId) {
        Encomenda encomenda = encomendaRepository.findById(encomendaId)
                .orElseThrow(() -> new RuntimeException("Encomenda não encontrada"));

        return missionRepository.findByEncomenda(encomenda).orElseGet(() -> {
            Pedido m = Pedido.builder()
                    .encomenda(encomenda)
                    .status(MissionStatus.CRIADA)
                    .build();
            Pedido saved = missionRepository.save(m);

            MissionEvent ev = MissionEvent.builder()
                    .pedido(saved)
                    .type(MissionEventType.PEDIDO_CRIADO)
                    .message("Missão criada automaticamente para a encomenda.")
                    .build();
            eventRepository.save(ev);

            return saved;
        });
    }

    @Transactional
    public Pedido assign(UUID encomendaId, MissionAssignRequest req) {
        Pedido pedido = getOrCreateMission(encomendaId);

        if (req.getDroneId() != null) {
            Drone drone = droneRepository.findById(req.getDroneId())
                    .orElseThrow(() -> new RuntimeException("Drone não encontrado"));
            pedido.setDrone(drone);
            if (pedido.getBateriaInicialPercent() == null) {
                pedido.setBateriaInicialPercent(drone.getBateriaAtualPercent());
            }
            drone.setStatus(DroneStatus.EM_MISSAO);
            droneRepository.save(drone);
        }

        if (req.getEmbarcacaoId() != null) {
            Embarcacao emb = embarcacaoRepository.findById(req.getEmbarcacaoId())
                    .orElseThrow(() -> new RuntimeException("Embarcação não encontrada"));
            pedido.setEmbarcacao(emb);
            emb.setStatus(EmbarcacaoStatus.EM_USO);
            embarcacaoRepository.save(emb);
        }

        return missionRepository.save(pedido);
    }

    @Transactional
    public MissionEvent addEvent(UUID encomendaId, MissionEventRequest req) {
        Pedido pedido = getOrCreateMission(encomendaId);

        MissionEvent ev = MissionEvent.builder()
                .pedido(pedido)
                .type(req.getType())
                .message(req.getMessage())
                .build();
        return eventRepository.save(ev);
    }

    @Transactional
    public Telemetry addTelemetry(UUID encomendaId, TelemetryRequest req) {
        Pedido pedido = getOrCreateMission(encomendaId);

        Telemetry t = Telemetry.builder()
                .pedido(pedido)
                .lat(req.getLat())
                .lng(req.getLng())
                .velocidadeKmh(req.getVelocidadeKmh())
                .altitudeM(req.getAltitudeM())
                .bateriaPercent(req.getBateriaPercent())
                .build();

        Telemetry saved = telemetryRepository.save(t);

        if (pedido.getDrone() != null && req.getBateriaPercent() != null) {
            Drone d = pedido.getDrone();
            d.setBateriaAtualPercent(req.getBateriaPercent());
            d.setUpdatedAt(Instant.now());
            droneRepository.save(d);
        }

        return saved;
    }

    public MissionResponse getMission(UUID encomendaId) {
        Pedido pedido = getOrCreateMission(encomendaId);

        var last = telemetryRepository.findTop1ByMission_IdOrderByCreatedAtDesc(pedido.getId()).orElse(null);
        List<MissionEvent> events = eventRepository.findByMission_IdOrderByCreatedAtAsc(pedido.getId());

        MissionResponse.MissionResponseBuilder b = MissionResponse.builder()
                .missionId(pedido.getId())
                .encomendaId(pedido.getEncomenda().getEncomendaid())
                .status(pedido.getStatus())
                .distanciaKm(pedido.getDistanciaKm())
                .tempoMin(pedido.getTempoMin())
                .bateriaInicialPercent(pedido.getBateriaInicialPercent())
                .bateriaFinalPercent(pedido.getBateriaFinalPercent());

        if (pedido.getDrone() != null) {
            b.droneId(pedido.getDrone().getId())
             .droneModelo(pedido.getDrone().getModelo())
             .droneBateriaAtual(pedido.getDrone().getBateriaAtualPercent());
        }
        if (pedido.getEmbarcacao() != null) {
            b.embarcacaoId(pedido.getEmbarcacao().getId())
             .embarcacaoNome(pedido.getEmbarcacao().getNome());
        }

        if (last != null) {
            b.lastTelemetry(MissionResponse.TelemetryResumo.builder()
                    .lat(last.getLat())
                    .lng(last.getLng())
                    .velocidadeKmh(last.getVelocidadeKmh())
                    .altitudeM(last.getAltitudeM())
                    .bateriaPercent(last.getBateriaPercent())
                    .createdAt(last.getCreatedAt())
                    .build());
        }

        b.timeline(events.stream().map(ev ->
                MissionResponse.EventoResumo.builder()
                        .type(ev.getType())
                        .message(ev.getMessage())
                        .createdAt(ev.getCreatedAt())
                        .build()
        ).toList());

        return b.build();
    }

    @Transactional
    public Report complete(UUID encomendaId, MissionCompleteRequest req) {
        Pedido pedido = getOrCreateMission(encomendaId);

        pedido.setStatus(MissionStatus.CONCLUIDA);
        pedido.setCompletedAt(Instant.now());
        if (pedido.getStartedAt() == null) pedido.setStartedAt(Instant.now());

        if (req.getDistanciaKm() != null) pedido.setDistanciaKm(req.getDistanciaKm());
        if (req.getTempoMin() != null) pedido.setTempoMin(req.getTempoMin());

        if (pedido.getDrone() != null) {
            pedido.setBateriaFinalPercent(pedido.getDrone().getBateriaAtualPercent());
            Drone d = pedido.getDrone();
            d.setStatus(DroneStatus.DISPONIVEL);
            droneRepository.save(d);
        }

        if (pedido.getEmbarcacao() != null) {
            Embarcacao e = pedido.getEmbarcacao();
            e.setStatus(EmbarcacaoStatus.DISPONIVEL);
            embarcacaoRepository.save(e);
        }

        missionRepository.save(pedido);

        Encomenda encomenda = pedido.getEncomenda();
        encomenda.setStatus(EncomendaStatus.ENTREGUE);
        encomendaRepository.save(encomenda);

        eventRepository.save(MissionEvent.builder()
                .pedido(pedido)
                .type(MissionEventType.FINALIZADA)
                .message("Entrega finalizada e relatório gerado.")
                .build());

        Report report = reportRepository.findByEncomenda_Encomendaid(encomendaId).orElse(null);
        if (report == null) {
            report = Report.builder()
                    .encomenda(encomenda)
                    .pedido(pedido)
                    .distanciaKm(pedido.getDistanciaKm())
                    .tempoMin(pedido.getTempoMin())
                    .bateriaInicialPercent(pedido.getBateriaInicialPercent())
                    .bateriaFinalPercent(pedido.getBateriaFinalPercent())
                    .responsavelConfirmacao(req.getResponsavelConfirmacao())
                    .observacoes(req.getObservacoes())
                    .build();
        } else {
            report.setDistanciaKm(pedido.getDistanciaKm());
            report.setTempoMin(pedido.getTempoMin());
            report.setBateriaInicialPercent(pedido.getBateriaInicialPercent());
            report.setBateriaFinalPercent(pedido.getBateriaFinalPercent());
            report.setResponsavelConfirmacao(req.getResponsavelConfirmacao());
            report.setObservacoes(req.getObservacoes());
        }

        return reportRepository.save(report);
    }
}
