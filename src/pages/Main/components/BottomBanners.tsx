import { useTranslation } from "react-i18next"
import { alt1, alt2, alt3 } from "../../../assets/images"
import { BsArrowRight } from "react-icons/bs"

function BottomBanners() {
    const { t } = useTranslation()
    return (
        <>
            <div className="flex justify-between items-center gap-5 mb-8">
                <div className="relative w-full h-full">
                    <img src={alt1} alt="" />
                    <div className="absolute inset-10 text-[#253D4E] text-3xl font-semibold">
                        <div>Everyday Fresh &
                        </div>
                        <div>
                            Clean with Our
                        </div>
                        Products
                        <div>
                            <button type="submit" className="p-2 text-xl flex items-center mt-8 hover:opacity-75 font-semibold rounded bg-custom-green text-white">
                                {t("shop now")}
                                <BsArrowRight className="ml-2" />
                            </button>
                        </div>

                    </div>
                </div>
                <div className="relative w-full h-full">
                    <img src={alt3} alt="" />
                    <div className="absolute inset-10 text-[#253D4E] text-3xl font-semibold">
                        <div>Make your Breakfast
                        </div>
                        <div>
                            Healthy and Easy
                        </div>
                        <div>
                            <button type="submit" className="p-2 text-xl flex items-center mt-16 hover:opacity-75 font-semibold rounded bg-custom-green text-white">
                                {t("shop now")}
                                <BsArrowRight className="ml-2" />
                            </button>
                        </div>

                    </div>
                </div>
                <div className="relative w-full h-full">
                    <img src={alt2} alt="" />
                    <div className="absolute inset-10 text-[#253D4E] text-3xl font-semibold">
                        <div>The best Organic
                        </div>
                        <div>
                            Products Online
                        </div>
                        <div>
                            <button type="submit" className="p-2 text-xl flex items-center mt-16 hover:opacity-75 font-semibold rounded bg-custom-green text-white">
                                {t("shop now")}
                                <BsArrowRight className="ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BottomBanners
