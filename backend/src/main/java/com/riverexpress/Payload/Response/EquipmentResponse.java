// src/main/java/com/riverexpress/payload/response/EquipmentResponse.java

package com.riverexpress.Payload.Response;

import com.riverexpress.Entity.EquipmentStatus;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class EquipmentResponse {

    private Long id;
    private String name;
    private String type;
    private EquipmentStatus status;
    private Double speed;
    private Double weight;
    private Double cargoCapacity;
    private Double height;
    private Double width;
    private String brand;
    private String observations;

    private Double totalBatteryCapacity;
    private Double batteryConsumptionPerMinute;

    private Double totalFuelCapacity;
    private Double fuelConsumptionPerHour;

}