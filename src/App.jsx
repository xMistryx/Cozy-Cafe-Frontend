import { Route, Routes } from "react-router"
import Layout from "./layout/Layout"
import Home from "./pages/home/Home"

export default function App() {
    return (
        <>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="/home" element={<Home />} />
                </Route>
            </Routes>
        </>
    )
}
