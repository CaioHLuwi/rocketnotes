import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  height: 240px;
  background-color: ${({ theme }) => theme.COLORS.BACKGROUND_900};
  border-radius: 12px;

  > textarea {
    width: 100%;
    height: 100%;
    margin-bottom: 8px;
    padding: 16px;
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.COLORS.GRAY_300};
    resize: none;

    &::placeholder {
      color: ${({ theme }) => theme.COLORS.GRAY_300};
    }
  }
`;
