// src/main/java/com/riverexpress/model/ERole.java

package com.riverexpress.Entity;

public enum ERole {
    ROLE_USER,
    ROLE_ADMIN;

    public enum ProductMaterial {
        PLASTICO, PAPEL, VIDRO, METAL
    }

    public enum ProductStatus {
        EM_USO, INDISPONIVEL, AGUARDANDO
    }
}