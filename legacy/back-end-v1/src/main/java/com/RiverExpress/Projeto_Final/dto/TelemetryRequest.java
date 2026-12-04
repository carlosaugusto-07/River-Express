package com.RiverExpress.Projeto_Final.dto;

import lombok.Data;

@Data
public class TelemetryRequest {
    private Double lat;
    private Double lng;
    private Double velocidadeKmh;
    private Double altitudeM;
    private Double bateriaPercent;
}
