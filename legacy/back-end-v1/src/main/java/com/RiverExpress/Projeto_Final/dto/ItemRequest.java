package com.RiverExpress.Projeto_Final.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
public class ItemRequest {
    private UUID produtoId;
    private Integer quantidade;
}