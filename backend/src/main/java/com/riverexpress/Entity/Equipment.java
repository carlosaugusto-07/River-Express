package com.riverexpress.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

// Define a estratégia de herança: uma única tabela no banco para todas as classes
@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "equipment_type", discriminatorType = DiscriminatorType.STRING)
@Getter
@Setter
@NoArgsConstructor
@SuperBuilder // Usamos SuperBuilder para construtores em hierarquias
public abstract class Equipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    // O tipo (DRONE ou EMBARCACAO) será gerenciado automaticamente pelo @DiscriminatorColumn
    // private EquipmentType type; // Removido, gerenciado pelo JPA

    @Enumerated(EnumType.STRING)
    private EquipmentStatus status; // DISPONIVEL, INDISPONIVEL

    private Double speed; // Velocidade (km/h ou m/s)
    private Double weight; // Peso
    private Double cargoCapacity; // Capacidade de Carga
    private Double height; // Altura
    private Double width; // Largura
    private String brand; // Marca

    @Lob // Para observações longas
    private String observations;

    // O campo 'equipment_type' será criado automaticamente no banco para diferenciar as linhas
}