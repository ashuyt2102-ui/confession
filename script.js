let highestZ = 0;

class Paper {
    holdingPaper = false;
    pointerId = null;
    prevPointerX = 0;
    prevPointerY = 0;
    currentPaperX = 0;
    currentPaperY = 0;

    init(paper) {
        paper.addEventListener("pointerdown", (e) => {
            if (e.button !== 0) return;

            this.holdingPaper = true;
            this.pointerId = e.pointerId;
            this.prevPointerX = e.clientX;
            this.prevPointerY = e.clientY;
            paper.style.zIndex = highestZ++;
            paper.setPointerCapture(e.pointerId);
        });

        paper.addEventListener("pointermove", (e) => {
            if (!this.holdingPaper || e.pointerId !== this.pointerId) return;

            this.currentPaperX += e.clientX - this.prevPointerX;
            this.currentPaperY += e.clientY - this.prevPointerY;
            this.prevPointerX = e.clientX;
            this.prevPointerY = e.clientY;

            paper.style.transform = `translate(${this.currentPaperX}px, ${this.currentPaperY}px) rotate(-5deg)`;
        });

        const stopDragging = (e) => {
            if (e.pointerId !== this.pointerId) return;
            this.holdingPaper = false;
            this.pointerId = null;
        };

        paper.addEventListener("pointerup", stopDragging);
        paper.addEventListener("pointercancel", stopDragging);
        paper.addEventListener("lostpointercapture", stopDragging);
    }
}

const papers = Array.from(document.querySelectorAll(".paper"));

papers.forEach((paper) => {
    const p = new Paper();
    p.init(paper);
});