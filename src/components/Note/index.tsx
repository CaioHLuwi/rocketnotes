import { Container } from "./styles";
import { Tag } from "../Tag";

interface NoteProps {
  data: {
    title: string;
    tags: {
      id: string;
      name: string;
    }[];
  };
}

export function Note({ data, ...rest }: NoteProps) {
  return (
    <Container {...rest}>
      <h1>{data.title}</h1>

      {data.tags && (
        <footer>
          {data.tags.map((tag) => {
            return <Tag key={tag.id} title={tag.name} />;
          })}
        </footer>
      )}
    </Container>
  );
}
