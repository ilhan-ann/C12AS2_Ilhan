import { useTranslation } from "react-i18next"

function InputBanner() {
  const { t } = useTranslation()

  return (
    <>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[#253D4E] text-center p-4">
        <div className="text-5xl font-bold">
          Fresh Vegetables
          <div>
            Big Discount
          </div>
        </div>
        <div className="text-2xl font-semibold text-custom-gray my-8">
          Sign up for the daily newsletter
        </div>
        <div className="flex items-center bg-white w-100 rounded-4xl">
          <input

            className="w-full px-3 outline-none"
            type="text"
            placeholder={t("Your email address")} />
          <button type="submit" className=" px-3 py-3 font-semibold rounded-4xl bg-custom-green text-white">
            {t("subscirbe")}
          </button>
        </div>
      </div>
    </>
  )
}

export default InputBanner
