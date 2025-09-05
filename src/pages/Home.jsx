import React, { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import HorizontalScroll from '../components/HorizontalScrool';
import Footer from '../components/Footer';

const Home = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const coffeeImageRef = useRef(null);
  const specialBlendRef = useRef(null);
  const [isAnimated, setIsAnimated] = useState(false);
  const [isBlendAnimated, setIsBlendAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isAnimated) {
            setIsAnimated(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px'
      }
    );

    const blendObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isBlendAnimated) {
            setIsBlendAnimated(true);
            blendObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px'
      }
    );

    if (coffeeImageRef.current) {
      observer.observe(coffeeImageRef.current);
    }

    if (specialBlendRef.current) {
      blendObserver.observe(specialBlendRef.current);
    }

    return () => {
      observer.disconnect();
      blendObserver.disconnect();
    };
  }, [isAnimated, isBlendAnimated]);

  return (
    <div className="relative w-full sliderr overflow-hidden" >
      <Swiper
        modules={[Navigation, Autoplay, EffectFade]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        speed={1000}
        loop={true}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        onInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
          swiper.navigation.init();
          swiper.navigation.update();
        }}
        className="mySwiper w-screen lg:h-screen "
      >
        <SwiperSlide>
          <div
            className="w-full h-full bg-center bg-cover relative px-2"
            style={{ backgroundImage: "url('/assets/photos/desktop/slider1D.jpg')" }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex items-center justify-center px-3">
              <h1 className="text-white text-3xl md:text-5xl font-bold">Coffeemania ile güne başla !</h1>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="w-full h-full relative">
            <div
              className="hidden md:block w-full h-full bg-center bg-cover"
              style={{ backgroundImage: "url('/assets/photos/desktop/slider2.jpg')" }}
            ></div>
            <div
              className="block md:hidden w-full h-full bg-center bg-cover"
              style={{ backgroundImage: "url('/assets/photos/mobile/slider2.jpg')" }}
            ></div>
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 top-[40%] left-[10%] max-w-[700px] ">
              <h1 className="text-white text-xl md:text-4xl font-bold">Almanya'dan Azerbaycan'a: Kahvenin En İyi Yolculuğu</h1> <br />
              <p className="text-white text-[18px]">
                Coffeemania kalitesini 4 ülkede aynı tutku ve özenle sunuyoruz.
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            className="w-full h-full bg-center bg-cover relative"
            style={{ backgroundImage: "url('/assets/photos/desktop/slider3D.jpg')" }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 top-[40%] left-[10%] max-w-[700px] ">
              <h1 className="text-white text-xl md:text-4xl font-bold">Franchise ortaklarımıza tam destek!</h1> <br />
              <p className="text-white text-[18px]">
                İlk günden itibaren hep yanınızdayız. İşinizi büyütün, birlikte başaralım.
              </p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="w-full h-full bg-center bg-cover relative"
            style={{ backgroundImage: "url('/assets/photos/desktop/slider5D.jpg')" }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 top-[40%] left-[10%] max-w-[700px] ">
              <h1 className="text-white text-xl md:text-3xl font-bold">LEZZET DOLU !</h1> <br />
              <p className="text-white text-[18px]">"Dubai Balls, her lokmada çıtır çıtır bir lezzet şöleni sunar. İncecik dış kabuğu ve içindeki zengin tatlar, benzersiz bir tat deneyimi için bir araya geldi."</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="w-full h-full relative">
            <div
              className="block md:hidden w-full h-full bg-center bg-cover"
              style={{ backgroundImage: "url('/assets/photos/mobile/slider1-1.jpg')" }}
            ></div>
            <div
              className="hidden md:block w-full h-full bg-center bg-cover"
              style={{ backgroundImage: "url('/assets/photos/desktop/slider6D.webp')" }}
            ></div>
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="w-full h-full relative">
            <div
              className="hidden md:block w-full h-full bg-center bg-cover"
              style={{ backgroundImage: "url('/assets/photos/desktop/slider7D.webp')" }}
            ></div>
            <div
              className="block md:hidden w-full h-full bg-center bg-cover"
              style={{ backgroundImage: "url('/assets/photos/mobile/slider2-2.jpg')" }}
            ></div>
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="w-full h-full relative">
            <div
              className="hidden md:block w-full h-full bg-center bg-cover"
              style={{ backgroundImage: "url('/assets/photos/desktop/slider4D.jpg')" }}
            ></div>
            <div
              className="block md:hidden w-full h-full bg-center bg-cover "
              style={{ backgroundImage: "url('/assets/photos/mobile/slide9.jpg')" }}
            ></div>
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="w-full h-full bg-center bg-cover relative"
            style={{ backgroundImage: "url('/assets/photos/desktop/slider4.webp')" }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 top-[40%] left-[10%] max-w-[900px] ">
              <h1 className="text-white text-xl md:text-4xl font-bold">Dünyanın Her Yerinde Aynı Lezzet, Aynı Kalite</h1> <br />
              <p className="text-white text-[18px]">Coffeemania ile tüm dünyada kahve severlere en iyi deneyimi yaşatıyoruz.</p>
            </div>
          </div>
        </SwiperSlide>

        <div
          ref={prevRef}
          className="absolute top-1/2 md:left-4 left-1 z-10 transform -translate-y-1/2 bg-[#1a17179a] text-white md:w-10 md:h-10 w-6 h-6 flex items-center justify-center rounded-full cursor-pointer"
        >
          <span className="md:text-[40px] text-[28px] md:pb-2 pb-1">‹</span>
        </div>
        <div
          ref={nextRef}
          className="absolute top-1/2 md:right-4 right-1 z-10 transform -translate-y-1/2 bg-[#1a17179a] text-white md:w-10 md:h-10 w-6 h-6 flex items-center justify-center rounded-full cursor-pointer"
        >
          <span className="md:text-[40px] text-[28px] md:pb-2 pb-1">›</span>
        </div>
      </Swiper>

      
      <div className='md:h-[100vh] w-[100vw] h-[120vh]  bg-[#F9F9F9] md:flex grid grid-cols-1  mb-90 md:mb-0' style={{ backgroundImage: "url('assets/photos/home_page/bg.webp')" }}>

        <div className='max-w-[540px] left-[10%] md:relative  p-10'>
          <h3 className='text-4xl text-[#394256f1]'>Ortak Bir Kahve <br />
            Tutkusuna Sahip Olmak</h3> <br />
          <p className='font-thin text-[#394256b3] text-[15px]'>Coffeemania'da servis ettiğimiz her fincan kahvede tutku ve mükemmelliği tadabilirsiniz. Misafirlerimize benzersiz bir kahve deneyimi sunmak için buradayız.</p>
          <div> <br /> <br />
            <div className='md:flex grid grid-cols-1  text-[#394256]  md:gap-15 gap-1 '>
              <span className='flex gap-3 items-center'><p className='text-[48px]'>15+</p> <p className='text-[18px]'>Yıllık <br /> Deneyim</p></span>
              <span className='flex gap-3 items-center'><p className='text-[48px]'>50+</p> <p className='text-[18px]'>Şube</p></span></div> <br />

            <button className='border rounded-3xl md:px-7 px-14 py-1 font-light  text-[#394256d5]'>Hakkımızda</button>
            <img src="assets/photos/home_page/ikili-rozet.webp" alt="ikili rozet" className='md:w-50 w-40  mt-10' />
          </div>
        </div>
        <div ref={coffeeImageRef}>
          <div className='h-[90vh] md:w-[46vw] w-[90vw]  absolute right-1' style={{ backgroundImage: "url('assets/photos/home_page/coffeemania2.webp')" }}></div>
          <div className={`relative md:right-[-55%] md:top-[35%] top-[55%] right-[-2%] transition-all duration-1000 ${
            isAnimated 
              ? 'translate-x-0 opacity-100' 
              : 'translate-x-10 md:translate-x-20 opacity-0'
          }`}>
            <img src="assets/photos/home_page/coffeemania1.webp" className='md:w-[300px] w-[220px]' alt="" />
          </div>
        </div>

      </div>

      <div className='md:h-[106.6vh] px-5 h-[120vh]  w-[100vw] md:flex grid grid-cols-1 pt-10 absolute ' style={{ backgroundImage: "url('assets/photos/home_page/bg.webp')" }}>
        <div className='max-w-[600px] pt-35  md:ml-20'>
          <h3 className='text-4xl text-[#394256f1]'>Kahve Kavurmayı Seviyoruz!</h3> <br />
          <p className="font-thin text-[#394256e0] text-[16.7px]">Coffee Mamma, kahve kavurma sanatında en büyük özeni ve uzmanlığı uygular. 2013 yılında kurulan kavurma tesisimiz, dünyanın dört bir yanından en kaliteli yeşil kahve çekirdeklerini dikkatle seçer. En son teknoloji kavurma makineleri özel tekniklerle donatılmıştır. <br /> <br />
            Alman gourmet kahve kavurucuları loncası Deutsche Röstergilde'de Alman olmayan tek şirket olmaktan büyük gurur duyuyoruz. Bu prestijli üyelik, adil çekirdek tedariki, geleneksel yavaş kavurma (minimum 12 dakika), düşük kavurma sıcaklığı (maksimum 240 derece), hava soğutma ve her zaman kontrol altında olan bir kavurma tesisi gibi katı kriterler gerektirir. <br /> <br />Coffee Mamma'da, her çekirdeğin lezzetini ve karakterini en iyi şekilde ortaya çıkarmak için üzerimize düşeni yapıyoruz. Kahve severlere her fincanda ayrı bir lezzet deneyimi sunmak için özenle çalışıyoruz.

          </p>
        </div>
        <div className='md:h-[90vh] h-[25vh] md:w-[46vw] md:absolute right-20 top-[67%] md:top-0' style={{ backgroundImage: "url('/assets/photos/home_page/bg-as.webp')", backgroundSize: "cover",  backgroundPosition: "start",  backgroundRepeat: "no-repeat" }} >
          <div className='relative '><img src="assets/photos/home_page/machine.webp" className='md:scale-190 scale-110  md:mt-[33%] mt-[18%]  ' alt="" /></div>
        </div>

      </div>
      <img src="/assets/photos/home_page/cekirdek-1.webp" className='w-40 h-auto md:relative md:block hidden left-[30%]' alt="" />
      <img src="/assets/photos/home_page/cekirdek-3.webp" className='w-30 h-auto md:relative md:block hidden left-[80%] top-[20%] ' alt="" />
      <img src="/assets/photos/home_page/cekirdek2.webp" className='w-30 h-auto  md:relative md:block hidden left-[-3%]' alt="" />
      <img src="/assets/photos/home_page/cekirdek-8.webp" className='w-30 h-auto md:relative md:block hidden left-[53%] top-[9vh] opacity-90' alt="" />
      <img src="/assets/photos/home_page/cekirdek-4.webp" className='w-30 h-auto md:relative md:block hidden right-[-97%] ' alt="" />
      <img src="/assets/photos/home_page/cekirdek-7.webp" className='w-34 h-auto md:relative md:block hidden right-[5%]  ' alt="" />

      <div className='w-[100vw] h-[160vh]  md:absolute hidden md:block mt-[100vh] md:mt-0 ' style={{ backgroundImage: "url('/assets/photos/home_page/bg2.webp')" }} ref={specialBlendRef}>

        <div class="grid my-10 grid-cols-4 grid-rows-4 gap-0 w-[80vw] mx-auto h-[150vh] text-white border-y border-white  ">
          <div class="row-span-4 col-span-2 border-r border-white flex items-center justify-center">
            <div className='absolute top-[17vh]'> <img src="/assets/photos/home_page/bg3.webp" alt="" /></div>

            <div className={`grid grid-cols-1 transition-all duration-1000 ${
              isBlendAnimated 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-20 opacity-0'
            }`}>
              <div className='relative'>
                <img src="/assets/photos/home_page/packet.webp" alt="" />
              </div>
              <div className='max-w-[320px] m-auto relative top-15 text-center '>
                <p className='font-bold text-center text-2xl my-2'>El Salvador</p>
                <p className='text-[17px]'>Benzersiz bir deneyim için Coffemania alemindeki gizli tatları keşfedin</p>
              </div>
            </div>

          </div>

          <div class="col-span-1 row-span-1 border border-white flex items-center justify-center">
            <img src="/assets/photos/home_page/ELSALVADOR.png" alt="" className={`transition-all duration-1000 delay-200 ${
              isBlendAnimated 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-20 opacity-0'
            }`} />
          </div>

          <div class="col-span-1 row-span-2 border-y border-white flex items-center justify-center">
            <img src="/assets/photos/home_page/logoo.webp" alt="" className={`filter grayscale brightness-500 w-[270px] ml-10 transition-all duration-1000 delay-400 ${
              isBlendAnimated 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-20 opacity-0'
            }`} />
          </div>

          <div class="col-span-1 row-span-1 border border-white flex items-center justify-center">
            <img src="/assets/photos/home_page/heart.png" alt="" className={`transition-all duration-1000 delay-600 ${
              isBlendAnimated 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-20 opacity-0'
            }`} />
          </div>
          
          <div className={`py-17 px-9 transition-all duration-1000 delay-300 ${
            isBlendAnimated 
              ? 'translate-x-0 opacity-100' 
              : '-translate-x-20 opacity-0'
          }`}>
            <p className='text-3xl font-[300]'>ÖZEL <br /> <span className='font-bold text-4xl'>COFFEEMANIA</span> <br /> KARIŞIMI</p>
            <p className='mt-7 min-w-[600px]'>
              Kahveden hoşlananlar için her zaman en benzersiz ve lezzetli kahve türlerini arıyoruz. Filtre kahve severler için,
            </p>
            <p className='font-black mt-7 min-w-[600px]'>
              arayışımız boyunca keşfettiğimiz, küçük bilinen sırrımız özel bir ikram sunuyor.
            </p>
          </div>

        </div>

      </div>


     <div className="grid grid-cols-1 md:grid-cols-3 w-[100vw] bg-amber-300 md:mt-[170vh] mt-[150vh] min-h-[70vh]">
  {/* Şəkillər */}
  <div className="grid grid-rows-2 md:col-span-1">
    <img 
      src="/assets/photos/home_page/coffe.webp" 
      alt="" 
      className="w-full h-full object-cover" 
    />
    <img 
      src="/assets/photos/home_page/coffe2.webp" 
      alt="" 
      className="w-full h-full object-cover" 
    />
  </div>

  {/* Video */}
  <div className="md:col-span-2">
    <video 
      src="/assets/photos/home_page/coffee.mp4" 
      autoPlay 
      muted 
      loop 
      className="w-full h-full object-cover"
    ></video>
  </div>
</div>


   <div className="grid grid-cols-1 md:flex my-5 h-[100vh] md:h-auto">
  <div className="relative group h-[25vh] md:h-auto">
    <div className="w-full h-full bg-[#000000b9] absolute transition-opacity duration-700 group-hover:opacity-0"></div>
    <img src="/assets/photos/home_page/izmir.webp" alt="" className="w-full h-full object-cover" />
    <div className="bottom-[5vh] left-[3vw] text-3xl text-[#fff] absolute">
      <div className="flex items-center gap-3">
        <div>
          <p>Türkiye</p>
          <div className="h-[1px] md:w-[7vw] w-[22vw] bg-[#fff] my-3"></div>
        </div>
        <div><img src="./assets/photos/home_page/turkeyflag.png" alt="" /></div>
      </div>
    </div>
  </div>

  <div className="relative group h-[25vh] md:h-auto">
    <div className="w-full h-full bg-[#000000b9] absolute transition-opacity duration-700 group-hover:opacity-0"></div>
    <img src="/assets/photos/home_page/baku.webp" alt="" className="w-full h-full object-cover" />
    <div className="bottom-[5vh] left-[3vw] text-3xl text-[#fff] absolute">
      <div className="flex items-center gap-3">
        <div>
          <p>Azerbaycan</p>
          <div className="h-[1px] md:w-[11vw] w-[37vw] bg-[#fff] my-3"></div>
        </div>
        <div><img src="./assets/photos/home_page/azerbaijanflag.png" alt="" /></div>
      </div>
    </div>
  </div>

  <div className="relative group h-[25vh] md:h-auto">
    <div className="w-full h-full bg-[#000000b9] absolute transition-opacity duration-700 group-hover:opacity-0"></div>
    <img src="/assets/photos/home_page/misir.webp" alt="" className="w-full h-full object-cover" />
    <div className="bottom-[5vh] left-[3vw] text-3xl text-[#fff] absolute">
      <div className="flex items-center gap-3">
        <div>
          <p>Mısır</p>
          <div className="h-[1px] md:w-[4vw] w-[14vw] bg-[#fff] my-3"></div>
        </div>
        <div><img src="./assets/photos/home_page/egyptflag.png" alt="" /></div>
      </div>
    </div>
  </div>
  <div className="relative group h-[25vh] md:h-auto">
    <div className="w-full h-full bg-[#000000b9] absolute transition-opacity duration-700 group-hover:opacity-0"></div>
    <img src="/assets/photos/home_page/berlin.webp" alt="" className="w-full h-full object-cover" />
    <div className="bottom-[5vh] left-[3vw] text-3xl text-[#fff] absolute">
      <div className="flex items-center gap-3">
        <div>
          <p>Almanya</p>
          <div className="h-[1px] md:w-[8.4vw] w-[25vw] bg-[#fff] my-3"></div>
        </div>
        <div><img src="./assets/photos/home_page/germanyflag.png" alt="" /></div>
      </div>
    </div>
  </div>
</div>

      <HorizontalScroll/>

    </div>
  );
};

export default Home;