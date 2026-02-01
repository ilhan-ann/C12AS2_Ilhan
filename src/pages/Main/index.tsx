import Banner from "./components/Banner"
import CategoryMain from "./components/CategoryMain"
import categoryProducts from "../../data/categoryWithProduct.json"
import Sidebar from "../../components/Sidebar"

function Main() {
  return (
    <>
      <Banner />
      <div className="container mx-auto px-12 flex mt-8">
        <div>
          {
            categoryProducts.map((category, index) => (
              <CategoryMain key={"main-category-" + index} data={category} />
            ))
          }
        </div>
          <Sidebar />
      </div>
    </>
  )
}

export default Main
