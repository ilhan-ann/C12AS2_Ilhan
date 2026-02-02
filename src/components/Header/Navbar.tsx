import { useTranslation } from "react-i18next"
import Nest from "../../assets/images/Nest.png"
import Button from "./Button"
import Search from "./Search"
import { BsArrowRight, BsPerson } from "react-icons/bs"
import { BiHeart, BiCart } from "react-icons/bi"
import { PiArrowsClockwise } from "react-icons/pi"

function Navbar() {
    const { t } = useTranslation()


    return (
        <>
            <div className="border-y border-gray-300 sticky top-0 z-99 bg-white">
                <div className="container mx-auto px-12 flex justify-between items-center py-6">
                    <div className="flex items-center">
                        <a href="/" className="mr-15"><img src={Nest} /></a>
                        <Search />
                    </div>

                    <div className="flex items-center">
                        <button className="shadow-lg mr-5 rounded border border-gray-200 text-custom-green flex items-center py-2 px-3 hover:bg-gray-200 transition-all">
                            {t("become vendor")}
                            <BsArrowRight className="ml-2" />
                        </button>
                        <div className="flex items-center text-custom-gray">
                            <Button title={t("compare")} >
                                <PiArrowsClockwise size={28} className='font-bold text-black mr-1' />
                            </Button>
                            <Button title={t("wishlist")} >
                                <BiHeart size={28} className='font-bold text-black mr-1' />
                            </Button>
                            <Button title={t("cart")} >
                                <BiCart size={28} className='font-bold text-black mr-1' />
                            </Button>
                            <Button title={t("account")} >
                                <BsPerson size={28} className='font-bold text-black mr-1' />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

export default Navbar
