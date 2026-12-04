package com.riverexpress.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "addresses")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Address {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String cep;
    private String street; // Logradouro
    private Integer number; // Número pode ser Integer
    private String complement;
    private String neighborhood; // Bairro
    private String city; // Localidade
    private String state; // UF

    // Relacionamento OneToOne com User (Opcional, mas útil para mapeamento)
    @OneToOne(mappedBy = "address")
    private User user;

    // Construtor para criação (sem ID e sem User)
    public Address(String cep, String street, Integer number, String complement, String neighborhood, String city, String state) {
        this.cep = cep;
        this.street = street;
        this.number = number;
        this.complement = complement;
        this.neighborhood = neighborhood;
        this.city = city;
        this.state = state;
    }
}