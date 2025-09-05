import { FC } from "react";
import { MenuBar } from "../components/MenuBar";
import { MenuItem } from "../components/MenuItem";
import { ListItem } from "../components/ListItem";
import { InputListItem } from "../components/InputListItem";
import { SubMenu } from "../components/SubMenu";
import { MenuSeparator } from "../components/MenuSeparator";

export const AppMenuBar: FC = () => {
    return (
        <MenuBar>
            <MenuItem title="📁 File">
                <ListItem title="New" action={() => console.log('Create new')} />
                <ListItem title="Open" label="⌘ O" />
                <InputListItem title="Search" action={(value) => console.log('Search value changed', value)} />
                <ListItem title="💾 Save" />
                <MenuSeparator />
                <SubMenu title="Download">
                    <SubMenu title="Microsoft Word">
                        <ListItem title=".doc" />
                        <ListItem title=".docx" />
                    </SubMenu>
                    <ListItem title=".pdf" />
                </SubMenu>
                <ListItem title="Details" />
                <ListItem title="🗑️ Delete" />
                <MenuSeparator />
                <SubMenu title="Version history" disabled>
                    <ListItem title="Version 1" />
                    <ListItem title="Version 2" />
                </SubMenu>
                <ListItem title="🖨️ Print" />
            </MenuItem>
            <MenuItem title="Edit">
                <ListItem title="↩️ Undo" />
                <ListItem title="↪️ Redo" disabled />
                <MenuSeparator />
                <ListItem title="✂️ Cut" />
            </MenuItem>
            <MenuItem title="View">
                <SubMenu title="✏️ Mode" label="⌘ M">
                    <ListItem title="Editing" />
                    <ListItem title="🙋 Suggesting" />
                </SubMenu>
                <MenuSeparator />
                <ListItem title="Pages" />
                <ListItem title="Comments" />
                <MenuSeparator />
                <ListItem title="🖥️ Fullscreen" />
            </MenuItem>
            <MenuItem title="Window" disabled>
                <ListItem title="Minimize" />
                <ListItem title="Zoom" />
            </MenuItem>
            <MenuItem title="Help">
                <MenuSeparator />
                <ListItem title="About" />
                <MenuSeparator />
                <InputListItem title="Ask a question" disabled />
                <ListItem title="Report an issue..." />
            </MenuItem>
        </MenuBar>
    )
}
