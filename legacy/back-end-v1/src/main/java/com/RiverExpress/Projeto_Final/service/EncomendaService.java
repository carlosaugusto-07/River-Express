package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.EncomendaRejeitarRequest;
import com.RiverExpress.Projeto_Final.dto.EncomendaRequest;
import com.RiverExpress.Projeto_Final.dto.ItemRequest;
import com.RiverExpress.Projeto_Final.entities.*;
import com.RiverExpress.Projeto_Final.exceptions.VolumeExcedidoException;
import com.RiverExpress.Projeto_Final.repository.EmbalagemRepository;
import com.RiverExpress.Projeto_Final.repository.EncomendaRepository;
import com.RiverExpress.Projeto_Final.repository.ProdutoRepository;
import com.RiverExpress.Projeto_Final.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class EncomendaService {

    private final EncomendaRepository encomendaRepository;
    private final EmbalagemRepository embalagemRepository;
    private final ProdutoRepository produtoRepository;
    private final UsuarioRepository usuarioRepository;

    public EncomendaService(
            EncomendaRepository encomendaRepository,
            EmbalagemRepository embalagemRepository,
            ProdutoRepository produtoRepository,
            UsuarioRepository usuarioRepository
    ) {
        this.encomendaRepository = encomendaRepository;
        this.embalagemRepository = embalagemRepository;
        this.produtoRepository = produtoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    private Usuario getUsuarioByEmail(String email) {
        return usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
    }

    @Transactional
    public Encomenda criarEncomenda(EncomendaRequest request, String userEmail) {
        if (request.getItens() == null || request.getItens().isEmpty()) {
            throw new RuntimeException("O pedido precisa ter pelo menos 1 item.");
        }

        Usuario usuario = getUsuarioByEmail(userEmail);

        Embalagem embalagem = embalagemRepository.findById(request.getEmbalagemId())
                .orElseThrow(() -> new RuntimeException("Embalagem não encontrada"));

        Double volumeMaximo = embalagem.getVolumeMax() != null ? embalagem.getVolumeMax() : 0.0;

        Encomenda encomenda = Encomenda.builder()
                .embalagemEscolhida(embalagem)
                .usuario(usuario)
                .status(EncomendaStatus.PENDENTE_VALIDACAO)
                .volumeTotal(0.0)
                .pesoTotal(0.0)
                .build();

        double volumeTotalCalculado = 0.0;
        double pesoTotalCalculado = 0.0;

        for (ItemRequest itemRequest : request.getItens()) {
            if (itemRequest.getQuantidade() == null || itemRequest.getQuantidade() <= 0) {
                throw new RuntimeException("Quantidade inválida para um dos itens.");
            }

            Produto produto = produtoRepository.findById(itemRequest.getProdutoId())
                    .orElseThrow(() -> new RuntimeException("Produto não encontrado: " + itemRequest.getProdutoId()));

            if (Boolean.FALSE.equals(produto.getAtivo())) {
                throw new RuntimeException("Produto inativo no catálogo: " + produto.getNome());
            }

            if (produto.getEstoqueAtual() != null && produto.getEstoqueAtual() < itemRequest.getQuantidade()) {
                throw new RuntimeException("Quantidade solicitada acima do estoque do produto: " + produto.getNome());
            }

            double volumeUnit = produto.getVolume() != null ? produto.getVolume() : 0.0;
            double pesoUnit = produto.getPeso() != null ? produto.getPeso() : 0.0;

            double volumeItem = volumeUnit * itemRequest.getQuantidade();
            double pesoItem = pesoUnit * itemRequest.getQuantidade();

            volumeTotalCalculado += volumeItem;
            pesoTotalCalculado += pesoItem;

            ItemEncomenda item = ItemEncomenda.builder()
                    .encomenda(encomenda)
                    .produto(produto)
                    .quantidade(itemRequest.getQuantidade())
                    .volumeTotalItem(volumeItem)
                    .pesoTotalItem(pesoItem)
                    .build();

            encomenda.getItens().add(item);
        }

        if (volumeTotalCalculado > volumeMaximo) {
            throw new VolumeExcedidoException(String.format(
                    "Volume total dos produtos (%.2f) excede o volume máximo da embalagem '%s' (%.2f).",
                    volumeTotalCalculado,
                    embalagem.getTipo(),
                    volumeMaximo
            ));
        }

        encomenda.setVolumeTotal(volumeTotalCalculado);
        encomenda.setPesoTotal(pesoTotalCalculado);

        return encomendaRepository.save(encomenda);
    }

    public List<Encomenda> listarTodas() {
        return encomendaRepository.findAll();
    }

    public List<Encomenda> listarMinhas(String userEmail) {
        Usuario usuario = getUsuarioByEmail(userEmail);
        return encomendaRepository.findByUsuario(usuario);
    }

    public Encomenda buscarPorId(UUID id) {
        return encomendaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Encomenda não encontrada"));
    }

    @Transactional
    public Encomenda aprovar(UUID id) {
        Encomenda encomenda = buscarPorId(id);
        encomenda.setStatus(EncomendaStatus.APROVADA);
        encomenda.setMotivoRejeicao(null);
        return encomendaRepository.save(encomenda);
    }

    @Transactional
    public Encomenda rejeitar(UUID id, EncomendaRejeitarRequest request) {
        Encomenda encomenda = buscarPorId(id);
        encomenda.setStatus(EncomendaStatus.REJEITADA);
        encomenda.setMotivoRejeicao(request != null ? request.getMotivo() : "Rejeitada");
        return encomendaRepository.save(encomenda);
    }
}
