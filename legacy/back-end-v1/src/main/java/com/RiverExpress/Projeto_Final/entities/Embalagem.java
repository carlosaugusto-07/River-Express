package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Table(name = "tb_embalagem")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
public class Embalagem {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "embalagem_id")
    private UUID embalagemId;

    @Column(name = "volume_maximo")
    private Double volumeMax;
    private String tipo;
}
