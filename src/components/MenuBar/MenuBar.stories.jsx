import MenuBar from "./MenuBar";

export default {
    title: "Components/MenuBar",
    component: MenuBar,
};

export const MenuBarTab = () => <MenuBar isTablet={true} />;
export const MenuBarMobile = () => <MenuBar isTablet={false} />;
