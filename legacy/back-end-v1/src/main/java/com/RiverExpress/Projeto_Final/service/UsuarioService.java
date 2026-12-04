package com.RiverExpress.Projeto_Final.service;

import com.RiverExpress.Projeto_Final.dto.UsuarioCreateRequest;
import com.RiverExpress.Projeto_Final.entities.Usuario;
import com.RiverExpress.Projeto_Final.entities.Roles;
import com.RiverExpress.Projeto_Final.repository.UsuarioRepository;
import com.RiverExpress.Projeto_Final.exceptions.ResourceNotFoundException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Usuario criarUsuario(UsuarioCreateRequest dto) {

        Roles role;
        try {
            role = Roles.valueOf(dto.getRole().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new ResourceNotFoundException("Role", dto.getRole());
        }

        Usuario usuario = new Usuario();
        usuario.setNome(dto.getNome());
        usuario.setEmail(dto.getEmail());
        usuario.setSenha(passwordEncoder.encode(dto.getSenha()));

        usuario.setRole(role);

        return usuarioRepository.save(usuario);
    }

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    public Optional<Usuario> buscarPorId(UUID id) {
        return usuarioRepository.findById(id);
    }

    public void deletar(UUID id) {
        usuarioRepository.deleteById(id);
    }
}