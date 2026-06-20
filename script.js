document.addEventListener('DOMContentLoaded', () => {

    const orderForm = document.getElementById('pixel-order-form');
    const successPopup = document.getElementById('success-popup');
    const closePopupBtn = document.getElementById('close-popup-btn');

    if (orderForm && successPopup && closePopupBtn) {
        

        orderForm.addEventListener('submit', (e) => {
            e.preventDefault(); 

            orderForm.reset(); 

            successPopup.classList.add('active'); 
        });


        closePopupBtn.addEventListener('click', () => {
            successPopup.classList.remove('active');
        });


        successPopup.addEventListener('click', (e) => {
            if (e.target === successPopup) {
                successPopup.classList.remove('active');
            }
        });
    }
});
