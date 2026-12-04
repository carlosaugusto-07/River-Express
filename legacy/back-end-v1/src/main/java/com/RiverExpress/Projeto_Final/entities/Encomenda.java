package com.RiverExpress.Projeto_Final.entities;

import com.RiverExpress.Projeto_Final.enums.PedidoStatus; 
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "tb_pedido")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "pedido_id")
    private UUID id;

    // 1. O Solicitante (Usuário Comum/USER)
    @ManyToOne
    @JoinColumn(name = "usuario_solicitante_id", nullable = false)
    private Usuario solicitante;

    // 2. O Destino (Unidade de Entrega)
    @ManyToOne
    @JoinColumn(name = "unidade_destino_id", nullable = false)
    private Unidade unidadeDestino;

    // 🚨 MUDANÇA CRUCIAL: Lista de Produtos substituída por uma String
    @Column(name = "itens_solicitados", columnDefinition = "TEXT", nullable = false)
    private String itensSolicitados; // Armazena o texto descritivo do pedido

    // 4. Status do Pedido
    @Enumerated(EnumType.STRING)
    private PedidoStatus status;

    // 5. Data de Criação
    private Instant dataCriacao;

    // 6. Data de Conclusão da Entrega
    private Instant dataConclusao; 
    
    // 7. Informações de Volume e Peso (Ainda podem ser relevantes para a logística)
    private Double volumeTotalCm3;
    private Double pesoTotalKg;
}