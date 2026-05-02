import { createContext, useEffect, useState } from "react";
const MobileHandlerContext = createContext();
function MobileHandlerProvider({ children }) {
    const [IsMobile, SetIsMobile] = useState();
    const [openMenu, setOpenMenu] = useState(false);
    const IsMobileHandler = (e) => {
        SetIsMobile(e.matches);
    };
    useEffect(() => {
        window.matchMedia("(max-width:1024px)").addEventListener("change", IsMobileHandler);
        SetIsMobile(window.matchMedia("(max-width:1024px)").matches);
    }, []);
    return <MobileHandlerContext.Provider value={{ IsMobile, openMenu, setOpenMenu }}>{children}</MobileHandlerContext.Provider>;
}
export { MobileHandlerContext, MobileHandlerProvider };