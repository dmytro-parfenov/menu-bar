import { FC, ChangeEvent } from "react";
import { StyledListItem, StyledListItemContent } from "./styled";

type InputListItemProps = {
    title: string;
    disabled?: boolean;
    action?: (value: string) => void;
}

export const InputListItem: FC<InputListItemProps> = ({ title, disabled, action }) => {
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        action?.(event.target.value);
    }

    return (
        <StyledListItem
            disabled={disabled}
        >
            <StyledListItemContent>
                <label>{title}</label>
                <input type="text" onChange={handleChange} disabled={disabled} />
            </StyledListItemContent>
        </StyledListItem>
    )
}
