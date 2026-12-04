package com.RiverExpress.Projeto_Final.util;

public class ApiEndpoints {

    public static final String[] PUBLIC_ROUTES = {
            "/auth/login",
            "/auth/**",
            "/public/**",
            "/homepage",
            "/homepage/**",
            "/recuperacao-senha/**",
            "/"
    };

    public static final String[] ADMIN_ROUTES = {
            "/admin/**",
            "/encomendas/**",
            "/usuarios/**"
    };

    public static final String[] USER_ROUTES = {
            "/perfil/**"
    };
}
