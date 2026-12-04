package com.RiverExpress.Projeto_Final.dto;

import com.RiverExpress.Projeto_Final.entities.EncomendaStatus;
import lombok.*;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EncomendaResponse {

    private UUID encomendaId;

    private UUID embalagemId;
    private String embalagemTipo;

    private UUID usuarioId;
    private String usuarioNome;
    private String usuarioEmail;

    private EncomendaStatus status;
    private String motivoRejeicao;

    private Double volumeTotal;
    private Double pesoTotal;

    private Instant createdAt;

    private List<ItemResumoResponse> itens;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ItemResumoResponse {
        private UUID produtoId;
        private String produtoNome;
        private Integer quantidade;
        private Double volumeTotalItem;
        private Double pesoTotalItem;
    }
}
