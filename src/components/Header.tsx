import UnipampaLogo from "../images/Logos/UNIPAMPA_Logo_100.png"
import Tec1Logo from "../images/Logos/Logo_Tec1_200.png"
import { useLocation } from 'react-router-dom'

export function InstitutionLogos({ onBlue = false }: { onBlue?: boolean }) {
    return (
        <div className={`flex w-fit shrink-0 items-center gap-5 ${onBlue ? '' : 'rounded bg-white px-4 py-2'}`}>
            <a href="https://unipampa.edu.br/portal/" target="_blank" rel="noopener noreferrer">
                <img src={UnipampaLogo} alt="Unipampa" className={onBlue ? 'w-32 brightness-0 invert sm:w-36' : 'w-28 sm:w-36'} />
            </a>
            <a href="https://rodrigoperaca.github.io/PETSaude-Tecnologia1/" target="_blank" rel="noopener noreferrer">
                <img src={Tec1Logo} alt="PET Saúde Tecnologia I" className={onBlue ? 'h-20 w-auto sm:h-24' : 'h-16 w-auto sm:h-20'} />
            </a>
        </div>
    )
}

const Header = () => {
    const { pathname } = useLocation()
    if (pathname === '/') return null

    return (
        <header className="flex items-center justify-between gap-4 border-b border-[#0A4D68]/20 bg-[#DCEEEF] px-4 py-2 sm:px-8">
            <InstitutionLogos />
            <p className="text-right text-sm font-bold leading-tight text-[#0A4D68] sm:text-base">
                Cartilha de Cuidados<br className="sm:hidden" /> Pós-Alta Hospitalar
            </p>
        </header>
    )
}

export default Header;
