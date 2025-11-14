import { Container } from "./styles";

interface TextAreaProps {
  placeholder: string;
}

export function TextArea({ placeholder, ...rest }: TextAreaProps) {
  return (
    <Container>
      <textarea placeholder={placeholder} {...rest} />
    </Container>
  );
}
