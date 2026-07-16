let pin=1234;
let balance=5000

function login() {

    let enteredPin = Number(document.getElementById("pin").value);

    if (enteredPin === pin) {

        // Start Card Animation
        document.getElementById("atmCard").classList.add("insert-card");

        // Wait 2 seconds
        setTimeout(() => {

            document.getElementById("loginPage").classList.add("d-none");
            document.getElementById("atmPage").classList.remove("d-none");

        }, 2500);

    } else {

        Swal.fire({
            icon: "error",
            title: "Access Denied",
            text: "Incorrect PIN!",
            confirmButtonColor: "#0d6efd"
        });

    }

}


function deposit (){
let amount=Number(document.getElementById("amount").value);

    if (amount <= 0) {
    alert("Please enter a valid amount");
    return;
}
    
    balance += amount;
   document.getElementById("balance").innerText =balance
document.getElementById("amount").value = "";
Swal.fire({
    icon: "success",
    title: "Money Deposited",
    text: `Rs. ${amount} has been deposited successfully.`,
    timer: 1800,
    showConfirmButton: false
});
}

function withdraw() {

    let amount = Number(document.getElementById("amount").value);

    // Validation
    if (amount <= 0) {
       Swal.fire({
    icon: "error",
    title: "Invalid Amount",
    text: "Please enter a valid amount.",
    confirmButtonColor: "#dc3545"
});
        return;
    }

    // Insufficient Balance
    if (amount > balance) {
        Swal.fire({
    icon: "warning",
    title: "Insufficient Balance",
    text: "Your account does not have enough balance.",
    confirmButtonColor: "#dc3545"
});
        return;
    }

    // Withdraw
    balance -= amount;

    // Update Balance on Screen
    document.getElementById("balance").innerText = balance;
Swal.fire({
    icon: "success",
    title: "Please Collect Your Cash",
    text: `Rs. ${amount} withdrawn successfully.`,
    timer: 2000,
    showConfirmButton: false
});
    // Cash Animation
    document.getElementById("cash").classList.add("dispense");

    // Animation remove after 2 sec
    setTimeout(() => {
        document.getElementById("cash").classList.remove("dispense");
    }, 2000);

    // Clear Input
    document.getElementById("amount").value = "";

    
}


function checkBalance() {
   Swal.fire({
    icon: "info",
    title: "Current Balance",
    html: `<h2 style="color:#0d6efd;">Rs. ${balance}</h2>`,
    confirmButtonColor: "#0d6efd"
});
}

function logout() {

    document.getElementById("atmPage").classList.add("d-none");

    document.getElementById("loginPage").classList.remove("d-none");

    // Clear Inputs
    document.getElementById("pin").value = "";
    document.getElementById("amount").value = "";

  
    Swal.fire({
        icon: "success",
        title: "Logged Out",
        text: "Thank you for using our ATM!",
        timer: 1800,
        showConfirmButton: false
    });

}