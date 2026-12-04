package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "tb_produto")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "produto_id")
    private UUID produtoid;

    @Column(nullable = false, unique = true)
    private String nome;
    private Double volume;
    private Double peso;

    private String nivel_fragilidade;

    // disponibilidade no catálogo
    @Builder.Default
    private Boolean ativo = true;

    // bloquear pedidos acima do estoque
    private Integer estoqueAtual;
}
