import Banner from "./components/Banner"
import CategoryMain from "./components/CategoryMain"
import categoryProducts from "../../data/categoryWithProduct.json"
import Sidebar from "../../components/Sidebar"
import BottomBanners from "./components/BottomBanners"

function Main() {
  return (
    <>
      <Banner />
      <div className="container mx-auto px-12 mt-8">
        <div className="flex ">
          <div>
            {
              categoryProducts.map((category, index) => (
                <CategoryMain key={"main-category-" + index} data={category} />
              ))
            }
          </div>
          <Sidebar />
        </div>
        <BottomBanners />
      </div>
    </>
  )
}

export default Main
