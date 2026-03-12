const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let totalSeats = 80;
let bookedSeats = [];
let selectedSeats = [];

function showSeats() {

  console.log("\nSeat Layout\n");

  for (let i = 1; i <= totalSeats; i++) {

    if (bookedSeats.includes(i)) {
      process.stdout.write("[X] ");
    } 
    else {
      process.stdout.write("[" + i + "] ");
    }

    if (i % 10 === 0) console.log();
  }
}

function selectSeats() {

  rl.question("\nEnter seat numbers to book (comma separated): ", (input) => {

    selectedSeats = input.split(",").map(Number);

    for (let seat of selectedSeats) {

      if (bookedSeats.includes(seat) || seat > totalSeats || seat < 1) {
        console.log("Seat " + seat + " is not available.");
        selectedSeats = [];
        return selectSeats();
      }
    }

    bookingDetails();
  });
}

function bookingDetails() {

  rl.question("Enter Customer Name: ", (name) => {

    rl.question("Enter Event Date (YYYY-MM-DD): ", (date) => {

      rl.question("Enter Day: ", (day) => {

        rl.question("Payment Method (Credit/Debit/UPI/Cash): ", (payment) => {

          confirmBooking(name, date, day, payment);

        });

      });

    });

  });

}

function confirmBooking(name, date, day, payment) {

  bookedSeats.push(...selectedSeats);

  console.log("\n===== Ticket Confirmation =====");

  console.log("Name:", name);
  console.log("Date:", date);
  console.log("Day:", day);
  console.log("Seats:", selectedSeats.join(", "));
  console.log("Payment Method:", payment);
  console.log("Payment Successful");

  console.log("===============================\n");

  selectedSeats = [];

  showSeats();

  rl.question("\nDo you want to book more seats? (yes/no): ", (ans) => {

    if (ans.toLowerCase() === "yes") {
      selectSeats();
    } else {
      console.log("Thank you for booking!");
      rl.close();
    }

  });

}

console.log("===== Event Seat Allocation System =====");

showSeats();

selectSeats();