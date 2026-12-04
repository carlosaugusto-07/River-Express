// src/main/java/com/riverexpress/Entity/Boat.java

package com.riverexpress.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

@Entity
@DiscriminatorValue("EMBARCACACAO") // Valor que será armazenado na coluna 'equipment_type'
@Getter
@Setter
@NoArgsConstructor
@SuperBuilder
public class Boat extends Equipment {

    private Double totalFuelCapacity; // Gasolina total (em litros)
    private Double fuelConsumptionPerHour; // Gasto de gasolina por hora

}