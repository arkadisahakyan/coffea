class ReviewsSlider {
    static REVIEW_ITEM_TRANSITION_DURATION = 200;

    constructor() {
        this.crReviewsBlock = document.querySelector('.customer-reviews > .reviews-block');
    }

    static togglePointers(selectedPointer) {
        document.querySelector('.customer-reviews > .item-pointers > .active-pointer').classList.remove('active-pointer');
        selectedPointer.classList.add('active-pointer');
    }

    static switchTo(selectedReviewItem) {
        selectedReviewItem.style.transition = `all ${this.REVIEW_ITEM_TRANSITION_DURATION}ms linear`;
        document.querySelector('.customer-reviews > .reviews-block > .reviews-block__selected-item').classList.remove('reviews-block__selected-item');
        selectedReviewItem.classList.add('reviews-block__selected-item');
        // reset the transition property as it's no longer needed
        setTimeout(() => {
            selectedReviewItem.style.transition = '';
        }, this.REVIEW_ITEM_TRANSITION_DURATION);
    }

    scrollTo(selectedReviewItem) {
        let scrollOffsetLeft = (selectedReviewItem.offsetLeft - this.crReviewsBlock.clientWidth / 2 + selectedReviewItem.clientWidth / 2) - this.crReviewsBlock.offsetLeft;
        this.crReviewsBlock.scroll({
            left: scrollOffsetLeft,
            behavior: 'smooth'
        });
    }

    scrollAndSwitchTo(selectedReviewItem) {
        this.scrollTo(selectedReviewItem);
        ReviewsSlider.switchTo(selectedReviewItem);
    }
}

let crItemPointers = document.querySelectorAll('.customer-reviews > .item-pointers > .item-pointers__pointer');
let crReviewsBlockItems = document.querySelectorAll('.customer-reviews > .reviews-block > .reviews-block__item');
let reviewsSlider = new ReviewsSlider();

crItemPointers.forEach((pointer, index) => {
    pointer.addEventListener('click', event => {
        ReviewsSlider.togglePointers(pointer);
        let selectedReviewItem = crReviewsBlockItems[index];
        reviewsSlider.scrollAndSwitchTo(selectedReviewItem);
    });
});

window.addEventListener('load', event => {
    const PERIODIC_SLIDER_DELAY = 5000;
    let selectedReviewItemIndex = 0;
    let periodicSliderInterval = setInterval(() => {
        if (selectedReviewItemIndex >= crReviewsBlockItems.length)
            selectedReviewItemIndex = 0;
        let nextReviewItem = crReviewsBlockItems[selectedReviewItemIndex];
        let nextItemPointer = crItemPointers[selectedReviewItemIndex]
        reviewsSlider.scrollAndSwitchTo(nextReviewItem);
        ReviewsSlider.togglePointers(nextItemPointer);
        selectedReviewItemIndex++;
    }, PERIODIC_SLIDER_DELAY);
});