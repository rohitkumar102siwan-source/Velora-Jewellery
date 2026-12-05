/* =========================================================
   Velora Jewellery - HOMEPAGE JAVASCRIPT
   ========================================================= */


/* =========================================================
   CONTACT FORM
   ========================================================= */

function sendMessage(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    if (name === "") {

        alert("Please enter your name.");

        return;
    }


    alert(
        "Thank you, " +
        name +
        "!\nYour message has been received."
    );


    /*
       Clear the form after submission.
    */

    event.target.reset();

}