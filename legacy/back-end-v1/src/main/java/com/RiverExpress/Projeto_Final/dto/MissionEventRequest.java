package com.RiverExpress.Projeto_Final.dto;

import com.RiverExpress.Projeto_Final.entities.MissionEventType;
import lombok.Data;

@Data
public class MissionEventRequest {
    private MissionEventType type;
    private String message;
}
