import { FC, PropsWithChildren } from "react";
import { StyledExpandableListItem, StyledFloatingEndMenu, StyledListItemContent, StyledListItemLabel } from "./styled";

type SubMenuProps = {
    title: string;
    label?: string;
    disabled?: boolean;
}

export const SubMenu: FC<PropsWithChildren<SubMenuProps>> = ({ title, label, disabled, children }) => {
    return (
        <StyledExpandableListItem
            disabled={disabled}
        >
            <StyledListItemContent>
                {title}
                {label && <StyledListItemLabel>{label}</StyledListItemLabel>}
            </StyledListItemContent>
            <StyledFloatingEndMenu>{children}</StyledFloatingEndMenu>
        </StyledExpandableListItem>
    )
}
