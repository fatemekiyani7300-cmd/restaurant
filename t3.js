function prepareOrder(foodName, callback) {
    console.log(`درخواست ${foodName} ثبت شد و در حال آماده شدن است...`);

    setTimeout(() => {
        console.log(`فرآیند آماده‌سازی به پایان رسید.`);
        
        callback();
    }, 3000);
}

function onOrderReady() {
    console.log("سفارش شما آماده تحویل است!");
}

prepareOrder("پاستا آلفردو", onOrderReady);
