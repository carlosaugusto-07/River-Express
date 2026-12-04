package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "tb_embarcacoes", uniqueConstraints = {
        @UniqueConstraint(columnNames = "registro")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Embarcacao {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "embarcacao_id")
    private UUID id;

    private String nome;

    @Column(nullable = false)
    private String registro;

    private Double capacidadeCargaKg;
    private String tipo;

    @Enumerated(EnumType.STRING)
    private EmbarcacaoStatus status;
}
