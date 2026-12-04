export interface AddressDataExternal {
    cep: string;
    street: string; 
    complement: string | null; 
    neighborhood: string;
    city: string; 
    state: string; 
}

export async function fetchAddressByCep(cep: string): Promise<AddressDataExternal | null> {
    const cleanCep = cep.replace(/\D/g, '');
    if (cleanCep.length !== 8) return null;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const data = await response.json();

        if (data.erro) {
            return null; // CEP não encontrado
        }

        return {
            cep: data.cep.replace(/\D/g, ''),
            street: data.logradouro,
            complement: data.complemento || null, 
            neighborhood: data.bairro,
            city: data.localidade,
            state: data.uf,
        };

    } catch (error) {
        console.error("Erro ao buscar CEP:", error);
        return null;
    }
}