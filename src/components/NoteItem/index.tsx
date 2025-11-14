import { FiPlus, FiX } from "react-icons/fi";

import { Container } from "./styles";

interface Props {
  isNew?: boolean;
  value?: string;
  onClick?: React.MouseEventHandler;
  placeholder?: string;
}

export function NoteItem({
  isNew,
  value,
  onClick,
  placeholder,
  ...rest
}: Props) {
  return (
    <Container $isNew={isNew}>
      <input
        type="text"
        value={value}
        readOnly={!isNew}
        placeholder={placeholder}
        {...rest}
      />

      <button
        type="button"
        className={isNew ? "button-add" : "button-delete"}
        onClick={onClick}
      >
        {isNew ? <FiPlus /> : <FiX />}
      </button>
    </Container>
  );
}
