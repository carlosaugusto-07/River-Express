package com.RiverExpress.Projeto_Final.entities;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public enum Roles {
    ADMIN("ROLE_ADMIN"),
    USER("ROLE_USER");

    private String role;
}
