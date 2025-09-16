$('.owl-carousel').owlCarousel({
    loop:true,
    margin:10,
    nav:true,
 autoplay:true,
    autoplayTimeout:2000,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        980:{
            items:2,
        },
        1000:{
            items:2
        }
    }
})


            document.addEventListener(
                "DOMContentLoaded", () => {
                    new Mmenu( "#menu", {
                       "offCanvas": {
                          "position": "right-front"
                       },
                       "theme": "dark"
                    });
                }
            );