import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LegalArticle } from "@/components/LegalArticle";

export function PrivacidadePage() {
  useEffect(() => {
    document.title = "Política de Privacidade — Grupo Alvim Fast Food Holding";
  }, []);

  return (
    <LegalArticle
      title="Política de Privacidade"
      updated="Última atualização: 20 de junho de 2026"
    >
      <h2>Identificação do controlador</h2>
      <p>
        Esta Política de Privacidade descreve como a{" "}
        <strong>ALVIM PARTICIPAÇÕES E INVESTIMENTOS S/A</strong>, inscrita no
        CNPJ nº <strong>45.376.937/0001-02</strong>, doravante denominada
        “Grupo Alvim”, coleta, utiliza, armazena, compartilha e protege os
        dados pessoais dos usuários que acessam o site{" "}
        <a href="https://www.grupoalvim.com.br">https://www.grupoalvim.com.br</a>.
      </p>
      <p>
        O Grupo Alvim respeita a privacidade de seus usuários e está
        comprometido com a proteção de dados pessoais, observando os princípios
        e disposições da Lei nº 13.709/2018 – Lei Geral de Proteção de Dados
        Pessoais (LGPD).
      </p>

      <h2>Aceitação desta política</h2>
      <p>
        Ao acessar e utilizar este site, o usuário declara ter lido,
        compreendido e concordado com os termos desta Política de Privacidade.
      </p>
      <p>
        Caso não concorde com qualquer disposição aqui prevista, recomenda-se
        interromper a utilização do site.
      </p>

      <h2>Dados pessoais coletados</h2>
      <p>
        <strong>3.1 Dados fornecidos pelo usuário</strong>
      </p>
      <p>
        Quando o usuário preenche formulários disponibilizados no site, poderão
        ser coletados:
      </p>
      <ul>
        <li>Nome completo;</li>
        <li>Endereço de e-mail;</li>
        <li>Número de telefone;</li>
        <li>Empresa ou organização;</li>
        <li>Cidade e Estado;</li>
        <li>Assunto e conteúdo da mensagem enviada;</li>
        <li>Outras informações fornecidas voluntariamente pelo usuário.</li>
      </ul>
      <p>
        <strong>3.2 Dados coletados automaticamente</strong>
      </p>
      <ul>
        <li>Endereço IP;</li>
        <li>Data e hora dos acessos;</li>
        <li>Tipo e versão do navegador;</li>
        <li>Sistema operacional;</li>
        <li>Dispositivo utilizado;</li>
        <li>Páginas visitadas;</li>
        <li>Tempo de permanência;</li>
        <li>Dados de navegação e interação;</li>
        <li>Cookies e tecnologias semelhantes.</li>
      </ul>

      <h2>Finalidades do tratamento</h2>
      <ul>
        <li>Responder dúvidas, solicitações e mensagens enviadas pelo usuário;</li>
        <li>Entrar em contato quando solicitado;</li>
        <li>Atender demandas comerciais e institucionais;</li>
        <li>Melhorar a experiência de navegação;</li>
        <li>Produzir estatísticas e análises de utilização do site;</li>
        <li>Garantir a segurança das informações;</li>
        <li>Prevenir fraudes e atividades ilícitas;</li>
        <li>Cumprir obrigações legais e regulatórias;</li>
        <li>Exercer direitos em processos judiciais, administrativos ou arbitrais.</li>
      </ul>

      <h2>Bases legais do tratamento</h2>
      <p>
        Nos termos dos artigos 7º e 11 da Lei nº 13.709/2018 (LGPD), o
        tratamento de dados pessoais poderá ocorrer com fundamento em:
      </p>
      <ul>
        <li>Consentimento do titular;</li>
        <li>Cumprimento de obrigação legal ou regulatória;</li>
        <li>Execução de contratos e procedimentos preliminares;</li>
        <li>Exercício regular de direitos;</li>
        <li>Legítimo interesse do Grupo Alvim;</li>
        <li>Proteção do crédito;</li>
        <li>Demais hipóteses previstas na legislação aplicável.</li>
      </ul>

      <h2>Cookies e tecnologias de rastreamento</h2>
      <p>
        Este site poderá utilizar cookies, pixels, tags e tecnologias
        semelhantes para melhorar sua funcionalidade e compreender como os
        visitantes utilizam o conteúdo disponibilizado.
      </p>
      <p>
        O usuário poderá configurar seu navegador para bloquear ou excluir
        cookies. Entretanto, determinadas funcionalidades poderão deixar de
        funcionar corretamente.
      </p>

      <h2>Compartilhamento de dados</h2>
      <p>
        O Grupo Alvim <strong>não vende</strong> dados pessoais. Os dados
        poderão ser compartilhados apenas quando necessário, com fornecedores
        de infraestrutura, e-mail e suporte, ou com autoridades públicas quando
        exigido por lei.
      </p>

      <h2>Direitos dos titulares</h2>
      <p>
        Nos termos do artigo 18 da LGPD, o titular poderá solicitar confirmação,
        acesso, correção, eliminação, portabilidade e revogação do
        consentimento, entre outros direitos previstos na lei.
      </p>

      <h2>Contato</h2>
      <p>
        E-mail para assuntos de privacidade:{" "}
        <a href="mailto:contato@grupoalvim.com.br">contato@grupoalvim.com.br</a>
      </p>

      <div className="legal-company">
        <p>
          <strong>ALVIM PARTICIPAÇÕES E INVESTIMENTOS S/A</strong>
          <br />
          CNPJ: 45.376.937/0001-02
          <br />
          Site:{" "}
          <a href="https://www.grupoalvim.com.br">https://www.grupoalvim.com.br</a>
        </p>
        <p>
          <Link to="/termos">Ver Termos e Condições</Link>
        </p>
      </div>
    </LegalArticle>
  );
}
