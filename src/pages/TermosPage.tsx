import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LegalArticle } from "@/components/LegalArticle";

export function TermosPage() {
  useEffect(() => {
    document.title = "Termos e Condições — Grupo Alvim Fast Food Holding";
  }, []);

  return (
    <LegalArticle
      title="Termos e Condições de Uso"
      updated="Última atualização: 20 de junho de 2026"
    >
      <h2>Identificação</h2>
      <p>
        Estes Termos e Condições regulam o acesso e a utilização do site{" "}
        <a href="https://www.grupoalvim.com.br">https://www.grupoalvim.com.br</a>
        , de titularidade da{" "}
        <strong>ALVIM PARTICIPAÇÕES E INVESTIMENTOS S/A</strong>, inscrita no
        CNPJ nº <strong>45.376.937/0001-02</strong>, doravante denominada
        “Grupo Alvim”.
      </p>

      <h2>Aceitação dos termos</h2>
      <p>
        Ao acessar, navegar ou utilizar este site, o usuário declara ter lido,
        compreendido e concordado integralmente com estes Termos e Condições,
        bem como com a{" "}
        <Link to="/privacidade">Política de Privacidade</Link> do Grupo Alvim.
      </p>

      <h2>Objeto do site</h2>
      <p>
        Este site tem caráter institucional e informativo, destinado a
        apresentar o Grupo Alvim, suas operações, unidades, marcas franqueadas,
        oportunidades de investimento e canais de contato.
      </p>
      <p>
        As informações aqui disponibilizadas não constituem, por si só,
        proposta comercial, contrato ou garantia de disponibilidade de
        produtos, serviços ou oportunidades de franquia.
      </p>

      <h2>Uso permitido</h2>
      <p>
        O usuário compromete-se a utilizar o site de forma lícita, respeitosa e
        em conformidade com a legislação brasileira.
      </p>

      <h2>Propriedade intelectual</h2>
      <p>
        Todo o conteúdo deste site é protegido pela legislação de propriedade
        intelectual. As marcas Burger King, Popeyes, Subway e demais marcas de
        terceiros pertencem aos seus respectivos titulares e são utilizadas
        exclusivamente para fins informativos e institucionais.
      </p>

      <h2>Formulários e comunicações</h2>
      <p>
        Quando o usuário envia mensagens por meio dos formulários, declara que
        as informações fornecidas são verdadeiras, completas e atualizadas.
      </p>

      <h2>Limitação de responsabilidade</h2>
      <p>
        O site é disponibilizado “no estado em que se encontra”. Na extensão
        permitida pela lei, o Grupo Alvim não se responsabiliza por danos
        diretos ou indiretos decorrentes do uso ou da impossibilidade de uso do
        site.
      </p>

      <h2>Legislação aplicável e foro</h2>
      <p>
        Estes Termos e Condições são regidos pelas leis da República Federativa
        do Brasil. Fica eleito o foro da Comarca de Brasília/DF.
      </p>

      <h2>Contato</h2>
      <p>
        E-mail:{" "}
        <a href="mailto:contato@grupoalvim.com.br">contato@grupoalvim.com.br</a>
      </p>

      <div className="legal-company">
        <p>
          <strong>ALVIM PARTICIPAÇÕES E INVESTIMENTOS S/A</strong>
          <br />
          CNPJ: 45.376.937/0001-02
        </p>
        <p>
          <Link to="/privacidade">Ver Política de Privacidade</Link>
        </p>
      </div>
    </LegalArticle>
  );
}
