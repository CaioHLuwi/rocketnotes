import type { ButtonHTMLAttributes } from "react";
import { Container } from "./styles";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  isActive?: boolean;
}

export function ButtonText({ title, isActive = false, ...rest }: Props) {
  return (
    <Container type="button" $isactive={isActive} {...rest}>
      {title}
    </Container>
  );
}
