import footerLogo from '../assets/images/Nest.png'
import googlePlayLogo from '../assets/images/googlePlayLogo.jpg'
import appleLogo from '../assets/images/appleLogo.jpg'
import { BiPhoneCall, BiSupport } from 'react-icons/bi'
import { facebook, instagram, paymentcards, skype, twitter } from '../assets/images'
import { BsClock, BsGeoAlt } from 'react-icons/bs'
import { TfiEmail } from 'react-icons/tfi'

function Footer() {
  return (
    <>
      <div className=" border-y border-[#BCE3C9] bg-white">
        <div className="container mx-auto px-12">
          <div className='py-7 flex justify-between my-3'>
            <div>
              <div className='pb-3'>
                <img src={footerLogo} alt="" className='w-45' />
              </div>
              <div className='my-4'>
                <div className='text-[#253D4E] font-semibold text-md '>
                  Awesome grocery store website
                </div>
                template
              </div>
              <div className='text-gray-600 mt-3 font-normal'>
                <div className='flex items-center'>
                  <BsGeoAlt className='text-custom-green mr-2' />
                  5171 W Campbell Ave undefined
                </div>
                <div>
                  Kent, Utah 53127 United States
                </div>
              </div>
              <div className='text-gray-600 mt-3 font-normal'>
                <div className='flex items-center'>
                  <BiSupport className="text-custom-green mr-2" />
                  Call Us
                  <a className='text-custom-green ml-1' href="">(+91)-540-025-124553</a>
                </div>
              </div>
              <div className='text-gray-600 mt-3 font-normal'>
                <div className='flex items-center'>
                  <TfiEmail className="text-custom-green mr-2" />
                  Email
                  <a className='text-custom-green ml-1' href="">sale@Nest.com</a>
                </div>
              </div>
              <div className='text-gray-600 mt-3 font-normal'>
                <div className='flex items-center'>
                  <BsClock className="text-custom-green mr-2" />
                  Hours 10:00 - 18:00, Mon - Sat
                </div>
              </div>
            </div>
            <div className='flex space-x-10 mt-5'>
              <div>
                <div className='text-gray-700 font-semibold text-xl'>
                  Company
                </div>
                <div className='text-gray-600 mt-3 space-y-2'>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">About Us</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Delivery Information</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Privacy Policy</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Terms & Conditions</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Contact Us</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Support Center</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Careers</a>
                  </div>
                </div>
              </div>
              <div>
                <div className='text-gray-700 font-semibold text-xl'>
                  Account
                </div>
                <div className='text-gray-600 mt-3 space-y-2'>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Sign In</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">View Cart</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">My Wishlist</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Track My Order</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Help Ticket</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Shipping Details</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Compare products</a>
                  </div>
                </div>
              </div>
              <div>
                <div className='text-gray-700 font-semibold text-xl'>
                  Corporate
                </div>
                <div className='text-gray-600 mt-3 space-y-2'>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Become a Vendor</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Affiliate Program</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Farm Business</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Farm Careers</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Our Suppliers</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Accessibility</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Promotions</a>
                  </div>
                </div>
              </div>
              <div>
                <div className='text-gray-700 font-semibold text-xl'>
                  Popular
                </div>
                <div className='text-gray-600 mt-3 space-y-2'>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Milk & Flavoured Milk</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Butter and Margarine</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Eggs Substitutes</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Marmalades</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Sour Cream and Dips</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Tea & Kombucha</a>
                  </div>
                  <div className='flex items-center'>
                    <a className='hover:text-black transition-colors duration-150' href="#">Cheese</a>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div>
                <div className='text-gray-700 font-semibold text-xl'>
                  Install App
                </div>
                <div className='my-5 text-custom-gray'>
                  From App Store or Google Play
                </div>
                <div className='flex items-center mt-3'>
                  <a href="">
                    <img className='w-40 mr-2' src={googlePlayLogo} alt="" />
                  </a>
                  <a href="">
                    <img className='w-40' src={appleLogo} alt="" />
                  </a>
                </div>

                <div className='my-5 text-custom-gray'>
                  Secured Payment Gateways
                </div>
                <div className='flex items-center mt-3'>
                  <a href="">
                    <img className='w-40' src={paymentcards} alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='container mx-auto px-12 py-2 flex items-center justify-between'>
        <div className='text-custom-gray'>
          © 2022, Nest – WordPress Ecommerce Template
          <div>
            All rights reserve
          </div>
        </div>
        <div className='flex items-center'>
          <button className="flex items-center text-start px-3 hover:bg-gray-200 rounded transition-all">
            <BiPhoneCall size={24} className="mr-2 text-custom-gray" />
            <div className="text-custom-green text-xl font-bold">
              1900646666
              <div className="text-sm text-custom-gray font-semibold">
                Working 8:00 - 22:00
              </div>
            </div>
          </button>
          <button className="flex items-center text-start px-3 hover:bg-gray-200 rounded transition-all">
            <BiPhoneCall size={24} className="mr-2 text-custom-gray" />
            <div className="text-custom-green text-xl font-bold">
              1900648888
              <div className="text-sm text-custom-gray font-semibold">
                24/7 Support Center
              </div>
            </div>
          </button>
        </div>
        <div >
          <div className="flex items-end text-end px-3">
            <div className="text-xl font-semibold ">
              <div className='flex justify-end space-x-1'>
                <span className='mr-1'>Follow Us</span>
                <img className='w-7 h-7' src={facebook} alt="" />
                <img className='w-7 h-7' src={twitter} alt="" />
                <img className='w-7 h-7' src={skype} alt="" />
                <img className='w-7 h-7' src={instagram} alt="" />
              </div>
              <div className="text-sm text-custom-gray font-semibold">
                Up to 15% discount on your first subscribe
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer