import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"

function Search() {
    const [keyword, setKeyword] = useState<string>("")
    const navigate = useNavigate()
    const { t } = useTranslation()


    return (
        <div className="flex items-center w-120 border-2 border-[#BCE3C9] rounded pr-0.5">
            <input
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        console.log(keyword);
                        navigate("search?keyword=" + keyword)
                    }
                }}
                className="w-full py-2 px-3 outline-none"
                type="text"
                placeholder={t("Search for products...")}
            />
            <button type="submit" className="py-1.5 px-3 rounded font-semibold bg-custom-green text-white">
                {t("search")}
            </button>
        </div>
    )
}

export default Search