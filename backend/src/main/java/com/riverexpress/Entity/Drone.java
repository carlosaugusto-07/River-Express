// src/main/java/com/riverexpress/Entity/Drone.java

package com.riverexpress.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

@Entity
@DiscriminatorValue("DRONE") // Valor que será armazenado na coluna 'equipment_type'
@Getter
@Setter
@NoArgsConstructor
@SuperBuilder
public class Drone extends Equipment {

    private Double totalBatteryCapacity; // Bateria total (em medidas/mAh)
    private Double batteryConsumptionPerMinute; // Gasto por minuto

}