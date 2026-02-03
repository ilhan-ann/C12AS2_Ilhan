import { Link } from 'react-router-dom'
import type { ProductCardProps } from '../../../types/Product'



type CategoryMainProps = {
  data: {
    id: number;
    name: string;
    products: ProductCardProps[]
  }
}

function CategoryMain({ data }: CategoryMainProps) {
  return (
    <div>
      <div className='flex justify-between items-center hover:text-custom-green border my-2 rounded-md border-gray-200 p-1 text-[#253D4E] font-bold text-lg hover:text-custom-orange transition-all'>
        <Link  to={'/category/' + data.id}>
          {data.name}
        </Link>
        <div className='mr-1 flex justify-center items-center text-sm bg-[#BCE3C9] text-[#253D4E] rounded-full h-6 w-6 '>
          {data.id}
        </div>
      </div>

     
        
    </div>
  )
}

export default CategoryMain