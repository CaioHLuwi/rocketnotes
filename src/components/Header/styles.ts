import styled from "styled-components";
import { Link } from "react-router";

export const Container = styled.header`
  grid-area: header;
  height: 105px;
  width: 100%;
  border-bottom: solid 1px ${({ theme }) => theme.COLORS.BACKGROUND_700};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 80px;
`;

export const Profile = styled(Link)`
  display: flex;
  gap: 16px;

  > img {
    width: 56px;
    height: 56px;
    border-radius: 50%;
  }

  > div {
    display: flex;
    flex-direction: column;
    line-height: 24px;

    span {
      font-size: 14px;
      color: ${({ theme }) => theme.COLORS.GRAY_100};
    }

    strong {
      font-size: 18px;
      color: ${({ theme }) => theme.COLORS.WHITE};
    }
  }
`;

export const Logout = styled.button`
  border: none;
  background-color: transparent;

  > svg {
    font-size: 24px;
    color: ${({ theme }) => theme.COLORS.GRAY_100};
  }
`;
