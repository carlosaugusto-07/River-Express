package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.ProdutoRequest;
import com.RiverExpress.Projeto_Final.entities.Produto;
import com.RiverExpress.Projeto_Final.exceptions.ResourceNotFoundException;
import com.RiverExpress.Projeto_Final.repository.ProdutoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProdutoService {

    private final ProdutoRepository produtoRepository;

    public ProdutoService(ProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    public List<Produto> findAll() {
        return produtoRepository.findAll();
    }

    public Produto findById(UUID id) {
        return produtoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado: " + id));
    }

    @Transactional
    public Produto create(ProdutoRequest request) {
        Produto produto = Produto.builder()
                .nome(request.getNome())
                .volume(request.getVolume())
                .peso(request.getPeso())
                .nivel_fragilidade(request.getNivel_fragilidade())
                .ativo(true)
                .estoqueAtual(request.getEstoqueAtual())
                .build();
        return produtoRepository.save(produto);
    }

    @Transactional
    public Produto update(UUID id, ProdutoRequest request) {
        Produto produto = findById(id);
        produto.setNome(request.getNome());
        produto.setVolume(request.getVolume());
        produto.setPeso(request.getPeso());
        produto.setNivel_fragilidade(request.getNivel_fragilidade());
        produto.setEstoqueAtual(request.getEstoqueAtual());
        if (request.getAtivo() != null) produto.setAtivo(request.getAtivo());
        return produtoRepository.save(produto);
    }

    @Transactional
    public void delete(UUID id) {
        Produto produto = findById(id);
        produtoRepository.delete(produto);
    }
}
