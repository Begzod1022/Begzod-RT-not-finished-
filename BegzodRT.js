const MotionPremiereProImg = document.querySelector(".MotionPremiereProImg");
const GratefulEditing = document.querySelector(".GratefulEditing");
const ColorCorrection = document.querySelector(".ColorCorrection");
const Deadline = document.querySelector(".Deadline");
const EditColorDeadlineImg = document.querySelector(".EditColorDeadlineImg");

let graphCCImg = document.createElement("img");
graphCCImg.classList.add("graphCCImg");
let deadlineImg = document.createElement("img");
deadlineImg.classList.add("deadlineImg");

const imgChange = [
    {
        img: "/image/Motion Premiere Pro 1.png",
    },
    {
        graphCCImg: "/image/graph.png",
    },
    {
        deadlineImg: "/image/Deadline.png",
    }
]

GratefulEditing.onclick = () => {
    MotionPremiereProImg.src = imgChange[0].img;
}

ColorCorrection.onclick = () => {
    MotionPremiereProImg.src = imgChange[1].graphCCImg;
}

Deadline.onclick = () => {
    MotionPremiereProImg.src = imgChange[2].deadlineImg;
}