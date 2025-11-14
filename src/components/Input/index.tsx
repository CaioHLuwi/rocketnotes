import { Container } from "./styles";

interface Props {
  icon?: React.ComponentType<{ size?: number } & React.SVGProps<SVGSVGElement>>;
  placeholder: string;
  type: string;
}

export function Input({ icon: Icon, type, placeholder, ...rest }: Props) {
  return (
    <Container>
      {Icon && <Icon size={20} />}
      <input type={type} placeholder={placeholder} {...rest} />
    </Container>
  );
}
