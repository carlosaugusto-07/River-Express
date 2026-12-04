package com.RiverExpress.Projeto_Final.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MainController {

    @GetMapping("/main")
    public String home() {
        return "Main teste";
    }
}
    // nn liga pra essas paginas estranhas, criei só pra manter o controle