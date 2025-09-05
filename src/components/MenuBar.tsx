import { FC, PropsWithChildren } from "react";
import { StyledHorizontalMenu } from "./styled";

export const MenuBar: FC<PropsWithChildren> = ({ children }) => {
    return <StyledHorizontalMenu>{children}</StyledHorizontalMenu>
}
