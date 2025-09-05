import { FC } from "react";
import { StyledHoverableListItem, StyledListItemContent, StyledListItemLabel } from "./styled";

type ListItemProps = {
    title: string;
    label?: string;
    disabled?: boolean;
    action?: () => void;
}

export const ListItem: FC<ListItemProps> = ({ title, label, disabled, action }) => {
    return (
        <StyledHoverableListItem
            disabled={disabled}
            onClick={action}
        >
            <StyledListItemContent>
                {title}
                {label && <StyledListItemLabel>{label}</StyledListItemLabel>}
            </StyledListItemContent>
        </StyledHoverableListItem>
    )
}
