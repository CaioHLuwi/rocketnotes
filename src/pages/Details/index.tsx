import { Container, Links, Content } from "./styles";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Section } from "../../components/Section";
import { Tag } from "../../components/Tag";
import { ButtonText } from "../../components/ButtonText";

export function Details() {
  return (
    <Container>
      <Header />

      <main>
        <Content>
          <ButtonText title="Excluir Nota" />

          <h1> Introdução ao React </h1>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus
            beatae modi eos, autem natus consectetur similique ut architecto
            harum illum suscipit! Dicta in minus enim harum doloremque molestias
            nulla dolorum.
          </p>

          <Section title="Links úteis">
            <Links>
              <li>
                <a href="#">http://www.rocketseat.com.br/</a>
              </li>
              <li>
                <a href="#">http://www.rocketseat.com.br/</a>
              </li>
            </Links>
          </Section>
          <Section title="Marcadores">
            <Tag title="express" />
            <Tag title="nodejs" />
          </Section>

          <Button title="Voltar" />
        </Content>
      </main>
    </Container>
  );
}
