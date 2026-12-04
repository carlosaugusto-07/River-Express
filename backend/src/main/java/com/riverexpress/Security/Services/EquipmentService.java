// src/main/java/com/riverexpress/service/EquipmentService.java

package com.riverexpress.Security.Services;

import com.riverexpress.Entity.Boat;
import com.riverexpress.Entity.Drone;
import com.riverexpress.Entity.Equipment;
import com.riverexpress.Repository.EquipmentRepository;
import com.riverexpress.Payload.Request.EquipmentRequest;
import com.riverexpress.Payload.Response.EquipmentResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EquipmentService {

    @Autowired
    private EquipmentRepository equipmentRepository;

    public EquipmentResponse mapToResponse(Equipment equipment) {
        EquipmentResponse.EquipmentResponseBuilder builder =
                EquipmentResponse.builder()
                        .id(equipment.getId())
                        .name(equipment.getName())
                        .status(equipment.getStatus())
                        .speed(equipment.getSpeed())
                        .weight(equipment.getWeight())
                        .cargoCapacity(equipment.getCargoCapacity())
                        .height(equipment.getHeight())
                        .width(equipment.getWidth())
                        .brand(equipment.getBrand())
                        .observations(equipment.getObservations());

        if (equipment instanceof Drone drone) {
            builder.type("DRONE")
                    .totalBatteryCapacity(drone.getTotalBatteryCapacity())
                    .batteryConsumptionPerMinute(drone.getBatteryConsumptionPerMinute());
        } else if (equipment instanceof Boat boat) {
            builder.type("EMBARCACACAO")
                    .totalFuelCapacity(boat.getTotalFuelCapacity())
                    .fuelConsumptionPerHour(boat.getFuelConsumptionPerHour());
        }

        return builder.build();
    }

    public List<EquipmentResponse> getAllEquipment() {
        return equipmentRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public EquipmentResponse getEquipmentById(Long id) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipamento não encontrado"));
        return mapToResponse(equipment);
    }

    // =======================
    // CREATE
    // =======================
    public EquipmentResponse createEquipment(EquipmentRequest request) {
        Equipment equipment;

        if ("DRONE".equalsIgnoreCase(request.getType())) {
            equipment = Drone.builder()
                    .totalBatteryCapacity(request.getTotalBatteryCapacity())
                    .batteryConsumptionPerMinute(request.getBatteryConsumptionPerMinute())
                    .build();
        } else if ("EMBARCACACAO".equalsIgnoreCase(request.getType())) {
            equipment = Boat.builder()
                    .totalFuelCapacity(request.getTotalFuelCapacity())
                    .fuelConsumptionPerHour(request.getFuelConsumptionPerHour())
                    .build();
        } else {
            throw new IllegalArgumentException("Tipo inválido");
        }

        equipment.setName(request.getName());
        equipment.setStatus(request.getStatus());
        equipment.setSpeed(request.getSpeed());
        equipment.setWeight(request.getWeight());
        equipment.setCargoCapacity(request.getCargoCapacity());
        equipment.setHeight(request.getHeight());
        equipment.setWidth(request.getWidth());
        equipment.setBrand(request.getBrand());
        equipment.setObservations(request.getObservations());

        return mapToResponse(equipmentRepository.save(equipment));
    }

    // =======================
    // UPDATE 🔥
    // =======================
    public EquipmentResponse updateEquipment(Long id, EquipmentRequest request) {

        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipamento não encontrado"));

        // Campos comuns
        equipment.setName(request.getName());
        equipment.setStatus(request.getStatus());
        equipment.setSpeed(request.getSpeed());
        equipment.setWeight(request.getWeight());
        equipment.setCargoCapacity(request.getCargoCapacity());
        equipment.setHeight(request.getHeight());
        equipment.setWidth(request.getWidth());
        equipment.setBrand(request.getBrand());
        equipment.setObservations(request.getObservations());

        // Campos específicos
        if (equipment instanceof Drone drone) {
            drone.setTotalBatteryCapacity(request.getTotalBatteryCapacity());
            drone.setBatteryConsumptionPerMinute(request.getBatteryConsumptionPerMinute());
        }

        if (equipment instanceof Boat boat) {
            boat.setTotalFuelCapacity(request.getTotalFuelCapacity());
            boat.setFuelConsumptionPerHour(request.getFuelConsumptionPerHour());
        }

        return mapToResponse(equipmentRepository.save(equipment));
    }

    public void deleteEquipment(Long id) {
        equipmentRepository.deleteById(id);
    }
}
