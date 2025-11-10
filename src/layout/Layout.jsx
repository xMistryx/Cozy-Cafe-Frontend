import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Botbar from "./bottom/BotBar";

export default function Layout() {
    return (
        <>
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Botbar />
        </>
    )
}