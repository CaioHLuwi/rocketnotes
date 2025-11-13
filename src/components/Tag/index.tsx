import { Container } from "./style";

interface Props {
  title: string;
}

export function Tag({ title, ...rest }: Props) {
  return <Container {...rest}> {title} </Container>;
}
