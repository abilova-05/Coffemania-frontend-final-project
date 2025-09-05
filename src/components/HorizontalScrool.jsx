import React, { useRef, useEffect } from 'react';
import '/src/index.css';

const HorizontalScroll = () => {
    const scrollRef = useRef(null);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        
        const onWheel = (e) => {
            if (window.innerWidth >= 768) {
                e.preventDefault();
                el.scrollLeft += e.deltaY;
            }
        };

        el.addEventListener('wheel', onWheel);
        return () => el.removeEventListener('wheel', onWheel);
    }, []);

    return (
        <div
            ref={scrollRef}
            className="sticky top-0 w-full h-screen z-10 mt-5 hide-scrollbar
                       md:overflow-x-auto md:overflow-y-hidden 
                       overflow-x-hidden overflow-y-auto"
            style={{
                backgroundImage: "url('/assets/photos/bg.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="hidden md:flex h-full whitespace-nowrap" style={{ minWidth: 'max-content' }}>
                <div className="w-[800px] h-full pr-10 mr-20 flex-shrink-0 flex flex-col justify-start">
                    <img src="/assets/photos/horizontal_scroll/copy1.webp" className="object-contain" />
                    <div className="text-white px-4 mt-4 text-left">
                        <p className="text-xl font-bold">Next Cocktails</p>
                        <p className="text-2xl text-black mt-2">
                            Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.
                        </p>
                    </div>
                </div>

                <div className="w-[1000px] h-full flex-shrink-0 flex relative justify-between">
                    <div className='flex flex-col justify-between'>
                        <img src="/assets/photos/horizontal_scroll/copy2.webp" className="h-3/8 object-contain" />
                        <img src="/assets/photos/horizontal_scroll/copy3.webp" className="h-3/8 object-contain" />
                    </div>
                    <div className='flex ml-10 flex-col gap-60 h-full absolute left-[35%]'>
                        <div className="w-[350px] px-2 mt-10 text-start flex">
                            <div>
                                <p className="text-2xl"><b>next</b> <br /> cocktails</p>
                                <p className="text-sm w-full break-words whitespace-normal mt-2">Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.</p>
                            </div>
                        </div>
                        <div className='w-[350px]'>
                            <p className="text-2xl"><b>next</b> <br /> coffee</p>
                            <p className="text-sm w-full break-words whitespace-normal mt-2">İçecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristalarımızın dokunuşuyla hazırlanıyor.</p>
                        </div>
                    </div>
                </div>

                <div className="h-full flex-shrink-0 mr-40">
                    <img src="/assets/photos/horizontal_scroll/copy4.webp" className="h-full object-contain" />
                </div>

                <div className="w-[1000px] h-full mr-20 flex-shrink-0 flex relative justify-between">
                    <div className='flex flex-col justify-between'>
                        <img src="/assets/photos/horizontal_scroll/copy5.webp" className="h-3/8 object-contain" />
                        <img src="/assets/photos/horizontal_scroll/copy6.webp" className="h-3/8 object-contain" />
                    </div>
                    <div className='flex ml-10 flex-col gap-60 h-full absolute left-[35%]'>
                        <div className="w-[350px] px-2 mt-10 text-start flex">
                            <div>
                                <p className="text-2xl"><b>next</b> <br /> desserts</p>
                                <p className="text-sm w-full break-words whitespace-normal mt-2">Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.</p>
                            </div>
                        </div>
                        <div className='w-[350px]'>
                            <p className="text-2xl"><b>next</b> <br /> aperatives</p>
                            <p className="text-sm w-full break-words whitespace-normal mt-2">İçecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristalarımızın dokunuşuyla hazırlanıyor.</p>
                        </div>
                    </div>
                </div>

                <div className="w-[1000px] h-full mr-20 flex-shrink-0 flex relative justify-between">
                    <div className='flex flex-col justify-between'>
                        <img src="/assets/photos/horizontal_scroll/copy7.webp" className="h-3/8 object-contain" />
                        <img src="/assets/photos/horizontal_scroll/copy8.webp" className="h-3/8 object-contain" />
                    </div>
                    <div className='flex ml-10 flex-col gap-60 h-full absolute left-[35%]'>
                        <div className="w-[350px] px-2 mt-10 text-start flex">
                            <div>
                                <p className="text-2xl"><b>next</b> <br /> cold</p>
                                <p className="text-sm w-full break-words whitespace-normal mt-2">Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.</p>
                            </div>
                        </div>
                        <div className='w-[350px]'>
                            <p className="text-2xl"><b>next</b> <br /> hot</p>
                            <p className="text-sm w-full break-words whitespace-normal mt-2">İçecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristalarımızın dokunuşuyla hazırlanıyor.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="md:hidden flex flex-col space-y-8 p-4">
                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy1.webp" className="w-full object-contain" />
                </div>
                
                <div className="text-white px-4 text-center">
                    <p className="text-2xl font-bold mb-4">Next Cocktails</p>
                    <p className="text-lg text-black">
                        Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.
                    </p>
                </div>

                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy2.webp" className="w-full object-contain" />
                </div>

                <div className="text-center px-4">
                    <p className="text-2xl font-bold mb-2"><b>next</b> cocktails</p>
                    <p className="text-sm">
                        Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.
                    </p>
                </div>

                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy3.webp" className="w-full object-contain" />
                </div>

                <div className="text-center px-4">
                    <p className="text-2xl font-bold mb-2"><b>next</b> coffee</p>
                    <p className="text-sm">
                        İçecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristalarımızın dokunuşuyla hazırlanıyor.
                    </p>
                </div>

                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy4.webp" className="w-full object-contain" />
                </div>

                <div className="text-center px-4">
                    <p className="text-2xl font-bold mb-2"><b>next</b> experience</p>
                    <p className="text-sm">
                        Benzersiz bir deneyim için tasarlandı. En iyi malzemelerle hazırlanan özel lezzetler.
                    </p>
                </div>

                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy5.webp" className="w-full object-contain" />
                </div>

                <div className="text-center px-4">
                    <p className="text-2xl font-bold mb-2"><b>next</b> desserts</p>
                    <p className="text-sm">
                        Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.
                    </p>
                </div>

                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy6.webp" className="w-full object-contain" />
                </div>

                <div className="text-center px-4">
                    <p className="text-2xl font-bold mb-2"><b>next</b> aperatives</p>
                    <p className="text-sm">
                        İçecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristalarımızın dokunuşuyla hazırlanıyor.
                    </p>
                </div>

                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy7.webp" className="w-full object-contain" />
                </div>

                <div className="text-center px-4">
                    <p className="text-2xl font-bold mb-2"><b>next</b> cold</p>
                    <p className="text-sm">
                        Next Cocktails, içecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristaların dokunuşuyla hazırlanıyor.
                    </p>
                </div>

                <div className="w-full">
                    <img src="/assets/photos/horizontal_scroll/copy8.webp" className="w-full object-contain" />
                </div>

                <div className="text-center px-4">
                    <p className="text-2xl font-bold mb-2"><b>next</b> hot</p>
                    <p className="text-sm">
                        İçecek deneyiminizi baştan sona değiştirmek için tasarlandı. Her bir kokteyl, en kaliteli malzemelerle ve baristalarımızın dokunuşuyla hazırlanıyor.
                    </p>
                </div>
            </div>
        </div>
    
       
    );
};

export default HorizontalScroll;