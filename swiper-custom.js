export class SwiperCustom {
    constructor(swiperElement, effect = "fade", navigation = false, bLoop = true, clickable = true) {

        this._loop = bLoop;

        let body = {
            effect: effect,
            loop: bLoop,
            speed: 1000,
            lazy: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: clickable,
            },
        };

        if (effect === "coverflow") {

            body.grabCursor = true;
            body.centeredSlides = true;
            body.slidesPerView = 3.5;
            body.swiperEffect = {
                rotate: 25,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true
            };
            body.breakpoints = {
                320: {
                    slidesPerView: 2
                },
                640: {
                    slidesPerView: 2.5
                },
                768: {
                    slidesPerView: 3.5
                }
            };
        }

        if (navigation) {
            body.navigation = {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            };
        }

        this._swiper = new Swiper(swiperElement, body);

        if (bLoop) {
            this._timer = setInterval( this.#update.bind(this), 4000);
        }
    }
    #update() {
        this._swiper.slideNext();
    }
}