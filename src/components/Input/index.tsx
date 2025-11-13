import { Container } from "./styles";

interface Props {
  icon: React.ComponentType<{ size?: number } & React.SVGProps<SVGSVGElement>>;
  placeholder: string;
}

export function Input({ icon: Icon, placeholder, ...rest }: Props) {
  return (
    <Container>
      {Icon && <Icon size={20} />}
      <input placeholder={placeholder} {...rest} />
    </Container>
  );
}
