import CoptRight from "./CoptRight";
import Socials from "./Socials";
import "./Botbar.css";

export default function Botbar() {
    return (
        <>
            <div className="botbar"> 
                <Socials />
                <CoptRight />
            </div>
        </>
    )
}