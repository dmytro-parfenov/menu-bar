import { FC, PropsWithChildren } from "react";
import { StyledExpandableListItem, StyledFloatingBottomMenu } from "./styled";

type MenuItemProps = {
    title: string;
    disabled?: boolean;
}

export const MenuItem: FC<PropsWithChildren<MenuItemProps>> = ({ title, disabled, children }) => {
    return (
        <StyledExpandableListItem
            disabled={disabled}
        >
            {title}
            <StyledFloatingBottomMenu>{children}</StyledFloatingBottomMenu>
        </StyledExpandableListItem>
    )
}
