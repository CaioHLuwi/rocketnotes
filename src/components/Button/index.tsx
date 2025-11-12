import { Container } from "./styles";

interface Props {
  title: string;
  loading?: boolean;
}

export function Button({ title, loading = false, ...rest }: Props) {
  return (
    <Container type="button" disabled={loading} {...rest}>
      {loading ? "Carregando..." : title}
    </Container>
  );
}
