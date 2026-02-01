import ProductCard from '../../../components/ProductCard'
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
      
      <div className='inline-block'>
        <Link className='flex items-center text-[#253D4E] font-bold text-3xl hover:text-custom-orange transition-all py-5' to={'/category/' + data.id}>
          {data.name}
        </Link>
        
      </div>

      <div className='grid grid-cols-4 gap-5 '>
        {
          data.products.map((product, index) => (
            <ProductCard key={'main-category-product-' + index} data={product} />
          ))
        }
      </div>
        
    </div>
  )
}

export default CategoryMain