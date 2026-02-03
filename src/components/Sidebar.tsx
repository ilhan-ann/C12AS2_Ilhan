import { useTranslation } from 'react-i18next'
import CategorySide from "../pages/Main/components/CategorySide"
import categoryProducts from "../data/categoryWithProduct.json"






function Sidebar() {
  const { t } = useTranslation()


  return (
    <div className='ml-3 w-2/7 h-full border border-gray-200 mt-4 py-5 px-4 bg-white rounded-3xl shadow-lg'>
      <div className='mb-4'>
        <span className='text-[#253D4E] ml-3 font-semibold text-2xl border-b-2 border-[#BCE3C9]'>
          {t("categories")}
        </span>
      </div>
      <div className='px-2 flex-col'>
        {
            categoryProducts.map((category, index) => (
              <CategorySide key={"main-category-" + index} data={category} />
            ))
          }
        {
            categoryProducts.map((category, index) => (
              <CategorySide key={"main-category-" + index} data={category} />
            ))
          }
        {
            categoryProducts.map((category, index) => (
              <CategorySide key={"main-category-" + index} data={category} />
            ))
          }
      </div>
    </div>
  )
}

export default Sidebar