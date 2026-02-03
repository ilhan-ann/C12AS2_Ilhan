import { product2 } from '../assets/images'
import { BsCart2 } from 'react-icons/bs'
import type { ProductCardProps } from '../types/Product'
import { useTranslation } from 'react-i18next'

function ProductCard({ data }: { data: ProductCardProps }) {
  const { t } = useTranslation()

  return (
    <div className={' bg-white relative rounded-3xl border mb-5 p-5 flex flex-col justify-between border-gray-300'}>
      {
        data.discount > 0 &&
        <div className="absolute z-10 bg-custom-green rounded-tl-3xl rounded-br-3xl text-white font-semibold py-2 px-4  top-0 left-0">
          -{data.discount}%
        </div>
      }
      <div>
        <div className='flex justify-center'>
          <img src={product2} alt="" />
        </div>
        <div className='py-2 text-[#253D4E] text-lg font-semibold'>{data.name}</div>
        <div className='py-1 text-gray-500'><span className='text-custom-green font-semibold'>Definition:</span> {data.definition}</div>
      </div>
      <div>
        <div className='flex items-center justify-between'>
          <div className="flex items-end py-1">
            <div className='text-lg text-custom-green font-bold underline'>${data.price - (data.price / 100 * data.discount)}</div>
            {
              data.discount > 0 &&
              <del className='text-gray-400 px-2 text-sm font-semibold '>${data.price}</del>
            }
          </div>
          <button className='w-20 transition-all hover:opacity-75 h-10 ml-3 text-custom-green bg-[#DEF9EC] flex justify-center items-center rounded-md'>
            <BsCart2 size={20} className='mr-2' /> {t("add")}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard