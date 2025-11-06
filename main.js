function submitFunction(event){
    event.preventDefault();

    // Getting values from my HTML code 
    const name = document.getElementById("name").value;
    const contact = document.getElementById("contact").value;
    const email = document.getElementById("email").value;

    //displaying user data
    console.log(
        {
            "name": name,
            'contact': contact,
            "email": email
        });
   
}


function checkAvailability(event){
    event.preventDefault();
    const dt = document.getElementById('availability').value;

    console.log(`Date: ${dt}`)
}

function createReservation(event) {
    event.preventDefault();
    const customerid = document.getElementById('customer-id').value;
    const rentalItem = document.getElementById('rental-item').value;
    const start = document.getElementById('start').value;
    const end = document.getElementById('end').value;
    const source = document.getElementById('source').value;

        console.log(`Customer ID: ${customerid}, Rental Item: ${rentalItem}, Start: ${start}, End: ${end}, Source: ${source}`)

}
function recentReservation(event) {
    event.preventDefault();
    console.log("Displaying recent reservations");
}
