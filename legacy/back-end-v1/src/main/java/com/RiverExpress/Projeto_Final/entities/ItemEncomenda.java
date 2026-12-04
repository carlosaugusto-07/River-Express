package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "tb_item_encomenda")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ItemEncomenda {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "item_encomenda_id")
    private UUID itemEncomendaid;

    @ManyToOne
    @JoinColumn(name = "encomenda_id", nullable = false)
    private Encomenda encomenda;

    @ManyToOne
    @JoinColumn(name = "produto_id", nullable = false)
    private Produto produto;

    @Column(nullable = false)
    private Integer quantidade;
    private Double volumeTotalItem;
    private Double pesoTotalItem;
}
