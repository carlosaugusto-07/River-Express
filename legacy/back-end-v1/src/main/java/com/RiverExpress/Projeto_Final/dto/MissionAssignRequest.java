package com.RiverExpress.Projeto_Final.dto;

import lombok.Data;

import java.util.UUID;

@Data
public class MissionAssignRequest {
    private UUID droneId;
    private UUID embarcacaoId;
}
