///Base da nossa URL

const API_URL = 'https://api-ocorrencia.muapps.com.br';
//Slug de identificação aluno
export const SLUG_ALUNO = 'Vinícius Augusto Ferreira Ribeiro'

/* tipo de dados que irao ser enviador*/

export type CriarOcorrenciaPayload = {
    titulo: string
    descricao: string
    local : string
    slug : string
};

//Função para buscar as nossas ocorrencias

export async function listarOcorrenciasPorSlug(slug: string) {
    const resposta = await fetch(`${API_URL}/ocorrencias?slug=${slug}`);

    if (!resposta.ok) {
        throw new Error('Erro ao buscar ocorrências');
    }

    return await resposta.json();
}
export async function criarOcorrencia(dados: CriarOcorrenciaPayload) {
    const resposta = await fetch(`${API_URL}/ocorrencias`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
        throw new Error('Erro ao buscar ocorrência');
    }

    return await resposta.json();
}