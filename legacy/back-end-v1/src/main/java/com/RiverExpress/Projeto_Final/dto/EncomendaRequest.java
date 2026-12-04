package com.RiverExpress.Projeto_Final.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EncomendaRequest {
    private UUID embalagemId;
    private List<ItemRequest> itens;
}
