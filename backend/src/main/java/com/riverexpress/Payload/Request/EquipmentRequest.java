// src/main/java/com/riverexpress/payload/request/EquipmentRequest.java

package com.riverexpress.Payload.Request;

import com.riverexpress.Entity.EquipmentStatus;
import lombok.Data;

@Data
public class EquipmentRequest {

    // Atributos Comuns
    private String name;
    private String type; // DRONE ou EMBARCACAO
    private EquipmentStatus status;
    private Double speed;
    private Double weight;
    private Double cargoCapacity;
    private Double height;
    private Double width;
    private String brand;
    private String observations;

    // Atributos de DRONE
    private Double totalBatteryCapacity;
    private Double batteryConsumptionPerMinute;

    // Atributos de EMBARCAÇÃO
    private Double totalFuelCapacity;
    private Double fuelConsumptionPerHour;
}