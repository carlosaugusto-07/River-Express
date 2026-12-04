package com.riverexpress.Payload.Response;

import lombok.Data;

@Data
public class AddressResponse {

    private String cep;
    private String street;
    private Integer number;
    private String city;

    // Você pode adicionar mais campos se quiser retornar o endereço completo na resposta.
    // private String neighborhood;
    // private String state;

    public AddressResponse(String cep, String street, Integer number, String city) {
        this.cep = cep;
        this.street = street;
        this.number = number;
        this.city = city;
    }
}