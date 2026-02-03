import { BiX } from 'react-icons/bi'
import type { PopupProps } from '../../types/Header'
import { apple, google } from '../../assets/images'

function Popup({ children, open, setOpen, title, active, setActive, sendData }: PopupProps) {
  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={
          'fixed inset-0 z-101 bg-black/50 backdrop-blur-sm transition-all duration-300 ' +
          (open ? 'opacity-100 visible' : 'opacity-0 invisible')
        }
      />
      <div
        className={
          'fixed top-1/2 left-1/2  z-1000 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 ' +
          'bg-white rounded-2xl p-6 shadow-2xl transition-all duration-300 ' +
          (open ? 'scale-100 opacity-100' : 'scale-95 opacity-0')
        }
      >
        <div className="relative mb-4">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <button
            onClick={() => setOpen(false)}
            className="absolute top-0 right-0 text-gray-400 hover:text-gray-700 transition"
          >
            <BiX size={22} />
          </button>
        </div>
        <div className="flex justify-end mb-4">
          <div className="inline-flex rounded-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => setActive('phone')}
              className={
                'px-4 py-1.5 text-sm transition ' +
                (active === 'phone'
                  ? 'bg-white text-blue-600 font-medium shadow'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
              }
            >
              Telefon
            </button>
            <button
              onClick={() => setActive('email')}
              className={
                'px-4 py-1.5 text-sm transition ' +
                (active === 'email'
                  ? 'bg-white text-blue-600 font-medium shadow'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
              }
            >
              Email
            </button>
          </div>
        </div>
        <div className="mb-4">{children}</div>
        <button
          onClick={sendData}
          className="w-full bg-custom-green text-white font-semibold py-2.5 rounded-lg hover:opacity-90 transition"
        >
          {title}
        </button>
        <div className="relative flex justify-center my-5">
          <div className="absolute inset-x-0 top-1/2 h-px bg-gray-200" />
          <span className="relative bg-white px-3 text-sm text-gray-500">
            ýa-da
          </span>
        </div>
        <div className="flex items-center justify-center gap-4">
          <a
            className="h-11 w-11 rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition"
            href=""
          >
            <img src={google} alt="Google" />
          </a>
          <a
            className="h-11 w-11 rounded-xl border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition"
            href=""
          >
            <img src={apple} alt="Apple" />
          </a>
        </div>
      </div>
    </>
  )
}

export default Popup
