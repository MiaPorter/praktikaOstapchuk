document.addEventListener("scroll", () => {
    const slide = document.querySelector(".mainOne");
    const img = slide.querySelector(".fadeImage");
    const rect = slide.getBoundingClientRect();
    const scroll = -rect.top;
    const shift = Math.max(0, scroll * 0.2);
    const fade = Math.max(0, 1 - scroll / 500);
    img.style.transform = `translate(-50%, -50%) translateY(-${shift}px)`;
    img.style.opacity = fade;
});

document.addEventListener("scroll", () => {
    const second = document.querySelector(".mainTwo");
    const rect = second.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75) {
        document.body.classList.add("slide-visible");
    } else {
        document.body.classList.remove("slide-visible");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const slide = document.querySelector(".mainTwo");
    const title = slide.querySelector("h2");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                title.classList.add("animate");
            }
        });
    }, { threshold: 0.4 });

    observer.observe(slide);
});

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".mainThree");
    const title = section.querySelector("h2");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                title.classList.add("animate");
                observer.unobserve(section);
            }
        });
    }, {
        threshold: 0.3
    });
    observer.observe(section);
});

document.addEventListener("DOMContentLoaded", () => {
    const characters = [
    {
        id: "one",
        img: "images/characterOne.png",
        h3: "Волосы больше похожи на проволоку. Руки почерневшие.",
        p: "Выглядит угрожающе, хотя кажется не делает ничего плохого.",
        h3Style: {
            top: "-270px",
            left: "-680px",
            width: "500px"
        },
        pStyle: {
            top: "-250px",
            left: "350px",
            width: "300px",
            textAlign: "right"
        }
    },
    {
        id: "two",
        img: "images/characterTwo.png",
        h3: "Бестелесная голограмма голубого цвета.",
        p: "Кажется, неагрессивная сущность. Выглядит обеспокоенной.",
        h3Style: {
            top: "-270px",
            left: "-680px",
            width: "500px"
        },
        pStyle: {
            top: "-250px",
            left: "350px",
            width: "300px",
            textAlign: "right"
        }
    },
    {
        id: "three",
        img: "images/characterThree.png",
        h3: "Фарфоровая шарнирная кукла. Удивительно крепкая.",
        p: "Самое бесполезное существо. Нет мыслей, нет желаний, абсолютная пустышка.",
        h3Style: {
            top: "-270px",
            left: "-680px",
            width: "500px"
        },
        pStyle: {
            top: "-250px",
            left: "350px",
            width: "300px",
            textAlign: "right"
        }
    }
];
    let order = [0, 1, 2];

    const leftImg   = document.querySelector(".mainThreeLeftTop img");
    const centerImg = document.querySelector(".mainThreeMiddleTop img");
    const rightImg  = document.querySelector(".mainThreeRightTop img");

    const h3 = document.querySelector(".mainThreeTopLeft h3");
    const p  = document.querySelector(".mainThreeTopRight p");

    function render() {
        leftImg.src   = characters[order[0]].img;
        centerImg.src = characters[order[1]].img;
        rightImg.src  = characters[order[2]].img;

        leftImg.parentElement.className = "mainThreeLeftTop character-side";
        rightImg.parentElement.className = "mainThreeRightTop character-side";
        centerImg.parentElement.className = "mainThreeMiddleTop character-center";

        const current = characters[order[1]];

        h3.classList.remove("show");
        p.classList.remove("show");

        setTimeout(() => {
            h3.textContent = current.h3;
            p.textContent  = current.p;

            Object.assign(h3.style, current.h3Style);
            Object.assign(p.style, current.pStyle);

            h3.classList.add("show");
            p.classList.add("show");
        }, 300);
}

    leftImg.addEventListener("click", () => {
        order = [order[1], order[0], order[2]];
        render();
    });
    rightImg.addEventListener("click", () => {
        order = [order[0], order[2], order[1]];
        render();
    });

    h3.classList.add("character-text");
    p.classList.add("character-text");
    render();
});

const mainThree = document.querySelector(".mainThree");

const observer = new IntersectionObserver(
    ([entry]) => {
        if (entry.isIntersecting) {
            mainThree.classList.add("visible");
            document.querySelector(".mainThree h2").classList.add("animate");
        }
    },
    { threshold: 0.3 }
);
observer.observe(mainThree);

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".mainFour");
    const title = section.querySelector("h2");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                title.classList.add("animate");
                observer.unobserve(section);
            }
        });
    }, {
        threshold: 0.3
    });
    observer.observe(section);
});

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".mainFive");
    const title = section.querySelector("h2");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                title.classList.add("animate");
                observer.unobserve(section);
            }
        });
    }, {
        threshold: 0.3
    });
    observer.observe(section);
});

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".mainSix");
    const title = section.querySelector("h2");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                title.classList.add("animate");
                observer.unobserve(section);
            }
        });
    }, {
        threshold: 0.3
    });
    observer.observe(section);
});