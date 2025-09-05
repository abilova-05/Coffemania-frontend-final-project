import React from 'react'

const About = () => {
  return (
    <div>

      <div className="md:flex md:max-h-[100vh]">
        <div className="md:w-1/2">
          <img src="/assets/photos/about_page/about1.webp" alt="" className="w-full h-[50vh] md:h-full object-cover" />
        </div>
        <div className="md:w-1/2 h-[50vh] md:h-[100vh] object-cover" style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <div className='text-white text-center m-auto w-[90%] md:w-[63%] pt-[15%] md:pt-[30%] px-4'>
            <p className='text-[24px] md:text-[40px]'>nitelik ve kültürü</p>
            <p className='text-[24px] md:text-[40px] font-bold'>bir fincana sığdırdık!</p> <br />
            <p className='text-[14px] md:text-[18px]'>Coffeemania ailesi olarak, 30 yılı aşkın tecrübemiz ile kahve sektörüne adım attığımız o yıldan bu zamana kadar sektöre bakış açımız ve kahve tutkumuz ile öncü bir kafe franchise markası olmayı başardık. Bu başarının sırrının ise ilk günkü heyecanımızı kaybetmememiz olduğuna inanıyoruz. Misyonumuz ise sadece nitelikli kahve sunmakla sınırlı değil, bu sunumun arkasındaki hikâyeyi misafirlerin hissetmelerini sağlamak.</p>
          </div>
        </div>
      </div>

      <div className="md:flex md:max-h-[100vh]">
        <div className="md:w-1/2 h-[50vh] md:h-[100vh] object-cover md:order-1" style={{ backgroundImage: "url('/assets/photos/about_page/about3.jpg')" }}>
          <div className='text-[#394256] text-center m-auto w-[90%] md:w-[63%] pt-[15%] md:pt-[30%] px-4'>
            <p className='text-[24px] md:text-[40px]'>tatların</p>
            <p className='text-[24px] md:text-[40px] font-bold'>lezzetli derin sırrı!</p> <br />
            <p className='text-[14px] md:text-[18px]'>Bu tutkuya ortak olmak isteyenler ile birlikte geldiğimiz bu zamana kadar; herkesi dinleyen, hissetmeye çalışan ve en önemlisi çok çalışan büyük ve güzel bir aile olduk. <br /><br />
              2009 yılından bu yana başta Türkiye olmak üzere Azerbaycan, Kıbrıs, Mısır ve Almanya'da ailemize ortak olanlarla tutkumuzu yaymaya devam ediyoruz.</p>
          </div>
        </div>
        <div className="md:w-1/2 md:order-2">
          <img src="/assets/photos/about_page/about4.webp" alt="" className="w-full h-[50vh] md:h-full object-cover" />
        </div>
      </div>

      <div className="md:flex md:max-h-[100vh]">
        <div className="md:w-1/2">
          <img src="/assets/photos/about_page/sbout5.webp" alt="" className="w-full h-[50vh] md:h-full object-cover" />
        </div>
        <div className="md:w-1/2 h-[50vh] md:h-[100vh] object-cover" style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <div className='text-[#394256] text-center m-auto w-[90%] md:w-[63%] pt-[15%] md:pt-[30%] px-4'>
            <p className='text-[24px] md:text-[40px]'>her yudumda</p>
            <p className='text-[48px] md:text-[90px] font-bold'>gülümsetir.</p> <br />
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 30" className="mx-auto w-32 h-32 md:w-40 md:h-40">
              <path
                d="M9.05,6.05c18.96,17.49,71.89,17.34,90.86,0,.59-.54,1.34-.87,2.01-.44.68.43.87,1.34.44,2.01-4.83,7.53-11.95,13.32-19.94,17.24-8.65,4.24-18.33,6.32-27.95,6.32s-19.3-2.08-27.95-6.32c-7.99-3.92-15.1-9.71-19.94-17.24-.43-.68-.24-1.58.44-2.01.68-.43,1.58-.24,2.01.44h0Z"
                fill="transparent"
                stroke="#394256"
                strokeWidth="2"
                strokeDasharray="500"
                strokeDashoffset="500"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="500"
                  to="0"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </path>
            </svg>
          </div>
        </div>
      </div>

      <div className='w-full h-auto md:h-[80vh] bg-[#EACCCE] text-[#B9825D] py-8 md:py-[5%] px-6 md:px-[5%]'>
        <div className='max-w-full md:max-w-[55%] md:ml-[10%]'>
          <p className='text-[16px] md:text-[20px] mb-4'>Lezzet Yolculuğuna Hazır mısınız?</p>
          <p className='text-[20px] md:text-[30px] mb-6'>Coffeemania, nitelikli kahve ve samimi atmosferiyle unutulmaz anlar yaşatıyor. Lezzetli bir yolculuğa çıkmaya hazır mısınız?</p>
        </div>
        <div className='md:ml-[20%] mt-6 md:mt-[3%] text-[14px] md:text-[20px]'>
          <p>
            Coffeemania, kahve tutkusuyla başlayan bir yolculuğun adıdır. 2009 yılında başlayan bu serüven, her damlasında kalite ve tutku barındıran bir kahve deneyimi sunma hedefiyle ilerledi. Misafirlerimize sadece kahve içme deneyimi değil, aynı zamanda sıcak ve samimi bir atmosferde bulunma fırsatı sunuyoruz. Coffeemania olarak, her fincanda bir lezzet serüveni vadediyoruz. Ayrıca, kendi işini kurmak isteyenlere destek oluyor, işletme başarılarını sağlam temellere dayandırmalarına yardımcı oluyoruz. <br /> <br />
            <span className='font-bold'>Biz, kahve tutkunlarının buluşma noktası Coffeemania'yız!</span>
          </p>
        </div>
      </div>

      <div className='w-full h-[60vh] md:h-[100vh] flex items-center justify-center md:absolute md:pt-[15%]' style={{ backgroundImage: "url('/assets/photos/about_page/about6.jpg')" }}>
        <div className='flex items-center justify-center'>
          <img src="/assets/photos/about_page/about7.webp" alt="" className="max-w-[80%] md:max-w-none h-auto" />
        </div>
      </div>

      <div className='block md:hidden w-full'>
        <div className='w-full h-[60vh] flex items-center justify-center' style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <img src="/assets/photos/about_page/about9.webp" alt="" className="max-w-[80%] h-auto" />
        </div>
        
        <div className='w-full h-auto py-12 px-6 text-white' style={{ backgroundImage: "url('/assets/photos/about_page/about8.webp')" }}>
          <div className='text-center'>
            <p className='text-[24px] font-bold mb-4'>lezzetin anahtarı</p>
            <p className='text-[16px] mb-4'>
              Her fincanda, dünyanın en kaliteli kahve çekirdekleriyle özenle hazırlanan eşsiz harmanlar.
            </p>
            <p className='text-[16px] mb-4'>
              Kahvenin her yudumu, titizlikle seçilmiş ve özenle işlenmiş çekirdeklerin eşsiz birleşimiyle;
            </p>
            <span className='font-bold text-[18px]'>benzersiz bir tat deneyimi sunar.</span>
          </div>
        </div>

        <div className='w-full h-[60vh] flex items-center justify-center' style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <img src="/assets/photos/about_page//about10.webp" alt="" className="max-w-[80%] h-auto" />
        </div>
      </div>

      <div className='hidden md:flex mt-[170vh] h-[100vh] w-[100vw]'>
        <div className='h-[90vh] absolute w-1/3' style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <div className='relative top-[-50px] right-[-30px] z-15'>
            <img src="/assets/photos/about_page/about9.webp" alt="" />
          </div>
        </div>
        <div className='h-[90vh] absolute z-10 left-1/3 w-1/3' style={{ backgroundImage: "url('/assets/photos/about_page/about8.webp')" }}>
          <div className='relative mt-[24%] max-w-[57%] mx-auto text-white'>
            <p className='text-[30px] font-bold'>lezzetin anahtarı</p> <br />
            <p className='text-[20px]'>
              Her fincanda, dünyanın en kaliteli kahve çekirdekleriyle özenle hazırlanan eşsiz harmanlar. <br />
              Kahvenin her yudumu, titizlikle seçilmiş ve özenle işlenmiş çekirdeklerin eşsiz birleşimiyle; <br />
            </p> <br />
            <span className='font-bold text-[25px]'>benzersiz bir tat deneyimi sunar.</span>
          </div>
        </div>
        <div className='h-[90vh] absolute left-2/3 w-1/3' style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <div className='relative top-[-162px]'>
            <img src="/assets/photos/about_page/about10.webp" alt="" />
          </div>
        </div>
      </div>

      <div className='block md:hidden w-full'>
        <div className='w-full h-auto py-12 px-6 text-white' style={{ backgroundImage: "url('/assets/photos/about_page/about8.webp')" }}>
          <div className='text-center'>
            <p className='text-[24px] font-bold mb-4'>lezzetin anahtarı</p>
            <p className='text-[16px] mb-4'>
              Her fincanda, dünyanın en kaliteli kahve çekirdekleriyle özenle hazırlanan eşsiz harmanlar.
            </p>
            <p className='text-[16px] mb-4'>
              Kahvenin her yudumu, titizlikle seçilmiş ve özenle işlenmiş çekirdeklerin eşsiz birleşimiyle;
            </p>
            <span className='font-bold text-[18px]'>benzersiz bir tat deneyimi sunar.</span>
          </div>
        </div>

        <div className='w-full h-[60vh] flex items-center justify-center' style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <img src="/assets/photos/about_page/about11.webp" alt="" className="max-w-[80%] h-auto" />
        </div>

        <div className='w-full h-auto py-12 px-6 text-white' style={{ backgroundImage: "url('/assets/photos/about_page/about8.webp')" }}>
          <div className='text-center'>
            <p className='text-[24px] font-bold mb-4'>lezzetin anahtarı</p>
            <p className='text-[16px] mb-4'>
              Her fincanda, dünyanın en kaliteli kahve çekirdekleriyle özenle hazırlanan eşsiz harmanlar.
            </p>
            <p className='text-[16px] mb-4'>
              Kahvenin her yudumu, titizlikle seçilmiş ve özenle işlenmiş çekirdeklerin eşsiz birleşimiyle;
            </p>
            <span className='font-bold text-[18px]'>benzersiz bir tat deneyimi sunar.</span>
          </div>
        </div>
      </div>

      <div className='hidden md:flex h-[100vh] w-[100vw]'>
        <div className='h-[90vh] absolute z-10 w-1/3' style={{ backgroundImage: "url('/assets/photos/about_page/about8.webp')" }}>
          <div className='relative mt-[24%] max-w-[57%] mx-auto text-white'>
            <p className='text-[30px] font-bold'>lezzetin anahtarı</p> <br />
            <p className='text-[20px]'>
              Her fincanda, dünyanın en kaliteli kahve çekirdekleriyle özenle hazırlanan eşsiz harmanlar. <br />
              Kahvenin her yudumu, titizlikle seçilmiş ve özenle işlenmiş çekirdeklerin eşsiz birleşimiyle; <br />
            </p> <br />
            <span className='font-bold text-[25px]'>benzersiz bir tat deneyimi sunar.</span>
          </div>
        </div>
        <div className='h-[90vh] absolute left-1/3 w-1/3' style={{ backgroundImage: "url('/assets/photos/about_page/about2.jpg')" }}>
          <div className='relative top-[22px] scale-x-110 scale-y-105 z-15'>
            <img src="/assets/photos/about_page/about11.webp" alt="" />
          </div>
        </div>
        <div className='h-[90vh] absolute z-10 left-2/3 w-1/3' style={{ backgroundImage: "url('/assets/photos/about_page/about8.webp')" }}>
          <div className='relative mt-[24%] max-w-[57%] mx-auto text-white'>
            <p className='text-[30px] font-bold'>lezzetin anahtarı</p> <br />
            <p className='text-[20px]'>
              Her fincanda, dünyanın en kaliteli kahve çekirdekleriyle özenle hazırlanan eşsiz harmanlar. <br />
              Kahvenin her yudumu, titizlikle seçilmiş ve özenle işlenmiş çekirdeklerin eşsiz birleşimiyle; <br />
            </p> <br />
            <span className='font-bold text-[25px]'>benzersiz bir tat deneyimi sunar.</span>
          </div>
        </div>
      </div>

    </div>
  )
}

export default About